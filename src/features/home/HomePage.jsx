import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ParticleBackground } from '../../shared/animations/ParticleBackground';
import { PitchTrophy3D } from '../../shared/animations/PitchTrophy3D';
import { DetailsDialog } from '../../shared/components/DetailsDialog';
import { Footer } from '../../shared/components/Footer';
import { OdModal } from './components/OdModal';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { useScrollReveal } from '../../shared/hooks/useScrollReveal';
import './home.css';

const DETAILS_MAP = {
  register: [
    'Registration',
    'Registration is not open in this preview.',
    'The official event list, eligibility, entry fees and registration window need to be confirmed before live registration is enabled.',
    'No registrations or payments are collected here.'
  ],
  flagship: [
    'Flagship Event · Maharaja Auditorium',
    'Pitch For Tomorrow',
    'The ultimate startup showcase and innovation challenge — a full day event featuring a ₹1,50,000 prize pool across five themes: (1) Mobility and Industry 4.0, (2) Clean and green Tech (sustainability), (3) AI and Deeptech, (4) Agritech and healthcare, and (5) Open innovation.',
    'Official 2027 dates, rules and eligibility will follow the organizer announcement.'
  ],
  technical: [
    'Technical · 6 Events',
    'FabEX',
    'Features 6 technical & culinary events focused on engineering challenges, design, web and food innovation.',
    'Individual event titles, rules, fees and dates are awaiting confirmation.'
  ],
  business: [
    'Entrepreneurship · 4 Events',
    'Technopreneur',
    'Features 4 entrepreneurship events covering auction strategy, trading, business plans and digital reels.',
    'Individual event titles, rules, fees and registration details are awaiting confirmation.'
  ],
  workshops: [
    'Workshops · 5 Workshops',
    'Talentia',
    'Features 5 hands-on workshops built for practical learning and specialist sessions.',
    'Workshop topics, trainers, dates and capacity are awaiting confirmation.'
  ],
  movies: [
    'Movies · Special Event',
    'Thirai Trivia',
    'A cinema showcase featuring innovative short films and tribute videos (Intra College Only).',
    'Final rounds, rules, dates and registration details are awaiting confirmation.'
  ],
  shops: [
    'Marketplace · Campus Pop-Up Fair',
    'Udyami Bazzar',
    'A vibrant student-run marketplace featuring indie ventures, handmade goods, food pop-ups, creator booths and live commerce across the Kongu Engineering College campus.',
    'Final stall count, layout, dates and vendor guidelines are awaiting confirmation.'
  ],
  'bazaar-stall': [
    'Udyami Bazzar · Stall Booking',
    'Stall bookings open soon',
    'Interested student entrepreneurs, creators and pop-up vendors can apply once the official 2027 bazaar guidelines and slot allocation window are published.',
    'No stall applications or payments are collected in this preview.'
  ],
  rules: [
    'Rules and eligibility',
    'Official rules coming soon',
    'Rules and eligibility should be published per event alongside the official 2027 program.',
    'No 2026 rules have been assumed to apply to 2027.'
  ],
  guests: [
    'Guest reveal',
    'Lineup to be announced',
    'Confirmed guest profiles will be published when the organizer announces them.',
    'No guest names or portraits are used as placeholders.'
  ],
  od: [
    'On-Duty (OD) Letter',
    'OD portal opens with 2027 launch',
    'Registered participants of E-HORYZON 2K27 events will be able to request and download their official On-Duty (OD) letter once event attendance is verified.',
    'No live OD letters are generated in this design preview.'
  ]
};

const ARENA_ITEMS = [
  {
    key: 'technical',
    cls: 'technical',
    tab: 'Technical',
    tag: 'Technical',
    count: '6 Events',
    title: 'FabEX',
    route: '/fabex',
    desc: '6 technical & culinary events across engineering, design, web and food innovation.'
  },
  {
    key: 'business',
    cls: 'business',
    tab: 'Entrepreneurship',
    tag: 'Entrepreneurship',
    count: '4 Events',
    title: 'Technopreneur',
    route: '/technopreneur',
    desc: '4 entrepreneurship events for business thinking, pitching and strategy.'
  },
  {
    key: 'workshops',
    cls: 'workshops',
    tab: 'Workshops',
    tag: 'Workshops',
    count: '5 Workshops',
    title: 'Talentia',
    route: '/talentia',
    desc: '5 hands-on workshops to turn knowledge into practical capability.'
  },
  {
    key: 'movies',
    cls: 'movies',
    tab: 'Movies',
    tag: 'Movies',
    count: 'Special Event',
    title: 'Thirai\nTrivia',
    route: '/thirai-trivia',
    desc: 'Innovative Short Film & Tribute Videos (Intra College Only).'
  }
];

const GUEST_DOSSIERS = [
  ['Keynote Speaker', 'SPOTLIGHT 01 · KEYNOTE SPEAKER', 'Opening keynote speaker identity will be unveiled upon official organizer confirmation.'],
  ['Founder & CEO', 'SPOTLIGHT 02 · FOUNDER & CEO', 'Startup founder spotlight — real-world lessons on scaling from zero to market leadership.'],
  ['Tech Visionary', 'SPOTLIGHT 03 · TECH VISIONARY', 'Technology pioneer bringing deep-tech insights and future-of-engineering perspectives.'],
  ['Venture Partner', 'SPOTLIGHT 04 · VENTURE PARTNER', 'Investor & ecosystem builder sharing what makes student-led ventures fundable.'],
  ['Industry Leader', 'SPOTLIGHT 05 · INDUSTRY LEADER', 'Enterprise & manufacturing leader bridging campus innovation with industry impact.'],
  ['Special Guest', 'SPOTLIGHT 06 · SPECIAL GUEST', 'Special festival guest announcement — stay tuned for the grand reveal ahead of E-HORYZON 2K27.']
];

const INSTITUTIONAL_LOGOS = [
  { src: '/assets/assuring.webp', alt: 'Kongu — Assuring the best' },
  { src: '/assets/college.webp', alt: 'Kongu Engineering College' },
  { src: '/assets/iic.webp', alt: "Institution's Innovation Council" },
  { src: '/assets/emdc.webp', alt: 'EMDC', cls: 'emdc' },
  { src: '/assets/tbi.webp', alt: 'TBI KEC' },
  { src: '/assets/idealab.webp', alt: 'AICTE IDEA Lab' }
];

const TOP_BASE = [2.1, 1.25, 0.45, -0.35];
const BOT_BASE = [2.45, 1.57, 0.68];

export function HomePage() {
  useDocumentTitle('E-HORYZON 2K27 | Innovation and Entrepreneurship Forum');
  useScrollReveal('.pitch-card,.bazaar-card,.guest-deck,.feature-grid,.event-card,.schedule-panel');

  const navigate = useNavigate();
  const heroRef = useRef(null);
  const introRef = useRef(null);
  const lightCanvasRef = useRef(null);
  const sceneCanvasRef = useRef(null);
  const pitchParticlesRef = useRef(null);
  const arenaStageRef = useRef(null);
  const topNodesRef = useRef([]);
  const botNodesRef = useRef([]);

  const [paused, setPaused] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );
  const [introKey, setIntroKey] = useState(0);
  const [modalKey, setModalKey] = useState(null);
  const [odOpen, setOdOpen] = useState(false);

  // Countdown state
  const [countdown, setCountdown] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });
  const targetTimestamp = new Date('2027-02-19T09:00:00+05:30').getTime();

  useEffect(() => {
    function tick() {
      const total = Math.max(0, Math.floor((targetTimestamp - Date.now()) / 1000));
      setCountdown({
        days: String(Math.floor(total / 86400)).padStart(2, '0'),
        hours: String(Math.floor((total % 86400) / 3600)).padStart(2, '0'),
        minutes: String(Math.floor((total % 3600) / 60)).padStart(2, '0'),
        seconds: String(total % 60).padStart(2, '0')
      });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetTimestamp]);

  // Pitch For Tomorrow spinning golden particles
  useEffect(() => {
    const pitchCanvas = pitchParticlesRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!pitchCanvas || reducedMotion) return;

    const ctx = pitchCanvas.getContext('2d');
    const resize = () => {
      const rect = pitchCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pitchCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
      pitchCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const orbs = Array.from({ length: 38 }, (_, i) => ({
      angle: (i / 38) * Math.PI * 2 + Math.random() * 0.4,
      speed: 0.005 + Math.random() * 0.006,
      rx: 68 + Math.random() * 110,
      ry: 20 + Math.random() * 44,
      yOffset: (Math.random() - 0.5) * 210,
      size: 1.2 + Math.random() * 2.4,
      alpha: 0.35 + Math.random() * 0.65
    }));

    let rafId = 0;
    const drawParticles = () => {
      const w = pitchCanvas.clientWidth;
      const h = pitchCanvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.48;

      orbs.forEach((p) => {
        p.angle += p.speed;
        const x = cx + Math.cos(p.angle) * p.rx;
        const y = cy + p.yOffset + Math.sin(p.angle) * p.ry;
        const depth = (Math.sin(p.angle) + 1) * 0.5;
        const r = p.size * (0.7 + depth * 0.6);
        const a = p.alpha * (0.35 + depth * 0.65);

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 218, 134, ${a.toFixed(2)})`;
        ctx.shadowColor = 'rgba(245, 200, 88, 0.9)';
        ctx.shadowBlur = 8;
        ctx.fill();
      });

      rafId = requestAnimationFrame(drawParticles);
    };
    rafId = requestAnimationFrame(drawParticles);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Arena Carousel state & orbit animation
  const [arenaActive, setArenaActive] = useState(0);
  const [arenaAutoPaused, setArenaAutoPaused] = useState(false);
  const orbitRef = useRef({ angle: 0, target: 0, raf: null });
  const dragRef = useRef(null);
  const suppressClickUntilRef = useRef(0);

  const modArena = (n) => (n + ARENA_ITEMS.length) % ARENA_ITEMS.length;
  const wrapArena = (p) => (p > ARENA_ITEMS.length / 2 ? p - ARENA_ITEMS.length : p);

  const paintOrbit = (a) => {
    topNodesRef.current.forEach((n, i) => {
      if (!n) return;
      const t = TOP_BASE[i] + a;
      n.setAttribute('cx', (500 + 465 * Math.cos(t)).toFixed(1));
      n.setAttribute('cy', (30 - 20 * Math.abs(Math.sin(t))).toFixed(1));
    });
    botNodesRef.current.forEach((n, i) => {
      if (!n) return;
      const t = BOT_BASE[i] + a;
      n.setAttribute('cx', (500 + 465 * Math.cos(t)).toFixed(1));
      n.setAttribute('cy', (30 + 20 * Math.abs(Math.sin(t))).toFixed(1));
    });
  };

  useEffect(() => {
    paintOrbit(0);
    return () => {
      if (orbitRef.current.raf) cancelAnimationFrame(orbitRef.current.raf);
    };
  }, []);

  const rotateOrbit = (dir) => {
    orbitRef.current.target += dir * 0.72;
    const stepOrbit = () => {
      orbitRef.current.angle += (orbitRef.current.target - orbitRef.current.angle) * 0.12;
      paintOrbit(orbitRef.current.angle);
      if (Math.abs(orbitRef.current.target - orbitRef.current.angle) > 0.002) {
        orbitRef.current.raf = requestAnimationFrame(stepOrbit);
      } else {
        orbitRef.current.angle = orbitRef.current.target;
        paintOrbit(orbitRef.current.angle);
        orbitRef.current.raf = null;
      }
    };
    if (!orbitRef.current.raf) orbitRef.current.raf = requestAnimationFrame(stepOrbit);
  };

  const showArena = (index, direction = 0) => {
    setArenaActive((prev) => {
      const nextIdx = modArena(index);
      const stepDir = direction || (nextIdx === modArena(prev + 1) ? 1 : nextIdx === modArena(prev - 1) ? -1 : 0);
      if (stepDir) rotateOrbit(stepDir);
      return nextIdx;
    });
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || arenaAutoPaused) return;
    const id = setInterval(() => showArena(arenaActive + 1, 1), 4200);
    return () => clearInterval(id);
  }, [arenaActive, arenaAutoPaused]);

  // Guest Reveal state
  const [guestIdx, setGuestIdx] = useState(0);

  const modalData = modalKey ? DETAILS_MAP[modalKey] : null;

  return (
    <main>
      <section ref={heroRef} className="hero" id="home" aria-labelledby="event-title">
        <canvas ref={lightCanvasRef} id="lightscene" aria-hidden="true" />
        <canvas ref={sceneCanvasRef} id="scene" aria-hidden="true" />
        <ParticleBackground
          heroRef={heroRef}
          introRef={introRef}
          lightCanvasRef={lightCanvasRef}
          sceneCanvasRef={sceneCanvasRef}
          paused={paused}
        />
        <div className="atmosphere" />
        <div className="vignette" />
        <header className="nav">
          <a className="brand brand-logo" href="#home" aria-label="Kongu Engineering College — E-HORYZON 2K27 home">
            <img src="/assets/kec-brand.webp" alt="Kongu Engineering College — Transform Yourself" />
          </a>
          <nav className="nav-glass" aria-label="Main">
            <Link className="nav-glass-link" to="/about">
              ABOUT IEF
            </Link>
            
          </nav>
          <button type="button" className="nav-glass-link nav-od-btn" onClick={() => setOdOpen(true)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
                <path d="M14 3v5h5M9 13l2 2 4-4" />
              </svg>
              <span>GET YOUR OD</span>
          </button>
        </header>
        <div key={introKey} ref={introRef} className="hero-content animate" id="intro">
          <div className="presenter">
            <span>INNOVATION AND ENTREPRENEURSHIP FORUM</span>
            <span className="presents">PRESENTS</span>
          </div>
          <h1 id="event-title">
            <img className="wordmark" src="/assets/title.png" alt="E-HORYZON 2K27" width="2172" height="724" />
          </h1>
          <p className="tagline">Technology. Innovation. Entrepreneurship.</p>
          <div className="hero-actions">
            <a className="primary" href="#events">
              Explore events
            </a>
            <Link className="secondary" to="/schedule">
              Event schedule
            </Link>
          </div>
          {/* <div className="hero-meta">
            <span>Kongu Engineering College</span>
            <span className="dot-separator" />
            <span>2027 dates to be announced</span>
          </div> */}
        </div>
        <div className="hero-bottom">
          <span>Move or touch the gold to interact</span>
          <div className="motion-actions">
            <button
              type="button"
              className="replay"
              id="replay"
              aria-label="Replay title animation"
              onClick={() => setIntroKey((k) => k + 1)}
            >
              <span aria-hidden="true">↻</span> Replay
            </button>
            <button type="button" id="motion" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
              {paused ? 'Resume motion' : 'Pause motion'}
            </button>
          </div>
        </div>
      </section>

      <section id="countdown" className="countdown" aria-labelledby="countdown-heading">
        <div className="countdown-inner wrap">
          <div className="countdown-copy">
            <p className="eyebrow">The countdown</p>
            <h2 id="countdown-heading">
              Closer to the
              <br />
              <em>next horizon.</em>
            </h2>
            
          </div>
          <div className="countdown-clock">
            <div className="timer-grid" role="timer" aria-label="Demo countdown to E-HORYZON">
              <div className="timer-unit">
                <div className="timer-face">
                  <span data-unit="days">{countdown.days}</span>
                </div>
                <span className="timer-label">Days</span>
              </div>
              <div className="timer-unit">
                <div className="timer-face">
                  <span data-unit="hours">{countdown.hours}</span>
                </div>
                <span className="timer-label">Hours</span>
              </div>
              <div className="timer-unit">
                <div className="timer-face">
                  <span data-unit="minutes">{countdown.minutes}</span>
                </div>
                <span className="timer-label">Minutes</span>
              </div>
              <div className="timer-unit">
                <div className="timer-face">
                  <span data-unit="seconds">{countdown.seconds}</span>
                </div>
                <span className="timer-label">Seconds</span>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      <section className="institutions" id="institutions" aria-labelledby="institutions-heading">
        <div className="wrap">
          <h2 id="institutions-heading">Institutional identities</h2>
          <div className="logos-tube">
            <div className="logos-track">
              {[...INSTITUTIONAL_LOGOS, ...INSTITUTIONAL_LOGOS].map((logo, idx) => (
                <div key={idx} className={`logo-pill${logo.cls ? ` ${logo.cls}-pill` : ''}`} aria-hidden={idx >= INSTITUTIONAL_LOGOS.length ? 'true' : undefined}>
                  <img src={logo.src} alt={idx >= INSTITUTIONAL_LOGOS.length ? '' : logo.alt} className={logo.cls} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="feature wrap" id="flagship" aria-label="The flagship event — Pitch For Tomorrow">
        <div className="section-top">
          <p className="eyebrow">The flagship event</p>
          <span className="status">2027 flagship preview</span>
        </div>
        <article className="pitch-card">
          <div className="pitch-media" aria-label="Spinning brushed-gold championship trophy with golden particles">
            <span className="pitch-media-glow" aria-hidden="true" />
            <div className="pitch-prize-backdrop" aria-hidden="true" data-text="₹1,50,000">
              <span>₹1,50,000</span>
            </div>
            <div className="pitch-media-title" aria-hidden="true">
              PITCH FOR TOMORROW
            </div>
            <div className="pitch-trophy-stage" aria-hidden="true">
              <PitchTrophy3D />
            </div>
            <canvas ref={pitchParticlesRef} id="pitch-particles" className="pitch-particles" aria-hidden="true" />
            <Link className="pitch-trophy-cta" to="/flagship/pitch-for-tomorrow">
              Win Your Trophy
            </Link>
          </div>
        </article>
      </section>

      <section className="events wrap" id="events">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Event discovery</p>
            <h2>
              Find your <em>arena.</em>
            </h2>
          </div>
          {/* <p>Build, compete, learn and experience. Explore the proposed event categories for the new edition.</p> */}
        </div>
        <div
          className="arena-carousel"
          aria-roledescription="carousel"
          aria-label="Event categories"
          onMouseEnter={() => setArenaAutoPaused(true)}
          onMouseLeave={() => setArenaAutoPaused(false)}
          onFocus={() => setArenaAutoPaused(true)}
          onBlur={() => setArenaAutoPaused(false)}
        >
          <div className="arena-tabs" role="group" aria-label="Choose a category">
            {ARENA_ITEMS.map((item, i) => (
              <button
                key={item.key}
                type="button"
                data-select={i}
                className={`arena-tab${i === arenaActive ? ' is-selected' : ''}`}
                aria-pressed={i === arenaActive}
                onClick={() => showArena(i)}
              >
                {item.tab}
              </button>
            ))}
          </div>
          <div
            ref={arenaStageRef}
            className="arena-stage"
            tabIndex={0}
            aria-label="Swipe or use left and right arrow keys to browse categories"
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault();
                showArena(arenaActive + (e.key === 'ArrowLeft' ? -1 : 1));
              }
            }}
            onPointerDown={(e) => {
              if (e.button !== 0 || !e.isPrimary) return;
              dragRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
            }}
            onPointerMove={(e) => {
              const drag = dragRef.current;
              if (!drag || e.pointerId !== drag.id) return;
              const dx = e.clientX - drag.x;
              const dy = e.clientY - drag.y;
              if (!drag.moved && Math.abs(dx) > 9 && Math.abs(dx) > Math.abs(dy)) {
                drag.moved = true;
                arenaStageRef.current?.classList.add('dragging');
              }
              if (drag.moved) {
                arenaStageRef.current?.style.setProperty('--drag', Math.max(-135, Math.min(135, dx * 0.64)) + 'px');
              }
            }}
            onPointerUp={(e) => {
              const drag = dragRef.current;
              if (!drag || e.pointerId !== drag.id) return;
              const dx = e.clientX - drag.x;
              const moved = drag.moved;
              dragRef.current = null;
              arenaStageRef.current?.classList.remove('dragging');
              arenaStageRef.current?.style.setProperty('--drag', '0px');
              if (moved) {
                suppressClickUntilRef.current = performance.now() + 350;
                if (Math.abs(dx) > 45) showArena(arenaActive + (dx < 0 ? 1 : -1));
              }
            }}
            onPointerCancel={() => {
              dragRef.current = null;
              arenaStageRef.current?.classList.remove('dragging');
              arenaStageRef.current?.style.setProperty('--drag', '0px');
            }}
          >
            <div className="arena-glow" aria-hidden="true" />
            <svg className="arena-orbit arena-orbit-top" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <ellipse cx="500" cy="30" rx="465" ry="20" fill="none" stroke="rgba(212,175,55,.45)" strokeWidth="1.2" />
              <g className="orbit-nodes-top">
                {[0, 1, 2, 3].map((idx) => (
                  <circle
                    key={idx}
                    ref={(el) => (topNodesRef.current[idx] = el)}
                    className="orbit-node"
                    r={idx === 1 ? '5.5' : idx === 3 ? '4' : '4.5'}
                    cx="500"
                    cy="15"
                  />
                ))}
              </g>
            </svg>

            {ARENA_ITEMS.map((item, i) => {
              const pos = wrapArena(modArena(i - arenaActive));
              const distance = Math.abs(pos);
              const isActive = i === arenaActive;
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`arena-card ${item.cls}${isActive ? ' is-active' : ''}${pos === 1 ? ' is-next' : ''}${pos === -1 ? ' is-prev' : ''}`}
                  data-index={i}
                  style={{
                    '--pos': pos,
                    '--distance': distance,
                    '--scale': distance === 0 ? 1 : distance === 1 ? 0.84 : 0.62,
                    '--yaw': `${pos * -12}deg`,
                    '--layer': 5 - distance * 2,
                    '--visibility': distance === 0 ? 1 : distance === 1 ? 0.72 : 0
                  }}
                  aria-hidden={distance === 2 ? 'true' : undefined}
                  aria-pressed={isActive}
                  tabIndex={distance === 2 ? -1 : 0}
                  onClick={() => {
                    if (performance.now() < suppressClickUntilRef.current) return;
                    if (isActive) navigate(item.route);
                    else showArena(i);
                  }}
                >
                  <span className="arena-image">
                    <span className="arena-art" />
                  </span>
                  <span className="arena-wash" />
                  <span className="arena-card-copy">
                    <span className="arena-card-head">
                      <span className="arena-card-tag">{item.tag}</span>
                      <span className="arena-count">{item.count}</span>
                    </span>
                    <span className="arena-card-title">
                      {item.title.split('\n').map((line, lineIdx) => (
                        <span key={lineIdx}>
                          {lineIdx > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="arena-card-corner" aria-hidden="true">
                    ↗
                  </span>
                </button>
              );
            })}

            <svg className="arena-orbit arena-orbit-bottom" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <ellipse cx="500" cy="30" rx="465" ry="20" fill="none" stroke="rgba(212,175,55,.45)" strokeWidth="1.2" />
              <g className="orbit-nodes-bottom">
                {[0, 1, 2].map((idx) => (
                  <circle
                    key={idx}
                    ref={(el) => (botNodesRef.current[idx] = el)}
                    className="orbit-node"
                    r={idx === 1 ? '6' : '4.5'}
                    cx="500"
                    cy="45"
                  />
                ))}
              </g>
            </svg>
          </div>
          <div className="arena-footer">
            <div className="arena-pagination">
              <button
                type="button"
                className="arena-arrow"
                id="arena-prev"
                aria-label="Previous category"
                onClick={() => showArena(arenaActive - 1, -1)}
              >
                ←
              </button>
              <span className="arena-position">
                <strong id="arena-current">{String(arenaActive + 1).padStart(2, '0')}</strong> / 04
              </span>
              <button
                type="button"
                className="arena-arrow"
                id="arena-next"
                aria-label="Next category"
                onClick={() => showArena(arenaActive + 1, 1)}
              >
                →
              </button>
            </div>
            <div className="arena-info" aria-live="polite">
              <p id="arena-description">{ARENA_ITEMS[arenaActive].desc}</p>
            </div>
            <Link id="arena-explore" className="primary arena-explore" to={ARENA_ITEMS[arenaActive].route}>
              Explore category <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="arena-progress" aria-hidden="true">
            {ARENA_ITEMS.map((item, i) => (
              <span key={item.key} className={i === arenaActive ? 'is-selected' : undefined} />
            ))}
          </div>
        </div>
        {/* <p className="program-note">
          Category names are design-preview concepts. The official event list, fees and registration details are not yet supplied.
        </p> */}
      </section>

      <section className="feature bazaar-section wrap" id="udyami-bazzar" aria-labelledby="bazaar-heading">
        <div className="section-top">
          <p className="eyebrow">Student marketplace &amp; pop-up fair</p>
          <span className="status">2027 bazaar preview</span>
        </div>
        <article className="bazaar-card">
          <div className="bazaar-body">
            <span className="bazaar-badge">
              <span className="bazaar-badge-dot" aria-hidden="true" />
              Shops &amp; Stalls Experience
            </span>
            <h2 id="bazaar-heading" className="bazaar-title">
              UDYAMI
              <br />
              <em>BAZZAR</em>
            </h2>
            <p className="bazaar-subtitle">
              A vibrant campus marketplace bringing together student-led startups, creative brands, food pop-ups and live commerce.
            </p>
            <ul className="bazaar-meta" aria-label="Bazaar details">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="3" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
                <span>2027 dates to be announced</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 9l1.5-5h13L20 9M4 9v1a2.5 2.5 0 0 0 5 0V9m0 1a2.5 2.5 0 0 0 5 0V9m0 1a2.5 2.5 0 0 0 5 0V9M5.5 13v7h13v-7" />
                </svg>
                <span>Live Stalls &amp; Pop-Up Fair</span>
              </li>
              <li className="bazaar-meta-venue">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s7-6.2 7-11.2a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
                  <circle cx="12" cy="9.8" r="2.6" />
                </svg>
                <span>Kongu Engineering College Campus</span>
              </li>
            </ul>
            <div className="bazaar-actions">
              <button type="button" className="bazaar-btn-primary" onClick={() => setModalKey('bazaar-stall')}>
                Stall Enquiries <span aria-hidden="true">→</span>
              </button>
              <Link className="bazaar-btn-secondary" to="/udyami-bazzar">
                Explore Bazaar →
              </Link>
              <button type="button" className="bazaar-btn-secondary" onClick={() => setModalKey('shops')}>
                Explore Highlights
              </button>
            </div>
            <div className="bazaar-divider" aria-hidden="true" />
            <div className="bazaar-highlights" aria-label="Marketplace highlights">
              <div className="bazaar-hl">
                <span>01</span>
                <div>
                  <strong>Student Ventures</strong>
                  <small>Prototypes, handmade goods &amp; indie brands</small>
                </div>
              </div>
              <div className="bazaar-hl">
                <span>02</span>
                <div>
                  <strong>Food &amp; Pop-Ups</strong>
                  <small>Curated snacks, treats &amp; refreshments</small>
                </div>
              </div>
              <div className="bazaar-hl">
                <span>03</span>
                <div>
                  <strong>Creator Booths</strong>
                  <small>Art, prints, apparel &amp; campus merch</small>
                </div>
              </div>
              <div className="bazaar-hl">
                <span>04</span>
                <div>
                  <strong>Real Commerce</strong>
                  <small>Live sales &amp; direct customer feedback</small>
                </div>
              </div>
            </div>
          </div>
          <div className="bazaar-media" role="img" aria-label="Modern night pop-up market pavilions glowing with warm burnished gold lights and shoppers">
            <span className="bazaar-media-glow" aria-hidden="true" />
          </div>
        </article>
      </section>

      <section id="schedule" className="schedule">
        <div className="wrap schedule-grid">
          <div>
            <p className="eyebrow">The timeline</p>
            <h2>
              Make time
              <br />
              for <em>innovation.</em>
            </h2>
            <p>The 2027 dates and session schedule will appear here once finalized.</p>
          </div>
          <div className="schedule-panel">
            <div className="schedule-top">
              <span>Event schedule</span>
              <span className="status">Coming soon</span>
            </div>
            <div className="schedule-data">
              <div>
                <small>Event dates</small>
                <strong>To be announced</strong>
              </div>
              <div>
                <small>Event venue</small>
                <strong>To be confirmed</strong>
              </div>
              <div>
                <small>Registration window</small>
                <strong>To be announced</strong>
              </div>
            </div>
            <Link className="outline" to="/schedule">
              Explore programme preview
            </Link>{' '}
            <button type="button" className="outline" onClick={() => setModalKey('rules')}>
              View rules &amp; eligibility
            </button>
          </div>
        </div>
      </section>

      <section id="guests" className="guest-stage wrap" aria-labelledby="guest-heading">
        <div className="guest-stage-head">
          <div>
            <p className="eyebrow">Guest reveal</p>
            <h2 id="guest-heading">
              Meet the minds
              <br />
              <em>behind the momentum.</em>
            </h2>
          </div>
          <div className="guest-stage-right">
            <p>Six visionary speakers, founders and industry leaders — identities unlock sequentially ahead of E-HORYZON 2K27.</p>
            <div className="guest-controls">
              <span className="guest-live-pill">
                <span className="guest-live-dot" aria-hidden="true" />
                Lineup Classified · 06 Slots
              </span>
              <button type="button" className="outline" onClick={() => setModalKey('guests')}>
                Announcement status
              </button>
            </div>
          </div>
        </div>

        <div className="guest-deck" role="list" aria-label="Mystery guest lineup">
          {GUEST_DOSSIERS.map(([role], idx) => {
            const isLit = idx === guestIdx;
            return (
              <button
                key={role}
                type="button"
                className={`guest-card${isLit ? ' is-lit' : ''}`}
                role="listitem"
                data-guest={idx}
                aria-pressed={isLit}
                onClick={() => setGuestIdx(idx)}
              >
                <span className="guest-beam" aria-hidden="true" />
                <span className="guest-portrait" aria-hidden="true" />
                <span className="guest-vignette" aria-hidden="true" />
                <span className="guest-card-top">
                  <span className="guest-slot">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="guest-lock">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="5" y="11" width="14" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 1 1 8 0v4" />
                    </svg>
                  </span>
                </span>
                <span className="guest-card-foot">
                  <span className="guest-role">{role}</span>
                  <strong className="guest-name">Identity Encrypted</strong>
                  <span className="guest-status">Revealing Soon</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="guest-dossier" aria-live="polite">
          <div className="guest-dossier-info">
            <span className="guest-dossier-tag" id="guest-dossier-tag">
              {GUEST_DOSSIERS[guestIdx][1]}
            </span>
            <p id="guest-dossier-copy">{GUEST_DOSSIERS[guestIdx][2]}</p>
          </div>
          <div className="guest-dossier-nav">
            <button
              type="button"
              className="arena-arrow"
              id="guest-prev"
              aria-label="Previous guest slot"
              onClick={() => setGuestIdx((i) => (i - 1 + GUEST_DOSSIERS.length) % GUEST_DOSSIERS.length)}
            >
              ←
            </button>
            <span className="arena-position">
              <strong id="guest-current">{String(guestIdx + 1).padStart(2, '0')}</strong> / 06
            </span>
            <button
              type="button"
              className="arena-arrow"
              id="guest-next"
              aria-label="Next guest slot"
              onClick={() => setGuestIdx((i) => (i + 1) % GUEST_DOSSIERS.length)}
            >
              →
            </button>
          </div>
        </div>
      </section>

      <section id="about" className="about wrap">
        <div>
          <p className="eyebrow">About E-HORYZON</p>
          <h2>
            Innovation meets
            <br />
            <em>entrepreneurship.</em>
          </h2>
          <p>Organized by the Innovation and Entrepreneurship Forum at Kongu Engineering College.</p>
          <Link className="outline" to="/about">
            Explore our ecosystem
          </Link>
        </div>
        <div className="about-side">
          <span>TECHNOLOGY</span>
          <span>INNOVATION</span>
          <span>ENTREPRENEURSHIP</span>
        </div>
      </section>

      <section className="register-band wrap" id="registration">
        <div>
          <p className="eyebrow">E-HORYZON 2K27</p>
          <h2>
            Ready for the
            <br />
            <em>next horizon?</em>
          </h2>
        </div>
        <div>
          <p>Registration details will be announced with the official program.</p>
          <button type="button" className="primary" onClick={() => setModalKey('register')}>
            Registration status
          </button>
        </div>
      </section>

      <Footer
        topHref="#home"
        links={[
          { label: 'Events', to: '/#events' },
          { label: 'Schedule', to: '/schedule' },
          { label: 'Guests', to: '/#guests' },
          { label: 'About us', to: '/about' },
          { label: 'Rules', action: 'rules' }
        ]}
        onAction={(action) => setModalKey(action)}
      />

      <DetailsDialog
        open={Boolean(modalData)}
        label={modalData?.[0] || ''}
        title={modalData?.[1] || ''}
        copy={modalData?.[2] || ''}
        status={modalData?.[3] || ''}
        doneLabel="Back to preview"
        onClose={() => setModalKey(null)}
      />

      <OdModal open={odOpen} onClose={() => setOdOpen(false)} />
    </main>
  );
}
