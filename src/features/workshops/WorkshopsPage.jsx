import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BentoCarousel } from '../../shared/components/BentoCarousel';
import { DetailsDialog } from '../../shared/components/DetailsDialog';
import { useBodyClass } from '../../shared/hooks/useBodyClass';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { ArenaLayout } from '../../shared/layouts/ArenaLayout';
import '../../shared/styles/categories.css';
import '../registration/registration.css';
import './workshops.css';

const WORKSHOP_ITEMS = [
  {
    id: 'product-market-fit',
    num: '01',
    cat: 'Workshop',
    art: '/assets/talentia-pmf.svg',
    title: 'Product-Market Fit',
    desc: 'Learn how to discover real customer pain points, test MVPs rapidly and validate demand before scaling.',
    route: '/workshops/product-market-fit',
    detailLabel: 'Workshops · Session 01',
    detailCopy:
      'This hands-on workshop explores customer discovery, problem-solution validation, MVP testing cycles and actionable metrics to prove genuine product-market fit. Speaker and seat count for 2027 are TBA.'
  },
  {
    id: 'business-market-fit',
    num: '02',
    cat: 'Workshop',
    art: '/assets/talentia-bmf.svg',
    title: 'Business Market Fit',
    desc: 'Structure sustainable business models, pricing strategies and go-to-market plans tailored to your target segment.',
    route: '/workshops/business-market-fit',
    detailLabel: 'Workshops · Session 02',
    detailCopy:
      'Master the transition from product value to a repeatable business model — covering revenue streams, distribution channels, unit economics and positioning. Official 2027 trainer details are TBA.'
  },
  {
    id: 'rising-capital',
    num: '03',
    cat: 'Workshop',
    art: '/assets/talentia-capital.svg',
    title: 'Rising Capital and Finance Management',
    desc: 'Demystify fundraising, equity, runway planning and smart financial discipline for early-stage ventures.',
    route: '/workshops/rising-capital',
    detailLabel: 'Workshops · Session 03',
    detailCopy:
      'A practical session on bootstrapping, grants, angel and VC funding stages, investor readiness, cash-flow forecasting and startup financial hygiene. Official 2027 schedule and trainer are TBA.'
  },
  {
    id: 'ipr-management',
    num: '04',
    cat: 'Workshop',
    art: '/assets/talentia-ipr.svg',
    title: 'IPR & IP Management',
    desc: 'Understand patents, copyrights, trademarks and how innovators protect, license and leverage intellectual property.',
    route: '/workshops/ipr-management',
    detailLabel: 'Workshops · Session 04',
    detailCopy:
      'Learn when and how to file patents, copyrights and trademarks, avoid common IP pitfalls and build defensible innovation assets for research or startup ventures. Official 2027 session details are TBA.'
  },
  {
    id: 'startup-legal',
    num: '05',
    cat: 'Workshop',
    art: '/assets/talentia-legal.svg',
    title: 'Startup Legal & Ethical Steps',
    desc: 'Navigate company registration, co-founder agreements, compliance basics and responsible startup ethics from day one.',
    route: '/workshops/startup-legal',
    detailLabel: 'Workshops · Session 05',
    detailCopy:
      'A clear founder playbook on entity selection, statutory compliance, NDAs, equity splits and ethical business practices when launching a student or early-stage startup. Official 2027 details are TBA.'
  }
];

export function WorkshopsPage() {
  useDocumentTitle('Workshops | E-HORYZON 2K27');
  useBodyClass('cat-page fabex-page workshops-pft ev-pft');
  const [modalItem, setModalItem] = useState(null);

  return (
    <ArenaLayout active="workshops">
      <section className="pft-hero" aria-labelledby="cat-title">
        <div className="pft-hero-art" aria-hidden="true" />
        <div className="pft-hero-shade" aria-hidden="true" />
        <div className="pft-hero-content">
          <p className="pft-eyebrow">FOUNDER READINESS TRACK</p>
          <h1 id="cat-title">
            <em>Workshops.</em>
          </h1>
          <p className="pft-hero-lead">
            Expert-led 2-hour workshops combining conceptual sessions, live demonstrations and practical activities (₹200 Intra-KEC · ₹300 Inter-College · E-certificates provided).
          </p>
          <div className="pft-prize">
            <span className="pft-prize-label">WORKSHOP LINEUP</span>
            <strong>5 Workshops</strong>
          </div>
          <div className="pft-hero-actions">
            <a className="pft-gold-btn" href="#events-heading">
              Explore 5 Workshops ↓
            </a>
            <Link className="pft-outline-btn" to="/schedule">
              View schedule
            </Link>
          </div>
        </div>
      </section>

      <div className="pft-facts" aria-label="Workshops overview">
        <div>
          <small>Lineup</small>
          <strong>5 Workshops</strong>
        </div>
        <div>
          <small>Format</small>
          <strong>Hands-on</strong>
        </div>
        <div>
          <small>Dates</small>
          <strong>2027 · TBA</strong>
        </div>
        <div>
          <small>Venue</small>
          <strong>KEC Campus</strong>
        </div>
      </div>

      <section className="cat-main" aria-labelledby="events-heading">
        <div className="cat-section-head">
          <h2 id="events-heading">
            Entrepreneurship <em>Workshops</em>
          </h2>
          <p>Click Register to preview seat booking or Details for the overview of each session.</p>
        </div>

        <BentoCarousel
          items={WORKSHOP_ITEMS}
          carouselClass="carousel-talentia"
          ariaLabel="Workshops 3D carousel"
          onDetails={setModalItem}
        />

        <p className="cat-note">
          Workshop topics reflect the E-HORYZON 2K27 lineup. Official trainers, seat capacities, timings and venue details are awaiting organizer confirmation.
        </p>
      </section>

      <DetailsDialog
        open={Boolean(modalItem)}
        onClose={() => setModalItem(null)}
        label={modalItem?.detailLabel}
        title={modalItem?.title}
        copy={modalItem?.detailCopy}
        status="Official 2027 trainer, timing and hall details will be published upon organizer confirmation."
        primaryHref={modalItem?.route}
        primaryLabel="Register →"
      />
    </ArenaLayout>
  );
}
