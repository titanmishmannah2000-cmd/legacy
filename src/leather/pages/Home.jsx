import { useEffect, useRef, useState } from 'react';
import { Link } from '../../shared/DivLink.jsx';
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { COLLECTIONS, PRODUCTS } from '../data/catalogue.js';
import { Marquee, Page, Reveal, RevealItem, Stagger } from '../components/Motion.jsx';
import ProductCard from '../components/ProductCard.jsx';

const ease = [0.2, 0.7, 0.2, 1];

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, { duration: 1.6, ease, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

const SWATCHES = [
  { name: 'Race red', hex: '#C8102E' },
  { name: 'Electric blue', hex: '#1F5FD1' },
  { name: 'Fluo yellow', hex: '#B8C400' },
  { name: 'Green', hex: '#2E9E3F' },
  { name: 'Orange', hex: '#E0661B' },
  { name: 'Purple', hex: '#6C34B5' },
];

const DISCIPLINES = [
  { num: '01', title: 'Track', text: 'One-piece race suits and race jackets', img: 'img/scenes/tile-track.jpg', alt: 'Rider in a black and red Legacy one-piece race suit with red knee sliders', to: '/collections/race-suits' },
  { num: '02', title: 'Street', text: 'Biker jackets, vests and fashion leather', img: 'img/scenes/tile-street.jpg', alt: 'Rider in black Legacy leathers on a naked sports motorbike', to: '/collections/biker-jackets' },
  { num: '03', title: 'Gloves', text: 'Race, rider, fashion and textile gloves', img: 'img/scenes/tile-gloves.jpg', alt: 'Rider pulling on black Legacy leather race gloves', to: '/collections/motorcycle-gloves' },
];

const DETAILS = [
  { img: 'img/scenes/detail-shoulder.jpg', label: 'Shoulder armour' },
  { img: 'img/scenes/detail-knee.jpg', label: 'Knee sliders' },
  { img: 'img/scenes/detail-stretch.jpg', label: 'Stretch panels' },
  { img: 'img/scenes/detail-vent.jpg', label: 'Ventilation' },
  { img: 'img/scenes/detail-back.jpg', label: 'Ergonomic fit' },
];

const STEPS = [
  { n: '01', t: 'Choose', d: 'Browse the collections and add products to your quote list.' },
  { n: '02', t: 'Set quantities', d: 'Pick colours, sizes and how many you need.' },
  { n: '03', t: 'Send request', d: 'Send one request for everything on your list.' },
  { n: '04', t: 'Get your quote', d: 'We reply with pricing or our full price list.' },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const [swatch, setSwatch] = useState(SWATCHES[0]);
  const bestsellers = PRODUCTS.filter((p) => p.tags.includes('Bestseller')).slice(0, 8);

  return (
    <Page>
      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero__ghost" aria-hidden="true">
          <div className="hero__ghost-track">LEGACY ELITE SPORTS · LEGACY ELITE SPORTS · </div>
        </div>
        <div className="wrap hero__inner">
          <motion.div className="hero__copy" style={{ y: textY }}>
            <motion.span className="chip-dark" initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease }}>
              Premium leather race gear
            </motion.span>
            <h1 className="hero__title">
              {['Ride hard.', 'Race further.'].map((line, i) => (
                <span className="line-mask" key={line}>
                  <motion.span
                    className="line"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.15, ease }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p className="hero__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease }}>
              Race suits, jackets, vests and gloves built from genuine cowhide with CE armour, in any colours you want.
            </motion.p>
            <motion.div className="hero__ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65, ease }}>
              <Link to="/collections" className="btn btn--white btn--lg">Shop all gear</Link>
              <Link to="/quote" className="btn btn--dark btn--lg">Request a quote</Link>
            </motion.div>
          </motion.div>
          <motion.div
            className="hero__media"
            initial={{ opacity: 0, x: 140 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
          >
            <motion.img style={{ y: imgY }} src="img/scenes/leather-hero.jpg" alt="Rider in a black and red Legacy race suit beside a sports motorbike" />
            <span className="hero__streak" aria-hidden="true" />
          </motion.div>
        </div>
      </section>

      <Marquee items={['Genuine cowhide', 'CE approved armour', 'YKK zippers', 'Custom colours', 'Your logo', 'Name & number', 'Sizes XS–5XL', 'Wholesale welcome']} />

      {/* STATS */}
      <section className="stats">
        <Stagger className="wrap stats__grid">
          <RevealItem className="stat"><span className="stat__big"><CountUp to={9} /></span><span className="stat__small">Collections</span></RevealItem>
          <RevealItem className="stat"><span className="stat__big"><CountUp to={PRODUCTS.length} /></span><span className="stat__small">Styles</span></RevealItem>
          <RevealItem className="stat"><span className="stat__big">XS–5XL</span><span className="stat__small">Plus made to measure</span></RevealItem>
          <RevealItem className="stat"><span className="stat__big"><CountUp to={100} suffix="%" /></span><span className="stat__small">Genuine leather</span></RevealItem>
        </Stagger>
      </section>

      {/* DISCIPLINES */}
      <section className="section wrap">
        <Reveal as="h2" className="display">Pick your <span className="red">discipline</span></Reveal>
        <Stagger className="disc-grid">
          {DISCIPLINES.map((d) => (
            <RevealItem key={d.title}>
              <Link to={d.to} className="disc">
                <img src={d.img} alt={d.alt} loading="lazy" />
                <span className="disc__shade" aria-hidden="true" />
                <span className="disc__text">
                  <span className="disc__num">{d.num}</span>
                  <span className="disc__title">{d.title}</span>
                  <span className="disc__sub">{d.text}</span>
                  <span className="disc__bar" aria-hidden="true" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </Stagger>
      </section>

      {/* COLLECTIONS */}
      <section className="section wrap">
        <div className="section__head">
          <Reveal as="h2" className="display">The collections</Reveal>
          <Reveal delay={0.1}><Link to="/collections" className="link-red">See everything →</Link></Reveal>
        </div>
        <Stagger className="coll-grid" gap={0.06}>
          {COLLECTIONS.map((c, i) => (
            <RevealItem key={c.slug}>
              <Link to={`/collections/${c.slug}`} className="coll">
                <span className="coll__media"><img src={c.cover} alt="" loading="lazy" /></span>
                <span className="coll__body">
                  <span className="coll__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="coll__name">{c.short}</span>
                  <span className="coll__arrow" aria-hidden="true">→</span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </Stagger>
      </section>

      {/* BESTSELLERS */}
      <section className="section wrap">
        <div className="section__head">
          <Reveal as="h2" className="display">On the grid</Reveal>
          <Reveal delay={0.1}><span className="muted">Bestsellers across every collection</span></Reveal>
        </div>
        <Stagger className="product-grid">
          {bestsellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </Stagger>
      </section>

      {/* CUSTOM COLOURS */}
      <section className="custom-band">
        <div className="wrap custom-band__inner">
          <Reveal className="custom-band__copy">
            <h2 className="display display--dark">
              Your colours.<br />
              <motion.span animate={{ color: swatch.hex }} transition={{ duration: 0.4 }}>Your suit.</motion.span>
            </h2>
            <p>Choose any colour combination, then add your logo, name and racing number. Tap a colour to preview it:</p>
            <div className="swatch-row" role="group" aria-label="Preview a colour">
              {SWATCHES.map((s) => (
                <motion.button
                  key={s.hex}
                  type="button"
                  className={`swatch-btn ${swatch.hex === s.hex ? 'is-on' : ''}`}
                  style={{ background: s.hex }}
                  aria-label={s.name}
                  aria-pressed={swatch.hex === s.hex}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setSwatch(s)}
                />
              ))}
              <span className="swatch-name">{swatch.name}</span>
            </div>
            <Link to="/custom" className="btn btn--dark btn--lg">Start a custom order</Link>
          </Reveal>
          <Reveal className="custom-band__media" x={60} y={0}>
            <img src="img/scenes/suit-colours.jpg" alt="Legacy race suits in yellow, white and red, green, orange and purple" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* DETAILS */}
      <section className="section wrap">
        <Reveal as="h2" className="display">Built in the details</Reveal>
        <Stagger className="detail-grid">
          {DETAILS.map((d) => (
            <RevealItem key={d.label} className="detail">
              <img src={d.img} alt={d.label} loading="lazy" />
              <span>{d.label}</span>
            </RevealItem>
          ))}
        </Stagger>
      </section>

      {/* HOW TO ORDER */}
      <section className="section wrap">
        <Reveal as="h2" className="display">How to order</Reveal>
        <Stagger className="steps">
          {STEPS.map((s) => (
            <RevealItem key={s.n} className="step">
              <span className="step__n">{s.n}</span>
              <span className="step__t">{s.t}</span>
              <span className="step__d">{s.d}</span>
            </RevealItem>
          ))}
        </Stagger>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <Reveal className="wrap cta-band__inner">
          <div>
            <h2 className="display">Prices on request</h2>
            <p>Add products to your quote list and we'll send you a quote or our full price list.</p>
          </div>
          <Link to="/quote" className="btn btn--white btn--lg">Get a quote or price list</Link>
        </Reveal>
      </section>
    </Page>
  );
}
