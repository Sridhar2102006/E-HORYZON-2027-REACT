import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, stored) {
  const [salt, expectedHex] = String(stored || '').split(':');
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function openDatabase(dbPath = process.env.BILLING_DB_PATH || './server/data/ehoryzon-billing.sqlite') {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA busy_timeout = 5000;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('SUPER_ADMIN','FINANCE_ADMIN','EVENT_COORDINATOR')),
      assigned_events TEXT NOT NULL DEFAULT '[]',
      counter_id TEXT,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS registrations (
      id TEXT PRIMARY KEY,
      seq_no INTEGER UNIQUE NOT NULL,
      event_id TEXT NOT NULL,
      event_title TEXT NOT NULL,
      participation_type TEXT NOT NULL CHECK (participation_type IN ('intra','inter')),
      team_name TEXT NOT NULL,
      selected_theme TEXT,
      lead_name TEXT NOT NULL,
      lead_roll TEXT NOT NULL,
      lead_college TEXT NOT NULL,
      lead_department TEXT NOT NULL,
      lead_year TEXT NOT NULL,
      lead_mobile TEXT NOT NULL,
      lead_email TEXT NOT NULL,
      member_count INTEGER NOT NULL CHECK (member_count >= 1),
      fee_paise INTEGER NOT NULL CHECK (fee_paise >= 0),
      status TEXT NOT NULL DEFAULT 'PENDING_PAYMENT',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id TEXT PRIMARY KEY,
      registration_id TEXT NOT NULL REFERENCES registrations(id) ON DELETE CASCADE,
      member_index INTEGER NOT NULL,
      full_name TEXT NOT NULL,
      roll_number TEXT NOT NULL,
      mobile TEXT NOT NULL,
      email TEXT NOT NULL,
      is_leader INTEGER NOT NULL DEFAULT 0,
      UNIQUE(registration_id, member_index)
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      registration_id TEXT UNIQUE NOT NULL REFERENCES registrations(id),
      amount_paise INTEGER NOT NULL CHECK (amount_paise >= 0),
      currency TEXT NOT NULL DEFAULT 'INR',
      status TEXT NOT NULL DEFAULT 'CREATED',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS payments (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL REFERENCES orders(id),
      registration_id TEXT NOT NULL REFERENCES registrations(id),
      provider TEXT NOT NULL,
      payment_method TEXT NOT NULL CHECK (payment_method IN ('STATIC_UPI_RECONCILED','DYNAMIC_UPI','GATEWAY','CASH_COUNTER','COMPLIMENTARY')),
      provider_txn_ref TEXT UNIQUE,
      amount_paise INTEGER NOT NULL CHECK (amount_paise >= 0),
      currency TEXT NOT NULL DEFAULT 'INR',
      status TEXT NOT NULL CHECK (status IN ('CREATED','PENDING','VERIFIED','FAILED','REFUNDED','PARTIALLY_REFUNDED','DISPUTED')),
      reconciled_by TEXT,
      reconciled_at TEXT,
      evidence_ref TEXT,
      counter_id TEXT,
      operator_id TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS webhook_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      provider TEXT NOT NULL,
      provider_event_id TEXT NOT NULL,
      received_at TEXT NOT NULL,
      UNIQUE(provider, provider_event_id)
    );

    CREATE TABLE IF NOT EXISTS bills (
      id TEXT PRIMARY KEY,
      bill_number TEXT UNIQUE NOT NULL,
      semantic_id TEXT UNIQUE NOT NULL,
      order_id TEXT NOT NULL REFERENCES orders(id),
      registration_id TEXT NOT NULL REFERENCES registrations(id),
      payment_id TEXT UNIQUE NOT NULL REFERENCES payments(id),
      event_id TEXT NOT NULL,
      event_title TEXT NOT NULL,
      participant_name TEXT NOT NULL,
      team_name TEXT NOT NULL,
      member_count INTEGER NOT NULL,
      registration_category TEXT NOT NULL,
      original_fee_paise INTEGER NOT NULL,
      discount_paise INTEGER NOT NULL DEFAULT 0,
      tax_paise INTEGER NOT NULL DEFAULT 0,
      final_paid_paise INTEGER NOT NULL,
      currency TEXT NOT NULL DEFAULT 'INR',
      payment_method TEXT NOT NULL,
      masked_txn_ref TEXT NOT NULL,
      bill_status TEXT NOT NULL CHECK (bill_status IN ('ISSUED','VOIDED','REFUNDED','PARTIALLY_REFUNDED')),
      issued_at TEXT NOT NULL,
      issued_by TEXT,
      template_version TEXT NOT NULL DEFAULT 'v1.0',
      void_reason TEXT
    );

    CREATE TABLE IF NOT EXISTS bill_items (
      id TEXT PRIMARY KEY,
      bill_id TEXT NOT NULL REFERENCES bills(id),
      description TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      unit_paise INTEGER NOT NULL,
      total_paise INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS verification_tokens (
      id TEXT PRIMARY KEY,
      bill_id TEXT NOT NULL REFERENCES bills(id),
      token_hash TEXT UNIQUE NOT NULL,
      encrypted_token TEXT,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      revoked_at TEXT
    );

    CREATE TABLE IF NOT EXISTS check_ins (
      id TEXT PRIMARY KEY,
      bill_id TEXT NOT NULL REFERENCES bills(id),
      registration_id TEXT NOT NULL REFERENCES registrations(id),
      member_id TEXT NOT NULL REFERENCES team_members(id),
      event_id TEXT NOT NULL,
      session_key TEXT NOT NULL DEFAULT 'main',
      coordinator_id TEXT NOT NULL,
      checked_in_at TEXT NOT NULL,
      UNIQUE(member_id, event_id, session_key)
    );

    CREATE TABLE IF NOT EXISTS refunds (
      id TEXT PRIMARY KEY,
      payment_id TEXT NOT NULL REFERENCES payments(id),
      bill_id TEXT NOT NULL REFERENCES bills(id),
      amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
      is_partial INTEGER NOT NULL DEFAULT 0,
      reason TEXT NOT NULL,
      recorded_by TEXT NOT NULL,
      recorded_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      correlation_id TEXT NOT NULL,
      actor_id TEXT NOT NULL,
      actor_role TEXT NOT NULL,
      action TEXT NOT NULL,
      target_type TEXT NOT NULL,
      target_id TEXT NOT NULL,
      reason TEXT,
      metadata_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_bills_event ON bills(event_id);
    CREATE INDEX IF NOT EXISTS idx_bills_status ON bills(bill_status);
    CREATE INDEX IF NOT EXISTS idx_bills_reg ON bills(registration_id);
    CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
    CREATE INDEX IF NOT EXISTS idx_audit_action ON audit_logs(action, created_at);
  `);

  return db;
}

export function withTransaction(db, fn) {
  db.exec('BEGIN IMMEDIATE;');
  try {
    const result = fn();
    db.exec('COMMIT;');
    return result;
  } catch (err) {
    try {
      db.exec('ROLLBACK;');
    } catch {}
    throw err;
  }
}

export function nextRegistrationSeq(db) {
  const row = db.prepare('SELECT COALESCE(MAX(seq_no), 0) AS max_seq FROM registrations').get();
  return Number(row.max_seq) + 1;
}
