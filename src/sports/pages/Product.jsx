import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '../../shared/DivLink.jsx';
import { AnimatePresence, motion } from 'framer-motion';
import { COLOR_HEX, getCollection, getProduct, productsIn } from '../data/catalogue.js';
import { useQuote } from '../../shared/QuoteContext.jsx';
import { Page, Reveal, Stagger } from '../components/Motion.jsx';
import ProductCard from '../components/ProductCard.jsx';
import NotFound from './NotFound.jsx';

function ZoomImage({ src, alt }) {
  const [origin, setOrigin] = useState('50% 50%');
  const [zoom, setZoom] = useState(false);
  return (
    <div
      className={`zoombox ${zoom ? 'is-zoomed' : ''}`}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
      }}
      onMouseEnter={() => setZoom(true)}
      onMouseLeave={() => setZoom(false)}
    >
      <motion.img
        key={src}
        src={src}
        alt={alt}
        style={{ transformOrigin: origin }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: zoom ? 1.8 : 1 }}
        transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      />
      <span className="zoombox__hint" aria-hidden="true">Hover to zoom</span>
    </div>
  );
}

export default function Product() {
  const { id } = useParams();
  const product = getProduct(id);
  const { add } = useQuote();
  const coll = product ? getCollection(product.collection) : null;
  const [color, setColor] = useState(product?.colors[0] ?? '');
  const [size, setSize] = useState(coll?.sizes.length === 1 ? coll.sizes[0] : '');
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  if (!product) return <NotFound />;
  const related = productsIn(product.collection).filter((p) => p.id !== product.id).slice(0, 4);

  const onAdd = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    add(product, { color, size, qty });
    setQty(1);
  };

  return (
    <Page>
      <div className="wrap">
        <Reveal as="nav" className="crumbs crumbs--page" y={10}>
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to={`/collections/${coll.slug}`}>{coll.short}</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{product.code}</span>
        </Reveal>
      </div>

      <section className="wrap pdp">
        <motion.div className="pdp__media" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <ZoomImage src={product.image} alt={`${product.name}, as shown in the catalogue`} />
          <p className="pdp__note">As shown in the catalogue. Every style can be made in any colour, with your logo, names and numbers.</p>
        </motion.div>

        <motion.div className="pdp__info" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>
          <span className="chip-red">{coll.name}</span>
          <h1 className="display display--lg">{product.name}</h1>
          <span className="pdp__code">Style code {product.code}</span>
          <p className="pdp__desc">{product.desc}</p>

          <div className="pdp__price">
            <strong>Price on request</strong>
            <span>Add this to your quote list for pricing, or ask for our full price list. Team, club and bulk pricing available.</span>
          </div>

          <fieldset className="opt">
            <legend>Colour: <b>{color}</b></legend>
            <div className="opt__row">
              {product.colors.map((c) => (
                <button key={c} type="button" className={`color-dot ${color === c ? 'is-on' : ''}`} style={{ background: COLOR_HEX[c] || '#777' }} aria-label={c} aria-pressed={color === c} onClick={() => setColor(c)} />
              ))}
              <span className="opt__hint">All colours available</span>
            </div>
          </fieldset>

          <fieldset className="opt">
            <legend>Size: <b>{size || 'choose a size'}</b></legend>
            <div className="opt__row opt__row--sizes">
              {coll.sizes.map((s) => (
                <button key={s} type="button" className={`size ${size === s ? 'is-on' : ''}`} aria-pressed={size === s} onClick={() => { setSize(s); setSizeError(false); }}>
                  {s}
                </button>
              ))}
            </div>
            <AnimatePresence>
              {sizeError && (
                <motion.p className="error" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  Please choose a size first. Ordering for a whole team? Add one size here and list the size breakdown in your quote notes.
                </motion.p>
              )}
            </AnimatePresence>
            {coll.sizeNote && <p className="opt__note">{coll.sizeNote}</p>}
          </fieldset>

          <div className="pdp__buy">
            <div className="stepper" role="group" aria-label="Quantity">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <output aria-live="polite">{qty}</output>
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <motion.button type="button" className="btn btn--red btn--lg btn--grow" whileTap={{ scale: 0.96 }} onClick={onAdd}>
              Add to quote list
            </motion.button>
          </div>
          <Link to="/quote" className="link-red">View quote list →</Link>

          <div className="pdp__custom">
            <h2>Customisation</h2>
            <ul>
              {coll.customization.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>

          <ul className="pdp__features">
            {coll.features.map((f) => (
              <li key={f}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M4 12l5 5L20 6" /></svg>
                {f}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {related.length > 0 && (
        <section className="wrap section">
          <div className="section__head">
            <Reveal as="h2" className="display display--md">More {coll.short.toLowerCase()}</Reveal>
            <Link to={`/collections/${coll.slug}`} className="link-red">See all →</Link>
          </div>
          <Stagger className="product-grid">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </Stagger>
        </section>
      )}
    </Page>
  );
}
