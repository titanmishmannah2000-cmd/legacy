import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '../../shared/DivLink.jsx';
import { motion } from 'framer-motion';
import { COLLECTIONS, getCollection, productsIn } from '../data/catalogue.js';
import { Page, Reveal, Stagger } from '../components/Motion.jsx';
import ProductCard from '../components/ProductCard.jsx';
import NotFound from './NotFound.jsx';

export default function Collection() {
  const { slug } = useParams();
  const coll = getCollection(slug);
  const all = productsIn(slug);
  const [color, setColor] = useState('All');

  const colors = useMemo(() => ['All', ...new Set(all.flatMap((p) => p.colors))], [all]);
  const shown = color === 'All' ? all : all.filter((p) => p.colors.includes(color));

  if (!coll) return <NotFound />;
  const idx = COLLECTIONS.findIndex((c) => c.slug === slug);
  const next = COLLECTIONS[(idx + 1) % COLLECTIONS.length];

  return (
    <Page>
      <section className="coll-hero">
        <div className="wrap coll-hero__inner">
          <div className="coll-hero__copy">
            <Reveal as="nav" className="crumbs" y={12}>
              <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/collections">All teamwear</Link><span aria-hidden="true">/</span><span aria-current="page">{coll.short}</span>
            </Reveal>
            <Reveal as="h1" className="display display--xl" delay={0.05}>{coll.name}</Reveal>
            <Reveal as="p" className="coll-hero__tag" delay={0.1}>{coll.tagline}</Reveal>
            <Reveal as="p" className="coll-hero__intro" delay={0.15}>{coll.intro}</Reveal>
            <Reveal className="feature-chips" delay={0.2}>
              {coll.features.map((f) => <span key={f} className="feature-chip">{f}</span>)}
            </Reveal>
          </div>
          <motion.div className="coll-hero__media" initial={{ opacity: 0, scale: 0.92, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}>
            <img src={coll.cover} alt={`${coll.name}: featured style`} />
          </motion.div>
        </div>
      </section>

      <section className="wrap toolbar">
        <div className="color-filter" role="group" aria-label="Filter by colour">
          {colors.map((c) => (
            <button key={c} type="button" className={`pill ${color === c ? 'is-on' : ''}`} aria-pressed={color === c} onClick={() => setColor(c)}>
              {c}
            </button>
          ))}
        </div>
        <span className="muted">{shown.length} {shown.length === 1 ? 'style' : 'styles'} · {coll.sizesLabel ?? (coll.sizes.length === 1 ? coll.sizes[0] : `Sizes ${coll.sizes[0]}–${coll.sizes[coll.sizes.length - 1]}`)}</span>
      </section>

      <section className="wrap section section--tight">
        <Stagger className="product-grid" key={color} gap={0.06}>
          {shown.map((p) => <ProductCard key={p.id} product={p} />)}
        </Stagger>
      </section>

      <section className="wrap section">
        <Reveal className="next-coll">
          <span className="muted">Next collection</span>
          <Link to={`/collections/${next.slug}`} className="next-coll__link">
            {next.name} <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>
    </Page>
  );
}
