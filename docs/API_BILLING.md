# E-HORYZON 2K27 — Billing & Verification API Reference

## Public & Participant Endpoints
- `GET /api/health` — Service liveness check.
- `POST /api/auth/login` — Staff authentication (`email`, `password`) returning a signed HMAC-SHA256 bearer token.
- `POST /api/registrations/checkout` — Validates event rules and team bounds, computes authoritative server fee in paise, and creates `registrations`, `team_members`, `orders`, and `payments`.
- `POST /api/payments/webhook/:provider` — Verifies `X-Webhook-Signature` (HMAC-SHA256), deduplicates `webhook_events`, marks payment `VERIFIED`, and issues the bill atomically.
- `GET /api/payments/:id/status` — Returns payment status and issued `publicBillNumber` (once verified).
- `GET /api/bills/:billNumber?registrationCode=...&email=...` — Returns sanitized receipt data after ownership verification (or privileged staff token).
- `GET /api/bills/:billNumber/pdf?registrationCode=...&email=...` — Streams server-generated `%PDF-1.4` receipt.
- `GET /api/verify/:token` — Rate-limited public QR authenticity check returning only `{ authentic, status, billNumber, eventTitle, billStatus, paymentStatus, issuedAt }`.

## Administrator Endpoints (`SUPER_ADMIN`, `FINANCE_ADMIN`)
- `GET /api/admin/billing/analytics` — Verified revenue, net collected, issued count, pending payments, refunds, and breakdowns by event and payment method.
- `GET /api/admin/bills` — Filtered bill registry (`search`, `eventId`, `billStatus`, `paymentMethod`, `limit`).
- `POST /api/admin/bills/decode` — Backend-authorized semantic ID decoder; writes `ADMIN_BILL_DECODE` to `audit_logs`.
- `POST /api/admin/payments/reconcile` — Manual UPI/cash reconciliation with duplicate `provider_txn_ref` prevention and atomic bill issuance.
- `POST /api/admin/bills/:billNumber/void` — Voids a bill and revokes active verification tokens (requires `reason`).
- `POST /api/admin/payments/:paymentId/refund` — Records full or partial refund, syncs bill status, and revokes QR token on full refund.

## Coordinator Endpoints (`EVENT_COORDINATOR`, `FINANCE_ADMIN`, `SUPER_ADMIN`)
- `GET /api/coordinator/lookup?billNumber=...&token=...&eventId=...` — Returns verification state (`AUTHENTIC — ELIGIBLE`, `ALREADY CHECKED IN`, `WRONG EVENT`, `PAYMENT PENDING`, `PAYMENT REFUNDED`, `RECEIPT VOIDED`, `INVALID RECEIPT`) and per-member attendance state.
- `POST /api/coordinator/check-in` — Atomically records per-member attendance after `identityConfirmed: true`.
