import { useState } from 'react';
import { Link } from '../../shared/DivLink.jsx';
import { motion } from 'framer-motion';
import { Page, Reveal, RevealItem, Stagger } from '../components/Motion.jsx';

const COLORS = [
  { name: 'Navy', hex: '#0E2A54' },
  { name: 'Red', hex: '#C8102E' },
  { name: 'Royal blue', hex: '#1F5FD1' },
  { name: 'Teal', hex: '#17A2A6' },
  { name: 'Green', hex: '#1E7A3C' },
  { name: 'Orange', hex: '#E8641B' },
  { name: 'Purple', hex: '#6C34B5' },
  { name: 'Black', hex: '#151515' },
];

const OPTIONS = [
  { n: '01', t: 'Custom colours', d: 'Any colour combination and pattern. Every kit is fully sublimated, so the colours never crack or fade.' },
  { n: '02', t: 'Team & sponsor logos', d: 'Team crest and sponsor logos on uniforms, socks, shin guards, balls and bags.' },
  { n: '03', t: 'Names & numbers', d: 'Individual player names and numbers for every member of the squad.' },
  { n: '04', t: 'Your own design', d: 'Send us your artwork or idea and we will turn it into a production-ready design.' },
  { n: '05', t: 'Private label', d: 'Build your own brand with custom labels and tags.' },
  { n: '06', t: 'Low MOQ + bulk', d: 'Flexible order sizes, from one team to whole leagues and clubs, shipped worldwide.' },
];

export default function Custom() {
  const [main, setMain] = useState(COLORS[0]);
  const [name, setName] = useState('PLAYER');
  const [num, setNum] = useState('10');

  return (
    <Page>
      <section className="page-hero">
        <div className="wrap">
          <Reveal as="span" className="chip-dark">Bespoke</Reveal>
          <Reveal as="h1" className="display display--xl" delay={0.05}>Make it your own</Reveal>
          <Reveal as="p" className="page-hero__lead" delay={0.1}>
            Every Legacy design can be built to order for clubs, schools, academies, leagues and brands.
          </Reveal>
        </div>
      </section>

      <section className="wrap builder">
        <Reveal className="builder__preview" y={0} x={-40}>
          <motion.div className="builder__card" animate={{ background: main.hex }} transition={{ duration: 0.5 }}>
            <span className="builder__brand">LEGACY</span>
            <span className="builder__num">{num || '00'}</span>
            <span className="builder__name">{name || 'PLAYER'}</span>
            <span className="builder__stripe" aria-hidden="true" />
          </motion.div>
          <p className="muted small">An example preview of a custom shirt back. A full design mock-up is confirmed with you before production.</p>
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
              <span>Player name</span>
              <input value={name} maxLength={14} onChange={(e) => setName(e.target.value.toUpperCase())} />
            </label>
            <label className="field field--dark">
              <span>Number</span>
              <input value={num} maxLength={3} inputMode="numeric" onChange={(e) => setNum(e.target.value.replace(/\D/g, ''))} />
            </label>
          </div>
          <Link to="/quote" className="btn btn--red btn--lg">Request a custom quote</Link>
          <p className="muted small">Mention your colours, logo, names and numbers in the notes on the quote form.</p>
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
          <div className="kit-row">
            {['SU-001', 'SU-002', 'SU-005', 'SU-015', 'SU-016'].map((c) => (
              <img key={c} src={`img/products/${c}.jpg`} alt={`Soccer uniform ${c}`} loading="lazy" />
            ))}
          </div>
          <span className="wide-img__cap">All colours available</span>
        </Reveal>
      </section>
    </Page>
  );
}
