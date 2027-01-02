-- PostgreSQL Migration 001: E-HORYZON 2K27 Secure Digital Billing & Anti-Fraud Engine
-- Apply against PostgreSQL 15+ in staging/production

CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('SUPER_ADMIN','FINANCE_ADMIN','EVENT_COORDINATOR')),
  assigned_events JSONB NOT NULL DEFAULT '[]'::jsonb,
  counter_id TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS registrations (
  id UUID PRIMARY KEY,
  seq_no INTEGER GENERATED ALWAYS AS IDENTITY UNIQUE,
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
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS team_members (
  id UUID PRIMARY KEY,
  registration_id UUID NOT NULL REFERENCES registrations(id) ON DELETE CASCADE,
  member_index INTEGER NOT NULL,
  full_name TEXT NOT NULL,
  roll_number TEXT NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT NOT NULL,
  is_leader BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE(registration_id, member_index)
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY,
  registration_id UUID UNIQUE NOT NULL REFERENCES registrations(id),
  amount_paise INTEGER NOT NULL CHECK (amount_paise >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'CREATED',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES orders(id),
  registration_id UUID NOT NULL REFERENCES registrations(id),
  provider TEXT NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('STATIC_UPI_RECONCILED','DYNAMIC_UPI','GATEWAY','CASH_COUNTER','COMPLIMENTARY')),
  provider_txn_ref TEXT UNIQUE,
  amount_paise INTEGER NOT NULL CHECK (amount_paise >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL CHECK (status IN ('CREATED','PENDING','VERIFIED','FAILED','REFUNDED','PARTIALLY_REFUNDED','DISPUTED')),
  reconciled_by TEXT,
  reconciled_at TIMESTAMPTZ,
  evidence_ref TEXT,
  counter_id TEXT,
  operator_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS webhook_events (
  id BIGSERIAL PRIMARY KEY,
  provider TEXT NOT NULL,
  provider_event_id TEXT NOT NULL,
  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(provider, provider_event_id)
);

CREATE TABLE IF NOT EXISTS bills (
  id UUID PRIMARY KEY,
  bill_number TEXT UNIQUE NOT NULL,
  semantic_id TEXT UNIQUE NOT NULL,
  order_id UUID NOT NULL REFERENCES orders(id),
  registration_id UUID NOT NULL REFERENCES registrations(id),
  payment_id UUID UNIQUE NOT NULL REFERENCES payments(id),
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
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  payment_method TEXT NOT NULL,
  masked_txn_ref TEXT NOT NULL,
  bill_status TEXT NOT NULL CHECK (bill_status IN ('ISSUED','VOIDED','REFUNDED','PARTIALLY_REFUNDED')),
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  issued_by TEXT,
  template_version TEXT NOT NULL DEFAULT 'v1.0',
  void_reason TEXT
);

CREATE TABLE IF NOT EXISTS bill_items (
  id UUID PRIMARY KEY,
  bill_id UUID NOT NULL REFERENCES bills(id),
  description TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_paise INTEGER NOT NULL,
  total_paise INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS verification_tokens (
  id UUID PRIMARY KEY,
  bill_id UUID NOT NULL REFERENCES bills(id),
  token_hash TEXT UNIQUE NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  revoked_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS check_ins (
  id UUID PRIMARY KEY,
  bill_id UUID NOT NULL REFERENCES bills(id),
  registration_id UUID NOT NULL REFERENCES registrations(id),
  member_id UUID NOT NULL REFERENCES team_members(id),
  event_id TEXT NOT NULL,
  session_key TEXT NOT NULL DEFAULT 'main',
  coordinator_id TEXT NOT NULL,
  checked_in_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(member_id, event_id, session_key)
);

CREATE TABLE IF NOT EXISTS refunds (
  id UUID PRIMARY KEY,
  payment_id UUID NOT NULL REFERENCES payments(id),
  bill_id UUID NOT NULL REFERENCES bills(id),
  amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  is_partial BOOLEAN NOT NULL DEFAULT FALSE,
  reason TEXT NOT NULL,
  recorded_by TEXT NOT NULL,
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id BIGSERIAL PRIMARY KEY,
  correlation_id TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  reason TEXT,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
