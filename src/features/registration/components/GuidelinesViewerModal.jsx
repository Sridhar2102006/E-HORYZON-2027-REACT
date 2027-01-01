import { useEffect, useMemo, useRef, useState } from 'react';

function highlightHtml(html, query) {
  if (!query) return html;
  const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return html.replace(new RegExp(`(?![^<]*>)(${safe})`, 'gi'), '<mark>$1</mark>');
}

function buildRulebookData(ev) {
  if (ev.rulebook) return ev.rulebook;
  const feeLabel = ev.feeType === 'team' ? `₹${ev.fee} / team` : `₹${ev.fee} / member`;
  return {
    heading: ev.title,
    intro: ev.paragraphs.map((p) => p),
    phases: [
      {
        title: 'Event Format & Rounds',
        bullets: [
          `Category: <strong>${ev.category}</strong> · Registration Fee: <strong>${feeLabel}</strong>.`,
          ev.maxTeam === 1
            ? 'Participation Mode: <strong>Individual</strong>.'
            : `Participation Mode: <strong>Team of 1 to ${ev.maxTeam} members</strong>.`,
          'Detailed round timings and problem briefs will be announced at the venue.'
        ]
      }
    ],
    rules: ev.guidelines,
    judging: [
      'Clarity of execution & originality (40%)',
      'Technical / strategic depth (35%)',
      'Presentation & time adherence (25%)'
    ]
  };
}

export function GuidelinesViewerModal({ open, event: ev, onClose }) {
  const dialogRef = useRef(null);
  const viewportRef = useRef(null);
  const sheetWrapRef = useRef(null);

  const [tocOpen, setTocOpen] = useState(true);
  const [activeSec, setActiveSec] = useState('gv-sec-overview');
  const [pageNum, setPageNum] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [search, setSearch] = useState('');
  const [darkSheet, setDarkSheet] = useState(false);

  const rb = useMemo(() => buildRulebookData(ev), [ev]);
  const feeLabel = ev.feeType === 'team' ? `₹${ev.fee} / team` : `₹${ev.fee} / member`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setSearch('');
      setZoom(100);
      setPageNum(1);
      dialog.showModal();
      if (viewportRef.current) viewportRef.current.scrollTop = 0;
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleScroll = () => {
    const vp = viewportRef.current;
    const wrap = sheetWrapRef.current;
    if (!vp || !wrap) return;
    const sheets = [...wrap.querySelectorAll('.gv-sheet')];
    const mid = vp.scrollTop + vp.clientHeight * 0.4;
    let current = 1;
    sheets.forEach((s, idx) => {
      if (s.offsetTop <= mid) current = idx + 1;
    });
    setPageNum(current);
  };

  const scrollToPage = (targetPage) => {
    const target = sheetWrapRef.current?.querySelector(`.gv-sheet[data-page="${targetPage}"]`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const jumpToSection = (id) => {
    setActiveSec(id);
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePrint = () => {
    const win = window.open('', '_blank', 'width=900,height=720');
    if (!win || !sheetWrapRef.current) return;
    win.document.write(
      `<!doctype html><html><head><title>Guidelines - ${ev.title}</title><style>body{font-family:Arial,sans-serif;max-width:760px;margin:32px auto;color:#18140e;line-height:1.6}h3,h4{margin-top:20px}hr{border:0;border-top:1px solid #ccc;margin:20px 0}.gv-sheet-num,.gv-sheet-kicker{font-size:11px;color:#777;text-transform:uppercase}</style></head><body>${sheetWrapRef.current.innerHTML}</body></html>`
    );
    win.document.close();
    win.focus();
    win.print();
  };

  const handleOpenNewTab = () => {
    if (!sheetWrapRef.current) return;
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Guidelines - ${ev.title} | E-HORYZON 2K27</title><style>body{margin:0;padding:36px 20px;background:#0e0b07;font-family:Arial,Helvetica,sans-serif;display:flex;flex-direction:column;align-items:center;gap:24px}.gv-sheet{max-width:780px;width:100%;background:#fcfaf5;color:#1b1610;border-radius:10px;padding:42px 52px;box-shadow:0 20px 60px #000a;line-height:1.65;box-sizing:border-box}.gv-sheet-kicker{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#9f6f16}.gv-sheet-num{display:block;text-align:right;font-size:11px;color:#8e816b;margin-top:18px}hr{border:0;height:1px;background:#d6cbb6;margin:22px 0}</style></head><body>${sheetWrapRef.current.innerHTML}</body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    window.open(url, '_blank');
  };

  const q = search.trim();

  return (
    <dialog
      ref={dialogRef}
      id="gv-dialog"
      className={`gv-dialog${darkSheet ? ' dark-sheet' : ''}`}
      aria-labelledby="gv-title"
      onClose={() => onClose?.()}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose?.();
      }}
    >
      <div className="gv-header">
        <div className="gv-header-left">
          <h2 className="gv-header-title" id="gv-title">
            Guidelines - {ev.title}
          </h2>
          <span className="gv-header-badge">Official Rulebook</span>
        </div>
        <div className="gv-header-actions">
          <button type="button" className="gv-link-btn" id="gv-newtab" onClick={handleOpenNewTab}>
            Open in new tab ↗
          </button>
          <button type="button" className="gv-close-btn" id="gv-close" onClick={() => onClose?.()}>
            Close
          </button>
        </div>
      </div>

      <div className="gv-toolbar" role="toolbar" aria-label="Document controls">
        <div className="gv-tool-group">
          <button
            type="button"
            className={`gv-tool-btn${tocOpen ? ' active' : ''}`}
            id="gv-toc-toggle"
            title="Toggle table of contents"
            aria-pressed={tocOpen}
            onClick={() => setTocOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 6h16M4 12h10M4 18h14" />
            </svg>{' '}
            Contents
          </button>
          <span className="gv-sep" aria-hidden="true" />
          <button
            type="button"
            className="gv-tool-btn"
            id="gv-prev-page"
            title="Previous page"
            aria-label="Previous page"
            disabled={pageNum <= 1}
            onClick={() => scrollToPage(Math.max(1, pageNum - 1))}
          >
            ‹
          </button>
          <span className="gv-page-ind">
            <span className="gv-page-box" id="gv-page-num">
              {pageNum}
            </span>{' '}
            of <span id="gv-page-total">2</span>
          </span>
          <button
            type="button"
            className="gv-tool-btn"
            id="gv-next-page"
            title="Next page"
            aria-label="Next page"
            disabled={pageNum >= 2}
            onClick={() => scrollToPage(Math.min(2, pageNum + 1))}
          >
            ›
          </button>
        </div>
        <div className="gv-tool-group">
          <button
            type="button"
            className="gv-tool-btn"
            id="gv-zoom-out"
            title="Zoom out"
            aria-label="Zoom out"
            onClick={() => setZoom((z) => Math.max(75, z - 10))}
          >
            −
          </button>
          <span className="gv-zoom-label" id="gv-zoom-label">
            {zoom}%
          </span>
          <button
            type="button"
            className="gv-tool-btn"
            id="gv-zoom-in"
            title="Zoom in"
            aria-label="Zoom in"
            onClick={() => setZoom((z) => Math.min(135, z + 10))}
          >
            +
          </button>
          <button type="button" className="gv-tool-btn" id="gv-zoom-fit" title="Reset zoom" onClick={() => setZoom(100)}>
            Fit
          </button>
          <span className="gv-sep" aria-hidden="true" />
          <input
            type="search"
            className="gv-search"
            id="gv-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find in guidelines…"
            aria-label="Search guidelines"
          />
          <button
            type="button"
            className={`gv-tool-btn${darkSheet ? ' active' : ''}`}
            id="gv-theme-toggle"
            title="Toggle light or dark document sheet"
            onClick={() => setDarkSheet((d) => !d)}
          >
            {darkSheet ? 'Light Sheet' : 'Dark Sheet'}
          </button>
          <button type="button" className="gv-tool-btn" id="gv-print" title="Print or save as PDF" onClick={handlePrint}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="7" />
            </svg>{' '}
            Print
          </button>
        </div>
      </div>

      <div className="gv-workspace">
        <aside className="gv-toc" id="gv-toc" aria-label="Document sections" hidden={!tocOpen}>
          <div className="gv-toc-title">Sections</div>
          {[
            ['gv-sec-overview', '1. Overview'],
            ['gv-sec-structure', '2. Event Structure'],
            ['gv-sec-rules', '3. Rules & Eligibility'],
            ['gv-sec-judging', '4. Judging Criteria']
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
        <div ref={viewportRef} className="gv-viewport" id="gv-viewport" onScroll={handleScroll}>
          <div
            ref={sheetWrapRef}
            className="gv-sheet-wrap"
            id="gv-sheet-wrap"
            style={{ maxWidth: `${Math.round(780 * (zoom / 100))}px` }}
          >
            <article className="gv-sheet" data-page="1">
              <p className="gv-sheet-kicker">
                E-HORYZON 2K27 · {ev.category}
              </p>
              <h3
                id="gv-sec-overview"
                dangerouslySetInnerHTML={{ __html: highlightHtml(rb.heading, q) }}
              />
              {rb.intro.map((p, idx) => (
                <p key={idx} dangerouslySetInnerHTML={{ __html: highlightHtml(p, q) }} />
              ))}
              <hr />
              <h4 id="gv-sec-structure">Event Structure</h4>
              {rb.phases.map((ph, idx) => (
                <div key={idx}>
                  <div
                    className="gv-phase-title"
                    dangerouslySetInnerHTML={{ __html: highlightHtml(ph.title, q) }}
                  />
                  <ul>
                    {ph.bullets.map((b, bIdx) => (
                      <li key={bIdx} dangerouslySetInnerHTML={{ __html: highlightHtml(b, q) }} />
                    ))}
                  </ul>
                </div>
              ))}
              <span className="gv-sheet-num">Page 1 of 2</span>
            </article>

            <article className="gv-sheet" data-page="2">
              <p className="gv-sheet-kicker">E-HORYZON 2K27 · Official Guidelines</p>
              <h4 id="gv-sec-rules">Rules &amp; Eligibility</h4>
              <ul>
                {rb.rules.map((r, idx) => (
                  <li key={idx} dangerouslySetInnerHTML={{ __html: highlightHtml(r, q) }} />
                ))}
              </ul>
              <hr />
              <h4 id="gv-sec-judging">Judging Criteria</h4>
              <ul>
                {rb.judging.map((j, idx) => (
                  <li key={idx} dangerouslySetInnerHTML={{ __html: highlightHtml(j, q) }} />
                ))}
              </ul>
              <hr />
              <p>
                <strong>Venue:</strong> {ev.venue} · <strong>Registration Fee:</strong> {feeLabel}
              </p>
              <p>
                <strong>Event Coordinators:</strong>{' '}
                {ev.coordinators.map((c, idx) => (
                  <span key={idx}>
                    {idx > 0 && ' · '}
                    <strong>{c.name}</strong> ({c.phone})
                  </span>
                ))}
              </p>
              <span className="gv-sheet-num">Page 2 of 2</span>
            </article>
          </div>
        </div>
      </div>
    </dialog>
  );
}
