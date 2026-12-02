import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useQuote } from './QuoteContext.jsx';
import leather from '../leather/index.js';

const ease = [0.2, 0.7, 0.2, 1];

const SIDES = [
  {
    div: 'leather',
    chip: 'Leather catalogue',
    title: 'Leather & Race',
    text: 'Race suits, race jackets, biker jackets, vests and gloves in genuine leather with CE armour.',
    cta: 'Enter leather & race',
    img: 'img/scenes/entrance-leather.jpg',
    alt: 'Rider in a black leather race suit standing beside a sports motorbike',
  },
  {
    div: 'sports',
    chip: 'Sportswear catalogue',
    title: 'Teamwear',
    text: 'Sublimated soccer, basketball and American football uniforms, plus socks, shin guards, balls and bags.',
    cta: 'Enter sportswear',
    img: 'img/scenes/entrance-teamwear.jpg',
    alt: 'Soccer team in blue and yellow kit having a team talk on a floodlit pitch at night',
  },
];

// Split-screen entrance: pick a catalogue. The chosen half grows to fill the
// screen before the catalogue opens.
export default function Gateway() {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const { count } = useQuote();
  const [chosen, setChosen] = useState(null);

  useEffect(() => {
    document.title = 'Legacy Elite Sports · Leather Race Gear & Custom Teamwear';
  }, []);

  const enter = (div) => {
    if (chosen) return;
    if (reduce) {
      navigate(`/${div}`);
      return;
    }
    setChosen(div);
    setTimeout(() => navigate(`/${div}`), 650);
  };

  return (
    <div className={`gw ${chosen ? `gw--go-${chosen}` : ''}`}>
      <motion.div className="gw__brand" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4, ease }}>
        <img src="img/brand/logo-mark.png" alt="" width="64" height="50" />
        <span className="gw__word">LEGACY</span>
        <span className="gw__sub">Elite Sports</span>
      </motion.div>

      <h1 className="sr-only">Legacy Elite Sports: choose a catalogue</h1>

      {SIDES.map((s, i) => (
        <motion.button
          key={s.div}
          type="button"
          className={`gw__half gw__half--${s.div}`}
          onClick={() => enter(s.div)}
          initial={{ x: i === 0 ? '-100%' : '100%' }}
          animate={{ x: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <img className="gw__img" src={s.img} alt={s.alt} />
          <span className="gw__shade" aria-hidden="true" />
          <span className="gw__text">
            <span className="gw__chip">{s.chip}</span>
            <span className="gw__title">{s.title}</span>
            <span className="gw__lead">{s.text}</span>
            <span className="gw__cta">
              {s.cta} <span aria-hidden="true">→</span>
            </span>
          </span>
        </motion.button>
      ))}

      <div className="gw__foot">
        <span>Custom orders, team kits and wholesale welcome · Prices on request</span>
        <span className="gw__contact">
          <a href={`mailto:${leather.CONTACT.email}`}>{leather.CONTACT.email}</a>
          <a href={leather.CONTACT.phoneHref}>{leather.CONTACT.phone}</a>
          {count > 0 && <Link to="/leather/quote">Quote list ({count})</Link>}
        </span>
      </div>
    </div>
  );
}
