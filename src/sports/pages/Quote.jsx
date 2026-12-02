import { useState } from 'react';
import { Link } from '../../shared/DivLink.jsx';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuote } from '../../shared/QuoteContext.jsx';
import { CONTACT } from '../data/catalogue.js';
import { Page, Reveal } from '../components/Motion.jsx';

// Optional: set VITE_QUOTE_ENDPOINT (for example a Formspree form URL) to receive requests directly.
// Without it, "Send quote request" opens the visitor's email app with the request filled in.
const ENDPOINT = import.meta.env.VITE_QUOTE_ENDPOINT;

function buildMessage(items, f) {
  const lines = items.map(
    (l, i) => `${i + 1}. ${l.code} · ${l.name}${l.color ? ` · ${l.color}` : ''}${l.size ? ` · Size ${l.size}` : ''} · Qty ${l.qty}`
  );
  return [
    'Hello Legacy Elite Sports,',
    '',
    'Please send me a quote for the following products:',
    ...lines,
    '',
    f.priceList ? 'Please also send me your full price list.' : '',
    `Order type: ${f.type}`,
    f.notes ? `Notes: ${f.notes}` : '',
    '',
    `Name: ${f.name}`,
    f.company ? `Company / team: ${f.company}` : '',
    `Email: ${f.email}`,
    f.phone ? `Phone: ${f.phone}` : '',
    f.country ? `Country: ${f.country}` : '',
  ]
    .filter((x, i, arr) => x !== '' || arr[i - 1] !== '')
    .join('\n');
}

export default function Quote() {
  const { items, units, setQty, remove, clear, lineKey } = useQuote();
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', country: '', type: 'Team or club order', notes: '', priceList: true });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (items.length === 0) e.items = 'Your quote list is empty.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const message = buildMessage(items, form);
    if (ENDPOINT) {
      setStatus('sending');
      try {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...form, items, message }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('sent');
        clear();
      } catch {
        setStatus('error');
      }
      return;
    }
    const subject = encodeURIComponent(`Quote request: ${items.length} products (${units} items)`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
    setStatus('sent');
  };

  const copy = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildMessage(items, form));
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  if (status === 'sent') {
    return (
      <Page>
        <section className="wrap section done">
          <motion.svg className="done__icon" width="88" height="88" viewBox="0 0 24 24" fill="none" stroke="#C8102E" strokeWidth="1.6" aria-hidden="true">
            <motion.circle cx="12" cy="12" r="10" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
            <motion.path d="M7 12l3.5 3.5L17 9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6 }} />
          </motion.svg>
          <h1 className="display display--lg">{ENDPOINT ? 'Quote request sent' : 'Almost done'}</h1>
          <p className="done__text">
            {ENDPOINT
              ? 'Thank you. Legacy Elite Sports will get back to you with a quote or price list.'
              : `Your email app should open with the request filled in. Press send there to reach us at ${CONTACT.email}. If it didn't open, go back and use "Copy request" instead.`}
          </p>
          <div className="done__actions">
            {!ENDPOINT && <button type="button" className="btn btn--ghost-dark btn--lg" onClick={() => setStatus('idle')}>Back to my list</button>}
            <Link to="/collections" className="btn btn--dark btn--lg">Keep browsing</Link>
          </div>
        </section>
      </Page>
    );
  }

  return (
    <Page>
      <section className="page-hero page-hero--short">
        <div className="wrap">
          <Reveal as="span" className="chip-dark">Request a quote</Reveal>
          <Reveal as="h1" className="display display--xl" delay={0.05}>Your quote list</Reveal>
          <Reveal as="p" className="page-hero__lead" delay={0.1}>
            Review your products, set quantities and send one request. We reply with a quote or our full price list.
          </Reveal>
        </div>
      </section>

      <section className="wrap quote">
        <div className="quote__list">
          <AnimatePresence initial={false}>
            {items.map((l, i) => {
              const k = lineKey(l);
              return (
                <motion.div
                  key={k}
                  className="qline"
                  layout
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: i * 0.05 } }}
                  exit={{ opacity: 0, x: 60, height: 0, marginBottom: 0, padding: 0 }}
                >
                  <Link to={`/product/${l.id}`} div={l.div} className="qline__img"><img src={l.image} alt={l.name} /></Link>
                  <div className="qline__info">
                    <span className="qline__code">{l.code}</span>
                    <Link to={`/product/${l.id}`} div={l.div} className="qline__name">{l.name}</Link>
                    <span className="qline__opts">{[l.color, l.size && `Size ${l.size}`].filter(Boolean).join(' · ') || 'Options to confirm'}</span>
                  </div>
                  <div className="stepper stepper--sm" role="group" aria-label={`Quantity for ${l.name}`}>
                    <button type="button" aria-label="Decrease quantity" onClick={() => setQty(k, l.qty - 1)}>−</button>
                    <input
                      type="number"
                      min="1"
                      value={l.qty}
                      aria-label="Quantity"
                      onChange={(e) => setQty(k, parseInt(e.target.value, 10) || 1)}
                    />
                    <button type="button" aria-label="Increase quantity" onClick={() => setQty(k, l.qty + 1)}>+</button>
                  </div>
                  <button type="button" className="icon-btn" aria-label={`Remove ${l.name}`} onClick={() => remove(k)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {items.length === 0 && (
            <motion.div className="empty-box" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p>Your quote list is empty.</p>
              <Link to="/collections" className="btn btn--red">Browse the catalogue</Link>
            </motion.div>
          )}
          {errors.items && items.length === 0 && <p className="error" role="alert">{errors.items}</p>}
          {items.length > 0 && (
            <div className="quote__meta">
              <Link to="/collections" className="link-red">+ Add more products</Link>
              <button type="button" className="link-muted" onClick={clear}>Clear list</button>
            </div>
          )}
        </div>

        <form className="quote__form" onSubmit={submit} noValidate>
          <div className="quote__summary">
            <span className="display display--sm">Your details</span>
            <span className="muted">{items.length} {items.length === 1 ? 'product' : 'products'} · {units} {units === 1 ? 'item' : 'items'}</span>
          </div>
          <label className="field">
            <span>Full name *</span>
            <input value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />
            {errors.name && <em role="alert">{errors.name}</em>}
          </label>
          <label className="field">
            <span>Company or team</span>
            <input value={form.company} onChange={set('company')} autoComplete="organization" />
          </label>
          <div className="field-row">
            <label className="field">
              <span>Email *</span>
              <input type="email" value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} />
              {errors.email && <em role="alert">{errors.email}</em>}
            </label>
            <label className="field">
              <span>Phone</span>
              <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
            </label>
          </div>
          <div className="field-row">
            <label className="field">
              <span>Country</span>
              <input value={form.country} onChange={set('country')} autoComplete="country-name" />
            </label>
            <label className="field">
              <span>Order type</span>
              <select value={form.type} onChange={set('type')}>
                <option>Team or club order</option>
                <option>School or academy</option>
                <option>Private label or wholesale</option>
                <option>Personal order</option>
              </select>
            </label>
          </div>
          <label className="field">
            <span>Customisation or notes</span>
            <textarea rows="4" value={form.notes} onChange={set('notes')} placeholder="Team colours, logos, player names and numbers, size breakdown, delivery date…" />
          </label>
          <label className="check">
            <input type="checkbox" checked={form.priceList} onChange={set('priceList')} />
            <span>Also send me the full price list</span>
          </label>
          <motion.button type="submit" className="btn btn--red btn--lg btn--block" whileTap={{ scale: 0.97 }} disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send quote request'}
          </motion.button>
          <button type="button" className="btn btn--ghost-dark btn--block" onClick={copy}>
            {copied ? 'Copied ✓ Paste it into an email or WhatsApp' : 'Copy request'}
          </button>
          {status === 'error' && <p className="error" role="alert">Sorry, that didn't go through. Please use "Copy request" and email us at {CONTACT.email}.</p>}
          <p className="muted small">Or contact us directly: {CONTACT.email} · {CONTACT.phone}</p>
        </form>
      </section>
    </Page>
  );
}
