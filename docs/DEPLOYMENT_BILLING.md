# E-HORYZON 2K27 — Billing Deployment & Operations Guide

## 1. Environment Configuration
Copy `.env.example` to `.env` (never commit `.env` with real secrets):
- Set strong random values (>= 32 bytes) for `AUTH_TOKEN_SECRET`, `BILLING_TOKEN_ENCRYPTION_KEY`, and `GATEWAY_WEBHOOK_SECRET`.
- Configure `PUBLIC_VERIFY_BASE_URL` to the production HTTPS origin (e.g., `https://ehoryzon.kongu.edu/verify`).
- Set `VITE_EVENT_MODE=live` and `VITE_API_BASE_URL` when connecting the React frontend to the live billing server.

## 2. Local Development & Testing
```bash
npm ci
node --test tests/billing.test.js
node tests/routes.smoke.test.js
npm run server
npm run dev
```

## 3. Production Build
```bash
npm run build
```

## 4. PostgreSQL Staging Migration
Run `server/migrations/001_initial_billing_schema.sql` against PostgreSQL 15+ before deploying the staging API.

## 5. Backup & Rollback
- Back up the SQLite file (`BILLING_DB_PATH`) or PostgreSQL database prior to any schema migration.
- Issued `bills`, `refunds`, and `audit_logs` are append-only/immutable; never delete financial records during rollbacks.
