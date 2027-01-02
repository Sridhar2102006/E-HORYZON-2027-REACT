import crypto from 'node:crypto';
import { withTransaction } from '../db/database.js';
import { writeAuditLog } from './audit.service.js';
import { issueBillForVerifiedPayment } from './billing.service.js';

export function verifyWebhookSignature({ rawBody, signature, secret }) {
  if (!rawBody || !signature || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const sigBuf = Buffer.from(String(signature), 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export function processGatewayWebhook(db, {
  provider,
  rawBody,
  signature,
  webhookSecret,
  correlationId = crypto.randomUUID(),
  verifyBaseUrl
}) {
  if (!verifyWebhookSignature({ rawBody, signature, secret: webhookSecret })) {
    const err = new Error('Invalid webhook signature.');
    err.statusCode = 401;
    throw err;
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    const err = new Error('Malformed webhook JSON payload.');
    err.statusCode = 400;
    throw err;
  }

  const { eventId: providerEventId, eventType, paymentId, orderId, amountPaise, currency = 'INR', providerRef } = payload;
  if (!providerEventId || !paymentId || !eventType) {
    const err = new Error('Missing required webhook fields (eventId, eventType, paymentId).');
    err.statusCode = 400;
    throw err;
  }

  const result = withTransaction(db, () => {
    const seen = db.prepare('SELECT id FROM webhook_events WHERE provider = ? AND provider_event_id = ?').get(provider, providerEventId);
    if (seen) {
      return { duplicate: true, paymentId };
    }

    const payment = db.prepare('SELECT * FROM payments WHERE id = ?').get(paymentId);
    if (!payment) {
      const err = new Error('Referenced payment not found.');
      err.statusCode = 404;
      throw err;
    }

    if (orderId && payment.order_id !== orderId) {
      const err = new Error('Order ownership mismatch.');
      err.statusCode = 409;
      throw err;
    }

    if (typeof amountPaise === 'number' && amountPaise !== payment.amount_paise) {
      const err = new Error('Webhook amount mismatch.');
      err.statusCode = 409;
      throw err;
    }

    if (currency !== payment.currency) {
      const err = new Error('Webhook currency mismatch.');
      err.statusCode = 409;
      throw err;
    }

    const now = new Date().toISOString();
    db.prepare(`
      INSERT INTO webhook_events (provider, provider_event_id, received_at)
      VALUES (?, ?, ?)
    `).run(provider, providerEventId, now);

    if (eventType === 'payment.captured') {
      if (payment.status === 'REFUNDED' || payment.status === 'VERIFIED') {
        return { duplicate: false, ignoredOutOfOrder: true, paymentId, status: payment.status };
      }

      if (providerRef) {
        const dupRef = db.prepare('SELECT id FROM payments WHERE provider_txn_ref = ? AND id != ?').get(providerRef, paymentId);
        if (dupRef) {
          const err = new Error('Duplicate provider transaction reference.');
          err.statusCode = 409;
          throw err;
        }
      }

      db.prepare(`
        UPDATE payments
        SET status = 'VERIFIED', provider_txn_ref = COALESCE(?, provider_txn_ref),
            reconciled_by = ?, reconciled_at = ?, updated_at = ?
        WHERE id = ?
      `).run(providerRef || null, `WEBHOOK:${provider}`, now, now, paymentId);

      writeAuditLog(db, {
        correlationId,
        actorId: `WEBHOOK:${provider}`,
        actorRole: 'GATEWAY',
        action: 'PAYMENT_VERIFIED_WEBHOOK',
        targetType: 'PAYMENT',
        targetId: paymentId,
        metadata: { providerEventId, amountPaise: payment.amount_paise }
      });

      return { duplicate: false, shouldIssueBill: true, paymentId, status: 'VERIFIED' };
    }

    if (eventType === 'payment.failed') {
      if (payment.status === 'PENDING' || payment.status === 'CREATED') {
        db.prepare(`UPDATE payments SET status = 'FAILED', updated_at = ? WHERE id = ?`).run(now, paymentId);
        writeAuditLog(db, {
          correlationId,
          actorId: `WEBHOOK:${provider}`,
          actorRole: 'GATEWAY',
          action: 'PAYMENT_FAILED_WEBHOOK',
          targetType: 'PAYMENT',
          targetId: paymentId
        });
      }
      return { duplicate: false, shouldIssueBill: false, paymentId, status: 'FAILED' };
    }

    return { duplicate: false, shouldIssueBill: false, paymentId, status: payment.status };
  });

  if (result.shouldIssueBill) {
    const issued = issueBillForVerifiedPayment(db, {
      paymentId: result.paymentId,
      actorId: `WEBHOOK:${provider}`,
      actorRole: 'GATEWAY',
      correlationId,
      verifyBaseUrl
    });
    return { ...result, issued };
  }

  return result;
}

export function reconcileManualPayment(db, {
  paymentId,
  providerRef,
  paymentMethod,
  evidenceRef,
  reason,
  actorId,
  actorRole,
  correlationId = crypto.randomUUID(),
  verifyBaseUrl
}) {
  if (!providerRef || String(providerRef).trim().length < 4) {
    const err = new Error('A valid bank UTR, cash receipt ref, or approval code is required.');
    err.statusCode = 400;
    throw err;
  }
  if (!reason || String(reason).trim().length < 5) {
    const err = new Error('A reconciliation reason (min 5 chars) is required.');
    err.statusCode = 400;
    throw err;
  }

  const trimmedRef = String(providerRef).trim();
  const normalizedMethod = paymentMethod === 'STATIC_UPI' ? 'STATIC_UPI_RECONCILED' : paymentMethod;

  withTransaction(db, () => {
    const payment = db.prepare('SELECT * FROM payments WHERE id = ?').get(paymentId);
    if (!payment) {
      const err = new Error('Payment not found.');
      err.statusCode = 404;
      throw err;
    }

    if (payment.status === 'REFUNDED' || payment.status === 'DISPUTED') {
      const err = new Error(`Cannot reconcile payment in ${payment.status} state.`);
      err.statusCode = 409;
      throw err;
    }

    const dupRef = db.prepare('SELECT id FROM payments WHERE provider_txn_ref = ? AND id != ?').get(trimmedRef, paymentId);
    if (dupRef) {
      const err = new Error('Duplicate transaction reference: already used by another payment.');
      err.statusCode = 409;
      throw err;
    }

    const now = new Date().toISOString();
    if (payment.status !== 'VERIFIED') {
      db.prepare(`
        UPDATE payments
        SET status = 'VERIFIED',
            payment_method = COALESCE(?, payment_method),
            provider_txn_ref = ?,
            evidence_ref = ?,
            reconciled_by = ?,
            reconciled_at = ?,
            updated_at = ?
        WHERE id = ?
      `).run(normalizedMethod || null, trimmedRef, evidenceRef || null, actorId, now, now, paymentId);

      writeAuditLog(db, {
        correlationId,
        actorId,
        actorRole,
        action: 'PAYMENT_RECONCILED_MANUAL',
        targetType: 'PAYMENT',
        targetId: paymentId,
        reason: reason.trim(),
        metadata: { evidenceRef: evidenceRef || null }
      });
    }
  });

  return issueBillForVerifiedPayment(db, {
    paymentId,
    actorId,
    actorRole,
    correlationId,
    verifyBaseUrl
  });
}

export function recordRefund(db, {
  paymentId,
  refundAmountPaise,
  reason,
  actorId,
  actorRole,
  correlationId = crypto.randomUUID()
}) {
  if (!reason || String(reason).trim().length < 5) {
    const err = new Error('Refund reason (min 5 chars) is required.');
    err.statusCode = 400;
    throw err;
  }

  return withTransaction(db, () => {
    const payment = db.prepare('SELECT * FROM payments WHERE id = ?').get(paymentId);
    if (!payment) {
      const err = new Error('Payment not found.');
      err.statusCode = 404;
      throw err;
    }
    if (payment.status !== 'VERIFIED' && payment.status !== 'PARTIALLY_REFUNDED') {
      const err = new Error(`Cannot refund payment in ${payment.status} state.`);
      err.statusCode = 409;
      throw err;
    }

    const existingRefunds = db.prepare('SELECT COALESCE(SUM(amount_paise), 0) AS total FROM refunds WHERE payment_id = ?').get(paymentId);
    const amount = Number(refundAmountPaise || payment.amount_paise);
    if (!Number.isInteger(amount) || amount <= 0 || existingRefunds.total + amount > payment.amount_paise) {
      const err = new Error('Invalid refund amount: exceeds remaining paid balance.');
      err.statusCode = 400;
      throw err;
    }

    const bill = db.prepare('SELECT * FROM bills WHERE payment_id = ?').get(paymentId);
    if (!bill) {
      const err = new Error('No issued bill found for this payment.');
      err.statusCode = 404;
      throw err;
    }

    const now = new Date().toISOString();
    const isFullRefund = existingRefunds.total + amount === payment.amount_paise;
    const nextStatus = isFullRefund ? 'REFUNDED' : 'PARTIALLY_REFUNDED';

    db.prepare(`
      INSERT INTO refunds (id, payment_id, bill_id, amount_paise, is_partial, reason, recorded_by, recorded_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(crypto.randomUUID(), paymentId, bill.id, amount, isFullRefund ? 0 : 1, reason.trim(), actorId, now);

    db.prepare(`UPDATE payments SET status = ?, updated_at = ? WHERE id = ?`).run(nextStatus, now, paymentId);
    db.prepare(`UPDATE bills SET bill_status = ? WHERE id = ?`).run(nextStatus, bill.id);
    if (isFullRefund) {
      db.prepare(`UPDATE verification_tokens SET is_active = 0, revoked_at = ? WHERE bill_id = ? AND revoked_at IS NULL`).run(now, bill.id);
      db.prepare(`UPDATE registrations SET status = 'REFUNDED' WHERE id = ?`).run(payment.registration_id);
    }

    writeAuditLog(db, {
      correlationId,
      actorId,
      actorRole,
      action: 'PAYMENT_REFUNDED',
      targetType: 'PAYMENT',
      targetId: paymentId,
      reason: reason.trim(),
      metadata: { amountPaise: amount, nextStatus }
    });

    return {
      paymentId,
      refundedPaise: amount,
      totalRefundedPaise: existingRefunds.total + amount,
      status: nextStatus,
      billNumber: bill.bill_number
    };
  });
}

export function getPaymentStatus(db, paymentId) {
  const payment = db.prepare(`
    SELECT p.id, p.status, p.amount_paise, p.currency, p.payment_method,
           r.id AS registration_code, b.bill_number AS public_bill_number
    FROM payments p
    JOIN registrations r ON r.id = p.registration_id
    LEFT JOIN bills b ON b.payment_id = p.id
    WHERE p.id = ?
  `).get(paymentId);

  if (!payment) {
    const err = new Error('Payment not found.');
    err.statusCode = 404;
    throw err;
  }

  return {
    paymentId: payment.id,
    status: payment.status,
    amountPaise: payment.amount_paise,
    currency: payment.currency,
    paymentMethod: payment.payment_method,
    registrationCode: payment.registration_code,
    publicBillNumber: payment.public_bill_number || null
  };
}
