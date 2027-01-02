import crypto from 'node:crypto';
import { PUBLIC_BILL_REGEX, hashVerificationToken } from '../config/semanticCodes.js';
import { withTransaction } from '../db/database.js';
import { writeAuditLog } from './audit.service.js';

export function lookupReceiptForCoordinator(db, { billNumber = '', token = '', expectedEventId = '' }) {
  let bill = null;

  if (token) {
    const tokenHash = hashVerificationToken(token.trim());
    const tokenRow = db.prepare(`
      SELECT vt.revoked_at, vt.is_active, b.*
      FROM verification_tokens vt
      JOIN bills b ON b.id = vt.bill_id
      WHERE vt.token_hash = ?
    `).get(tokenHash);

    if (!tokenRow) {
      return {
        verificationState: 'INVALID RECEIPT',
        eligible: false,
        message: 'No receipt matches this QR token.'
      };
    }
    if (!tokenRow.is_active || tokenRow.revoked_at) {
      return {
        verificationState: tokenRow.bill_status === 'REFUNDED' ? 'PAYMENT REFUNDED' : 'RECEIPT VOIDED',
        eligible: false,
        billNumber: tokenRow.bill_number,
        message: 'Verification token was revoked.'
      };
    }
    bill = tokenRow;
  } else {
    const cleanBill = String(billNumber || '').trim().toUpperCase();
    if (!PUBLIC_BILL_REGEX.test(cleanBill)) {
      return {
        verificationState: 'INVALID RECEIPT',
        eligible: false,
        message: 'Invalid bill number format.'
      };
    }
    bill = db.prepare('SELECT * FROM bills WHERE bill_number = ?').get(cleanBill);
    if (!bill) {
      return {
        verificationState: 'INVALID RECEIPT',
        eligible: false,
        message: 'Receipt not found.'
      };
    }
  }

  const payment = db.prepare('SELECT status FROM payments WHERE id = ?').get(bill.payment_id);
  const reg = db.prepare('SELECT lead_college, lead_department FROM registrations WHERE id = ?').get(bill.registration_id);
  const members = db.prepare(`
    SELECT tm.id, tm.member_index, tm.full_name, tm.roll_number,
           ci.id AS check_in_id, ci.checked_in_at, ci.coordinator_id
    FROM team_members tm
    LEFT JOIN check_ins ci ON ci.member_id = tm.id AND ci.event_id = ? AND ci.session_key = 'main'
    WHERE tm.registration_id = ?
    ORDER BY tm.member_index ASC
  `).all(bill.event_id, bill.registration_id);

  if (expectedEventId && bill.event_id !== expectedEventId) {
    return {
      verificationState: 'WRONG EVENT',
      eligible: false,
      billNumber: bill.bill_number,
      eventId: bill.event_id,
      eventTitle: bill.event_title,
      message: `Receipt belongs to ${bill.event_title}, not ${expectedEventId}.`
    };
  }

  if (bill.bill_status === 'VOIDED') {
    return {
      verificationState: 'RECEIPT VOIDED',
      eligible: false,
      billNumber: bill.bill_number,
      eventTitle: bill.event_title,
      message: 'This receipt has been voided.'
    };
  }

  if (bill.bill_status === 'REFUNDED' || payment?.status === 'REFUNDED') {
    return {
      verificationState: 'PAYMENT REFUNDED',
      eligible: false,
      billNumber: bill.bill_number,
      eventTitle: bill.event_title,
      message: 'Payment for this receipt has been refunded.'
    };
  }

  if (payment?.status !== 'VERIFIED') {
    return {
      verificationState: 'PAYMENT PENDING',
      eligible: false,
      billNumber: bill.bill_number,
      eventTitle: bill.event_title,
      message: `Payment status is ${payment?.status || 'UNKNOWN'}.`
    };
  }

  const allCheckedIn = members.length > 0 && members.every((m) => Boolean(m.check_in_id));

  return {
    verificationState: allCheckedIn ? 'ALREADY CHECKED IN' : 'AUTHENTIC — ELIGIBLE',
    eligible: !allCheckedIn,
    billNumber: bill.bill_number,
    registrationCode: bill.registration_id,
    eventId: bill.event_id,
    eventTitle: bill.event_title,
    participantName: bill.participant_name,
    collegeName: reg?.lead_college || 'Kongu Engineering College',
    participationType: bill.registration_category,
    memberCount: bill.member_count,
    members: members.map((m) => ({
      teamMemberId: m.id,
      memberIndex: m.member_index,
      name: m.full_name,
      college: reg?.lead_college || '',
      department: reg?.lead_department || '',
      checkedIn: Boolean(m.check_in_id),
      checkedInAt: m.checked_in_at || null
    }))
  };
}

export function performCheckIn(db, {
  billNumber,
  eventId,
  teamMemberId,
  identityConfirmed = false,
  actorId,
  actorRole,
  assignedEvents = [],
  correlationId = crypto.randomUUID()
}) {
  if (!identityConfirmed) {
    const err = new Error('Coordinator must confirm participant physical ID before check-in.');
    err.statusCode = 400;
    throw err;
  }

  if (actorRole === 'EVENT_COORDINATOR' && Array.isArray(assignedEvents) && assignedEvents.length > 0 && !assignedEvents.includes('*') && !assignedEvents.includes(eventId)) {
    const err = new Error(`Forbidden: coordinator is not assigned to event ${eventId}.`);
    err.statusCode = 403;
    throw err;
  }

  return withTransaction(db, () => {
    const bill = db.prepare('SELECT * FROM bills WHERE bill_number = ?').get(billNumber);
    if (!bill) {
      const err = new Error('INVALID RECEIPT: Bill not found.');
      err.statusCode = 404;
      throw err;
    }

    if (bill.event_id !== eventId) {
      const err = new Error(`WRONG EVENT: Receipt is for ${bill.event_title}.`);
      err.statusCode = 409;
      throw err;
    }

    const payment = db.prepare('SELECT status FROM payments WHERE id = ?').get(bill.payment_id);
    if (bill.bill_status === 'VOIDED') {
      const err = new Error('RECEIPT VOIDED: Check-in rejected.');
      err.statusCode = 409;
      throw err;
    }
    if (bill.bill_status === 'REFUNDED' || payment?.status === 'REFUNDED') {
      const err = new Error('PAYMENT REFUNDED: Check-in rejected.');
      err.statusCode = 409;
      throw err;
    }
    if (payment?.status !== 'VERIFIED') {
      const err = new Error('PAYMENT PENDING: Check-in rejected.');
      err.statusCode = 409;
      throw err;
    }

    const member = db.prepare('SELECT * FROM team_members WHERE id = ? AND registration_id = ?').get(teamMemberId, bill.registration_id);
    if (!member) {
      const err = new Error('Participant member not found on this registration.');
      err.statusCode = 404;
      throw err;
    }

    const existing = db.prepare(`SELECT * FROM check_ins WHERE member_id = ? AND event_id = ? AND session_key = 'main'`).get(teamMemberId, eventId);
    if (existing) {
      const err = new Error(`ALREADY CHECKED IN: ${member.full_name} was checked in at ${existing.checked_in_at}.`);
      err.statusCode = 409;
      throw err;
    }

    const now = new Date().toISOString();
    const checkInId = crypto.randomUUID();

    db.prepare(`
      INSERT INTO check_ins (id, bill_id, registration_id, member_id, event_id, session_key, coordinator_id, checked_in_at)
      VALUES (?, ?, ?, ?, ?, 'main', ?, ?)
    `).run(checkInId, bill.id, bill.registration_id, teamMemberId, eventId, actorId, now);

    writeAuditLog(db, {
      correlationId,
      actorId,
      actorRole,
      action: 'COORDINATOR_CHECK_IN',
      targetType: 'CHECK_IN',
      targetId: `${bill.bill_number}:${member.member_index}`,
      metadata: { eventId, memberName: member.full_name }
    });

    return {
      checkInId,
      status: 'CHECKED_IN',
      billNumber: bill.bill_number,
      eventId,
      teamMemberId,
      memberName: member.full_name,
      checkedInAt: now
    };
  });
}
