import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  decodeAdminBill,
  fetchAdminAnalytics,
  fetchAdminBills,
  formatInr,
  getStoredAuthToken,
  loginStaff,
  reconcileAdminPayment,
  refundAdminPayment,
  setStoredAuthToken,
  voidAdminBill
} from '../../services/billing.service';
import './billing.css';

export function AdminBillingPage() {
  const [token, setToken] = useState(() => getStoredAuthToken());
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [authError, setAuthError] = useState('');

  const [analytics, setAnalytics] = useState(null);
  const [bills, setBills] = useState([]);
  const [filters, setFilters] = useState({ search: '', billStatus: '', paymentMethod: '' });
  const [actionMessage, setActionMessage] = useState('');
  const [actionError, setActionError] = useState('');

  const [decodeInput, setDecodeInput] = useState({ billNumber: '', reason: '' });
  const [decodedResult, setDecodedResult] = useState(null);

  const [reconcileInput, setReconcileInput] = useState({
    paymentId: '',
    providerRef: '',
    paymentMethod: 'STATIC_UPI',
    evidenceRef: '',
    reason: ''
  });

  const loadDashboard = useCallback(async (authToken) => {
    try {
      const [stats, list] = await Promise.all([
        fetchAdminAnalytics(authToken),
        fetchAdminBills(authToken, filters)
      ]);
      setAnalytics(stats);
      setBills(list.bills || []);
      setActionError('');
    } catch (err) {
      setActionError(err?.message || 'Failed to load billing control center.');
    }
  }, [filters]);

  useEffect(() => {
    if (token) loadDashboard(token);
  }, [token, loadDashboard]);

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await loginStaff(loginForm);
      setStoredAuthToken(res.token);
      setToken(res.token);
    } catch (err) {
      setAuthError(err?.message || 'Authentication failed.');
    }
  }

  function handleLogout() {
    setStoredAuthToken('');
    setToken('');
    setAnalytics(null);
    setBills([]);
    setDecodedResult(null);
  }

  async function handleDecode(e) {
    e.preventDefault();
    setActionError('');
    setActionMessage('');
    try {
      const data = await decodeAdminBill(token, decodeInput);
      setDecodedResult(data);
      setActionMessage(`Decoded ${data.publicBillNumber} (audit logged).`);
    } catch (err) {
      setActionError(err?.message || 'Decode failed.');
    }
  }

  async function handleReconcile(e) {
    e.preventDefault();
    setActionError('');
    setActionMessage('');
    try {
      const res = await reconcileAdminPayment(token, reconcileInput);
      setActionMessage(`Payment reconciled and bill ${res.bill?.publicBillNumber || ''} issued.`);
      setReconcileInput({ paymentId: '', providerRef: '', paymentMethod: 'STATIC_UPI', evidenceRef: '', reason: '' });
      loadDashboard(token);
    } catch (err) {
      setActionError(err?.message || 'Reconciliation failed.');
    }
  }

  async function handleVoid(billNumber) {
    const reason = window.prompt(`Enter reason to VOID bill ${billNumber}:`);
    if (!reason) return;
    setActionError('');
    setActionMessage('');
    try {
      await voidAdminBill(token, { billNumber, reason });
      setActionMessage(`Bill ${billNumber} voided.`);
      loadDashboard(token);
    } catch (err) {
      setActionError(err?.message || 'Void failed.');
    }
  }

  async function handleRefund(paymentId, finalPaise) {
    const reason = window.prompt(`Enter reason to REFUND payment ${paymentId}:`);
    if (!reason) return;
    setActionError('');
    setActionMessage('');
    try {
      const res = await refundAdminPayment(token, { paymentId, refundAmountPaise: finalPaise, reason });
      setActionMessage(`Refund recorded (${res.status}).`);
      loadDashboard(token);
    } catch (err) {
      setActionError(err?.message || 'Refund failed.');
    }
  }

  return (
    <main className="eh-billing-shell">
      <div className="eh-billing-container">
        <header className="eh-billing-topbar">
          <div className="eh-billing-brand">
            <span className="eh-billing-eyebrow">E-HORYZON 2K27 · Finance &amp; Governance</span>
            <h1 className="eh-billing-title">Administrator Billing Control Center</h1>
          </div>
          <nav className="eh-billing-nav">
            <Link to="/coordinator/verify" className="eh-btn-outline">
              Coordinator Desk
            </Link>
            <Link to="/" className="eh-btn-outline">
              Home
            </Link>
            {token && (
              <button type="button" className="eh-btn-outline" onClick={handleLogout}>
                Sign Out
              </button>
            )}
          </nav>
        </header>

        {!token ? (
          <section className="eh-panel" style={{ maxWidth: 460, margin: '40px auto' }}>
            <h2 style={{ marginTop: 0 }}>Finance / Super Admin Sign In</h2>
            <form onSubmit={handleLogin} style={{ display: 'grid', gap: 12 }}>
              <input
                className="eh-input"
                type="email"
                placeholder="Admin Email"
                value={loginForm.email}
                onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))}
                required
              />
              <input
                className="eh-input"
                type="password"
                placeholder="Password"
                value={loginForm.password}
                onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                required
              />
              {authError && <p style={{ color: '#fca5a5', margin: 0 }}>{authError}</p>}
              <button type="submit" className="eh-btn">
                Sign In to Billing Center
              </button>
            </form>
          </section>
        ) : (
          <>
            {actionMessage && (
              <div className="eh-panel" style={{ borderColor: 'rgba(34, 197, 94, 0.45)', color: '#86efac' }}>
                {actionMessage}
              </div>
            )}
            {actionError && (
              <div className="eh-panel" style={{ borderColor: 'rgba(239, 68, 68, 0.45)', color: '#fca5a5' }}>
                {actionError}
              </div>
            )}

            {analytics && (
              <section className="eh-kpi-grid" aria-label="Financial Overview">
                <div className="eh-kpi-card">
                  <span className="eh-kpi-label">Total Verified Revenue</span>
                  <span className="eh-kpi-value">{formatInr(analytics.totalVerifiedRevenuePaise)}</span>
                </div>
                <div className="eh-kpi-card">
                  <span className="eh-kpi-label">Net Collected</span>
                  <span className="eh-kpi-value">{formatInr(analytics.netCollectedPaise)}</span>
                </div>
                <div className="eh-kpi-card">
                  <span className="eh-kpi-label">Issued Bills</span>
                  <span className="eh-kpi-value">{analytics.totalIssuedBills}</span>
                </div>
                <div className="eh-kpi-card">
                  <span className="eh-kpi-label">Pending Payments</span>
                  <span className="eh-kpi-value">
                    {analytics.pendingPaymentsCount} ({formatInr(analytics.pendingPaymentsPaise)})
                  </span>
                </div>
                <div className="eh-kpi-card">
                  <span className="eh-kpi-label">Refunded Amount</span>
                  <span className="eh-kpi-value">{formatInr(analytics.refundedAmountPaise)}</span>
                </div>
              </section>
            )}

            <section className="eh-panel">
              <h2 style={{ marginTop: 0 }}>Authorized Internal Decoder</h2>
              <form onSubmit={handleDecode} className="eh-form-row">
                <input
                  className="eh-input"
                  placeholder="Public Bill Number (e.g. EH27-XXXX-XXXX-XXXX)"
                  value={decodeInput.billNumber}
                  onChange={(e) => setDecodeInput((d) => ({ ...d, billNumber: e.target.value.toUpperCase() }))}
                  required
                />
                <input
                  className="eh-input"
                  placeholder="Audit Reason (e.g. Finance audit)"
                  value={decodeInput.reason}
                  onChange={(e) => setDecodeInput((d) => ({ ...d, reason: e.target.value }))}
                  required
                />
                <button type="submit" className="eh-btn">
                  Decode Semantic ID
                </button>
              </form>
              {decodedResult && (
                <div className="eh-receipt-meta-grid">
                  <div className="eh-receipt-meta-item">
                    <small>Internal Semantic ID</small>
                    <strong style={{ color: '#f3d078' }}>{decodedResult.semanticId}</strong>
                  </div>
                  <div className="eh-receipt-meta-item">
                    <small>Edition / Event Code / Seq</small>
                    <strong>
                      {decodedResult.decoded?.edition} · {decodedResult.decoded?.eventCode} ·{' '}
                      {decodedResult.decoded?.sequence}
                    </strong>
                  </div>
                  <div className="eh-receipt-meta-item">
                    <small>Method / Reg Type / College</small>
                    <strong>
                      {decodedResult.decoded?.paymentMethodCode} · {decodedResult.decoded?.registrationTypeCode} ·{' '}
                      {decodedResult.decoded?.collegeCategoryCode}
                    </strong>
                  </div>
                  <div className="eh-receipt-meta-item">
                    <small>Approved By</small>
                    <strong>{decodedResult.payment?.approvedBy || '—'}</strong>
                  </div>
                </div>
              )}
            </section>

            <section className="eh-panel">
              <h2 style={{ marginTop: 0 }}>Manual Payment Reconciliation</h2>
              <form onSubmit={handleReconcile} className="eh-form-row">
                <input
                  className="eh-input"
                  placeholder="Payment ID"
                  value={reconcileInput.paymentId}
                  onChange={(e) => setReconcileInput((r) => ({ ...r, paymentId: e.target.value }))}
                  required
                />
                <input
                  className="eh-input"
                  placeholder="Bank UTR / Cash Receipt Ref"
                  value={reconcileInput.providerRef}
                  onChange={(e) => setReconcileInput((r) => ({ ...r, providerRef: e.target.value }))}
                  required
                />
                <select
                  className="eh-select"
                  value={reconcileInput.paymentMethod}
                  onChange={(e) => setReconcileInput((r) => ({ ...r, paymentMethod: e.target.value }))}
                >
                  <option value="STATIC_UPI">Static UPI (Bank Verified)</option>
                  <option value="DYNAMIC_UPI">Dynamic UPI</option>
                  <option value="CASH_COUNTER">Cash Counter</option>
                  <option value="COMPLIMENTARY">Complimentary</option>
                </select>
                <input
                  className="eh-input"
                  placeholder="Statement / Counter Evidence Ref"
                  value={reconcileInput.evidenceRef}
                  onChange={(e) => setReconcileInput((r) => ({ ...r, evidenceRef: e.target.value }))}
                />
                <input
                  className="eh-input"
                  placeholder="Approval Reason"
                  value={reconcileInput.reason}
                  onChange={(e) => setReconcileInput((r) => ({ ...r, reason: e.target.value }))}
                  required
                />
                <button type="submit" className="eh-btn">
                  Approve &amp; Issue Bill
                </button>
              </form>
            </section>

            <section className="eh-panel">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
                <h2 style={{ margin: 0 }}>Bill Registry</h2>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input
                    className="eh-input"
                    style={{ width: 240 }}
                    placeholder="Search bill / reg ID / name"
                    value={filters.search}
                    onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                  />
                  <select
                    className="eh-select"
                    style={{ width: 150 }}
                    value={filters.billStatus}
                    onChange={(e) => setFilters((f) => ({ ...f, billStatus: e.target.value }))}
                  >
                    <option value="">All Statuses</option>
                    <option value="ISSUED">ISSUED</option>
                    <option value="VOIDED">VOIDED</option>
                    <option value="REFUNDED">REFUNDED</option>
                  </select>
                </div>
              </div>

              <div className="eh-table-wrap">
                <table className="eh-table">
                  <thead>
                    <tr>
                      <th>Bill Number</th>
                      <th>Reg ID</th>
                      <th>Participant</th>
                      <th>Event</th>
                      <th>Method</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bills.map((b) => (
                      <tr key={b.publicBillNumber}>
                        <td><strong>{b.publicBillNumber}</strong></td>
                        <td>{b.registrationCode}</td>
                        <td>{b.participantName}</td>
                        <td>{b.eventTitle}</td>
                        <td>{b.paymentMethod}</td>
                        <td>{formatInr(b.finalPaise)}</td>
                        <td>
                          <span className={`eh-badge ${b.billStatus === 'ISSUED' ? 'eh-badge--ok' : 'eh-badge--danger'}`}>
                            {b.billStatus}
                          </span>
                        </td>
                        <td style={{ display: 'flex', gap: 6 }}>
                          {b.billStatus === 'ISSUED' && (
                            <>
                              <button type="button" className="eh-btn-outline" onClick={() => handleRefund(b.paymentId, b.finalPaise)}>
                                Refund
                              </button>
                              <button type="button" className="eh-btn-outline" onClick={() => handleVoid(b.publicBillNumber)}>
                                Void
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                    {bills.length === 0 && (
                      <tr>
                        <td colSpan={8} style={{ color: '#a99f8d', textAlign: 'center', padding: 24 }}>
                          No issued bills match the current filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
