import { useEffect, useRef, useState } from 'react';
import '../../../shared/styles/doc-viewer.css';

function highlightHtml(html, query) {
  if (!query) return html;
  const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return html.replace(new RegExp(`(?![^<]*>)(${safe})`, 'gi'), '<mark>$1</mark>');
}

export function OdViewerModal({ open, odDoc, onClose, onChangeSelection }) {
  const dialogRef = useRef(null);
  const viewportRef = useRef(null);
  const sheetWrapRef = useRef(null);

  const [tocOpen, setTocOpen] = useState(true);
  const [activeSec, setActiveSec] = useState('od-sec-header');
  const [zoom, setZoom] = useState(100);
  const [search, setSearch] = useState('');
  const [darkSheet, setDarkSheet] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setSearch('');
      setZoom(100);
      dialog.showModal();
      if (viewportRef.current) viewportRef.current.scrollTop = 0;
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  if (!odDoc) return null;

  const { event: ev, date, status, fileUrl, fileType, uploadedBy, uploadedAt } = odDoc;
  const isUploaded = status === 'uploaded' && Boolean(fileUrl);
  const q = search.trim();

  const jumpToSection = (id) => {
    setActiveSec(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrint = () => {
    if (isUploaded) {
      window.open(fileUrl, '_blank');
      return;
    }
    const win = window.open('', '_blank', 'width=900,height=720');
    if (!win || !sheetWrapRef.current) return;
    win.document.write(
      `<!doctype html><html><head><title>OD Letter - ${ev.title} (${date.shortLabel})</title><style>body{font-family:Arial,sans-serif;max-width:760px;margin:32px auto;color:#18140e;line-height:1.6}h3,h4{margin-top:20px}hr{border:0;border-top:1px solid #ccc;margin:20px 0}.od-sheet-head{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #c79a42;padding-bottom:12px}.od-sheet-logo{height:40px}.od-sheet-meta-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px;border:1px solid #ccc;margin:14px 0}</style></head><body>${sheetWrapRef.current.innerHTML}</body></html>`
    );
    win.document.close();
    win.focus();
    win.print();
  };

  const handleOpenNewTab = () => {
    if (isUploaded) {
      window.open(fileUrl, '_blank');
      return;
    }
    if (!sheetWrapRef.current) return;
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>OD Letter - ${ev.title} | E-HORYZON 2K27</title><style>body{margin:0;padding:36px 20px;background:#0e0b07;font-family:Arial,Helvetica,sans-serif;display:flex;flex-direction:column;align-items:center;gap:24px}.gv-sheet{max-width:780px;width:100%;background:#fcfaf5;color:#1b1610;border-radius:10px;padding:42px 52px;box-shadow:0 20px 60px #000a;line-height:1.65;box-sizing:border-box}.gv-sheet-kicker{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#9f6f16}.od-sheet-head{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #c79a42;padding-bottom:12px;margin-bottom:16px}.od-sheet-logo{height:42px}.od-sheet-meta-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 18px;padding:14px;border:1px solid #dfd3bd;background:#f5efe2;border-radius:8px;margin:14px 0}.od-sheet-status{padding:12px 14px;border-left:3px solid #c79a42;background:#f5ebd6;font-size:13px}hr{border:0;height:1px;background:#d6cbb6;margin:22px 0}</style></head><body>${sheetWrapRef.current.innerHTML}</body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    window.open(url, '_blank');
  };

  return (
    <dialog
      ref={dialogRef}
      id="od-viewer-dialog"
      className={`gv-dialog${darkSheet ? ' dark-sheet' : ''}`}
      aria-labelledby="od-viewer-title"
      onClose={() => onClose?.()}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose?.();
      }}
    >
      <div className="gv-header">
        <div className="gv-header-left">
          <h2 className="gv-header-title" id="od-viewer-title">
            On-Duty (OD) — {ev.title} ({date.shortLabel})
          </h2>
          <span className="gv-header-badge">{isUploaded ? 'Coordinator Uploaded' : 'Official OD View'}</span>
        </div>
        <div className="gv-header-actions">
          <button type="button" className="gv-link-btn" onClick={() => onChangeSelection?.()}>
            Change Event / Date
          </button>
          <button type="button" className="gv-link-btn" id="od-newtab" onClick={handleOpenNewTab}>
            Open in new tab ↗
          </button>
          <button type="button" className="gv-close-btn" id="od-viewer-close" onClick={() => onClose?.()}>
            Close
          </button>
        </div>
      </div>

      <div className="gv-toolbar" role="toolbar" aria-label="OD document controls">
        <div className="gv-tool-group">
          <button
            type="button"
            className={`gv-tool-btn${tocOpen ? ' active' : ''}`}
            aria-pressed={tocOpen}
            onClick={() => setTocOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 6h16M4 12h10M4 18h14" />
            </svg>{' '}
            Contents
          </button>
          <span className="gv-sep" />
          <span className="gv-page-ind">
            Page <span className="gv-page-box">1</span> of <span>1</span>
          </span>
        </div>

        <div className="gv-tool-group">
          <button type="button" className="gv-tool-btn" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(70, z - 10))}>
            −
          </button>
          <span className="gv-zoom-label">{zoom}%</span>
          <button type="button" className="gv-tool-btn" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(140, z + 10))}>
            +
          </button>
          <span className="gv-sep" />
          {!isUploaded && (
            <input
              type="search"
              className="gv-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Find in OD…"
              aria-label="Search OD document"
            />
          )}
          <button
            type="button"
            className={`gv-tool-btn${darkSheet ? ' active' : ''}`}
            aria-pressed={darkSheet}
            onClick={() => setDarkSheet((d) => !d)}
          >
            {darkSheet ? 'Light Page' : 'Dark Page'}
          </button>
          <button type="button" className="gv-tool-btn" onClick={handlePrint}>
            {isUploaded ? 'Download / Print' : 'Print'}
          </button>
        </div>
      </div>

      <div className="gv-workspace">
        <aside className="gv-toc" hidden={!tocOpen} aria-label="OD sections">
          <div className="gv-toc-title">Document Sections</div>
          {[
            ['od-sec-header', '01. Circular Header'],
            ['od-sec-details', '02. Event & Date Details'],
            ['od-sec-coord', '03. Coordinator Sign-off']
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`gv-toc-item${activeSec === id ? ' active' : ''}`}
              onClick={() => jumpToSection(id)}
            >
              {label}
            </button>
          ))}
        </aside>

        <div ref={viewportRef} className="gv-viewport">
          <div ref={sheetWrapRef} className="gv-sheet-wrap" style={{ maxWidth: `${Math.round((780 * zoom) / 100)}px` }}>
            {isUploaded ? (
              <article className="gv-sheet" data-page="1">
                <p className="gv-sheet-kicker">
                  Uploaded by {uploadedBy || 'Event Coordinator'} {uploadedAt ? `· ${uploadedAt}` : ''}
                </p>
                <h3>
                  {ev.title} — Official OD ({date.label})
                </h3>
                {fileType === 'image' ? (
                  <img className="od-doc-img" src={fileUrl} alt={`On-Duty document for ${ev.title} on ${date.label}`} />
                ) : (
                  <iframe className="od-doc-frame" src={fileUrl} title={`On-Duty PDF for ${ev.title}`} />
                )}
                <span className="gv-sheet-num">Page 1 / 1</span>
              </article>
            ) : (
              <article className="gv-sheet" data-page="1">
                <div className="od-sheet-head" id="od-sec-header">
                  <div>
                    <p className="gv-sheet-kicker">Kongu Engineering College · Perundurai, Erode</p>
                    <h3 style={{ marginBottom: 4 }}>Innovation and Entrepreneurship Forum (IEF@KEC)</h3>
                    <p style={{ margin: 0, fontSize: '13px', opacity: 0.85 }}>
                      E-HORYZON 2K27 · Official On-Duty (OD) Circular
                    </p>
                  </div>
                  <img className="od-sheet-logo" src="/assets/kec.webp" alt="Kongu Engineering College" />
                </div>

                <div className="od-sheet-status" role="status">
                  <strong>Coordinator OD Upload Pending:</strong> The signed On-Duty sheet for{' '}
                  <strong>{ev.title}</strong> on <strong>{date.label}</strong> has not yet been uploaded by the
                  respective event coordinators. Once uploaded, the official PDF/document will appear directly in this
                  page viewer.
                </div>

                <h4 id="od-sec-details">Event &amp; Schedule Details</h4>
                <div className="od-sheet-meta-grid">
                  <div>
                    <small>Event Name</small>
                    <strong dangerouslySetInnerHTML={{ __html: highlightHtml(ev.title, q) }} />
                  </div>
                  <div>
                    <small>Category / Track</small>
                    <strong dangerouslySetInnerHTML={{ __html: highlightHtml(ev.category, q) }} />
                  </div>
                  <div>
                    <small>Selected Date</small>
                    <strong dangerouslySetInnerHTML={{ __html: highlightHtml(date.label, q) }} />
                  </div>
                  <div>
                    <small>Venue</small>
                    <strong dangerouslySetInnerHTML={{ __html: highlightHtml(ev.venue, q) }} />
                  </div>
                </div>

                <p
                  dangerouslySetInnerHTML={{
                    __html: highlightHtml(
                      `This official On-Duty (OD) circular covers verified participants of ${ev.title} attending E-HORYZON 2K27 on ${date.label} at Kongu Engineering College.`,
                      q
                    )
                  }}
                />

                <hr />

                <h4 id="od-sec-coord">Respective Event Coordinators</h4>
                <ul>
                  {ev.coordinators.map((c, idx) => (
                    <li
                      key={idx}
                      dangerouslySetInnerHTML={{
                        __html: highlightHtml(`Coordinator ${idx + 1}: <strong>${c.name}</strong> — ${c.phone}`, q)
                      }}
                    />
                  ))}
                </ul>

                <span className="gv-sheet-num">Page 1 / 1</span>
              </article>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
