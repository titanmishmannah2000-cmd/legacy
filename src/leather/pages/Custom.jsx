import { useState } from 'react';
import { Link } from '../../shared/DivLink.jsx';
import { motion } from 'framer-motion';
import { Page, Reveal, RevealItem, Stagger } from '../components/Motion.jsx';

const COLORS = [
  { name: 'Race red', hex: '#C8102E' },
  { name: 'Electric blue', hex: '#1F5FD1' },
  { name: 'Fluo yellow', hex: '#C9D400' },
  { name: 'Green', hex: '#2E9E3F' },
  { name: 'Orange', hex: '#E0661B' },
  { name: 'Purple', hex: '#6C34B5' },
  { name: 'White', hex: '#F2F2F2' },
];

const OPTIONS = [
  { n: '01', t: 'Custom colours', d: 'Any colour combination, accent panels and stripes, on suits, jackets and gloves.' },
  { n: '02', t: 'Your logo', d: 'Team, sponsor or shop logos, embroidered, printed or embossed.' },
  { n: '03', t: 'Name & number', d: 'Rider name and racing number on suits and jackets.' },
  { n: '04', t: 'Leather type', d: 'Cowhide, buffalo or distressed, with matte, glossy or vintage finishes.' },
  { n: '05', t: 'Custom sizes', d: 'Standard XS to 5XL, plus fully made to measure.' },
  { n: '06', t: 'Wholesale', d: 'Bulk, team and retail orders, with your own branding.' },
];

export default function Custom() {
  const [main, setMain] = useState(COLORS[0]);
  const [name, setName] = useState('YOUR NAME');
  const [num, setNum] = useState('46');

  return (
    <Page>
      <section className="page-hero">
        <div className="wrap">
          <Reveal as="span" className="chip-dark">Bespoke</Reveal>
          <Reveal as="h1" className="display display--xl" delay={0.05}>Make it your own</Reveal>
          <Reveal as="p" className="page-hero__lead" delay={0.1}>
            Every Legacy piece can be built to order for riders, race teams and retailers.
          </Reveal>
        </div>
      </section>

      <section className="wrap builder">
        <Reveal className="builder__preview" y={0} x={-40}>
          <motion.div className="builder__card" animate={{ background: main.hex }} transition={{ duration: 0.5 }}>
            <span className="builder__brand">LEGACY</span>
            <span className="builder__num">{num || '00'}</span>
            <span className="builder__name">{name || 'YOUR NAME'}</span>
            <span className="builder__stripe" aria-hidden="true" />
          </motion.div>
          <p className="muted small">An example preview of a custom back panel. Final designs are confirmed with you before production.</p>
        </Reveal>
        <Reveal className="builder__controls" y={0} x={40}>
          <fieldset className="opt">
            <legend>Main colour: <b>{main.name}</b></legend>
            <div className="opt__row">
              {COLORS.map((c) => (
                <motion.button key={c.hex} type="button" className={`color-dot color-dot--lg ${main.hex === c.hex ? 'is-on' : ''}`} style={{ background: c.hex }} aria-label={c.name} aria-pressed={main.hex === c.hex} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setMain(c)} />
              ))}
            </div>
          </fieldset>
          <div className="field-row">
            <label className="field field--dark">
              <span>Rider name</span>
              <input value={name} maxLength={14} onChange={(e) => setName(e.target.value.toUpperCase())} />
            </label>
            <label className="field field--dark">
              <span>Number</span>
              <input value={num} maxLength={3} inputMode="numeric" onChange={(e) => setNum(e.target.value.replace(/\D/g, ''))} />
            </label>
          </div>
          <Link to="/quote" className="btn btn--red btn--lg">Request a custom quote</Link>
          <p className="muted small">Mention your colours, name and number in the notes on the quote form.</p>
        </Reveal>
      </section>

      <section className="wrap section">
        <Reveal as="h2" className="display">What you can customise</Reveal>
        <Stagger className="opts-grid">
          {OPTIONS.map((o) => (
            <RevealItem key={o.n} className="opt-card">
              <span className="opt-card__n">{o.n}</span>
              <span className="opt-card__t">{o.t}</span>
              <span className="opt-card__d">{o.d}</span>
            </RevealItem>
          ))}
        </Stagger>
      </section>

      <section className="wrap section">
        <Reveal className="wide-img">
          <img src="img/scenes/suit-colours.jpg" alt="Legacy race suits in yellow, white and red, green, orange and purple" loading="lazy" />
          <span className="wide-img__cap">Custom colours available on request</span>
        </Reveal>
      </section>
    </Page>
  );
}
