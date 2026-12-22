import { NavLink, useNavigate } from 'react-router-dom';

const links = [
  ['/', 'Inicio'],
  ['/proyectos', 'Proyectos'],
  ['https://cdn.killobyte.es/files/cv.pdf', 'CV']
];

export default function Nav() {
  const navigate = useNavigate();
  const home = (e) => {
    if (!e.target.closest('.kb-header__brand') || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    navigate('/');
  };

  return (
    <kb-header site="jose" tag="portfolio · ingeniería de computadores" onClick={home}>
      <nav className="nav">
        {links.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
      </nav>
    </kb-header>
  );
}
