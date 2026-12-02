import { Link } from '../../shared/DivLink.jsx';
import { COLLECTIONS, CONTACT } from '../data/catalogue.js';
import { Logo } from './Header.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>Custom sportswear and team apparel for athletes, teams and brands worldwide. Custom designs, private label and bulk orders welcome.</p>
          <p className="footer__note">Prices and price list available on request.</p>
        </div>
        <div>
          <h3 className="footer__h">Collections</h3>
          <ul className="footer__list">
            {COLLECTIONS.map((c) => (
              <li key={c.slug}>
                <Link to={`/collections/${c.slug}`}>{c.short}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="footer__h">Company</h3>
          <ul className="footer__list">
            <li><Link to="/custom">Custom orders</Link></li>
            <li><Link to="/quote">Quote list</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="footer__h">Get in touch</h3>
          <ul className="footer__list">
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__giant" aria-hidden="true">LEGACY</div>
      <div className="wrap footer__bottom">
        <span>© {new Date().getFullYear()} Legacy Elite Sports LLC</span>
        <span>Performance · Style · Commitment</span>
      </div>
    </footer>
  );
}
