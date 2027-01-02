import { apiRequest } from './api';

const TOKEN_STORAGE_KEY = 'ehoryzon_billing_auth_token';

export function getStoredAuthToken() {
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function setStoredAuthToken(token) {
  try {
    if (token) window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    else window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function formatInr(paise) {
  const rupees = Number(paise || 0) / 100;
  return `₹${rupees.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export async function loginStaff({ email, password }) {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

export async function createCheckoutOrder(payload) {
  return apiRequest('/api/registrations/checkout', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function fetchPaymentStatus(paymentId) {
  return apiRequest(`/api/payments/${encodeURIComponent(paymentId)}/status`);
}

export async function fetchReceiptByNumber(billNumber, { registrationCode = '', email = '', token = '' } = {}) {
  const params = new URLSearchParams();
  if (registrationCode) params.set('registrationCode', registrationCode);
  if (email) params.set('email', email);
  const qs = params.toString() ? `?${params.toString()}` : '';
  return apiRequest(`/api/bills/${encodeURIComponent(billNumber)}${qs}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
}

export function getReceiptPdfUrl(billNumber, { registrationCode = '', email = '' } = {}) {
  const base = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
  const params = new URLSearchParams();
  if (registrationCode) params.set('registrationCode', registrationCode);
  if (email) params.set('email', email);
  const qs = params.toString() ? `?${params.toString()}` : '';
  return `${base}/api/bills/${encodeURIComponent(billNumber)}/pdf${qs}`;
}

export async function verifyPublicReceiptToken(token) {
  return apiRequest(`/api/verify/${encodeURIComponent(token)}`);
}

export async function fetchAdminAnalytics(token) {
  return apiRequest('/api/admin/billing/analytics', {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function fetchAdminBills(token, filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([k, v]) => {
    if (v) params.set(k, v);
  });
  const qs = params.toString() ? `?${params.toString()}` : '';
  return apiRequest(`/api/admin/bills${qs}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function decodeAdminBill(token, { billNumber, reason }) {
  return apiRequest('/api/admin/bills/decode', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ billNumber, reason })
  });
}

export async function reconcileAdminPayment(token, payload) {
  return apiRequest('/api/admin/payments/reconcile', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload)
  });
}

export async function voidAdminBill(token, { billNumber, reason }) {
  return apiRequest(`/api/admin/bills/${encodeURIComponent(billNumber)}/void`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ reason })
  });
}

export async function refundAdminPayment(token, { paymentId, refundAmountPaise, reason }) {
  return apiRequest(`/api/admin/payments/${encodeURIComponent(paymentId)}/refund`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ refundAmountPaise, reason })
  });
}

export async function coordinatorLookup(token, { billNumber = '', qrToken = '', eventId = '' }) {
  const params = new URLSearchParams();
  if (billNumber) params.set('billNumber', billNumber);
  if (qrToken) params.set('token', qrToken);
  if (eventId) params.set('eventId', eventId);
  return apiRequest(`/api/coordinator/lookup?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

export async function coordinatorCheckIn(token, payload) {
  return apiRequest('/api/coordinator/check-in', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload)
  });
}
