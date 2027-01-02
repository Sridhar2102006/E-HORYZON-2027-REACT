import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function circularOffset(index, current, count) {
  let diff = index - current;
  const half = Math.floor(count / 2);
  if (diff > half) diff -= count;
  if (diff < -half) diff += count;
  return diff;
}

export function BentoCarousel({ items, carouselClass = '', ariaLabel, onDetails }) {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef(0);
  const isDragging = useRef(false);
  const total = items.length;

  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer =
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const goTo = (index) => setActiveIndex(((index % total) + total) % total);
  const next = () => goTo(activeIndex + 1);
  const prev = () => goTo(activeIndex - 1);

  return (
    <div
      id="fabex-carousel"
      className={`fabex-carousel ${carouselClass}`.trim()}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          prev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          next();
        }
      }}
    >
      <div className="fabex-stage-wrap">
        <button type="button" id="fabex-prev" className="fabex-nav prev" aria-label="Previous" onClick={prev}>
          ←
        </button>
        <div
          id="fabex-stage"
          className="fabex-stage"
          onPointerDown={(e) => {
            if (e.target.closest('button, a')) return;
            isDragging.current = true;
            dragStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (!isDragging.current) return;
            isDragging.current = false;
            const dx = e.clientX - dragStartX.current;
            if (Math.abs(dx) > 45) {
              if (dx < 0) next();
              else prev();
            }
          }}
        >
          {items.map((item, idx) => {
            const offset = circularOffset(idx, activeIndex, total);
            const abs = Math.abs(offset);
            const isActive = offset === 0;

            return (
              <article
                key={item.id}
                className={`bento-card ${item.cardClass || ''}`.trim()}
                data-active={isActive ? 'true' : 'false'}
                aria-hidden={!isActive ? 'true' : undefined}
                style={{
                  '--offset': String(offset),
                  '--abs': String(abs),
                  zIndex: 10 - abs
                }}
                onClick={(e) => {
                  if (idx !== activeIndex) {
                    e.preventDefault();
                    goTo(idx);
                    return;
                  }
                  if (e.target.closest('button, a')) return;
                  navigate(item.route);
                }}
                onPointerMove={(e) => {
                  if (!finePointer || reducedMotion || !isActive) return;
                  const card = e.currentTarget;
                  if (e.target.closest('.bento-actions')) {
                    card.style.setProperty('--rx', '0deg');
                    card.style.setProperty('--ry', '0deg');
                    return;
                  }
                  const rect = card.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;
                  const nx = x / rect.width - 0.5;
                  const ny = y / rect.height - 0.5;
                  card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
                  card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
                  card.style.setProperty('--rx', `${(-ny * 7).toFixed(2)}deg`);
                  card.style.setProperty('--ry', `${(nx * 9).toFixed(2)}deg`);
                  card.style.setProperty('--px', `${(-nx * 14).toFixed(1)}px`);
                  card.style.setProperty('--py', `${(-ny * 12).toFixed(1)}px`);
                }}
                onPointerLeave={(e) => {
                  const card = e.currentTarget;
                  card.style.setProperty('--rx', '0deg');
                  card.style.setProperty('--ry', '0deg');
                  card.style.setProperty('--px', '0px');
                  card.style.setProperty('--py', '0px');
                }}
              >
                <div className="bento-art" aria-hidden="true">
                  <img src={item.art} alt="" />
                </div>
                <div className="bento-head">
                  <span className="bento-num">{item.num}</span>
                  <span className="bento-cat">{item.cat}</span>
                </div>
                <div className="bento-body">
                  <h3 className="bento-title">{item.title}</h3>
                  <p className="bento-desc">{item.desc}</p>
                  <div className="bento-meta">
                    <span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="16" rx="3" />
                        <path d="M3 10h18M8 3v4M16 3v4" />
                      </svg>
                      {item.dateLabel || '2027 Date TBA'}
                    </span>
                    <span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 21s7-6.2 7-11.2a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
                        <circle cx="12" cy="9.8" r="2.5" />
                      </svg>
                      {item.venueLabel || 'Venue TBA'}
                    </span>
                  </div>
                  <div className="bento-actions" onPointerDown={(e) => e.stopPropagation()}>
                    <Link className="bento-btn bento-btn-primary" to={item.route} tabIndex={isActive ? 0 : -1}>
                      Register →
                    </Link>
                    <button
                      type="button"
                      className="bento-btn bento-btn-secondary"
                      tabIndex={isActive ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        onDetails?.(item);
                      }}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <button type="button" id="fabex-next" className="fabex-nav next" aria-label="Next" onClick={next}>
          →
        </button>
      </div>

      <div id="fabex-tabs" className="fabex-tabs" role="tablist" aria-label={ariaLabel}>
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`fabex-tab${idx === activeIndex ? ' active' : ''}`}
            role="tab"
            aria-selected={idx === activeIndex}
            onClick={() => goTo(idx)}
          >
            {item.num} · {item.title}
          </button>
        ))}
      </div>
    </div>
  );
}
