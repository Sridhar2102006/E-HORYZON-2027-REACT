# E-HORYZON 2K27 — Secure Digital Billing & Anti-Fraud Verification Architecture

## Overview
The E-HORYZON 2K27 Billing Engine is an integrated transactional subsystem built on Node.js (`v26+`), SQLite (`node:sqlite` in WAL mode with `BEGIN IMMEDIATE` transactions), and a PostgreSQL-compatible migration (`server/migrations/001_initial_billing_schema.sql`).

## Three-Layer Identifier Architecture
1. **Layer A — Internal Semantic Identifier (`semantic_id`)**
   - Format: `EE-CC-SSSS-M-R-K` (e.g., `27-04-0128-3-2-1`)
   - Edition (`27`), Event Code (`01`–`18` from `server/config/semanticCodes.js`), Registration Sequence (`0128`), Payment Method (`1`–`5`), Registration Type (`1` Individual / `2` Team), College Category (`1` Intra / `2` Inter).
   - Stored on the immutable `bills` record and exposed **only** to `SUPER_ADMIN` and `FINANCE_ADMIN` via `POST /api/admin/bills/decode` (audit-logged).
2. **Layer B — Public Bill Identifier (`bill_number`)**
   - Format: `EH27-XXXX-XXXX-XXXX` using `crypto.randomInt` over a 32-character unambiguous alphabet (`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`) providing 60 bits of entropy.
   - Enforced `UNIQUE` at database level with bounded collision retries.
3. **Layer C — Cryptographic QR Verification Token**
   - 256-bit random token (`crypto.randomBytes(32)`).
   - Stored as SHA-256 `token_hash` for verification lookups, plus AES-256-GCM `encrypted_token` for authorized receipt regeneration.
   - Public QR URLs (`/verify/:token`) expose authenticity status without participant PII or internal IDs.

## Transactional & Financial Guarantees
- **Integer Paise Arithmetic**: All fee calculations, orders, payments, bills, and refunds use integer paise (`fee_paise`, `amount_paise`).
- **One Verified Payment → One Authentic Receipt**: `bills.payment_id` has a database-level `UNIQUE` constraint; repeated webhook deliveries, retries, and concurrent issuance calls return the existing bill idempotently.
- **Anti-Proxy Check-In**: `check_ins` enforces `UNIQUE(member_id, event_id, session_key)` inside `BEGIN IMMEDIATE` transactions and requires explicit physical ID confirmation by an authorized coordinator.
