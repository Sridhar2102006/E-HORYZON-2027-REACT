import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBodyClass } from '../../shared/hooks/useBodyClass';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { SCHEDULE_GROUPS as GROUPS, SCHEDULE_ITEMS as ITEMS } from './schedule.data';
import './schedule.css';

const STORAGE_KEY = 'ehoryzon-2k27-saved-v2';

export function SchedulePage() {
  useDocumentTitle('Event Schedule | E-HORYZON 2K27');
  useBodyClass('sch-page');

  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      const validIds = new Set(ITEMS.map((x) => x.id));
      return Array.isArray(raw) ? raw.filter((id) => validIds.has(id)) : [];
    } catch {
      return [];
    }
  });
  const [modalOpen, setModalOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {}
  }, [savedIds]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (modalOpen && !d.open) d.showModal();
    else if (!modalOpen && d.open) d.close();
  }, [modalOpen]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const toggleSave = (id) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ITEMS.filter(
      (item) =>
        (activeCat === 'all' || item.group === activeCat) &&
        (!q || [item.title, item.arena, item.desc].join(' ').toLowerCase().includes(q))
    );
  }, [activeCat, query]);

  const savedItems = useMemo(() => ITEMS.filter((x) => savedSet.has(x.id)), [savedSet]);

  return (
    <>
      <header className="programme-nav">
        <Link className="brand" to="/" aria-label="E-HORYZON 2K27 home">
          E-HORYZON<span>2K27</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/#events">Events</Link>
          <Link to="/schedule" aria-current="page">
            Schedule
          </Link>
          <Link to="/about">About</Link>
        </nav>
        <button type="button" id="agenda-open" className="agenda-nav" onClick={() => setModalOpen(true)}>
          <span className="bookmark-shape" aria-hidden="true" />
          <span>Saved</span>
          <span id="nav-count" className="agenda-count">
            {savedIds.length}
          </span>
        </button>
      </header>

      <main>
        <section className="sch-hero" aria-labelledby="schedule-title">
          <div className="sch-hero-art" aria-hidden="true" />
          <div className="sch-wrap sch-hero-inner">
            <div>
              <p className="eyebrow">E-HORYZON 2K27 · Event Schedule</p>
              <h1 id="schedule-title">
                Find every event <em>at a glance.</em>
              </h1>
              <p className="sch-lead">
                Filter by arena, search by event name, bookmark your favourites and jump straight to registration.
              </p>
            </div>
            <div className="sch-hero-meta">
              <span className="preview-badge">
                <span /> 2027 Schedule Preview
              </span>
              <span className="sch-meta-text">Official dates &amp; hall timings TBA</span>
            </div>
          </div>
        </section>

        <section className="sch-wrap sch-body" aria-label="Schedule Directory">
          <div className="sch-controls">
            <div className="sch-pills" role="group" aria-label="Filter by arena">
              {[
                ['all', 'All', ITEMS.length],
                ['flagship', 'Pitch For Tomorrow', ITEMS.filter((x) => x.group === 'flagship').length],
                ['fabex', 'FabEX', ITEMS.filter((x) => x.group === 'fabex').length],
                ['technopreneur', 'Technopreneur', ITEMS.filter((x) => x.group === 'technopreneur').length],
                ['talentia', 'Talentia', ITEMS.filter((x) => x.group === 'talentia').length],
                ['workshops', 'Workshops', ITEMS.filter((x) => x.group === 'workshops').length],
                ['thirai', 'Thirai Trivia', ITEMS.filter((x) => x.group === 'thirai').length],
                ['bazaar', 'Udyami Bazzar', ITEMS.filter((x) => x.group === 'bazaar').length]
              ].map(([cat, label, count]) => (
                <button
                  key={cat}
                  type="button"
                  className={`sch-pill${activeCat === cat ? ' active' : ''}`}
                  aria-pressed={activeCat === cat}
                  onClick={() => setActiveCat(cat)}
                >
                  {label} <span>{count}</span>
                </button>
              ))}
            </div>

            <div className="sch-search-row">
              <label className="sch-search">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
                <input
                  type="search"
                  id="sch-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Mech Arena, B-Plan, webKraft…"
                  aria-label="Search events"
                />
              </label>
              <span className="sch-count" id="sch-count" role="status">
                Showing {filtered.length} {filtered.length === 1 ? 'event' : 'events'}
              </span>
            </div>
          </div>

          <div className="sch-list" id="sch-list" aria-live="polite">
            {!filtered.length ? (
              <div className="sch-empty">
                No events match your search. Try clearing the search box or switching to "All".
              </div>
            ) : (
              GROUPS.map((g) => {
                const items = filtered.filter((x) => x.group === g.id);
                if (!items.length) return null;
                return (
                  <section key={g.id} className="sch-group">
                    <div className="sch-group-head">
                      <h2>{g.title}</h2>
                      <span>{g.subtitle}</span>
                    </div>
                    <div className="sch-grid">
                      {items.map((item) => {
                        const isSaved = savedSet.has(item.id);
                        return (
                          <article key={item.id} className="sch-card">
                            <div>
                              <div className="sch-card-top">
                                <span className="sch-arena-tag">{item.arena}</span>
                                <span className="sch-slot">{item.slot}</span>
                              </div>
                              <h3>{item.title}</h3>
                              <p>{item.desc}</p>
                            </div>
                            <div className="sch-card-foot">
                              <span className="sch-venue">{item.venue}</span>
                              <div className="sch-card-actions">
                                <button
                                  type="button"
                                  className={`sch-save-btn${isSaved ? ' saved' : ''}`}
                                  aria-pressed={isSaved}
                                  onClick={() => toggleSave(item.id)}
                                >
                                  <span className="bookmark-shape" aria-hidden="true" />
                                  {isSaved ? 'Saved' : 'Save'}
                                </button>
                                <Link className="sch-go-btn" to={item.url}>
                                  View &amp; Register →
                                </Link>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                );
              })
            )}
          </div>

          <p className="sch-note">
            All 2027 dates, hall assignments and time slots will be updated here once confirmed by the organizing committee. Saved items stay stored on this browser.
          </p>
        </section>
      </main>

      <footer className="programme-footer">
        <Link className="brand" to="/">
          E-HORYZON<span>2K27</span>
        </Link>
        <p>Innovation and Entrepreneurship Forum · Kongu Engineering College</p>
        <Link to="/">Back to home</Link>
      </footer>

      <dialog
        ref={dialogRef}
        id="agenda-dialog"
        className="sch-dialog"
        aria-labelledby="agenda-dialog-title"
        onClose={() => setModalOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setModalOpen(false);
        }}
      >
        <div className="sch-dialog-inner">
          <div className="sch-dialog-head">
            <div>
              <p className="eyebrow" style={{ margin: '0 0 4px' }}>
                Personal Shortlist
              </p>
              <h2 id="agenda-dialog-title">
                Saved Events (<span id="agenda-total">{savedIds.length}</span>)
              </h2>
            </div>
            <button
              type="button"
              className="sch-dialog-close"
              id="agenda-close"
              aria-label="Close saved events"
              onClick={() => setModalOpen(false)}
            >
              ×
            </button>
          </div>
          <div className="sch-dialog-body" id="agenda-items">
            {!savedItems.length ? (
              <div className="sch-empty">
                No saved events yet. Click "Save" on any event to build your quick shortlist.
              </div>
            ) : (
              savedItems.map((item) => (
                <div key={item.id} className="sch-saved-row">
                  <div>
                    <strong>{item.title}</strong>
                    <small>
                      {item.arena} · {item.slot}
                    </small>
                  </div>
                  <div className="sch-saved-actions">
                    <Link className="sch-go-btn" to={item.url} onClick={() => setModalOpen(false)}>
                      Open →
                    </Link>
                    <button
                      type="button"
                      className="sch-remove-btn"
                      aria-label={`Remove ${item.title}`}
                      onClick={() => toggleSave(item.id)}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="sch-dialog-foot">
            <p>Saved locally on this device · Not an official registration.</p>
            {savedIds.length > 0 && (
              <button
                type="button"
                className="clear-agenda"
                id="clear-agenda"
                onClick={() => setSavedIds([])}
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
