import { useState } from 'react';
import { Link } from '../../shared/DivLink.jsx';
import { CONTACT } from '../data/catalogue.js';
import { Page, Reveal, RevealItem, Stagger } from '../components/Motion.jsx';

export default function Contact() {
  const [copied, setCopied] = useState('');
  const copy = async (text, what) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setTimeout(() => setCopied(''), 2000);
    } catch {
      setCopied('');
    }
  };

  return (
    <Page>
      <section className="page-hero">
        <div className="wrap">
          <Reveal as="span" className="chip-dark">Contact</Reveal>
          <Reveal as="h1" className="display display--xl" delay={0.05}>Talk to Legacy</Reveal>
          <Reveal as="p" className="page-hero__lead" delay={0.1}>
            Team kits, custom designs, private label or bulk orders: get in touch and we'll reply with a quote or our full price list. We ship worldwide.
          </Reveal>
        </div>
      </section>

      <section className="wrap section">
        <Stagger className="contact-grid">
          <RevealItem className="contact-card">
            <span className="contact-card__label">Email</span>
            <a className="contact-card__value" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <button type="button" className="btn btn--ghost-dark btn--sm" onClick={() => copy(CONTACT.email, 'email')}>{copied === 'email' ? 'Copied ✓' : 'Copy email'}</button>
          </RevealItem>
          <RevealItem className="contact-card">
            <span className="contact-card__label">Phone / WhatsApp</span>
            <a className="contact-card__value" href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <button type="button" className="btn btn--ghost-dark btn--sm" onClick={() => copy(CONTACT.phone, 'phone')}>{copied === 'phone' ? 'Copied ✓' : 'Copy number'}</button>
          </RevealItem>
          <RevealItem className="contact-card contact-card--red">
            <span className="contact-card__label">Quote list</span>
            <span className="contact-card__value">Pick products, send one request</span>
            <Link to="/quote" className="btn btn--white btn--sm">Open quote list</Link>
          </RevealItem>
        </Stagger>
      </section>
    </Page>
  );
}
