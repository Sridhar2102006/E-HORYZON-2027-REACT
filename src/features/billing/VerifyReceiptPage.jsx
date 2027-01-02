import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { verifyPublicReceiptToken } from '../../services/billing.service';
import './billing.css';

export function VerifyReceiptPage() {
  const { token } = useParams();
  const [state, setState] = useState({ loading: true, data: null, error: '' });

  useEffect(() => {
    let active = true;
    verifyPublicReceiptToken(token || '')
      .then((data) => {
        if (active) setState({ loading: false, data, error: '' });
      })
      .catch((err) => {
        if (active) {
          setState({
            loading: false,
            data: null,
            error: err?.message || 'Verification service unavailable.'
          });
        }
      });
    return () => {
      active = false;
    };
  }, [token]);

  const data = state.data;

  return (
    <main className="eh-billing-shell">
      <div className="eh-billing-container" style={{ maxWidth: 640 }}>
        <header className="eh-billing-topbar">
          <div className="eh-billing-brand">
            <span className="eh-billing-eyebrow">E-HORYZON 2K27 · Live Verification</span>
            <h1 className="eh-billing-title">Receipt Authenticity Check</h1>
          </div>
          <Link to="/" className="eh-btn-outline">
            Back to Home
          </Link>
        </header>

        <section className="eh-panel">
          {state.loading && <p>Verifying cryptographic receipt token with server...</p>}

          {!state.loading && state.error && (
            <div>
              <span className="eh-badge eh-badge--danger">INVALID / UNAVAILABLE</span>
              <p style={{ marginTop: 12, color: '#fca5a5' }}>{state.error}</p>
            </div>
          )}

          {!state.loading && data && (
            <div>
              <span className={`eh-badge ${data.authentic ? 'eh-badge--ok' : 'eh-badge--danger'}`}>
                {data.status}
              </span>
              <div className="eh-receipt-meta-grid" style={{ marginTop: 18 }}>
                <div className="eh-receipt-meta-item">
                  <small>Public Bill Number</small>
                  <strong>{data.billNumber || '—'}</strong>
                </div>
                <div className="eh-receipt-meta-item">
                  <small>Event</small>
                  <strong>{data.eventTitle || '—'}</strong>
                </div>
                <div className="eh-receipt-meta-item">
                  <small>Bill Status</small>
                  <strong>{data.billStatus || '—'}</strong>
                </div>
                <div className="eh-receipt-meta-item">
                  <small>Payment Status</small>
                  <strong>{data.paymentStatus || '—'}</strong>
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', color: '#a99f8d', marginTop: 12 }}>
                Public verification displays receipt authenticity only. Participant identity and internal records remain protected.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
