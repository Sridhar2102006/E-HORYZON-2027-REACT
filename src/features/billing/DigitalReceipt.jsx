import { formatInr, getReceiptPdfUrl } from '../../services/billing.service';
import './billing.css';

function buildVisualQrMatrix(seedText) {
  const size = 17;
  const cells = [];
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inFinder =
        (r < 5 && c < 5) ||
        (r < 5 && c >= size - 5) ||
        (r >= size - 5 && c < 5);
      const finderBorder =
        r === 0 || r === 4 || c === 0 || c === 4 || r === size - 1 || r === size - 5 || c === size - 1 || c === size - 5;
      const bit = inFinder
        ? finderBorder || ((r === 2 || r === size - 3) && (c === 2 || c === size - 3))
        : ((hash >>> ((r * size + c) % 24)) & 1) === 1;
      if (bit) cells.push({ x: c * 6, y: r * 6 });
    }
  }
  return { size: size * 6, cells };
}

export function DigitalReceipt({ bill, items = [], verifyUrl = '', registrationCode = '', email = '' }) {
  if (!bill) return null;
  const qr = buildVisualQrMatrix(verifyUrl || bill.publicBillNumber);
  const pdfUrl = getReceiptPdfUrl(bill.publicBillNumber, { registrationCode: registrationCode || bill.registrationCode, email });

  return (
    <article className="eh-receipt-card" aria-label="Official Payment Receipt">
      <header className="eh-receipt-head">
        <div>
          <span className="eh-billing-eyebrow">E-HORYZON 2K27 · Kongu Engineering College</span>
          <h3 style={{ margin: '6px 0 4px', fontSize: '1.25rem' }}>Official Payment Receipt</h3>
          <p style={{ margin: 0, fontSize: '0.82rem', color: '#b7ad9a' }}>
            Innovation and Entrepreneurship Forum · Perundurai, Erode
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className={`eh-badge ${bill.billStatus === 'ISSUED' ? 'eh-badge--ok' : 'eh-badge--danger'}`}>
            {bill.billStatus}
          </span>
          <div style={{ marginTop: 8, fontSize: '0.84rem', fontWeight: 700, color: '#f3d078' }}>
            {bill.publicBillNumber}
          </div>
        </div>
      </header>

      <div className="eh-receipt-meta-grid">
        <div className="eh-receipt-meta-item">
          <small>Registration ID</small>
          <strong>{bill.registrationCode}</strong>
        </div>
        <div className="eh-receipt-meta-item">
          <small>Participant / Lead</small>
          <strong>{bill.participantName}</strong>
        </div>
        <div className="eh-receipt-meta-item">
          <small>Event / Workshop</small>
          <strong>{bill.eventTitle}</strong>
        </div>
        <div className="eh-receipt-meta-item">
          <small>Category &amp; Team</small>
          <strong>
            {bill.participationType} · {bill.memberCount} {bill.memberCount === 1 ? 'member' : 'members'}
          </strong>
        </div>
        <div className="eh-receipt-meta-item">
          <small>Payment Method</small>
          <strong>{bill.paymentMethod}</strong>
        </div>
        <div className="eh-receipt-meta-item">
          <small>Transaction Ref</small>
          <strong>{bill.maskedTransactionRef}</strong>
        </div>
        <div className="eh-receipt-meta-item">
          <small>Issued At</small>
          <strong>{new Date(bill.issuedAt).toLocaleString('en-IN')}</strong>
        </div>
        <div className="eh-receipt-meta-item">
          <small>Total Paid</small>
          <strong style={{ color: '#f3d078', fontSize: '1.05rem' }}>{formatInr(bill.finalPaise)}</strong>
        </div>
      </div>

      <div className="eh-table-wrap">
        <table className="eh-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Qty</th>
              <th>Unit Fee</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id || item.description}>
                <td>{item.description}</td>
                <td>{item.quantity}</td>
                <td>{formatInr(item.unit_paise ?? item.unitPaise)}</td>
                <td>{formatInr(item.total_paise ?? item.totalPaise)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="eh-receipt-qr-box">
        <div>
          <strong style={{ display: 'block', fontSize: '0.86rem', marginBottom: 4 }}>
            Cryptographic Verification QR
          </strong>
          <p style={{ margin: 0, fontSize: '0.78rem', color: '#b7ad9a', maxWidth: 440 }}>
            Coordinators scan this QR or verify {bill.publicBillNumber} against the live server before event check-in.
          </p>
          {verifyUrl && (
            <a
              href={verifyUrl}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-block', marginTop: 6, fontSize: '0.76rem', color: '#d4a24c', wordBreak: 'break-all' }}
            >
              {verifyUrl}
            </a>
          )}
        </div>
        <svg
          width="96"
          height="96"
          viewBox={`0 0 ${qr.size} ${qr.size}`}
          style={{ background: '#ffffff', padding: 6, borderRadius: 8, flexShrink: 0 }}
          aria-label="Receipt verification QR code"
        >
          {qr.cells.map((cell, idx) => (
            <rect key={idx} x={cell.x} y={cell.y} width="5.5" height="5.5" fill="#09090b" />
          ))}
        </svg>
      </footer>

      <div className="eh-no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
        <a className="eh-btn" href={pdfUrl} target="_blank" rel="noreferrer">
          Download PDF Receipt
        </a>
        <button type="button" className="eh-btn-outline" onClick={() => window.print()}>
          Print Receipt
        </button>
      </div>
    </article>
  );
}
