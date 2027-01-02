import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BentoCarousel } from '../../shared/components/BentoCarousel';
import { DetailsDialog } from '../../shared/components/DetailsDialog';
import { useBodyClass } from '../../shared/hooks/useBodyClass';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { ArenaLayout } from '../../shared/layouts/ArenaLayout';
import '../../shared/styles/categories.css';
import '../registration/registration.css';
import './fabex.css';

const FABEX_ITEMS = [
  {
    id: 'mech-arena',
    num: '01',
    cat: 'Mechanical',
    cardClass: 'bento-mech',
    art: '/assets/fabex-mech.svg',
    title: 'Mech Arena',
    desc: 'A mechanical engineering challenge combining precision problem-solving, fabrication thinking and hands-on design mastery.',
    route: '/fabex/mech-arena',
    detailLabel: 'FabEX · Technical Event 01',
    detailCopy: 'Mech Arena challenges participants across mechanical concepts, tooling intuition, CAD/design fundamentals and rapid problem-solving. Official 2027 rounds and rules will be announced shortly.'
  },
  {
    id: 'electrical-odyssey',
    num: '02',
    cat: 'Electrical',
    cardClass: 'bento-electrical',
    art: '/assets/fabex-electrical.svg',
    title: 'Electrical Odyssey',
    desc: 'A circuit and power-systems battle testing electrical intuition, smart energy design and troubleshooting speed.',
    route: '/fabex/electrical-odyssey',
    detailLabel: 'FabEX · Technical Event 02',
    detailCopy: 'Electrical Odyssey puts teams through circuit analysis, sustainable energy concepts and hands-on electrical challenges. Final round structure and safety guidelines will follow the 2027 announcement.'
  },
  {
    id: 'prompt-war',
    num: '03',
    cat: 'AI Prompting · ₹10K Pool',
    cardClass: 'bento-game',
    art: '/assets/fabex-prompt-war.svg',
    title: 'PROMPT WAR',
    desc: 'AI Prompt Engineering Competition — Image Replication & One-Prompt UI/UX Challenge. Prize pool ₹10,000 (Intra-College).',
    route: '/fabex/prompt-war',
    detailLabel: 'FabEX · Technical Event 03',
    detailCopy: 'PROMPT WAR (AI Prompt Engineering Competition) is a full-day Intra-College team event (2–3 members, ₹100/participant, ₹10,000 prize pool) featuring Round 1: Image Replication Challenge (10 mins) and Round 2: One-Prompt UI/UX Challenge (20 mins).'
  },
  {
    id: 'webify',
    num: '04',
    cat: 'Web Dev',
    cardClass: 'bento-webify',
    art: '/assets/fabex-webify.svg',
    title: 'Webify',
    desc: 'A website development world where front-end craft, UI/UX design and responsive engineering meet real-world briefs.',
    route: '/fabex/webify',
    detailLabel: 'FabEX · Technical Event 04',
    detailCopy: 'Webify (Website Development World) rewards clean architecture, modern visual design, accessibility and fast functional execution on a web development challenge. Exact stacks and judging criteria for 2027 are TBA.'
  },
  {
    id: 'buildscape',
    num: '05',
    cat: 'Civil & Design',
    cardClass: 'bento-buildscape',
    art: '/assets/fabex-buildscape.svg',
    title: 'Buildscape',
    desc: 'A civil engineering and infrastructure challenge turning smart planning, structural concepts and urban thinking into reality.',
    route: '/fabex/buildscape',
    detailLabel: 'FabEX · Technical Event 05',
    detailCopy: 'Buildscape invites aspiring builders and designers to solve real-world construction, layout and sustainability challenges. Official 2027 problem statements and material limits will be published soon.'
  },
  {
    id: 'master-chef-mania',
    num: '06',
    cat: 'Culinary',
    cardClass: 'bento-chef',
    art: '/assets/tech-chef.svg',
    title: 'Master Chef Mania',
    desc: 'A food entrepreneurship and culinary innovation challenge blending taste, presentation and business appeal.',
    route: '/fabex/master-chef-mania',
    detailLabel: 'FabEX · Event 06',
    detailCopy: 'Master Chef Mania tests culinary creativity alongside costing, branding and pitching a standout food concept. Official 2027 themes, ingredients and kitchen guidelines are awaiting confirmation.'
  }
];

export function FabEXPage() {
  useDocumentTitle('FabEX | E-HORYZON 2K27');
  useBodyClass('cat-page fabex-page ev-pft');
  const [modalItem, setModalItem] = useState(null);

  return (
    <ArenaLayout active="fabex">
      <section className="pft-hero" aria-labelledby="cat-title">
        <div className="pft-hero-art" aria-hidden="true" />
        <div className="pft-hero-shade" aria-hidden="true" />
        <div className="pft-hero-content">
          <p className="pft-eyebrow">TECHNICAL &amp; ENGINEERING ARENA</p>
          <h1 id="cat-title">
            <em>FabEX.</em>
          </h1>
          <p className="pft-hero-lead">
            Six hands-on engineering, digital and culinary competitions built to test fabrication, circuitry, AI prompt engineering, web engineering, structural design and food innovation.
          </p>
          <div className="pft-prize">
            <span className="pft-prize-label">EVENT LINEUP</span>
            <strong>6 Events</strong>
          </div>
          <div className="pft-hero-actions">
            <a className="pft-gold-btn" href="#events-heading">
              Explore 6 Events ↓
            </a>
            <Link className="pft-outline-btn" to="/schedule">
              View schedule
            </Link>
          </div>
          {/* <p className="pft-hero-note">2027 dates to be announced · Kongu Engineering College</p> */}
        </div>
      </section>

      <div className="pft-facts" aria-label="FabEX overview">
        <div>
          <small>Lineup</small>
          <strong>6 Events</strong>
        </div>
        <div>
          <small>Category</small>
          <strong>Technical &amp; Culinary</strong>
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
            FabEX <em>Event Lineup</em>
          </h2>
          <p>Click Register to preview slot booking or Details for the overview of each competition.</p>
        </div>

        <BentoCarousel
          items={FABEX_ITEMS}
          carouselClass="carousel-fabex"
          ariaLabel="FabEX 3D event carousel"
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
        doneLabel="Back to FabEX"
        onClose={() => setModalItem(null)}
      />
    </ArenaLayout>
  );
}
