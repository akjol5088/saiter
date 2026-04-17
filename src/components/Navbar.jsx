import { NavLink, Link } from 'react-router-dom';
import { useCinema } from '../context/CinemaContext';
import { Film, Calendar, Armchair, Ticket, Phone, Home, Globe } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { lang, setLang, t } = useCinema();

  const navLinks = [
    { path: '/', icon: <Home size={18} />, label: t('home') },
    { path: '/movies', icon: <Film size={18} />, label: t('movies') },
    { path: '/sessions', icon: <Calendar size={18} />, label: t('sessions') },
    { path: '/booking', icon: <Armchair size={18} />, label: t('booking') },
    { path: '/my-tickets', icon: <Ticket size={18} />, label: t('tickets') },
    { path: '/contact', icon: <Phone size={18} />, label: t('contact') }
  ];

  return (
    <nav className="navbar glass-effect">
      <div className="container nav-content">
        <NavLink to="/" className="logo">
          <Film size={32} color="var(--primary)" />
          <span>CINEMA<span>BOX</span></span>
        </NavLink>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink 
                to={link.path} 
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                {link.icon}
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button 
            className={`lang-btn ${lang === 'ky' ? 'active' : ''}`} 
            onClick={() => setLang('ky')}
          >
            KG
          </button>
          <button 
            className={`lang-btn ${lang === 'ru' ? 'active' : ''}`} 
            onClick={() => setLang('ru')}
          >
            RU
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
