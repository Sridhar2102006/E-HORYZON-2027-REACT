import { Link } from 'react-router-dom';

export function Footer({ links = [], topHref = '#top', onAction }) {
  return (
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
          {links.map((item) =>
            item.action ? (
              <button key={item.label} type="button" onClick={() => onAction?.(item.action)}>
                {item.label}
              </button>
            ) : (
              <Link key={item.label} to={item.to}>
                {item.label}
              </Link>
            )
          )}
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© 2027 E-HORYZON · Design preview</span>
        <a href={topHref}>Back to top</a>
      </div>
    </footer>
  );
}
