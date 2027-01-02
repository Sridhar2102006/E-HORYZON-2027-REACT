import crypto from 'node:crypto';
import { verifyPassword } from './db/database.js';
import { createRateLimiter, signToken, verifySignedToken } from './middleware/auth.js';
import {
  decodeBillForAdmin,
  getBillForParticipant,
  getBillingAnalytics,
  listBills,
  createRegistrationAndOrder,
  verifyPublicToken,
  voidBill
} from './services/billing.service.js';
import {
  getPaymentStatus,
  processGatewayWebhook,
  reconcileManualPayment,
  recordRefund
} from './services/payment.service.js';
import { lookupReceiptForCoordinator, performCheckIn } from './services/coordinator.service.js';
import { generateReceiptPdfBuffer } from './services/pdf.service.js';

function readBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        const err = new Error('Payload too large.');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, data, correlationId) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Request-Id': correlationId,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function authenticateRequest(req) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  return verifySignedToken(token);
}

function requireRole(user, allowedRoles) {
  if (!user) {
    const err = new Error('Authentication required.');
    err.statusCode = 401;
    throw err;
  }
  if (!allowedRoles.includes(user.role)) {
    const err = new Error('Forbidden: insufficient role permissions.');
    err.statusCode = 403;
    throw err;
  }
}

export function createBillingApp({
  db,
  webhookSecret = process.env.GATEWAY_WEBHOOK_SECRET || 'ehoryzon-dev-webhook-secret',
  verifyBaseUrl = process.env.PUBLIC_VERIFY_BASE_URL || 'http://localhost:5173/verify',
  allowedOrigin = process.env.CORS_ALLOWED_ORIGIN || '*'
}) {
  const verifyRateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 120 });
  const authRateLimiter = createRateLimiter({ windowMs: 60_000, maxRequests: 30 });

  return async function handleRequest(req, res) {
    const correlationId = req.headers['x-request-id'] || crypto.randomUUID();
    const origin = req.headers.origin;
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin === '*' && origin ? origin : allowedOrigin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Request-Id, X-Webhook-Signature');
    res.setHeader('X-Request-Id', correlationId);

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;
    const clientIp = req.socket?.remoteAddress || 'unknown';

    try {
      if (req.method === 'GET' && path === '/api/health') {
        return sendJson(res, 200, { ok: true, service: 'ehoryzon-billing-engine' }, correlationId);
      }

      // ── Auth ────────────────────────────────────────────────────────────────
      if (req.method === 'POST' && path === '/api/auth/login') {
        if (!authRateLimiter(`login:${clientIp}`).allowed) {
          return sendJson(res, 429, { error: 'Too many login attempts. Try again shortly.' }, correlationId);
        }
        const raw = await readBody(req);
        const { email, password } = JSON.parse(raw || '{}');
        if (!email || !password) {
          return sendJson(res, 400, { error: 'Email and password are required.' }, correlationId);
        }
        const user = db.prepare('SELECT * FROM admin_users WHERE username = ? AND is_active = 1').get(String(email).trim().toLowerCase());
        if (!user || !verifyPassword(password, user.password_hash)) {
          return sendJson(res, 401, { error: 'Invalid credentials.' }, correlationId);
        }
        const assignedEvents = JSON.parse(user.assigned_events || '[]');
        const token = signToken({
          sub: user.id,
          username: user.username,
          role: user.role,
          assignedEvents
        });
        return sendJson(res, 200, {
          token,
          user: {
            id: user.id,
            username: user.username,
            role: user.role,
            assignedEvents
          }
        }, correlationId);
      }

      // ── Participant Registration & Order Creation ───────────────────────────
      if (req.method === 'POST' && path === '/api/registrations/checkout') {
        const raw = await readBody(req);
        const payload = JSON.parse(raw || '{}');
        const result = createRegistrationAndOrder(db, { ...payload, correlationId });
        return sendJson(res, 201, result, correlationId);
      }

      // ── Payment Webhook ─────────────────────────────────────────────────────
      const webhookMatch = path.match(/^\/api\/payments\/webhook\/([a-zA-Z0-9_-]+)$/);
      if (req.method === 'POST' && webhookMatch) {
        const provider = webhookMatch[1].toUpperCase();
        const rawBody = await readBody(req);
        const signature = req.headers['x-webhook-signature'] || '';
        const result = processGatewayWebhook(db, {
          provider,
          rawBody,
          signature,
          webhookSecret,
          correlationId,
          verifyBaseUrl
        });
        return sendJson(res, 200, result, correlationId);
      }

      // ── Payment Status ──────────────────────────────────────────────────────
      const payStatusMatch = path.match(/^\/api\/payments\/([a-zA-Z0-9_-]+)\/status$/);
      if (req.method === 'GET' && payStatusMatch) {
        const status = getPaymentStatus(db, payStatusMatch[1]);
        return sendJson(res, 200, status, correlationId);
      }

      // ── Public QR Verification ──────────────────────────────────────────────
      const verifyMatch = path.match(/^\/api\/verify\/([a-zA-Z0-9_-]+)$/);
      if (req.method === 'GET' && verifyMatch) {
        if (!verifyRateLimiter(`verify:${clientIp}`).allowed) {
          return sendJson(res, 429, { error: 'Rate limit exceeded for verification requests.' }, correlationId);
        }
        const verification = verifyPublicToken(db, { token: verifyMatch[1] });
        return sendJson(res, verification.authentic ? 200 : 404, verification, correlationId);
      }

      // ── Participant / Authorized Bill Retrieval & PDF ───────────────────────
      const pdfMatch = path.match(/^\/api\/bills\/([A-Z0-9-]+)\/pdf$/);
      if (req.method === 'GET' && pdfMatch) {
        const user = authenticateRequest(req);
        const isPrivileged = Boolean(user && ['SUPER_ADMIN', 'FINANCE_ADMIN', 'EVENT_COORDINATOR'].includes(user.role));
        const registrationCode = url.searchParams.get('registrationCode') || '';
        const email = url.searchParams.get('email') || '';
        const data = getBillForParticipant(db, {
          billNumber: pdfMatch[1],
          registrationCode,
          email,
          verifyBaseUrl,
          isPrivileged
        });
        const pdfBuffer = generateReceiptPdfBuffer({
          bill: data.bill,
          items: data.items,
          verifyUrl: data.verifyUrl
        });
        res.writeHead(200, {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${data.bill.publicBillNumber}.pdf"`,
          'Content-Length': pdfBuffer.length,
          'X-Request-Id': correlationId,
          'Cache-Control': 'no-store'
        });
        res.end(pdfBuffer);
        return;
      }

      const billMatch = path.match(/^\/api\/bills\/([A-Z0-9-]+)$/);
      if (req.method === 'GET' && billMatch) {
        const user = authenticateRequest(req);
        const isPrivileged = Boolean(user && ['SUPER_ADMIN', 'FINANCE_ADMIN', 'EVENT_COORDINATOR'].includes(user.role));
        const registrationCode = url.searchParams.get('registrationCode') || '';
        const email = url.searchParams.get('email') || '';
        const data = getBillForParticipant(db, {
          billNumber: billMatch[1],
          registrationCode,
          email,
          verifyBaseUrl,
          isPrivileged
        });
        return sendJson(res, 200, data, correlationId);
      }

      // ── Admin Endpoints ─────────────────────────────────────────────────────
      if (req.method === 'GET' && path === '/api/admin/billing/analytics') {
        const user = authenticateRequest(req);
        requireRole(user, ['SUPER_ADMIN', 'FINANCE_ADMIN']);
        return sendJson(res, 200, getBillingAnalytics(db), correlationId);
      }

      if (req.method === 'GET' && path === '/api/admin/bills') {
        const user = authenticateRequest(req);
        requireRole(user, ['SUPER_ADMIN', 'FINANCE_ADMIN']);
        const rows = listBills(db, {
          search: url.searchParams.get('search') || '',
          eventId: url.searchParams.get('eventId') || '',
          billStatus: url.searchParams.get('billStatus') || '',
          paymentMethod: url.searchParams.get('paymentMethod') || '',
          limit: url.searchParams.get('limit') || 50
        });
        return sendJson(res, 200, { bills: rows }, correlationId);
      }

      if (req.method === 'POST' && path === '/api/admin/bills/decode') {
        const user = authenticateRequest(req);
        requireRole(user, ['SUPER_ADMIN', 'FINANCE_ADMIN']);
        const raw = await readBody(req);
        const { billNumber, reason } = JSON.parse(raw || '{}');
        const decoded = decodeBillForAdmin(db, {
          billNumber,
          actorId: user.sub,
          actorRole: user.role,
          reason,
          correlationId
        });
        return sendJson(res, 200, decoded, correlationId);
      }

      if (req.method === 'POST' && path === '/api/admin/payments/reconcile') {
        const user = authenticateRequest(req);
        requireRole(user, ['SUPER_ADMIN', 'FINANCE_ADMIN']);
        const raw = await readBody(req);
        const body = JSON.parse(raw || '{}');
        const result = reconcileManualPayment(db, {
          ...body,
          actorId: user.sub,
          actorRole: user.role,
          correlationId,
          verifyBaseUrl
        });
        return sendJson(res, 200, result, correlationId);
      }

      const voidMatch = path.match(/^\/api\/admin\/bills\/([A-Z0-9-]+)\/void$/);
      if (req.method === 'POST' && voidMatch) {
        const user = authenticateRequest(req);
        requireRole(user, ['SUPER_ADMIN', 'FINANCE_ADMIN']);
        const raw = await readBody(req);
        const { reason } = JSON.parse(raw || '{}');
        const result = voidBill(db, {
          billNumber: voidMatch[1],
          actorId: user.sub,
          actorRole: user.role,
          reason,
          correlationId
        });
        return sendJson(res, 200, result, correlationId);
      }

      const refundMatch = path.match(/^\/api\/admin\/payments\/([a-zA-Z0-9_-]+)\/refund$/);
      if (req.method === 'POST' && refundMatch) {
        const user = authenticateRequest(req);
        requireRole(user, ['SUPER_ADMIN', 'FINANCE_ADMIN']);
        const raw = await readBody(req);
        const body = JSON.parse(raw || '{}');
        const result = recordRefund(db, {
          paymentId: refundMatch[1],
          ...body,
          actorId: user.sub,
          actorRole: user.role,
          correlationId
        });
        return sendJson(res, 200, result, correlationId);
      }

      // ── Coordinator Verification & Anti-Proxy Check-in ──────────────────────
      if (req.method === 'GET' && path === '/api/coordinator/lookup') {
        const user = authenticateRequest(req);
        requireRole(user, ['SUPER_ADMIN', 'FINANCE_ADMIN', 'EVENT_COORDINATOR']);
        const result = lookupReceiptForCoordinator(db, {
          billNumber: url.searchParams.get('billNumber') || '',
          token: url.searchParams.get('token') || '',
          expectedEventId: url.searchParams.get('eventId') || ''
        });
        return sendJson(res, 200, result, correlationId);
      }

      if (req.method === 'POST' && path === '/api/coordinator/check-in') {
        const user = authenticateRequest(req);
        requireRole(user, ['SUPER_ADMIN', 'FINANCE_ADMIN', 'EVENT_COORDINATOR']);
        const raw = await readBody(req);
        const body = JSON.parse(raw || '{}');
        const result = performCheckIn(db, {
          ...body,
          actorId: user.sub,
          actorRole: user.role,
          assignedEvents: user.assignedEvents,
          correlationId
        });
        return sendJson(res, 200, result, correlationId);
      }

      return sendJson(res, 404, { error: 'Endpoint not found.' }, correlationId);
    } catch (err) {
      const status = err.statusCode || 500;
      return sendJson(res, status, { error: err.message || 'Internal server error.' }, correlationId);
    }
  };
}
