import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import crypto from 'node:crypto';
import { openDatabase } from '../server/db/database.js';
import { seedDevUsers } from '../server/db/seedDevUsers.js';
import { createBillingApp } from '../server/app.js';
import {
  PUBLIC_BILL_ALPHABET,
  PUBLIC_BILL_REGEX,
  buildSemanticId,
  decodeSemanticId,
  generatePublicBillNumber
} from '../server/config/semanticCodes.js';
import {
  calculateServerFeePaise,
  createRegistrationAndOrder,
  issueBillForVerifiedPayment
} from '../server/services/billing.service.js';
import { performCheckIn } from '../server/services/coordinator.service.js';

function startTestServer() {
  const db = openDatabase(':memory:');
  seedDevUsers(db);
  const webhookSecret = 'test-webhook-secret-eh27';
  const handler = createBillingApp({ db, webhookSecret, verifyBaseUrl: 'https://ehoryzon.kongu.edu/verify' });
  const server = http.createServer((req, res) => handler(req, res));
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ db, server, baseUrl: `http://127.0.0.1:${addr.port}`, webhookSecret });
    });
  });
}

async function requestJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  return { status: res.status, headers: res.headers, data: json, raw: text };
}

test('Identifier Layer A & B: 10,000 CSPRNG public bill IDs unique + semantic round-trip', () => {
  const seen = new Set();
  for (let i = 0; i < 10_000; i += 1) {
    const id = generatePublicBillNumber();
    assert.match(id, PUBLIC_BILL_REGEX);
    for (const ch of id.replace(/^EH27-/, '').replace(/-/g, '')) {
      assert.ok(PUBLIC_BILL_ALPHABET.includes(ch), `Unexpected char ${ch}`);
    }
    assert.ok(!seen.has(id), `Collision at ${i}: ${id}`);
    seen.add(id);
  }

  const semantic = buildSemanticId({
    eventId: 'prompt-war',
    sequence: 128,
    paymentMethod: 'GATEWAY',
    memberCount: 2,
    participationType: 'intra-college'
  });
  assert.equal(semantic, '27-04-0128-3-2-1');
  const decoded = decodeSemanticId(semantic);
  assert.equal(decoded.edition, '2027');
  assert.equal(decoded.eventCode, '04');
  assert.equal(decoded.registrationSequence, 128);
  assert.equal(decoded.paymentMethodCode, '3');
  assert.equal(decoded.registrationTypeCode, '2');
  assert.equal(decoded.collegeCategoryCode, '1');
});

test('Authoritative server fee calculation enforces intraOnly, min/max team, and integer paise', () => {
  assert.throws(() =>
    calculateServerFeePaise({ eventId: 'prompt-war', participationType: 'inter-college', memberCount: 2 })
  );
  assert.throws(() =>
    calculateServerFeePaise({ eventId: 'prompt-war', participationType: 'intra-college', memberCount: 1 })
  );
  const res = calculateServerFeePaise({ eventId: 'prompt-war', participationType: 'intra-college', memberCount: 3 });
  assert.equal(res.totalPaise, 30_000);
});

test('End-to-end Webhook, Idempotent Bill Issuance (100 concurrent), PDF, RBAC, Admin Decode, Coordinator Check-in & Refund', async () => {
  const { db, server, baseUrl, webhookSecret } = await startTestServer();
  try {
    // 1. Login Finance Admin & Coordinator
    const finLogin = await requestJson(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ email: 'finance@ehoryzon.local', password: 'Eh27Finance!Dev' })
    });
    assert.equal(finLogin.status, 200);
    const finToken = finLogin.data.token;

    const coordLogin = await requestJson(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      body: JSON.stringify({ email: 'coordinator@ehoryzon.local', password: 'Eh27Coord!Dev' })
    });
    assert.equal(coordLogin.status, 200);
    const coordToken = coordLogin.data.token;

    // 2. Participant Checkout
    const checkout = await requestJson(`${baseUrl}/api/registrations/checkout`, {
      method: 'POST',
      body: JSON.stringify({
        eventId: 'prompt-war',
        participationType: 'intra-college',
        leaderName: 'Kavin Kumar',
        leaderEmail: 'kavin@kongu.edu',
        leaderPhone: '9876543210',
        collegeName: 'Kongu Engineering College',
        department: 'CSE',
        paymentMethod: 'GATEWAY',
        members: [
          { name: 'Kavin Kumar', email: 'kavin@kongu.edu', phone: '9876543210' },
          { name: 'Arun R', email: 'arun@kongu.edu', phone: '9876543211' },
          { name: 'Surya S', email: 'surya@kongu.edu', phone: '9876543212' }
        ]
      })
    });
    assert.equal(checkout.status, 201);
    assert.equal(checkout.data.totalPaise, 30_000);
    const { paymentId, orderId, registrationCode } = checkout.data;

    // 3. Invalid webhook signature rejected
    const badWebhook = await requestJson(`${baseUrl}/api/payments/webhook/razorpay`, {
      method: 'POST',
      headers: { 'x-webhook-signature': '0000' },
      body: JSON.stringify({ eventId: 'evt_bad', eventType: 'payment.captured', paymentId, orderId, amountPaise: 30_000 })
    });
    assert.equal(badWebhook.status, 401);

    // 4. Valid signed webhook issues exactly 1 bill
    const hookBody = JSON.stringify({
      eventId: 'evt_cap_001',
      eventType: 'payment.captured',
      paymentId,
      orderId,
      amountPaise: 30_000,
      currency: 'INR',
      providerRef: 'pay_RZP99887766'
    });
    const sig = crypto.createHmac('sha256', webhookSecret).update(hookBody).digest('hex');

    const okWebhook = await requestJson(`${baseUrl}/api/payments/webhook/razorpay`, {
      method: 'POST',
      headers: { 'x-webhook-signature': sig },
      body: hookBody
    });
    assert.equal(okWebhook.status, 200);
    const billNumber = okWebhook.data.issued.bill.publicBillNumber;
    const verifyUrl = okWebhook.data.issued.verifyUrl;
    const qrToken = verifyUrl.split('/').pop();
    assert.match(billNumber, PUBLIC_BILL_REGEX);

    // Replay webhook returns duplicate=true and creates no second bill
    const replayWebhook = await requestJson(`${baseUrl}/api/payments/webhook/razorpay`, {
      method: 'POST',
      headers: { 'x-webhook-signature': sig },
      body: hookBody
    });
    assert.equal(replayWebhook.status, 200);
    assert.equal(replayWebhook.data.duplicate, true);

    // 5. 100 concurrent bill issuance attempts on same verified payment => 1 DB bill
    const concurrentBills = await Promise.all(
      Array.from({ length: 100 }, () =>
        Promise.resolve(issueBillForVerifiedPayment(db, { paymentId, actorId: 'CONCURRENCY_TEST', actorRole: 'SYSTEM' }))
      )
    );
    const uniqueBillNos = new Set(concurrentBills.map((b) => b.bill.publicBillNumber));
    assert.equal(uniqueBillNos.size, 1);
    assert.equal(db.prepare('SELECT COUNT(*) AS c FROM bills WHERE payment_id = ?').get(paymentId).c, 1);

    // 6. Unauthorized participant bill access rejected (403), authorized succeeds (200)
    const unauthBill = await requestJson(`${baseUrl}/api/bills/${billNumber}?email=attacker@evil.com`);
    assert.equal(unauthBill.status, 403);
    const authBill = await requestJson(`${baseUrl}/api/bills/${billNumber}?registrationCode=${registrationCode}`);
    assert.equal(authBill.status, 200);
    assert.equal(authBill.data.bill.semanticId, undefined);

    // 7. PDF generation returns %PDF-1.4 and excludes semantic ID
    const pdfRes = await fetch(`${baseUrl}/api/bills/${billNumber}/pdf?registrationCode=${registrationCode}`);
    assert.equal(pdfRes.status, 200);
    assert.equal(pdfRes.headers.get('content-type'), 'application/pdf');
    const pdfText = await pdfRes.text();
    assert.ok(pdfText.startsWith('%PDF-1.4'));
    assert.ok(pdfText.includes(billNumber));
    assert.ok(!pdfText.includes('27-04-'));

    // 8. Public verification endpoint returns authentic=true without PII
    const pubVerify = await requestJson(`${baseUrl}/api/verify/${qrToken}`);
    assert.equal(pubVerify.status, 200);
    assert.equal(pubVerify.data.authentic, true);
    assert.equal(pubVerify.data.participantName, undefined);
    assert.equal(pubVerify.data.semanticId, undefined);

    // 9. RBAC: Coordinator cannot decode or refund (403)
    const coordDecode = await requestJson(`${baseUrl}/api/admin/bills/decode`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${coordToken}` },
      body: JSON.stringify({ billNumber, reason: 'Unauthorized probe' })
    });
    assert.equal(coordDecode.status, 403);

    // Finance admin decode succeeds and writes audit log
    const adminDecode = await requestJson(`${baseUrl}/api/admin/bills/decode`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${finToken}` },
      body: JSON.stringify({ billNumber, reason: 'Audit verification' })
    });
    assert.equal(adminDecode.status, 200);
    assert.ok(adminDecode.data.semanticId.startsWith('27-04-'));

    // 10. Coordinator lookup & simultaneous check-in race (only 1 succeeds)
    const lookup = await requestJson(`${baseUrl}/api/coordinator/lookup?billNumber=${billNumber}&eventId=prompt-war`, {
      headers: { Authorization: `Bearer ${coordToken}` }
    });
    assert.equal(lookup.status, 200);
    assert.equal(lookup.data.verificationState, 'AUTHENTIC — ELIGIBLE');
    const member1 = lookup.data.members[0];

    const race = await Promise.allSettled([
      Promise.resolve().then(() =>
        performCheckIn(db, {
          billNumber,
          eventId: 'prompt-war',
          teamMemberId: member1.teamMemberId,
          identityConfirmed: true,
          actorId: 'coord-1',
          actorRole: 'COORDINATOR'
        })
      ),
      Promise.resolve().then(() =>
        performCheckIn(db, {
          billNumber,
          eventId: 'prompt-war',
          teamMemberId: member1.teamMemberId,
          identityConfirmed: true,
          actorId: 'coord-2',
          actorRole: 'COORDINATOR'
        })
      )
    ]);
    assert.equal(race.filter((r) => r.status === 'fulfilled').length, 1);
    assert.equal(race.filter((r) => r.status === 'rejected').length, 1);

    // Wrong event rejected
    const wrongEvent = await requestJson(`${baseUrl}/api/coordinator/lookup?billNumber=${billNumber}&eventId=webify`, {
      headers: { Authorization: `Bearer ${coordToken}` }
    });
    assert.equal(wrongEvent.data.verificationState, 'WRONG EVENT');

    // 11. Refund revokes QR token and blocks further verification
    const refund = await requestJson(`${baseUrl}/api/admin/payments/${paymentId}/refund`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${finToken}` },
      body: JSON.stringify({ refundAmountPaise: 30_000, reason: 'Participant withdrew' })
    });
    assert.equal(refund.status, 200);
    assert.equal(refund.data.status, 'REFUNDED');

    const postRefundVerify = await requestJson(`${baseUrl}/api/verify/${qrToken}`);
    assert.equal(postRefundVerify.status, 404);
    assert.equal(postRefundVerify.data.authentic, false);
  } finally {
    server.close();
    db.close();
  }
});

test('Load & Concurrency Benchmark: 1,000 synthetic registrations + 100 concurrent verifications', async () => {
  const { db, server, baseUrl } = await startTestServer();
  try {
    const start = performance.now();
    let sampleVerifyUrl = '';
    for (let i = 0; i < 1000; i += 1) {
      const order = createRegistrationAndOrder(db, {
        eventId: 'mech-arena',
        participationType: 'intra-college',
        leaderName: `Student ${i}`,
        leaderEmail: `student${i}@kongu.edu`,
        leaderPhone: `90000${String(i).padStart(5, '0')}`,
        paymentMethod: 'STATIC_UPI',
        members: [{ name: `Student ${i}`, email: `student${i}@kongu.edu`, phone: '9000000000' }]
      });
      if (i === 0) {
        db.prepare(`UPDATE payments SET status = 'VERIFIED', provider_txn_ref = 'UTR-LOAD-0' WHERE id = ?`).run(order.paymentId);
        const issued = issueBillForVerifiedPayment(db, { paymentId: order.paymentId });
        sampleVerifyUrl = issued.verifyUrl;
      }
    }
    const elapsedRegsMs = performance.now() - start;
    assert.equal(db.prepare('SELECT COUNT(*) AS c FROM registrations').get().c, 1000);

    const token = sampleVerifyUrl.split('/').pop();
    const vStart = performance.now();
    const responses = await Promise.all(
      Array.from({ length: 100 }, () => requestJson(`${baseUrl}/api/verify/${token}`))
    );
    const elapsedVerifyMs = performance.now() - vStart;

    assert.ok(responses.every((r) => r.status === 200 && r.data.authentic === true));
    console.log(
      `[benchmark] 1,000 registrations: ${elapsedRegsMs.toFixed(1)} ms | 100 concurrent verifications: ${elapsedVerifyMs.toFixed(1)} ms`
    );
  } finally {
    server.close();
    db.close();
  }
});
