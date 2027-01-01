import { useEffect, useRef } from 'react';

export function DetailsDialog({ open, label, title, copy, status, doneLabel = 'Close', onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      id="details"
      aria-labelledby="detail-title"
      onClose={() => onClose?.()}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose?.();
      }}
    >
      <div className="dialog-inner">
        <button type="button" className="dialog-close" aria-label="Close details" onClick={() => onClose?.()}>
          ×
        </button>
        <p className="eyebrow" id="detail-label">
          {label}
        </p>
        <h2 id="detail-title">{title}</h2>
        {children || (
          <>
            <p id="detail-copy">{copy}</p>
            {status && (
              <p className="muted" id="detail-status">
                {status}
              </p>
            )}
          </>
        )}
        <button type="button" className="primary dialog-done" onClick={() => onClose?.()}>
          {doneLabel}
        </button>
      </div>
    </dialog>
  );
}
