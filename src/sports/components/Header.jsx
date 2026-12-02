import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link, NavLink } from '../../shared/DivLink.jsx';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuote } from '../../shared/QuoteContext.jsx';

const NAV = [
  { to: '/collections', label: 'All teamwear' },
  { to: '/collections/soccer-uniforms', label: 'Soccer' },
  { to: '/collections/basketball-uniforms', label: 'Basketball' },
  { to: '/collections/american-football-uniforms', label: 'Football' },
  { to: '/custom', label: 'Custom' },
  { to: '/contact', label: 'Contact' },
];

export function Logo() {
  return (
    <Link to="/" raw className="logo" aria-label="Legacy Elite Sports: choose a catalogue">
      <img className="logo__mark" src="img/brand/logo-mark-white.png" alt="" width="46" height="36" />
      <span className="logo__word">
        LEGACY
        <small>Elite Sports</small>
      </span>
    </Link>
  );
}

export default function Header() {
  const { count, toast } = useQuote();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner wrap">
        <Logo />
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/collections'} className="nav__link">
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="header__actions">
          <Link to="/quote" className="btn btn--red btn--sm quote-btn">
            Quote list
            <motion.span
              key={toast?.at ?? 'idle'}
              className="badge"
              initial={{ scale: 1 }}
              animate={toast ? { scale: [1, 1.5, 1] } : { scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              {count}
            </motion.span>
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`burger ${open ? 'burger--open' : ''}`} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-nav"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {NAV.map((n, i) => (
              <motion.div key={n.to} initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i }}>
                <NavLink to={n.to} className="mobile-nav__link">
                  {n.label}
                </NavLink>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
