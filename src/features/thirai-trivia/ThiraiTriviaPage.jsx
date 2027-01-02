import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBodyClass } from '../../shared/hooks/useBodyClass';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { ArenaLayout } from '../../shared/layouts/ArenaLayout';
import '../../shared/styles/categories.css';
import './thirai-trivia.css';

const MOVIES = [
  {
    id: 'signal-27',
    title: 'Signal 27',
    director: 'Arjun Karthik',
    track: 'Innovative Short Film',
    genre: 'Sci-Fi · Drama',
    poster: '/assets/poster-signal-27.svg'
  },
  {
    id: 'kaveri-echoes',
    title: 'Kaveri Echoes',
    director: 'Meenakshi Sundaram',
    track: 'Innovative Short Film',
    genre: 'Arthouse · Drama',
    poster: '/assets/poster-kaveri-echoes.svg'
  },
  {
    id: 'frame-by-frame',
    title: 'Frame by Frame',
    director: 'Siddharth Rao',
    track: 'Tribute Video',
    genre: 'Auteur Cinema Tribute',
    poster: '/assets/poster-frame-by-frame.svg'
  },
  {
    id: 'midnight-reel',
    title: 'Midnight Reel',
    director: 'Kavin Prabu',
    track: 'Innovative Short Film',
    genre: 'Noir · Mystery Thriller',
    poster: '/assets/poster-midnight-reel.svg'
  },
  {
    id: 'nostalgia-99',
    title: 'Nostalgia 99',
    director: 'Nithya Rajan',
    track: 'Tribute Video',
    genre: 'Retro Musical Tribute',
    poster: '/assets/poster-nostalgia-99.svg'
  }
];

function circularOffset(index, current, total) {
  let diff = index - current;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function ThiraiTriviaPage() {
  useDocumentTitle('Thirai Trivia | E-HORYZON 2K27');
  useBodyClass('cat-page');

  const [activeIndex, setActiveIndex] = useState(2);
  const [isPlaying, setIsPlaying] = useState(true);
  const dragStartX = useRef(0);
  const isDragging = useRef(false);
  const total = MOVIES.length;

  const goTo = (index) => setActiveIndex(((index % total) + total) % total);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4200);
    return () => clearInterval(id);
  }, [isPlaying, total]);

  const activeMovie = MOVIES[activeIndex];

  return (
    <ArenaLayout active="thirai-trivia">
      <section className="cinema-hero" aria-labelledby="cat-title">
        <div className="cinema-hero-media" aria-hidden="true">
          <img src="/assets/thirai-cinema-hero.jpg" alt="" />
        </div>
        <div className="cinema-hero-vignette" aria-hidden="true" />
        <div className="cinema-hero-grain" aria-hidden="true" />

        <div className="cinema-hero-top">
          <p className="cat-crumb">
            <Link to="/">Home</Link> <span>/</span> <a href="/#events">Arenas</a> <span>/</span> <span>Thirai Trivia</span>
          </p>
          <span className="cat-badge">
            <span className="cat-badge-dot" aria-hidden="true" />
            Movies · Intra College Only
          </span>
        </div>

        <div className="cinema-hero-center">
          <p className="cinema-kicker">
            ABSOLUTE
             TRIVIA
          </p>
          <h1 id="cat-title" className="cinema-title">
            THIRAI TRIVIA
          </h1>
          <p className="cinema-lead">
            Innovative Short Film &amp; Tribute Videos — a dedicated cinema showcase celebrating campus storytelling, creative direction and filmmaking craft.
          </p>
          <div className="cinema-actions">
            <Link className="cat-btn-primary" to="/thirai-trivia/register">
              Register Now →
            </Link>
            <a className="cat-btn-secondary" href="#reel-heading">
              Explore Showcase ↓
            </a>
          </div>
        </div>

        <div className="cinema-stats" aria-label="Thirai Trivia overview">
          <div className="cat-stat">
            <small>Eligibility</small>
            <strong className="gold">Intra College Only</strong>
          </div>
          <div className="cat-stat">
            <small>Tracks</small>
            <strong>Short Film &amp; Tribute</strong>
          </div>
          <div className="cat-stat">
            <small>Entry Fee</small>
            <strong>₹100 / member · Max 4 / Team</strong>
          </div>
          <div className="cat-stat">
            <small>Venue &amp; Dates</small>
            <strong>KEC Campus · 2027 TBA</strong>
          </div>
        </div>
      </section>

      <section className="cat-main" aria-labelledby="reel-heading">
        <div className="poster-showcase" aria-labelledby="reel-heading">
          <div className="cat-section-head">
            <h2 id="reel-heading">
              Featured <em>Screenings</em>
            </h2>
            <p>Preview the curated short films and tribute reels lined up for the Thirai Trivia big-screen showcase.</p>
          </div>

          <div
            id="showcase-carousel"
            className="poster-carousel"
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Thirai Trivia movie posters"
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goTo(activeIndex - 1);
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                goTo(activeIndex + 1);
              }
            }}
          >
            <div className="poster-stage-wrap">
              <button
                type="button"
                id="poster-prev"
                className="poster-nav prev"
                aria-label="Previous movie poster"
                onClick={() => goTo(activeIndex - 1)}
              >
                ←
              </button>
              <div
                id="poster-stage"
                className="poster-stage"
                onPointerDown={(e) => {
                  isDragging.current = true;
                  dragStartX.current = e.clientX;
                }}
                onPointerUp={(e) => {
                  if (!isDragging.current) return;
                  isDragging.current = false;
                  const dx = e.clientX - dragStartX.current;
                  if (Math.abs(dx) > 40) {
                    if (dx < 0) goTo(activeIndex + 1);
                    else goTo(activeIndex - 1);
                  }
                }}
              >
                {MOVIES.map((movie, idx) => {
                  const offset = circularOffset(idx, activeIndex, total);
                  const abs = Math.abs(offset);
                  return (
                    <button
                      key={movie.id}
                      type="button"
                      className="poster-slide"
                      aria-label={`${movie.title} — ${movie.track}`}
                      data-active={offset === 0 ? 'true' : 'false'}
                      aria-pressed={offset === 0}
                      style={{
                        '--offset': String(offset),
                        '--abs': String(abs),
                        zIndex: 10 - abs
                      }}
                      onClick={() => {
                        if (idx !== activeIndex) goTo(idx);
                      }}
                    >
                      <div className="poster-frame">
                        <img src={movie.poster} alt={`${movie.title} movie poster`} loading="lazy" />
                        <span className="poster-tag">{movie.track === 'Tribute Video' ? 'Tribute' : 'Short Film'}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                id="poster-next"
                className="poster-nav next"
                aria-label="Next movie poster"
                onClick={() => goTo(activeIndex + 1)}
              >
                →
              </button>
            </div>

            <div className="poster-controls">
              <div id="poster-dots" className="poster-dots" aria-label="Select movie poster">
                {MOVIES.map((movie, idx) => (
                  <button
                    key={movie.id}
                    type="button"
                    className={`poster-dot${idx === activeIndex ? ' active' : ''}`}
                    aria-label={`Show ${movie.title}`}
                    aria-current={idx === activeIndex ? 'true' : 'false'}
                    onClick={() => goTo(idx)}
                  />
                ))}
              </div>
              <button
                type="button"
                id="poster-autoplay"
                className="poster-autoplay"
                aria-pressed={!isPlaying}
                onClick={() => setIsPlaying((p) => !p)}
              >
                {isPlaying ? 'Pause reel' : 'Resume reel'}
              </button>
            </div>

            <div className="poster-meta-bar" aria-live="polite">
              <div className="poster-meta-copy">
                <div className="poster-meta-top">
                  <span id="active-movie-genre" className="poster-meta-track">
                    {activeMovie.genre}
                  </span>
                </div>
                <h3 id="active-movie-title">{activeMovie.title}</h3>
                <p id="active-movie-director">Film by {activeMovie.director}</p>
              </div>
              <Link className="cat-btn-primary" to="/thirai-trivia/register">
                Register Entry →
              </Link>
            </div>
          </div>
        </div>

        <p className="cat-note">
          Eligibility: Intra College Only. Official 2027 dates, screening venue, runtime limits, team size and submission rules are awaiting organizer confirmation.
        </p>
      </section>
    </ArenaLayout>
  );
}
