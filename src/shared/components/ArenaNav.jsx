import { Link } from 'react-router-dom';

export function ArenaNav({ active, backTo = '/#events', showBazaar = false }) {
  return (
    <header className="cat-nav">
      <Link className="brand" to="/">
        E-HORYZON<span>2K27</span>
      </Link>
      <nav aria-label="Categories">
        <Link to="/fabex" className={active === 'fabex' ? 'active' : undefined}>
          FabEX
        </Link>
        <Link to="/technopreneur" className={active === 'technopreneur' ? 'active' : undefined}>
          Technopreneur
        </Link>
        <Link to="/talentia" className={active === 'talentia' ? 'active' : undefined}>
          Talentia
        </Link>
        <Link to="/workshops" className={active === 'workshops' ? 'active' : undefined}>
          Workshops
        </Link>
        <Link to="/thirai-trivia" className={active === 'thirai-trivia' ? 'active' : undefined}>
          Thirai Trivia
        </Link>
        {showBazaar && (
          <Link to="/udyami-bazzar" className={active === 'udyami-bazzar' ? 'active' : undefined}>
            Udyami Bazzar
          </Link>
        )}
        <Link to="/schedule">Schedule</Link>
      </nav>
      <div className="cat-nav-actions">
        <Link className="cat-nav-back" to={backTo}>
          ← Home
        </Link>
      </div>
    </header>
  );
}
