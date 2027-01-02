import { Link } from 'react-router-dom';
import { Footer } from '../../shared/components/Footer';
import { useBodyClass } from '../../shared/hooks/useBodyClass';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';
import { useScrollReveal } from '../../shared/hooks/useScrollReveal';
import './about.css';

export function AboutPage() {
  useDocumentTitle('About Us | E-HORYZON 2K27');
  useBodyClass('about-page');
  useScrollReveal('.eco-lead,.eco-card,.leader-card,.memory-box,.team-list', 'entered');

  return (
    <>
      <header className="about-nav">
        <Link className="brand" to="/">
          E-HORYZON<span>2K27</span>
        </Link>
        <nav aria-label="About navigation">
          <a href="#ecosystem">Ecosystem</a>
          <a href="#leadership">Leadership</a>
          <a href="#team">Team</a>
        </nav>
        <Link className="outline home-link" to="/">
          Home
        </Link>
      </header>
      <main>
        <section className="about-hero">
          <div
            className="about-hero-art"
            role="img"
            aria-label="Interlocking golden rings representing a collaborative innovation ecosystem"
          />
          <div className="about-hero-content">
            <p className="eyebrow">Innovation and Entrepreneurship Forum</p>
            <h1>
              Powered by
              <br />
              people.
              <br />
              <em>Driven by ideas.</em>
            </h1>
            <p>Discover the ecosystem behind E-HORYZON at Kongu Engineering College.</p>
            <a href="#ecosystem" className="primary">
              Explore our ecosystem
            </a>
          </div>
        </section>

        <section id="ecosystem" className="eco wrap">
          <div className="eco-intro">
            <div>
              <p className="eyebrow">Our ecosystem</p>
              <h2>
                One forum.
                <br />
                <em>Shared ambition.</em>
              </h2>
            </div>
            <p>
              IEF@KEC brings together institutional and national initiatives to support creativity, innovation and entrepreneurship. It connects students and faculty with resources that help transform ideas into ventures.
            </p>
          </div>
          <div className="eco-lead">
            <div className="eco-identity">
              <span className="brand">
                IEF<span>@KEC</span>
              </span>
              <span>
                INNOVATION AND
                <br />
                ENTREPRENEURSHIP FORUM
              </span>
            </div>
            <div>
              <h3>The Innovation and Entrepreneurship Forum</h3>
              <p>
                The unified innovation and entrepreneurship ecosystem of Kongu Engineering College, facilitating collaboration and nurturing innovators from early ideas through startup development.
              </p>
            </div>
          </div>
          <div className="eco-grid">
            <article className="eco-card">
              <div className="eco-logo">
                <img src="/assets/iic.webp" alt="Institution's Innovation Council" />
              </div>
              <p className="eco-code">IIC@KEC</p>
              <h3>Institution&apos;s Innovation Council</h3>
              <p>
                Encourages innovation-led activity through workshops, hackathons, idea competitions, prototype showcases and interactions with industry.
              </p>
            </article>
            <article className="eco-card">
              <div className="eco-logo emdc-logo">
                <img src="/assets/emdc.webp" alt="EMDC" />
              </div>
              <p className="eco-code">EMDC</p>
              <h3>Entrepreneurship and Management Development Centre</h3>
              <p>
                Builds entrepreneurship awareness and supports students and innovators as they develop ideas into ventures.
              </p>
            </article>
            <article className="eco-card">
              <div className="eco-logo">
                <img src="/assets/tbi.webp" alt="Technology Business Incubator at KEC" />
              </div>
              <p className="eco-code">TBI@KEC</p>
              <h3>Technology Business Incubator</h3>
              <p>
                Supports technology-based startups through infrastructure, mentorship, funding assistance and connections to investor networks.
              </p>
            </article>
            <article className="eco-card">
              <div className="eco-logo">
                <img src="/assets/idealab.webp" alt="AICTE IDEA Lab" />
              </div>
              <p className="eco-code">IDEA Lab</p>
              <h3>Innovation and prototyping</h3>
              <p>Provides a space for exploring ideas through hands-on learning and prototype development.</p>
            </article>
          </div>
        </section>

        <section id="leadership" className="leader-section">
          <div className="wrap">
            <div className="eco-intro">
              <div>
                <p className="eyebrow">Institutional leadership</p>
                <h2>
                  Guiding the
                  <br />
                  <em>next generation.</em>
                </h2>
              </div>
              <p>
                The institutional leaders and faculty team behind the forum. Updated 2027 names and portraits will be added after confirmation.
              </p>
            </div>
            <div className="leader-grid">
              <article className="leader-card">
                <span className="leader-role">Institution</span>
                <h3>Correspondent</h3>
                <p>Kongu Engineering College</p>
              </article>
              <article className="leader-card">
                <span className="leader-role">Institution</span>
                <h3>Principal</h3>
                <p>Kongu Engineering College</p>
              </article>
              <article className="leader-card">
                <span className="leader-role">Entrepreneurship</span>
                <h3>Executive Director</h3>
                <p>Kongu TBI</p>
              </article>
              <article className="leader-card">
                <span className="leader-role">Forum</span>
                <h3>President</h3>
                <p>IEF@KEC</p>
              </article>
              <article className="leader-card">
                <span className="leader-role">Faculty</span>
                <h3>Coordinator</h3>
                <p>EMDC@KEC</p>
              </article>
              <article className="leader-card">
                <span className="leader-role">Faculty</span>
                <h3>Faculty coordinators</h3>
                <p>IEF@KEC</p>
              </article>
            </div>
            <p className="roster-note">
              Leadership roles are based on the previous edition&apos;s page. The current roster and responsibilities remain to be confirmed.
            </p>
          </div>
        </section>

        <section className="memory-section wrap" id="highlights">
          <div className="memory-box">
            <div className="memory-visual">
              <div className="memory-lines">
                <span />
                <span />
                <span />
              </div>
              <img src="/assets/title.png" alt="E-HORYZON 2K27" />
            </div>
            <div className="memory-copy">
              <p className="eyebrow">Our journey</p>
              <h2>
                Moments that
                <br />
                <em>made us.</em>
              </h2>
              <p>
                Highlights from previous editions will be featured here when the original videos and photographs are available.
              </p>
              <span className="status">Media to be supplied</span>
            </div>
          </div>
        </section>

        <section id="team" className="team-section wrap">
          <div className="eco-intro">
            <div>
              <p className="eyebrow">The organizing team</p>
              <h2>
                Behind the
                <br />
                <em>experience.</em>
              </h2>
            </div>
            <p>
              The student team drives planning, coordination and delivery. The 2027 organizing team roster will be announced by the forum.
            </p>
          </div>
          <div className="team-list">
            <div>
              <span>Student leadership</span>
              <small>Names to be announced</small>
            </div>
            <div>
              <span>Event coordination</span>
              <small>Names to be announced</small>
            </div>
            <div>
              <span>Startup activities</span>
              <small>Names to be announced</small>
            </div>
            <div>
              <span>Technical Team</span>
              <small>
                Rofina (+91 84387 43482) · Sridhar S (+91 93420 27344) · Vipin G (+91 80729 42720) · Vijay Anand M (+91 97875 55656)
              </small>
            </div>
          </div>
          <p className="roster-note">Contact and professional profile links will be included with the approved team information.</p>
        </section>

        <section className="about-cta wrap">
          <div>
            <h2>
              Discover <em>E-HORYZON.</em>
            </h2>
            <p>Explore the 2027 event experience.</p>
          </div>
          <Link to="/#events" className="primary">
            Explore events
          </Link>
        </section>
      </main>
      <Footer
        links={[
          { label: 'Home', to: '/' },
          { label: 'Ecosystem', to: '/about#ecosystem' },
          { label: 'Leadership', to: '/about#leadership' },
          { label: 'Organizing team', to: '/about#team' }
        ]}
      />
    </>
  );
}
