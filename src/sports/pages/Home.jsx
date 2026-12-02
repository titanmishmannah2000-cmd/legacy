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
  { name: 'Navy & gold', hex: '#0E2A54', img: 'img/products/SU-007.jpg' },
  { name: 'Red & black', hex: '#C8102E', img: 'img/products/SU-002.jpg' },
  { name: 'Teal', hex: '#17A2A6', img: 'img/products/SU-013.jpg' },
  { name: 'Green', hex: '#1E7A3C', img: 'img/products/SU-012.jpg' },
  { name: 'Orange', hex: '#E8641B', img: 'img/products/SU-016.jpg' },
  { name: 'Purple', hex: '#6C34B5', img: 'img/products/SU-015.jpg' },
];

const SPORTS = [
  { num: '01', title: 'Soccer', text: 'Kits, socks, shin guards, balls and goalkeeper gloves', img: 'img/scenes/tile-soccer.jpg', alt: 'Soccer player in a blue and yellow kit on a floodlit pitch at night', to: '/collections/soccer-uniforms' },
  { num: '02', title: 'Basketball', text: 'Sublimated jerseys and shorts', img: 'img/scenes/tile-basketball.jpg', alt: 'Basketball player in a white number 15 uniform spinning a ball under the hoop', to: '/collections/basketball-uniforms' },
  { num: '03', title: 'Football', text: 'Complete American football uniforms', img: 'img/scenes/tile-football.jpg', alt: 'American football player in a green and gold number 14 jersey standing in a stadium', to: '/collections/american-football-uniforms' },
];

const SERVICES = [
  { n: '01', t: 'Custom manufacturing', d: 'Your designs, our expertise.' },
  { n: '02', t: 'Private label', d: 'Build your own brand with us.' },
  { n: '03', t: 'Custom logo & colours', d: 'Bring your identity to life.' },
  { n: '04', t: 'Low MOQ + bulk', d: 'Flexible orders, any size.' },
  { n: '05', t: 'Worldwide shipping', d: 'Fast, reliable delivery to every corner of the globe.' },
  { n: '06', t: 'Premium quality', d: 'Comfort, durability and performance.' },
];

const STEPS = [
  { n: '01', t: 'Choose', d: 'Browse the collections and add styles to your quote list.' },
  { n: '02', t: 'Customise', d: 'Pick sizes and quantities, and note your colours, logo, names and numbers.' },
  { n: '03', t: 'Send request', d: 'Send one request for your whole team order.' },
  { n: '04', t: 'Get your quote', d: 'We reply with pricing, a design mock-up and our price list.' },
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
              Custom sportswear manufacturer
            </motion.span>
            <h1 className="hero__title">
              {['Built for athletes.', 'Made for more.'].map((line, i) => (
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
              Sublimated soccer, basketball and American football uniforms, plus socks, shin guards, balls, goalkeeper gloves and bags. Any colours, your logo, names and numbers.
            </motion.p>
            <motion.div className="hero__ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65, ease }}>
              <Link to="/collections" className="btn btn--white btn--lg">Shop all teamwear</Link>
              <Link to="/quote" className="btn btn--dark btn--lg">Request a quote</Link>
            </motion.div>
          </motion.div>
          <motion.div
            className="hero__media"
            initial={{ opacity: 0, x: 140 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
          >
            <motion.img style={{ y: imgY }} src="img/scenes/sports-hero.jpg" alt="Basketball player in a red and white kit sitting in the stands with a ball" />
            <span className="hero__streak" aria-hidden="true" />
          </motion.div>
        </div>
      </section>

      <Marquee items={['Custom designs', 'Teamwear', 'Sublimated prints', 'Your logo', 'Name & number', 'Private label', 'Bulk orders', 'Worldwide shipping']} />

      {/* STATS */}
      <section className="stats">
        <Stagger className="wrap stats__grid">
          <RevealItem className="stat"><span className="stat__big"><CountUp to={COLLECTIONS.length} /></span><span className="stat__small">Collections</span></RevealItem>
          <RevealItem className="stat"><span className="stat__big"><CountUp to={PRODUCTS.length} /></span><span className="stat__small">Styles</span></RevealItem>
          <RevealItem className="stat"><span className="stat__big">3</span><span className="stat__small">Sports covered</span></RevealItem>
          <RevealItem className="stat"><span className="stat__big"><CountUp to={100} suffix="%" /></span><span className="stat__small">Customisable</span></RevealItem>
        </Stagger>
      </section>

      {/* DISCIPLINES */}
      <section className="section wrap">
        <Reveal as="h2" className="display">Pick your <span className="red">sport</span></Reveal>
        <Stagger className="disc-grid">
          {SPORTS.map((d) => (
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
          <Reveal as="h2" className="display">Team favourites</Reveal>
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
              <motion.span animate={{ color: swatch.hex }} transition={{ duration: 0.4 }}>Your kit.</motion.span>
            </h2>
            <p>Every design is fully sublimated, so it can be made in any colour combination with your team logo, sponsor logos, player names and numbers. Tap a colour to see some of our kits:</p>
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
            <motion.img key={swatch.img} src={swatch.img} alt={`Legacy soccer uniform in ${swatch.name.toLowerCase()}, front and back`} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} />
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section wrap">
        <Reveal as="h2" className="display">Your vision, <span className="red">our craft</span></Reveal>
        <Stagger className="opts-grid">
          {SERVICES.map((o) => (
            <RevealItem key={o.n} className="opt-card">
              <span className="opt-card__n">{o.n}</span>
              <span className="opt-card__t">{o.t}</span>
              <span className="opt-card__d">{o.d}</span>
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
            <p>Add styles to your quote list and we'll send you team pricing or our full price list.</p>
          </div>
          <Link to="/quote" className="btn btn--white btn--lg">Get a quote or price list</Link>
        </Reveal>
      </section>
    </Page>
  );
}
