import crypto from 'node:crypto';

const DEFAULT_DEV_SECRET = crypto.randomBytes(32).toString('hex');

export function getAuthSecret() {
  return process.env.BILLING_AUTH_SECRET || DEFAULT_DEV_SECRET;
}

export function signToken(payload, ttlSeconds = 43200) {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const body = Buffer.from(JSON.stringify({ ...payload, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', getAuthSecret()).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function verifySignedToken(token) {
  const [body, sig] = String(token || '').split('.');
  if (!body || !sig) return null;
  const expected = crypto.createHmac('sha256', getAuthSecret()).update(body).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return null;
    return data;
  } catch {
    return null;
  }
}

export function createRateLimiter({ windowMs = 60_000, maxRequests = 120 } = {}) {
  const buckets = new Map();
  return function checkRateLimit(key) {
    const now = Date.now();
    const entry = buckets.get(key);
    if (!entry || entry.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, remaining: maxRequests - 1 };
    }
    entry.count += 1;
    if (entry.count > maxRequests) {
      return { allowed: false, retryAfterMs: entry.resetAt - now };
    }
    return { allowed: true, remaining: maxRequests - entry.count };
  };
}
