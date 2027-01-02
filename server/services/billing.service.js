import crypto from 'node:crypto';
import { EHORYZON_EVENTS } from '../../src/config/eventsData.js';
import {
  EVENT_SEMANTIC_CODES,
  PAYMENT_METHOD_CODES,
  PUBLIC_BILL_REGEX,
  buildSemanticId,
  decodeSemanticId,
  generatePublicBillNumber,
  generateVerificationToken,
  hashVerificationToken
} from '../config/semanticCodes.js';
import { nextRegistrationSeq, withTransaction } from '../db/database.js';
import { maskTransactionRef, writeAuditLog } from './audit.service.js';

const MAX_COLLISION_RETRIES = 10;

function getEncryptionKey() {
  const secret = process.env.BILLING_TOKEN_ENCRYPTION_KEY || process.env.AUTH_TOKEN_SECRET || 'ehoryzon-dev-only-key-change-in-prod';
  return crypto.createHash('sha256').update(secret).digest();
}

export function encryptVerificationToken(token) {
  const iv = crypto.randomBytes(12);
  const key = getEncryptionKey();
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(token, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

export function decryptVerificationToken(payload) {
  if (!payload || typeof payload !== 'string') return null;
  const parts = payload.split(':');
  if (parts.length !== 3) return null;
  const [ivHex, tagHex, dataHex] = parts;
  try {
    const key = getEncryptionKey();
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivHex, 'hex'));
    decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
    const decrypted = Buffer.concat([decipher.update(Buffer.from(dataHex, 'hex')), decipher.final()]);
    return decrypted.toString('utf8');
  } catch {
    return null;
  }
}

export function calculateServerFeePaise({ eventId, participationType = 'intra', memberCount = 1, segmentId = null }) {
  const event = EHORYZON_EVENTS[eventId];
  if (!event) {
    const err = new Error(`Unknown event: ${eventId}`);
    err.statusCode = 400;
    throw err;
  }

  const normalizedType = participationType === 'inter-college' || participationType === 'inter' ? 'inter' : 'intra';
  if (event.intraOnly && normalizedType !== 'intra') {
    const err = new Error(`${event.title} is restricted to Intra-College (KEC) participants only.`);
    err.statusCode = 400;
    throw err;
  }

  const count = Number(memberCount);
  let minTeam = event.minTeam || 1;
  let maxTeam = event.maxTeam || 1;

  if (eventId === 'talentia' && segmentId && Array.isArray(event.segments)) {
    const seg = event.segments.find((s) => s.id === segmentId);
    if (!seg) {
      const err = new Error(`Invalid Talentia segment: ${segmentId}`);
      err.statusCode = 400;
      throw err;
    }
    minTeam = seg.minTeam || 1;
    maxTeam = seg.maxTeam || 1;
  } else if (eventId === 'talentia' && Array.isArray(event.segments) && !segmentId) {
    const err = new Error('Segment selection is required for Talentia.');
    err.statusCode = 400;
    throw err;
  }

  if (!Number.isInteger(count) || count < minTeam || count > maxTeam) {
    const err = new Error(`Team size for ${event.title} must be between ${minTeam} and ${maxTeam} member(s).`);
    err.statusCode = 400;
    throw err;
  }

  let unitRupees = event.fee;
  if (normalizedType === 'inter' && typeof event.interFee === 'number') {
    unitRupees = event.interFee;
  }

  if (typeof unitRupees !== 'number' || unitRupees < 0) {
    const err = new Error(`Fee is not configured for ${event.title}.`);
    err.statusCode = 400;
    throw err;
  }

  const unitPaise = Math.round(unitRupees * 100);
  const feeType = event.feeType || 'per-member';
  const totalPaise = feeType === 'team' || feeType === 'per-team' ? unitPaise : unitPaise * count;

  return {
    event,
    participationType: normalizedType,
    memberCount: count,
    feeType,
    unitPaise,
    totalPaise,
    segmentId: segmentId || null
  };
}

export function createRegistrationAndOrder(db, payload) {
  const {
    eventId,
    participationType = 'intra',
    leaderName,
    leaderEmail,
    leaderPhone,
    leaderRoll = 'KEC-TBA',
    collegeName,
    department = 'General',
    yearOfStudy = '1',
    teamName = '',
    segmentId = null,
    members = [],
    paymentMethod = 'STATIC_UPI_RECONCILED',
    correlationId = crypto.randomUUID()
  } = payload;

  if (!leaderName || !leaderEmail || !leaderPhone) {
    const err = new Error('Leader name, email, and phone are required.');
    err.statusCode = 400;
    throw err;
  }

  const normalizedMethod = paymentMethod === 'STATIC_UPI' ? 'STATIC_UPI_RECONCILED' : paymentMethod;
  if (!PAYMENT_METHOD_CODES[normalizedMethod]) {
    const err = new Error(`Unsupported payment method: ${paymentMethod}`);
    err.statusCode = 400;
    throw err;
  }

  const normalizedMembers = Array.isArray(members) && members.length > 0
    ? members
    : [{ name: leaderName, email: leaderEmail, phone: leaderPhone, roll: leaderRoll }];

  const pricing = calculateServerFeePaise({
    eventId,
    participationType,
    memberCount: normalizedMembers.length,
    segmentId
  });

  return withTransaction(db, () => {
    const seqNo = nextRegistrationSeq(db);
    const registrationId = `REG-EH27-${String(seqNo).padStart(4, '0')}`;
    const orderId = crypto.randomUUID();
    const paymentId = crypto.randomUUID();
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO registrations (
        id, seq_no, event_id, event_title, participation_type,
        team_name, selected_theme, lead_name, lead_roll, lead_college,
        lead_department, lead_year, lead_mobile, lead_email, member_count,
        fee_paise, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING_PAYMENT', ?)
    `).run(
      registrationId,
      seqNo,
      eventId,
      pricing.event.title,
      pricing.participationType,
      String(teamName || leaderName).trim(),
      pricing.segmentId,
      leaderName.trim(),
      String(leaderRoll || 'TBA').trim(),
      (collegeName || (pricing.participationType === 'intra' ? 'Kongu Engineering College' : '')).trim(),
      String(department || 'General').trim(),
      String(yearOfStudy || '1').trim(),
      leaderPhone.trim(),
      leaderEmail.trim().toLowerCase(),
      pricing.memberCount,
      pricing.totalPaise,
      now
    );

    const insertMember = db.prepare(`
      INSERT INTO team_members (id, registration_id, member_index, full_name, roll_number, mobile, email, is_leader)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    normalizedMembers.forEach((m, idx) => {
      insertMember.run(
        crypto.randomUUID(),
        registrationId,
        idx + 1,
        String(m.name || leaderName).trim(),
        String(m.roll || leaderRoll || 'TBA').trim(),
        String(m.phone || leaderPhone).trim(),
        String(m.email || leaderEmail).trim().toLowerCase(),
        idx === 0 ? 1 : 0
      );
    });

    db.prepare(`
      INSERT INTO orders (id, registration_id, amount_paise, currency, status, created_at)
      VALUES (?, ?, ?, 'INR', 'CREATED', ?)
    `).run(orderId, registrationId, pricing.totalPaise, now);

    db.prepare(`
      INSERT INTO payments (
        id, order_id, registration_id, provider, payment_method,
        amount_paise, currency, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, 'INR', 'PENDING', ?, ?)
    `).run(
      paymentId,
      orderId,
      registrationId,
      normalizedMethod === 'GATEWAY' ? 'RAZORPAY' : 'MANUAL',
      normalizedMethod,
      pricing.totalPaise,
      now,
      now
    );

    writeAuditLog(db, {
      correlationId,
      actorId: leaderEmail.trim().toLowerCase(),
      actorRole: 'PARTICIPANT',
      action: 'REGISTRATION_ORDER_CREATED',
      targetType: 'ORDER',
      targetId: orderId,
      metadata: {
        registrationId,
        eventId,
        totalPaise: pricing.totalPaise,
        paymentMethod: normalizedMethod
      }
    });

    return {
      registrationId,
      registrationCode: registrationId,
      orderId,
      paymentId,
      eventId,
      eventTitle: pricing.event.title,
      participationType: pricing.participationType,
      memberCount: pricing.memberCount,
      feeType: pricing.feeType,
      unitPaise: pricing.unitPaise,
      totalPaise: pricing.totalPaise,
      currency: 'INR',
      paymentMethod: normalizedMethod,
      paymentStatus: 'PENDING'
    };
  });
}

export function issueBillForVerifiedPayment(db, {
  paymentId,
  actorId = 'SYSTEM',
  actorRole = 'SYSTEM',
  correlationId = crypto.randomUUID(),
  verifyBaseUrl = 'https://ehoryzon.kongu.edu/verify'
}) {
  return withTransaction(db, () => {
    const payment = db.prepare(`
      SELECT p.*, o.amount_paise AS order_amount_paise,
             r.seq_no, r.event_id, r.event_title, r.participation_type,
             r.selected_theme, r.team_name, r.member_count, r.lead_name, r.lead_email, r.lead_college
      FROM payments p
      JOIN orders o ON o.id = p.order_id
      JOIN registrations r ON r.id = p.registration_id
      WHERE p.id = ?
    `).get(paymentId);

    if (!payment) {
      const err = new Error('Payment record not found.');
      err.statusCode = 404;
      throw err;
    }

    if (payment.status !== 'VERIFIED') {
      const err = new Error(`Cannot issue bill: payment status is ${payment.status}, expected VERIFIED.`);
      err.statusCode = 409;
      throw err;
    }

    if (payment.amount_paise !== payment.order_amount_paise) {
      const err = new Error('Payment amount mismatch against authoritative order total.');
      err.statusCode = 409;
      throw err;
    }

    const existingBill = db.prepare('SELECT * FROM bills WHERE payment_id = ?').get(paymentId);
    if (existingBill) {
      const items = db.prepare('SELECT * FROM bill_items WHERE bill_id = ?').all(existingBill.id);
      const tokenRow = db.prepare(`
        SELECT encrypted_token FROM verification_tokens
        WHERE bill_id = ? AND is_active = 1 AND revoked_at IS NULL
        ORDER BY created_at DESC LIMIT 1
      `).get(existingBill.id);
      const rawToken = decryptVerificationToken(tokenRow?.encrypted_token);
      return {
        bill: sanitizeBillForParticipant(existingBill, payment.lead_college),
        items,
        verifyUrl: rawToken ? `${verifyBaseUrl.replace(/\/$/, '')}/${rawToken}` : null,
        idempotent: true
      };
    }

    const event = EHORYZON_EVENTS[payment.event_id];
    const eventTitle = event?.title || payment.event_title || payment.event_id;
    const semanticId = buildSemanticId({
      eventId: payment.event_id,
      sequence: payment.seq_no,
      paymentMethod: payment.payment_method,
      memberCount: payment.member_count,
      participationType: payment.participation_type
    });

    const billId = crypto.randomUUID();
    const issuedAt = new Date().toISOString();
    const maskedRef = maskTransactionRef(payment.provider_txn_ref || payment.id);

    let publicBillNumber = null;
    for (let attempt = 0; attempt < MAX_COLLISION_RETRIES; attempt += 1) {
      const candidate = generatePublicBillNumber();
      const collision = db.prepare('SELECT 1 FROM bills WHERE bill_number = ?').get(candidate);
      if (!collision) {
        publicBillNumber = candidate;
        break;
      }
    }

    if (!publicBillNumber) {
      const err = new Error('Exhausted bounded retries while generating unique public bill number.');
      err.statusCode = 500;
      throw err;
    }

    const regCategory = `${payment.participation_type === 'inter' ? 'Inter-College' : 'Intra-College'} · ${
      payment.member_count > 1 ? 'Team' : 'Individual'
    }`;

    db.prepare(`
      INSERT INTO bills (
        id, bill_number, semantic_id, order_id, registration_id, payment_id,
        event_id, event_title, participant_name, team_name, member_count,
        registration_category, original_fee_paise, discount_paise, tax_paise,
        final_paid_paise, currency, payment_method, masked_txn_ref, bill_status,
        issued_at, issued_by, template_version
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, 'INR', ?, ?, 'ISSUED', ?, ?, 'v1.0')
    `).run(
      billId,
      publicBillNumber,
      semanticId,
      payment.order_id,
      payment.registration_id,
      payment.id,
      payment.event_id,
      eventTitle,
      payment.lead_name,
      payment.team_name,
      payment.member_count,
      regCategory,
      payment.order_amount_paise,
      payment.order_amount_paise,
      payment.payment_method,
      maskedRef,
      issuedAt,
      actorId
    );

    const feeType = event?.feeType || 'per-member';
    const qty = feeType === 'team' || feeType === 'per-team' ? 1 : payment.member_count;
    const unitPaise = Math.round(payment.order_amount_paise / qty);
    const description = payment.selected_theme
      ? `${eventTitle} (${payment.selected_theme}) — ${regCategory}`
      : `${eventTitle} — ${regCategory}`;

    db.prepare(`
      INSERT INTO bill_items (id, bill_id, description, quantity, unit_paise, total_paise)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(crypto.randomUUID(), billId, description, qty, unitPaise, payment.order_amount_paise);

    const { token: rawToken, tokenHash } = generateVerificationToken();
    const encryptedToken = encryptVerificationToken(rawToken);

    db.prepare(`
      INSERT INTO verification_tokens (id, bill_id, token_hash, encrypted_token, is_active, created_at)
      VALUES (?, ?, ?, ?, 1, ?)
    `).run(crypto.randomUUID(), billId, tokenHash, encryptedToken, issuedAt);

    db.prepare(`UPDATE registrations SET status = 'CONFIRMED' WHERE id = ?`).run(payment.registration_id);
    db.prepare(`UPDATE orders SET status = 'PAID' WHERE id = ?`).run(payment.order_id);

    writeAuditLog(db, {
      correlationId,
      actorId,
      actorRole,
      action: 'BILL_ISSUED',
      targetType: 'BILL',
      targetId: publicBillNumber,
      metadata: {
        eventId: payment.event_id,
        finalPaise: payment.order_amount_paise,
        paymentMethod: payment.payment_method
      }
    });

    const billRow = db.prepare('SELECT * FROM bills WHERE id = ?').get(billId);
    const items = db.prepare('SELECT * FROM bill_items WHERE bill_id = ?').all(billId);

    return {
      bill: sanitizeBillForParticipant(billRow, payment.lead_college),
      items,
      verifyUrl: `${verifyBaseUrl.replace(/\/$/, '')}/${rawToken}`,
      idempotent: false
    };
  });
}

export function sanitizeBillForParticipant(billRow, collegeName = 'Kongu Engineering College') {
  if (!billRow) return null;
  return {
    publicBillNumber: billRow.bill_number,
    registrationCode: billRow.registration_id,
    eventId: billRow.event_id,
    eventTitle: billRow.event_title,
    participantName: billRow.participant_name,
    collegeName,
    memberCount: billRow.member_count,
    participationType: billRow.registration_category,
    paymentMethod: billRow.payment_method,
    maskedTransactionRef: billRow.masked_txn_ref,
    originalPaise: billRow.original_fee_paise,
    discountPaise: billRow.discount_paise,
    taxPaise: billRow.tax_paise,
    finalPaise: billRow.final_paid_paise,
    currency: billRow.currency,
    billStatus: billRow.bill_status,
    issuedAt: billRow.issued_at,
    templateVersion: billRow.template_version
  };
}

export function getBillForParticipant(db, { billNumber, registrationCode, email, verifyBaseUrl = 'https://ehoryzon.kongu.edu/verify', isPrivileged = false }) {
  if (!PUBLIC_BILL_REGEX.test(billNumber || '')) {
    const err = new Error('Invalid bill number format.');
    err.statusCode = 400;
    throw err;
  }

  const bill = db.prepare(`
    SELECT b.*, r.lead_email, r.lead_college
    FROM bills b
    JOIN registrations r ON r.id = b.registration_id
    WHERE b.bill_number = ?
  `).get(billNumber);

  if (!bill) {
    const err = new Error('Receipt not found.');
    err.statusCode = 404;
    throw err;
  }

  if (!isPrivileged) {
    const codeMatch = registrationCode && bill.registration_id.toUpperCase() === registrationCode.trim().toUpperCase();
    const emailMatch = email && bill.lead_email.toLowerCase() === email.trim().toLowerCase();
    if (!codeMatch && !emailMatch) {
      const err = new Error('Unauthorized: ownership verification required to view this receipt.');
      err.statusCode = 403;
      throw err;
    }
  }

  const items = db.prepare('SELECT * FROM bill_items WHERE bill_id = ?').all(bill.id);
  const payment = db.prepare('SELECT status FROM payments WHERE id = ?').get(bill.payment_id);
  const tokenRow = db.prepare(`
    SELECT encrypted_token FROM verification_tokens
    WHERE bill_id = ? AND is_active = 1 AND revoked_at IS NULL
    ORDER BY created_at DESC LIMIT 1
  `).get(bill.id);
  const rawToken = decryptVerificationToken(tokenRow?.encrypted_token);

  return {
    bill: sanitizeBillForParticipant(bill, bill.lead_college),
    paymentStatus: payment?.status || 'UNKNOWN',
    items,
    verifyUrl: rawToken ? `${verifyBaseUrl.replace(/\/$/, '')}/${rawToken}` : null
  };
}

export function verifyPublicToken(db, { token }) {
  if (!token || typeof token !== 'string' || token.length < 32) {
    return {
      authentic: false,
      status: 'INVALID_TOKEN',
      message: 'Verification token is malformed or missing.'
    };
  }

  const tokenHash = hashVerificationToken(token);
  const row = db.prepare(`
    SELECT vt.revoked_at, vt.is_active, b.bill_number, b.event_title, b.bill_status,
           b.issued_at, p.status AS payment_status
    FROM verification_tokens vt
    JOIN bills b ON b.id = vt.bill_id
    JOIN payments p ON p.id = b.payment_id
    WHERE vt.token_hash = ?
  `).get(tokenHash);

  if (!row) {
    return {
      authentic: false,
      status: 'INVALID_RECEIPT',
      message: 'No authentic receipt matches this verification token.'
    };
  }

  if (!row.is_active || row.revoked_at) {
    return {
      authentic: false,
      status: 'TOKEN_REVOKED',
      billNumber: row.bill_number,
      billStatus: row.bill_status,
      message: 'This verification token has been revoked.'
    };
  }

  const isAuthentic = row.bill_status === 'ISSUED' && row.payment_status === 'VERIFIED';

  return {
    authentic: isAuthentic,
    status: isAuthentic ? 'AUTHENTIC' : row.bill_status,
    billNumber: row.bill_number,
    eventTitle: row.event_title,
    billStatus: row.bill_status,
    paymentStatus: row.payment_status,
    issuedAt: row.issued_at
  };
}

export function decodeBillForAdmin(db, { billNumber, actorId, actorRole, reason, correlationId = crypto.randomUUID() }) {
  if (!PUBLIC_BILL_REGEX.test(billNumber || '')) {
    const err = new Error('Invalid public bill number format.');
    err.statusCode = 400;
    throw err;
  }

  const bill = db.prepare(`
    SELECT b.*, p.status AS payment_status, p.provider, p.reconciled_by, p.reconciled_at
    FROM bills b
    JOIN payments p ON p.id = b.payment_id
    WHERE b.bill_number = ?
  `).get(billNumber);

  if (!bill) {
    const err = new Error('Bill not found.');
    err.statusCode = 404;
    throw err;
  }

  const decoded = decodeSemanticId(bill.semantic_id);
  const auditHistory = db.prepare(`
    SELECT actor_id, actor_role, action, reason, created_at
    FROM audit_logs
    WHERE target_id = ? OR target_id = ?
    ORDER BY created_at DESC LIMIT 25
  `).all(bill.bill_number, bill.payment_id);

  writeAuditLog(db, {
    correlationId,
    actorId,
    actorRole,
    action: 'ADMIN_BILL_DECODE',
    targetType: 'BILL',
    targetId: bill.bill_number,
    reason: reason || 'Administrative inspection',
    metadata: { semanticId: bill.semantic_id }
  });

  return {
    publicBillNumber: bill.bill_number,
    semanticId: bill.semantic_id,
    decoded,
    registrationCode: bill.registration_id,
    eventId: bill.event_id,
    eventTitle: bill.event_title,
    participantName: bill.participant_name,
    billStatus: bill.bill_status,
    finalPaise: bill.final_paid_paise,
    issuedAt: bill.issued_at,
    payment: {
      paymentId: bill.payment_id,
      status: bill.payment_status,
      provider: bill.provider,
      maskedRef: bill.masked_txn_ref,
      approvedBy: bill.reconciled_by,
      approvedAt: bill.reconciled_at
    },
    auditHistory
  };
}

export function voidBill(db, { billNumber, actorId, actorRole, reason, correlationId = crypto.randomUUID() }) {
  if (!reason || reason.trim().length < 5) {
    const err = new Error('A clear reason (min 5 chars) is required to void a bill.');
    err.statusCode = 400;
    throw err;
  }

  return withTransaction(db, () => {
    const bill = db.prepare('SELECT * FROM bills WHERE bill_number = ?').get(billNumber);
    if (!bill) {
      const err = new Error('Bill not found.');
      err.statusCode = 404;
      throw err;
    }
    if (bill.bill_status === 'VOIDED') {
      const err = new Error('Bill is already voided.');
      err.statusCode = 409;
      throw err;
    }

    const now = new Date().toISOString();
    db.prepare(`UPDATE bills SET bill_status = 'VOIDED', void_reason = ? WHERE id = ?`).run(reason.trim(), bill.id);
    db.prepare(`UPDATE verification_tokens SET is_active = 0, revoked_at = ? WHERE bill_id = ? AND revoked_at IS NULL`).run(now, bill.id);
    db.prepare(`UPDATE registrations SET status = 'CANCELLED' WHERE id = ?`).run(bill.registration_id);

    writeAuditLog(db, {
      correlationId,
      actorId,
      actorRole,
      action: 'BILL_VOIDED',
      targetType: 'BILL',
      targetId: bill.bill_number,
      reason: reason.trim()
    });

    return {
      publicBillNumber: bill.bill_number,
      billStatus: 'VOIDED',
      voidedAt: now
    };
  });
}

export function getBillingAnalytics(db) {
  const billSummary = db.prepare(`
    SELECT
      COUNT(*) AS totalIssuedBills,
      COALESCE(SUM(CASE WHEN bill_status = 'ISSUED' THEN final_paid_paise ELSE 0 END), 0) AS activeVerifiedPaise
    FROM bills
  `).get();

  const pendingSummary = db.prepare(`
    SELECT COUNT(*) AS pendingCount, COALESCE(SUM(amount_paise), 0) AS pendingPaise
    FROM payments WHERE status IN ('CREATED', 'PENDING')
  `).get();

  const refundSummary = db.prepare(`
    SELECT COALESCE(SUM(amount_paise), 0) AS refundedPaise FROM refunds
  `).get();

  const byEvent = db.prepare(`
    SELECT event_id AS eventId, event_title AS eventTitle, COUNT(*) AS billCount,
           COALESCE(SUM(final_paid_paise), 0) AS revenuePaise
    FROM bills
    WHERE bill_status = 'ISSUED'
    GROUP BY event_id, event_title
    ORDER BY revenuePaise DESC
  `).all();

  const byMethod = db.prepare(`
    SELECT payment_method AS paymentMethod, COUNT(*) AS billCount,
           COALESCE(SUM(final_paid_paise), 0) AS revenuePaise
    FROM bills
    WHERE bill_status = 'ISSUED'
    GROUP BY payment_method
  `).all();

  return {
    totalIssuedBills: billSummary.totalIssuedBills,
    totalVerifiedRevenuePaise: billSummary.activeVerifiedPaise,
    pendingPaymentsCount: pendingSummary.pendingCount,
    pendingPaymentsPaise: pendingSummary.pendingPaise,
    refundedAmountPaise: refundSummary.refundedPaise,
    netCollectedPaise: Math.max(0, billSummary.activeVerifiedPaise - refundSummary.refundedPaise),
    byEvent,
    byMethod,
    eventCodesCatalog: Object.keys(EVENT_SEMANTIC_CODES).length
  };
}

export function listBills(db, { search = '', eventId = '', billStatus = '', paymentMethod = '', limit = 50 } = {}) {
  const conditions = [];
  const params = [];

  if (search) {
    conditions.push(`(b.bill_number LIKE ? OR b.registration_id LIKE ? OR b.participant_name LIKE ?)`);
    const q = `%${search.trim()}%`;
    params.push(q, q, q);
  }
  if (eventId) {
    conditions.push(`b.event_id = ?`);
    params.push(eventId);
  }
  if (billStatus) {
    conditions.push(`b.bill_status = ?`);
    params.push(billStatus);
  }
  if (paymentMethod) {
    conditions.push(`b.payment_method = ?`);
    params.push(paymentMethod);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 200);

  return db.prepare(`
    SELECT b.bill_number AS publicBillNumber, b.registration_id AS registrationCode,
           b.event_id AS eventId, b.event_title AS eventTitle, b.participant_name AS participantName,
           b.member_count AS memberCount, b.registration_category AS participationType,
           b.payment_method AS paymentMethod, b.masked_txn_ref AS maskedTransactionRef,
           b.final_paid_paise AS finalPaise, b.bill_status AS billStatus, b.issued_at AS issuedAt,
           p.id AS paymentId, p.status AS paymentStatus
    FROM bills b
    JOIN payments p ON p.id = b.payment_id
    ${whereClause}
    ORDER BY b.issued_at DESC
    LIMIT ?
  `).all(...params, safeLimit);
}
