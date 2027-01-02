import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EHORYZON_EVENTS, EVENT_ART } from '../../config/eventsData';
import { ArenaNav } from '../../shared/components/ArenaNav';
import { DetailsDialog } from '../../shared/components/DetailsDialog';
import { useBodyClass } from '../../shared/hooks/useBodyClass';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import '../../shared/styles/categories.css';
import './registration.css';
import '../flagship/pitch-for-tomorrow/pitch-for-tomorrow.css';
import { GuidelinesViewerModal } from './components/GuidelinesViewerModal';
import { RegistrationStudio } from './components/RegistrationStudio';
import { getInitials } from '../../shared/utils/formatters';

const PFT_THEMES = [
  ['Day 1 · Smart Infrastructure & Industrial Innovation', 'Smart cities, manufacturing and industrial solutions', '✦'],
  ['Day 2 · AgriTech & Health Care', 'Agricultural innovation and healthcare systems', '✚'],
  ['Day 3 · AI & Cyber Security', 'Intelligent systems, automation and security', '◇'],
  ['Day 4 · Sustainable Mobility & Green Innovation', 'Clean energy, EVs and sustainability', '✳'],
  ['Day 5 · Open Innovation', 'Bold ideas beyond conventional tracks', '✧']
];

const TALENTIA_SEGMENTS = [
  ['Day 1 · Singing', 'Solo (₹100) · Duet (₹200) · Group up to 5 (₹250)', '♪'],
  ['Day 2 · Dance', 'Solo (₹100) · Duo (₹200) · Group up to 5 (₹250)', '✦'],
  ['Day 3 · Open Talent Showcase', 'Individual (₹100) · Team up to 5 (₹250) · +₹50/extra up to 15', '✧']
];

const GLYPHS = ['✦', '✳', '◇', '✚', '✧'];
const RULE_FALLBACK_LABELS = ['Team format', 'Eligibility', 'Requirements', 'Competition format', 'Evaluation'];

export function EventDetailPage({ eventId = 'mech-arena', isDedicatedPft = false }) {
  const ev = EHORYZON_EVENTS[eventId] || EHORYZON_EVENTS['mech-arena'];
  const isEditorial = ev.id !== 'thirai-trivia';
  const isTalentia = ev.id === 'talentia';
  const art = EVENT_ART[ev.id] || '/assets/lion-magnate.png';
  const isSvgArt = art.endsWith('.svg');

  const bodyClasses = ['ev-page'];
  if (isEditorial) bodyClasses.push('ev-pft');
  if (isDedicatedPft) bodyClasses.push('pft-page');
  if (isEditorial && !isDedicatedPft && isSvgArt) bodyClasses.push('ev-svg-art');

  useDocumentTitle(`${ev.title} | E-HORYZON 2K27`);
  useBodyClass(bodyClasses);

  const [guidelinesOpen, setGuidelinesOpen] = useState(false);
  const [infoModal, setInfoModal] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState('');

  const words = ev.title.trim().split(/\s+/);
  const lastWord = words.pop();
  const prefixWords = words.join(' ');

  const feeLabel =
    ev.feeType === 'tiered'
      ? '₹100 – ₹750 (tiered)'
      : ev.feeType === 'team'
        ? `₹${ev.fee} / team`
        : ev.interFee
          ? `₹${ev.fee} (KEC) / ₹${ev.interFee} (Inter)`
          : `₹${ev.fee} / member`;
  const isWorkshop = /workshop/i.test(ev.category);

  const highlightItems = isDedicatedPft
    ? PFT_THEMES
    : isTalentia
      ? TALENTIA_SEGMENTS
      : ev.guidelines.slice(0, 5).map((g, i) => {
        const parts = g.split(/:\s*/);
        return parts.length > 1
          ? [parts[0], parts.slice(1).join(': '), GLYPHS[i % GLYPHS.length]]
          : [RULE_FALLBACK_LABELS[i % RULE_FALLBACK_LABELS.length], g, GLYPHS[i % GLYPHS.length]];
      });

  return (
    <>
      {isDedicatedPft ? (
        <ArenaNav active="flagship" />
      ) : (
        <header className="ev-topbar">
          <Link className="ev-back" id="ev-back" to={ev.backUrl || '/'}>
            ← Back to <span id="ev-back-label">{ev.backLabel || 'Events'}</span>
          </Link>
          <div className="ev-topbar-right">
            <span className="ev-cat-pill" id="ev-cat-pill">
              {ev.category}
            </span>
            <Link className="brand" to="/">
              E-HORYZON<span>2K27</span>
            </Link>
          </div>
        </header>
      )}

      <main>
        {isEditorial && (
          <>
            <section className="pft-hero" id="pft-hero" aria-labelledby="pft-hero-title">
              <div
                className="pft-hero-art"
                style={!isDedicatedPft ? { '--hero-art': `url(${art})` } : undefined}
                aria-hidden="true"
              />
              <div className="pft-hero-shade" aria-hidden="true" />
              <div className="pft-hero-content">
                <p className="pft-eyebrow">
                  {isDedicatedPft ? 'FLAGSHIP INNOVATION CHALLENGE' : ev.category.toUpperCase()}
                </p>
                <h1 id="pft-hero-title">
                  {prefixWords && (
                    <>
                      {prefixWords}
                      <br />
                    </>
                  )}
                  <em>{lastWord}.</em>
                </h1>
                <p className="pft-hero-lead">
                  {isDedicatedPft
                    ? 'Present your prototype, business model and impact roadmap to industry leaders, investors and ecosystem mentors.'
                    : `${ev.tagline}${ev.paragraphs[1] ? ' ' + ev.paragraphs[1] : ''}`}
                </p>
                <div className="pft-prize">
                  <span className="pft-prize-label">
                    {isDedicatedPft || ev.prizePool
                      ? 'PRIZE POOL'
                      : ev.id === 'ipl-auction'
                        ? 'EVENT FORMAT'
                        : 'TEAM FORMAT'}
                  </span>
                  <strong>
                    {isDedicatedPft
                      ? '₹3,00,000'
                      : ev.prizePool
                        ? ev.prizePool
                        : ev.id === 'ipl-auction'
                          ? 'Mega Auction'
                          : ev.maxTeam === 1
                            ? 'Solo Entry'
                            : `Up to ${ev.maxTeam} Members`}
                  </strong>
                </div>
                <div className="pft-hero-actions">
                  <a className="pft-gold-btn" href="#reg-heading">
                    Register now
                  </a>
                  <button
                    type="button"
                    className="pft-outline-btn"
                    id="pft-guidelines-btn"
                    onClick={() => setGuidelinesOpen(true)}
                  >
                    View guidelines
                  </button>
                </div>
                {/* <p className="pft-hero-note">
                  {isDedicatedPft ? '2027 dates to be announced · Maharaja Auditorium, KEC' : `${ev.date} · ${ev.venue}`}
                </p> */}
              </div>
            </section>

            <div className="pft-facts" aria-label="Event facts">
              <div>
                <small>Date</small>
                <strong>{isDedicatedPft ? '2027 · TBA' : ev.date}</strong>
              </div>
              <div>
                <small>Venue</small>
                <strong>{ev.venue}</strong>
              </div>
              <div>
                <small>Team size</small>
                <strong>{ev.maxTeam === 1 ? 'Individual (1)' : `Up to ${ev.maxTeam} members`}</strong>
              </div>
              <div>
                <small>Registration fee</small>
                <strong>{feeLabel}</strong>
              </div>
            </div>
          </>
        )}

        <div className="ev-wrap ev-wrap-split">
          <section className="ev-overview" aria-labelledby="ev-title">
            <div className="ev-head">
              <div>
                <h1 className="ev-title" id="ev-title">
                  {ev.title}
                </h1>
                <p className="ev-tagline" id="ev-tagline">
                  {ev.tagline}
                </p>
              </div>
              <button
                type="button"
                className="ev-guidelines-btn"
                id="ev-guidelines-btn"
                onClick={() => setGuidelinesOpen(true)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <path d="M9 12h6M9 16h4" />
                </svg>
                Guidelines
              </button>
            </div>

            <section className="ev-editorial-section" aria-labelledby="contact-heading">
              <h2 className="ev-editorial-heading" id="contact-heading">
                Event <em>coordinators.</em>
              </h2>
              <div className="ev-contact-grid" id="ev-coords">
                {ev.coordinators.map((c, idx) => (
                  <div key={idx} className="ev-coord">
                    <div className="ev-coord-left">
                      <div className="ev-coord-avatar">
                        <div className="ev-coord-avatar-inner">
                          {c.photo ? <img src={c.photo} alt={c.name} /> : getInitials(c.name)}
                        </div>
                      </div>
                      <div className="ev-coord-info">
                        <span className="ev-coord-role">Coordinator {idx + 1}</span>
                        <strong className="ev-coord-name">{c.name}</strong>
                        <span className="ev-coord-phone">{c.phone}</span>
                      </div>
                    </div>
                    <span className="ev-coord-icon">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z" />
                      </svg>
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {isEditorial && ev.backUrl !== '/fabex' && (
              <section className="ev-editorial-section" id="pft-themes-wrap" aria-labelledby="pft-theme-heading">
                <h2 className="ev-editorial-heading" id="pft-theme-heading">
                  {isDedicatedPft ? (
                    <>
                      Choose your <em>arena.</em>
                    </>
                  ) : isTalentia ? (
                    <>
                      Choose your <em>segment.</em>
                    </>
                  ) : isWorkshop ? (
                    <>
                      Workshop <em>guidelines.</em>
                    </>
                  ) : (
                    <>
                      Event <em>guidelines.</em>
                    </>
                  )}
                </h2>

                {isDedicatedPft || isTalentia ? (
                  <div className="pft-themes" role="group" aria-label={isTalentia ? 'Talentia segments' : 'Innovation themes'}>
                    {highlightItems.map(([title, desc, glyph]) => {
                      const isSelected = selectedTheme === title;
                      return (
                        <button
                          key={title}
                          type="button"
                          className={`pft-theme${isSelected ? ' is-selected' : ''}`}
                          aria-pressed={isSelected}
                          onClick={() => setSelectedTheme((prev) => (prev === title ? '' : title))}
                        >
                          <span className="pft-theme-visual" aria-hidden="true">
                            {glyph}
                          </span>
                          <span>
                            <strong>{title}</strong>
                            <small>{desc}</small>
                          </span>
                          <span className="pft-select-mark">{isSelected ? 'Selected' : 'Select'}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <dl className="ev-rules">
                    {highlightItems.map(([title, desc]) => (
                      <div key={title} className="ev-rule">
                        <dt>
                          <strong>{title}</strong>
                        </dt>
                        <dd>
                          <p>{desc}</p>
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </section>
            )}

            <div className="ev-desc" id="ev-desc">
              {ev.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="ev-chips" id="ev-chips">
              <span className="ev-chip">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="3" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
                {ev.date}
              </span>
              <span className="ev-chip">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s7-6.2 7-11.2a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
                  <circle cx="12" cy="9.8" r="2.5" />
                </svg>
                {ev.venue}
              </span>
              <span className="ev-chip">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M3 19c0-3.2 2.7-5 6-5s6 1.8 6 5" />
                  <circle cx="17" cy="9" r="2.5" />
                  <path d="M16 14.2c2.4.4 4.5 1.8 4.5 4.8" />
                </svg>
                {ev.maxTeam === 1 ? 'Individual Event' : `Team size: up to ${ev.maxTeam}`}
              </span>
              <span className="ev-chip">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 4h12M6 9h12M6 4c4.5 0 7 2 7 5s-2.5 5-7 5l8 6" />
                </svg>
                {feeLabel}
              </span>
            </div>

            {/* <div className="ev-whatsapp-row ev-whatsapp-locked">
              <div className="ev-whatsapp-lock-copy">
                <span className="reg-lock-icon" aria-hidden="true" />
                <p className="ev-whatsapp-note">
                  Official WhatsApp group access unlocks only after registration &amp; payment confirmation.
                </p>
              </div>
              <a className="ev-whatsapp-unlock-link" href="#registration">
                Register to unlock ↓
              </a>
            </div> */}
          </section>

          {isDedicatedPft && !selectedTheme ? (
            <section className="reg-card talentia-reg-gate" id="registration" aria-labelledby="pft-gate-heading">
              <div className="talentia-gate-seam" aria-hidden="true" />
              <div className="talentia-gate-body">
                <span className="talentia-gate-pill">01 · Select Theme First</span>
                <h2 id="pft-gate-heading">Choose a daily theme</h2>
                <p>
                  Select any of the five daily themes under <strong>Choose your arena</strong> on the left to unlock and
                  open Pitch Forge registration.
                </p>
              </div>
            </section>
          ) : isDedicatedPft ? (
            <div key={selectedTheme} className="talentia-reg-reveal">
              <span className="talentia-shutter talentia-shutter-left" aria-hidden="true" />
              <span className="talentia-shutter talentia-shutter-right" aria-hidden="true" />
              <span className="talentia-split-seam" aria-hidden="true" />
              <div className="talentia-selected-bar">
                <span>Selected Theme</span>
                <strong>{selectedTheme}</strong>
              </div>
              <RegistrationStudio
                event={ev}
                selectedTheme={selectedTheme}
                onUpiPreview={(amount) =>
                  setInfoModal({
                    label: 'Payment Preview',
                    title: `UPI Payment · ₹${amount}`,
                    copy: `In the live 2027 portal, tapping Pay using UPI App will launch PhonePe, Paytm, BHIM or GPay with the official IEF@KEC UPI handle for ₹${amount}.`,
                    status: 'No live transactions are processed in this preview.'
                  })
                }
                onWhatsappPreview={(eventItem) =>
                  setInfoModal({
                    label: 'Unlocked Community Channel',
                    title: `${eventItem.title} · WhatsApp Group`,
                    copy: `Your registration is recorded. In production, the verified server-owned invite link for ${eventItem.title} opens directly from here.`,
                    status: 'You can also reach the event coordinators listed above for queries.'
                  })
                }
              />
            </div>
          ) : (
            <RegistrationStudio
              event={ev}
              selectedTheme={selectedTheme}
              onUpiPreview={(amount) =>
                setInfoModal({
                  label: 'Payment Preview',
                  title: `UPI Payment · ₹${amount}`,
                  copy: `In the live 2027 portal, tapping Pay using UPI App will launch PhonePe, Paytm, BHIM or GPay with the official IEF@KEC UPI handle for ₹${amount}.`,
                  status: 'No live transactions are processed in this preview.'
                })
              }
              onWhatsappPreview={(eventItem) =>
                setInfoModal({
                  label: 'Unlocked Community Channel',
                  title: `${eventItem.title} · WhatsApp Group`,
                  copy: `Your registration is recorded. In production, the verified server-owned invite link for ${eventItem.title} opens directly from here.`,
                  status: 'You can also reach the event coordinators listed above for queries.'
                })
              }
            />
          )}
        </div>
      </main>

      <footer>
        <div className="footer-main">
          <img src="/assets/kec.webp" alt="Kongu Engineering College — Transform Yourself" />
          <p>
            <strong>INNOVATION AND ENTREPRENEURSHIP FORUM</strong>
            <br />
            Kongu Engineering College, Perundurai, Erode
            <br />
            <span>Contact details to be announced.</span>
          </p>
          <nav aria-label="Footer">
            <Link to="/">Home</Link>
            <Link to="/fabex">FabEX</Link>
            <Link to="/technopreneur">Technopreneur</Link>
            <Link to="/talentia">Talentia</Link>
            <Link to="/thirai-trivia">Thirai Trivia</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2027 E-HORYZON · Design preview</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>

      <DetailsDialog
        open={Boolean(infoModal)}
        label={infoModal?.label || ''}
        title={infoModal?.title || ''}
        copy={infoModal?.copy || ''}
        status={infoModal?.status || ''}
        doneLabel="Close"
        onClose={() => setInfoModal(null)}
      />

      <GuidelinesViewerModal open={guidelinesOpen} event={ev} onClose={() => setGuidelinesOpen(false)} />
    </>
  );
}
