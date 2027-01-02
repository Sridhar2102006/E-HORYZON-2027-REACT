import { useEffect, useRef, useState } from 'react';
import { EHORYZON_EVENTS } from '../../../config/eventsData';
import { OD_DATES, getOdDocument } from '../../../config/odDocuments';
import { OdViewerModal } from './OdViewerModal';

const EVENT_LIST = Object.values(EHORYZON_EVENTS);

export function OdModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const [eventId, setEventId] = useState('mech-arena');
  const [dateKey, setDateKey] = useState(OD_DATES[0].key);
  const [viewerOpen, setViewerOpen] = useState(false);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !viewerOpen && !d.open) {
      d.showModal();
    } else if ((!open || viewerOpen) && d.open) {
      d.close();
    }
  }, [open, viewerOpen]);

  useEffect(() => {
    if (!open) setViewerOpen(false);
  }, [open]);

  const activeDoc = getOdDocument(eventId, dateKey);

  const handleViewOd = (e) => {
    e.preventDefault();
    setViewerOpen(true);
  };

  return (
    <>
      <dialog
        ref={dialogRef}
        id="od-dialog"
        className="od-dialog"
        aria-labelledby="od-dialog-title"
        onClose={() => {
          if (!viewerOpen) onClose?.();
        }}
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
            Select your event and festival date to view the official On-Duty document uploaded by the event coordinators.
          </p>

          <form className="od-form" onSubmit={handleViewOd}>
            <div className="od-field">
              <label htmlFor="od-event">Select Event</label>
              <select id="od-event" value={eventId} onChange={(e) => setEventId(e.target.value)}>
                {EVENT_LIST.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} ({ev.backLabel})
                  </option>
                ))}
              </select>
            </div>

            <div className="od-field">
              <label htmlFor="od-date">Select Date</label>
              <select id="od-date" value={dateKey} onChange={(e) => setDateKey(e.target.value)}>
                {OD_DATES.map((d) => (
                  <option key={d.key} value={d.key}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="od-actions">
              <button type="submit" className="primary od-submit">
                View OD Document →
              </button>
              <button type="button" className="outline od-cancel" onClick={() => onClose?.()}>
                Close
              </button>
            </div>
          </form>
        </div>
      </dialog>

      <OdViewerModal
        open={open && viewerOpen}
        odDoc={activeDoc}
        onChangeSelection={() => setViewerOpen(false)}
        onClose={() => {
          setViewerOpen(false);
          onClose?.();
        }}
      />
    </>
  );
}
