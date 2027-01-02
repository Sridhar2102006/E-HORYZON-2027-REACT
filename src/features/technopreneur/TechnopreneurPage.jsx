import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BentoCarousel } from '../../shared/components/BentoCarousel';
import { DetailsDialog } from '../../shared/components/DetailsDialog';
import { useBodyClass } from '../../shared/hooks/useBodyClass';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { ArenaLayout } from '../../shared/layouts/ArenaLayout';
import '../../shared/styles/categories.css';
import '../registration/registration.css';
import './technopreneur.css';

const TECH_ITEMS = [
  {
    id: 'ipl-auction',
    num: '01',
    cat: 'Strategy',
    art: '/assets/tech-ipl.svg',
    title: 'IPL Auction',
    desc: 'Draft your dream franchise under a virtual purse using sharp valuation, bidding psychology and squad strategy.',
    route: '/technopreneur/ipl-auction',
    detailLabel: 'Technopreneur · Event 01',
    detailCopy: 'IPL Auction (Mastermind) blends cricket knowledge with capital allocation, negotiation and live bidding strategy as teams assemble the strongest squad within budget. Official 2027 rules are TBA.'
  },
  {
    id: 'stocks-and-shares',
    num: '02',
    cat: 'Finance',
    art: '/assets/tech-stocks.svg',
    title: 'Stocks and Shares',
    desc: 'Read trends, react to breaking news and build the top-performing portfolio in a simulated stock market arena.',
    route: '/technopreneur/stocks-and-shares',
    detailLabel: 'Technopreneur · Event 02',
    detailCopy: 'Stocks and Shares simulates real-world market volatility, risk management and portfolio strategy across bull and bear cycles. Trading platform rules and starting capital details for 2027 are TBA.'
  },
  {
    id: 'b-plan',
    num: '03',
    cat: 'Venture Pitch',
    art: '/assets/tech-bplan.svg',
    title: 'B-Plan',
    desc: 'Transform a raw idea into a fundable business plan covering research, structure, revenue model, funding and launch.',
    route: '/technopreneur/b-plan',
    detailLabel: 'Technopreneur · Event 03',
    detailCopy: 'B-Plan guides aspiring founders through idea validation, market research, business structure, funding projections and launch strategy before presenting to a judging panel. Deck template and rules for 2027 are TBA.'
  },
  {
    id: 'frame-360',
    num: '04',
    cat: 'Reels · ₹4,500 Pool',
    art: '/assets/tech-frame360.svg',
    title: 'FRAME 360',
    desc: 'Online Instagram reel-making competition featuring E-HORYZON, KEC & IIC — win from a ₹4,500 prize pool.',
    dateLabel: 'Online · Intra-KEC',
    venueLabel: '₹300 / Team',
    route: '/technopreneur/frame-360',
    detailLabel: 'Technopreneur · Event 04',
    detailCopy: 'FRAME 360 is an online non-technical reel-making competition for KEC students (1–3 members, ₹300/team). Publish at least 2 Instagram reels in collaboration with E-HORYZON featuring E-HORYZON, KEC & IIC. Prize pool: ₹4,500.'
  }
];

export function TechnopreneurPage() {
  useDocumentTitle('Technopreneur | E-HORYZON 2K27');
  useBodyClass('cat-page fabex-page tech-pft ev-pft');
  const [modalItem, setModalItem] = useState(null);

  return (
    <ArenaLayout active="technopreneur">
      <section className="pft-hero" aria-labelledby="cat-title">
        <div className="pft-hero-art" aria-hidden="true" />
        <div className="pft-hero-shade" aria-hidden="true" />
        <div className="pft-hero-content">
          <p className="pft-eyebrow">ENTREPRENEURSHIP ARENA</p>
          <h1 id="cat-title">
            <em>Technopreneur.</em>
          </h1>
          <p className="pft-hero-lead">
            Four high-energy business, strategy, pitching and digital storytelling events spanning franchise auctions, live market trading, venture plans and creative reels.
          </p>
          <div className="pft-prize">
            <span className="pft-prize-label">EVENT LINEUP</span>
            <strong>4 Events</strong>
          </div>
          <div className="pft-hero-actions">
            <a className="pft-gold-btn" href="#events-heading">
              Explore 4 Events ↓
            </a>
            <Link className="pft-outline-btn" to="/schedule">
              View schedule
            </Link>
          </div>
        </div>
      </section>

      <div className="pft-facts" aria-label="Technopreneur overview">
        <div>
          <small>Lineup</small>
          <strong>4 Events</strong>
        </div>
        <div>
          <small>Category</small>
          <strong>Business</strong>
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
            Technopreneur <em>Event Lineup</em>
          </h2>
          <p>Click Register to preview slot booking or Details for the overview of each competition.</p>
        </div>

        <BentoCarousel
          items={TECH_ITEMS}
          carouselClass="carousel-tech"
          ariaLabel="Technopreneur 3D event carousel"
          onDetails={setModalItem}
        />

        <p className="cat-note">
          Event titles reflect the E-HORYZON arena lineup. Official 2027 dates, venues, team sizes, rules and registration fees are awaiting organizer confirmation.
        </p>
      </section>

      <DetailsDialog
        open={Boolean(modalItem)}
        label={modalItem?.detailLabel || ''}
        title={modalItem?.title || ''}
        copy={modalItem?.detailCopy || ''}
        status="Official 2027 dates, rules, team size and fees will be confirmed by the organizer."
        doneLabel="Back to Technopreneur"
        onClose={() => setModalItem(null)}
      />
    </ArenaLayout>
  );
}
