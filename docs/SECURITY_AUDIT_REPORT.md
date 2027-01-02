# E-HORYZON 2K27 — Billing Security Audit & Test Execution Report

## Security Controls Implemented & Verified
1. **Unpredictable Public Bill Numbers**: 60-bit CSPRNG (`EH27-XXXX-XXXX-XXXX`) with 32-character unambiguous alphabet; 10,000 generated IDs verified unique in automated tests.
2. **Webhook Integrity & Replay Protection**: HMAC-SHA256 verification via `crypto.timingSafeEqual` and `UNIQUE(provider, provider_event_id)` in `webhook_events`.
3. **Idempotent Bill Issuance**: `UNIQUE(payment_id)` on `bills` inside `BEGIN IMMEDIATE` transactions; 100 concurrent issuance attempts verified to produce exactly 1 bill.
4. **No Screenshot-Only Receipts**: Checkout creates `PENDING` payments; bills are issued exclusively after signed webhook capture or finance-admin reconciliation.
5. **Least-Privilege RBAC & IDOR Protection**:
   - Unauthenticated admin/coordinator calls fail with `401`.
   - Coordinators attempting admin decode fail with `403`.
   - Participant bill retrieval without matching `registrationCode` or `email` fails with `403`.
   - Public `/api/verify/:token` omits `semantic_id`, participant email, and internal IDs.
6. **Atomic Anti-Proxy Check-In**: Simultaneous check-in race test verified only 1 succeeds and the second returns `409 Conflict`.
7. **Refund & Void Token Revocation**: Full refunds and bill voids immediately revoke active QR tokens (`is_active = 0`, `revoked_at` set).

## Automated Test & Benchmark Results
Executed `node --test tests/billing.test.js`, `node tests/routes.smoke.test.js`, and `npm run build`:
- `tests/billing.test.js`: **4 / 4 passed**
  - 10,000 CSPRNG bill IDs + semantic round-trip: **PASS**
  - Authoritative server fee & bounds enforcement: **PASS**
  - End-to-end webhook, 100 concurrent issuances, PDF `%PDF-1.4`, RBAC, admin decode, simultaneous check-in race, wrong-event check, and refund token revocation: **PASS**
  - Synthetic load benchmark: **1,000 registrations in 139.7 ms** | **100 concurrent verifications in 103.6 ms**
- `tests/routes.smoke.test.js`: **PASS** (18 events, 19 schedule items)
- `npm run build`: **PASS** (`vite build` succeeded in 3.09s)

## Known Limitations & External Dependencies
- Camera-based QR scanning on mobile relies on manual bill/token input fallback unless a browser `BarcodeDetector` / camera stream permission is enabled in a live HTTPS context.
- Live payment gateway activation requires configuring production merchant keys (`GATEWAY_WEBHOOK_SECRET`) and HTTPS hosting; `preview` mode remains active by default when `VITE_API_BASE_URL` is unset.
