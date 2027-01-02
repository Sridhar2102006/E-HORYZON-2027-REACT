import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EHORYZON_EVENTS } from '../../config/eventsData';
import {
  coordinatorCheckIn,
  coordinatorLookup,
  getStoredAuthToken,
  loginStaff,
  setStoredAuthToken
} from '../../services/billing.service';
import './billing.css';

export function CoordinatorVerifyPage() {
  const [token, setToken] = useState(() => getStoredAuthToken());
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [authError, setAuthError] = useState('');

  const [lookupInput, setLookupInput] = useState({ billNumber: '', qrToken: '', eventId: '' });
  const [lookupResult, setLookupResult] = useState(null);
  const [identityConfirmed, setIdentityConfirmed] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await loginStaff(loginForm);
      setStoredAuthToken(res.token);
      setToken(res.token);
    } catch (err) {
      setAuthError(err?.message || 'Sign in failed.');
    }
  }

  async function handleLookup(e) {
    e.preventDefault();
    setErrorMessage('');
    setStatusMessage('');
    setIdentityConfirmed(false);
    try {
      const data = await coordinatorLookup(token, lookupInput);
      setLookupResult(data);
    } catch (err) {
      setLookupResult(null);
      setErrorMessage(err?.message || 'VERIFICATION UNAVAILABLE');
    }
  }

  async function handleCheckIn(teamMemberId) {
    setErrorMessage('');
    setStatusMessage('');
    try {
      const res = await coordinatorCheckIn(token, {
        billNumber: lookupResult.billNumber,
        eventId: lookupResult.eventId,
        teamMemberId,
        identityConfirmed
      });
      setStatusMessage(`Checked in ${res.memberName} at ${new Date(res.checkedInAt).toLocaleTimeString('en-IN')}.`);
      const refreshed = await coordinatorLookup(token, {
        billNumber: lookupResult.billNumber,
        eventId: lookupInput.eventId
      });
      setLookupResult(refreshed);
    } catch (err) {
      setErrorMessage(err?.message || 'Check-in failed.');
    }
  }

  const badgeClass =
    lookupResult?.verificationState === 'AUTHENTIC — ELIGIBLE'
      ? 'eh-badge--ok'
      : lookupResult?.verificationState === 'ALREADY CHECKED IN'
        ? 'eh-badge--warn'
        : 'eh-badge--danger';

  return (
    <main className="eh-billing-shell">
      <div className="eh-billing-container" style={{ maxWidth: 880 }}>
        <header className="eh-billing-topbar">
          <div className="eh-billing-brand">
            <span className="eh-billing-eyebrow">E-HORYZON 2K27 · Anti-Proxy Gate</span>
            <h1 className="eh-billing-title">Coordinator QR &amp; Check-In Desk</h1>
          </div>
          <nav className="eh-billing-nav">
            <Link to="/admin/billing" className="eh-btn-outline">
              Admin Billing
            </Link>
            <Link to="/" className="eh-btn-outline">
              Home
            </Link>
            {token && (
              <button
                type="button"
                className="eh-btn-outline"
                onClick={() => {
                  setStoredAuthToken('');
                  setToken('');
                  setLookupResult(null);
                }}
              >
                Sign Out
              </button>
            )}
          </nav>
        </header>

        {!token ? (
          <section className="eh-panel" style={{ maxWidth: 460, margin: '40px auto' }}>
            <h2 style={{ marginTop: 0 }}>Coordinator Sign In</h2>
            <form onSubmit={handleLogin} style={{ display: 'grid', gap: 12 }}>
              <input
                className="eh-input"
                type="email"
                placeholder="Coordinator Email"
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
                Sign In to Check-In Desk
              </button>
            </form>
          </section>
        ) : (
          <>
            <section className="eh-panel">
              <h2 style={{ marginTop: 0 }}>Verify Receipt</h2>
              <form onSubmit={handleLookup} className="eh-form-row">
                <input
                  className="eh-input"
                  placeholder="Public Bill Number (EH27-...)"
                  value={lookupInput.billNumber}
                  onChange={(e) => setLookupInput((v) => ({ ...v, billNumber: e.target.value.toUpperCase() }))}
                />
                <input
                  className="eh-input"
                  placeholder="Or Scanned QR Token"
                  value={lookupInput.qrToken}
                  onChange={(e) => setLookupInput((v) => ({ ...v, qrToken: e.target.value }))}
                />
                <select
                  className="eh-select"
                  value={lookupInput.eventId}
                  onChange={(e) => setLookupInput((v) => ({ ...v, eventId: e.target.value }))}
                >
                  <option value="">Any Assigned Event</option>
                  {Object.values(EHORYZON_EVENTS).map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.title}
                    </option>
                  ))}
                </select>
                <button type="submit" className="eh-btn">
                  Verify Server Status
                </button>
              </form>
            </section>

            {statusMessage && (
              <div className="eh-panel" style={{ borderColor: 'rgba(34, 197, 94, 0.45)', color: '#86efac' }}>
                {statusMessage}
              </div>
            )}
            {errorMessage && (
              <div className="eh-panel" style={{ borderColor: 'rgba(239, 68, 68, 0.45)', color: '#fca5a5' }}>
                {errorMessage}
              </div>
            )}

            {lookupResult && (
              <section className="eh-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <div>
                    <span className={`eh-badge ${badgeClass}`}>{lookupResult.verificationState}</span>
                    <h3 style={{ margin: '10px 0 4px' }}>{lookupResult.eventTitle || 'Verification Result'}</h3>
                    <p style={{ margin: 0, color: '#b7ad9a', fontSize: '0.86rem' }}>
                      {lookupResult.billNumber} · {lookupResult.registrationCode || ''} · {lookupResult.collegeName || ''}
                    </p>
                  </div>
                </div>

                {lookupResult.message && <p style={{ marginTop: 12 }}>{lookupResult.message}</p>}

                {Array.isArray(lookupResult.members) && lookupResult.members.length > 0 && (
                  <>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '18px 0 12px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={identityConfirmed}
                        onChange={(e) => setIdentityConfirmed(e.target.checked)}
                      />
                      <span>I have verified the participant&apos;s physical College ID card (Anti-Proxy Check).</span>
                    </label>

                    <div className="eh-table-wrap">
                      <table className="eh-table">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Member Name</th>
                            <th>College / Dept</th>
                            <th>Attendance</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {lookupResult.members.map((m) => (
                            <tr key={m.teamMemberId}>
                              <td>{m.memberIndex}</td>
                              <td><strong>{m.name}</strong></td>
                              <td>{m.college} {m.department ? `· ${m.department}` : ''}</td>
                              <td>
                                <span className={`eh-badge ${m.checkedIn ? 'eh-badge--ok' : 'eh-badge--warn'}`}>
                                  {m.checkedIn ? 'CHECKED IN' : 'PENDING'}
                                </span>
                              </td>
                              <td>
                                <button
                                  type="button"
                                  className="eh-btn"
                                  disabled={m.checkedIn || !identityConfirmed || !lookupResult.eligible}
                                  onClick={() => handleCheckIn(m.teamMemberId)}
                                >
                                  {m.checkedIn ? 'Checked In' : 'Confirm Check-In'}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
