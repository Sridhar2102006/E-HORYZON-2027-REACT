import { useState } from 'react';
import { BentoCarousel } from '../../shared/components/BentoCarousel';
import { DetailsDialog } from '../../shared/components/DetailsDialog';
import { useBodyClass } from '../../shared/hooks/useBodyClass';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { ArenaLayout } from '../../shared/layouts/ArenaLayout';
import '../../shared/styles/categories.css';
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
  useBodyClass('cat-page fabex-page');
  const [modalItem, setModalItem] = useState(null);

  return (
    <ArenaLayout active="workshops">
      <section className="cat-hero" aria-labelledby="cat-title">
        <div className="cat-hero-bg bg-talentia" aria-hidden="true" />
        <div className="cat-hero-inner">
          <div>
            <p className="cat-crumb">
              <a href="/">Home</a> <span>/</span> <a href="/#events">Arenas</a> <span>/</span> <span>Workshops</span>
            </p>
            <span className="cat-badge">
              <span className="cat-badge-dot" aria-hidden="true" />
              Founder Readiness Track
            </span>
            <h1 id="cat-title">
              <em>Workshops</em>
            </h1>
            <p className="cat-lead">
              Five practical founder-readiness workshops covering product-market fit, business modeling, startup finance, intellectual property and legal foundations.
            </p>
          </div>
          <div className="cat-stats" aria-label="Workshops overview">
            <div className="cat-stat">
              <small>Lineup</small>
              <strong className="gold">5 Workshops</strong>
            </div>
            <div className="cat-stat">
              <small>Dates</small>
              <strong>2027 TBA</strong>
            </div>
            <div className="cat-stat">
              <small>Format</small>
              <strong>Hands-on</strong>
            </div>
            <div className="cat-stat">
              <small>Venue</small>
              <strong>KEC Campus</strong>
            </div>
          </div>
        </div>
      </section>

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
