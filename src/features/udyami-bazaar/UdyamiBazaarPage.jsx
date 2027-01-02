import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DetailsDialog } from '../../shared/components/DetailsDialog';
import { useBodyClass } from '../../shared/hooks/useBodyClass';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { useScrollReveal } from '../../shared/hooks/useScrollReveal';
import { ArenaLayout } from '../../shared/layouts/ArenaLayout';
import '../../shared/styles/categories.css';
import './udyami-bazzar.css';

const ZONES = [
  {
    num: '01',
    pill: 'Startups',
    title: 'Student Ventures',
    desc: 'Prototypes, indie brands & handmade goods.',
    detailLabel: 'Zone 01 · Udyami Bazzar',
    detailCopy: 'Launch student-built products, hardware prototypes, handmade goods and early-stage indie brands directly to campus visitors.',
    icon: (
      <>
        <path d="M12 24l4-12h32l4 12" />
        <path d="M12 24a6 6 0 0 0 10 0 6 6 0 0 0 10 0 6 6 0 0 0 10 0 6 6 0 0 0 10 0" />
        <path d="M16 30v20h32V30" />
        <path d="M26 50V38h12v12" />
      </>
    )
  },
  {
    num: '02',
    pill: 'Culinary',
    title: 'Food & Pop-Ups',
    desc: 'Artisan snacks, treats & chilled drinks.',
    detailLabel: 'Zone 02 · Udyami Bazzar',
    detailCopy: 'Serve curated snacks, artisan desserts, street-style bites and refreshing beverages in the high-footfall festival food corridor.',
    icon: (
      <>
        <path d="M16 26h26v14a13 13 0 0 1-26 0V26Z" />
        <path d="M42 29h4a5 5 0 0 1 0 10h-4" />
        <path d="M23 14c0 3 2 4 2 7M31 14c0 3 2 4 2 7M14 50h30" />
      </>
    )
  },
  {
    num: '03',
    pill: 'Creators',
    title: 'Creator Booths',
    desc: 'Prints, apparel, zines & campus merch.',
    detailLabel: 'Zone 03 · Udyami Bazzar',
    detailCopy: 'Showcase original illustrations, art prints, custom apparel, zines, accessories and campus merchandise crafted by student creators.',
    icon: (
      <>
        <path d="M32 12a20 20 0 1 0 16 32c3-4-1-8-5-8h-3a4 4 0 0 1-4-4v-2a6 6 0 0 1 6-6h8a16 16 0 0 0-18-12Z" />
        <circle cx="22" cy="26" r="2.2" />
        <circle cx="30" cy="21" r="2.2" />
        <circle cx="20" cy="36" r="2.2" />
      </>
    )
  },
  {
    num: '04',
    pill: 'Commerce',
    title: 'Real Commerce',
    desc: 'Live sales & real customer feedback.',
    detailLabel: 'Zone 04 · Udyami Bazzar',
    detailCopy: 'Experience hands-on pricing, live merchandising, direct customer conversations and real-world sales validation during E-HORYZON 2K27.',
    icon: (
      <>
        <rect x="12" y="18" width="40" height="30" rx="5" />
        <path d="M12 28h40M22 39h10M40 39h4" />
      </>
    )
  }
];

export function UdyamiBazaarPage() {
  useDocumentTitle('Udyami Bazzar | E-HORYZON 2K27');
  useBodyClass('cat-page');
  useScrollReveal('.cat-card');
  const [modalData, setModalData] = useState(null);

  return (
    <ArenaLayout active="udyami-bazzar" backTo="/#udyami-bazzar" showBazaar>
      <section className="cat-hero" aria-labelledby="cat-title">
        <div className="cat-hero-bg bg-bazaar" aria-hidden="true" />
        <div className="cat-hero-inner">
          <div>
            <p className="cat-crumb">
              <Link to="/">Home</Link> <span>/</span> <a href="/#udyami-bazzar">Marketplace</a> <span>/</span> <span>Udyami Bazzar</span>
            </p>
            <span className="cat-badge">
              <span className="cat-badge-dot" aria-hidden="true" />
              Shops &amp; Stalls
            </span>
            <h1 id="cat-title">
              UDYAMI <em>BAZZAR</em>
            </h1>
            <p className="cat-lead">Student startups, creator booths, food pop-ups &amp; live campus commerce.</p>
            <div className="ub-actions">
              <button
                type="button"
                className="cat-btn-primary"
                onClick={() =>
                  setModalData({
                    label: 'Udyami Bazzar · Stall Booking',
                    title: 'Stall bookings open soon',
                    copy: 'Interested student entrepreneurs, creators and pop-up vendors can apply once the official 2027 bazaar guidelines and slot allocation window are published. Coordinators: Kishore S M (+91 97915 83365), Kavin S M A (+91 88071 10599), Pranesh B R (+91 83004 53308), Sridharan S (+91 79045 11109).'
                  })
                }
              >
                Stall Enquiries →
              </button>
              <a className="cat-btn-secondary" href="#bazaar-zones-heading">
                Explore Zones ↓
              </a>
            </div>
          </div>
          <div className="cat-stats" aria-label="Udyami Bazzar overview">
            <div className="cat-stat">
              <small>Format</small>
              <strong className="gold">Pop-Up Fair</strong>
            </div>
            <div className="cat-stat">
              <small>Schedule</small>
              <strong>All Festival Days</strong>
            </div>
            <div className="cat-stat">
              <small>Zones</small>
              <strong>4 Curated Zones</strong>
            </div>
            <div className="cat-stat">
              <small>Venue</small>
              <strong>KEC Campus · TBA</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="cat-main" aria-labelledby="bazaar-zones-heading">
        <div className="ub-showcase">
          <div className="ub-showcase-inner">
            <div className="ub-showcase-copy">
              <strong>Night Market &amp; Campus Fair</strong>
              <span>Live booths across Kongu Engineering College</span>
            </div>
            <div className="ub-tags" aria-label="Highlights">
              <span>Startups</span>
              <span>Food Pop-Ups</span>
              <span>Art &amp; Merch</span>
              <span>Live Sales</span>
            </div>
          </div>
        </div>

        <div className="cat-section-head">
          <h2 id="bazaar-zones-heading">
            Marketplace <em>Zones</em>
          </h2>
          <p>Four curated pop-up zones built for live campus commerce.</p>
        </div>

        <div className="cat-grid">
          {ZONES.map((z) => (
            <article
              key={z.num}
              className="cat-card wide"
              tabIndex={0}
              role="button"
              onClick={() => setModalData({ label: z.detailLabel, title: z.title, copy: z.detailCopy })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setModalData({ label: z.detailLabel, title: z.title, copy: z.detailCopy });
                }
              }}
            >
              <div className="cat-card-visual ub-zone-visual">
                <span className="cat-card-num">{z.num}</span>
                <span className="cat-card-pill">{z.pill}</span>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  {z.icon}
                </svg>
              </div>
              <div className="cat-card-body">
                <h3 className="cat-card-title">{z.title}</h3>
                <p className="cat-card-desc">{z.desc}</p>
                <div className="cat-card-meta">
                  <span>Zone {z.num}</span>
                  <span>All Days</span>
                </div>
                <div className="cat-card-actions">
                  <button type="button" className="cat-btn-primary">
                    Stall Info →
                  </button>
                  <button type="button" className="cat-btn-secondary">
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="ub-guide" aria-labelledby="ub-guide-heading">
          <div className="ub-guide-head">
            <h2 id="ub-guide-heading">
              Host a <em>Stall</em>
            </h2>
            <button
              type="button"
              className="cat-btn-primary"
              style={{ flex: '0 0 auto' }}
              onClick={() =>
                setModalData({
                  label: 'Udyami Bazzar · Stall Booking',
                  title: 'Stall bookings open soon',
                  copy: 'Interested student entrepreneurs, creators and pop-up vendors can apply once the official 2027 bazaar guidelines and slot allocation window are published.'
                })
              }
            >
              Request Slot Info →
            </button>
          </div>
          <div className="ub-steps">
            <div className="ub-step">
              <span className="ub-step-num" aria-hidden="true">
                01
              </span>
              <small>Step 01</small>
              <strong>Pick Zone</strong>
              <p>Ventures, food, creator or commerce.</p>
            </div>
            <div className="ub-step">
              <span className="ub-step-num" aria-hidden="true">
                02
              </span>
              <small>Step 02</small>
              <strong>Book Slot</strong>
              <p>Submit stall &amp; power needs.</p>
            </div>
            <div className="ub-step">
              <span className="ub-step-num" aria-hidden="true">
                03
              </span>
              <small>Step 03</small>
              <strong>Go Live</strong>
              <p>Launch and sell at KEC.</p>
            </div>
          </div>
        </section>

        <p className="cat-note">Official 2027 stall slots, dimensions, power availability and vendor fees are awaiting organizer confirmation.</p>
      </section>

      <DetailsDialog
        open={Boolean(modalData)}
        label={modalData?.label || ''}
        title={modalData?.title || ''}
        copy={modalData?.copy || ''}
        status="Official 2027 dates, rules, team size and fees will be confirmed by the organizer."
        doneLabel="Back to Udyami Bazzar"
        onClose={() => setModalData(null)}
      />
    </ArenaLayout>
  );
}
