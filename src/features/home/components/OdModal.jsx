import { useEffect, useRef, useState } from 'react';
import { EHORYZON_EVENTS } from '../../../config/eventsData';

const EVENT_LIST = Object.values(EHORYZON_EVENTS);

export function OdModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const [rollNo, setRollNo] = useState('');
  const [email, setEmail] = useState('');
  const [eventId, setEventId] = useState('mech-arena');
  const [error, setError] = useState('');
  const [previewResult, setPreviewResult] = useState(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      setError('');
      setPreviewResult(null);
      d.showModal();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  const handleCheck = (e) => {
    e.preventDefault();
    const r = rollNo.trim().toUpperCase();
    const em = email.trim().toLowerCase();
    if (!r) {
      setError('Please enter your KEC Roll Number.');
      return;
    }
    if (!/^[^\s@]+@kongu\.edu$/.test(em)) {
      setError('Please enter a valid @kongu.edu email address.');
      return;
    }
    setError('');
    const ev = EHORYZON_EVENTS[eventId] || EVENT_LIST[0];
    setPreviewResult({
      rollNo: r,
      email: em,
      eventTitle: ev.title,
      category: ev.category
    });
  };

  return (
    <dialog
      ref={dialogRef}
      id="od-dialog"
      className="od-dialog"
      aria-labelledby="od-dialog-title"
      onClose={() => onClose?.()}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose?.();
      }}
    >
      <div className="od-dialog-inner">
        <button type="button" className="dialog-close" aria-label="Close OD portal" onClick={() => onClose?.()}>
          ×
        </button>

        <span className="od-pill">
          <span className="od-pill-dot" aria-hidden="true" />
          Official Student Portal · KEC
        </span>
        <h2 id="od-dialog-title">Get Your On-Duty (OD)</h2>
        <p className="od-lead">
          Verify your E-HORYZON 2K27 event registration to generate your official On-Duty letter.
        </p>

        <div className="od-steps" aria-label="How OD works">
          <div>
            <span>01</span>
            <strong>Register</strong>
          </div>
          <div>
            <span>02</span>
            <strong>Verify ID</strong>
          </div>
          <div>
            <span>03</span>
            <strong>Download OD</strong>
          </div>
        </div>

        {!previewResult ? (
          <form className="od-form" onSubmit={handleCheck} noValidate>
            <div className="od-field">
              <label htmlFor="od-roll">KEC Roll Number</label>
              <input
                id="od-roll"
                type="text"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                placeholder="e.g. 23ADR045"
                required
              />
            </div>
            <div className="od-field">
              <label htmlFor="od-email">KEC Email ID (@kongu.edu)</label>
              <input
                id="od-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@kongu.edu"
                required
              />
            </div>
            <div className="od-field">
              <label htmlFor="od-event">Registered Event</label>
              <select id="od-event" value={eventId} onChange={(e) => setEventId(e.target.value)}>
                {EVENT_LIST.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} ({ev.backLabel})
                  </option>
                ))}
              </select>
            </div>
            {error && <p className="od-error">{error}</p>}
            <div className="od-actions">
              <button type="submit" className="primary od-submit">
                Check OD Status →
              </button>
              <button type="button" className="outline od-cancel" onClick={() => onClose?.()}>
                Close
              </button>
            </div>
          </form>
        ) : (
          <div className="od-result">
            <span className="od-result-badge">Preview Validated</span>
            <strong>{previewResult.rollNo} · {previewResult.eventTitle}</strong>
            <p>
              Verified format for <strong>{previewResult.email}</strong> ({previewResult.category}). Official OD PDF download will unlock once 2027 attendance &amp; registration records go live.
            </p>
            <div className="od-actions">
              <button type="button" className="primary od-submit" onClick={() => setPreviewResult(null)}>
                Check another roll number
              </button>
              <button type="button" className="outline od-cancel" onClick={() => onClose?.()}>
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
