import { useMemo, useState } from 'react';
import { Link } from '../../shared/DivLink.jsx';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { COLLECTIONS, PRODUCTS } from '../data/catalogue.js';
import { Page, Reveal, RevealItem, Stagger } from '../components/Motion.jsx';
import ProductCard from '../components/ProductCard.jsx';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'soccer', label: 'Soccer' },
  { id: 'basketball', label: 'Basketball' },
  { id: 'football', label: 'Football' },
  { id: 'accessories', label: 'Accessories' },
];

export default function Collections() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const coll = COLLECTIONS.find((c) => c.slug === p.collection);
      if (filter !== 'all' && coll.sport !== filter) return false;
      if (!q) return true;
      return [p.name, p.code, coll.name, ...p.colors].join(' ').toLowerCase().includes(q);
    });
  }, [filter, query]);

  const collections = COLLECTIONS.filter((c) => filter === 'all' || c.sport === filter);

  return (
    <Page>
      <section className="page-hero">
        <div className="wrap">
          <Reveal as="span" className="chip-dark">Full catalogue</Reveal>
          <Reveal as="h1" className="display display--xl" delay={0.05}>All teamwear</Reveal>
          <Reveal as="p" className="page-hero__lead" delay={0.1}>
            {PRODUCTS.length} styles across {COLLECTIONS.length} collections. Every style comes in any colour and size with your logo, names and numbers. Prices are on request.
          </Reveal>
        </div>
      </section>

      <section className="wrap toolbar">
        <LayoutGroup>
          <div className="seg" role="group" aria-label="Filter by sport">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className={`seg__btn ${filter === f.id ? 'is-on' : ''}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {filter === f.id && <motion.span layoutId="seg-pill" className="seg__pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="seg__label">{f.label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <label className="search">
          <span className="sr-only">Search products</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input type="search" placeholder="Search by name, code or colour" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </section>

      <section className="wrap section section--tight">
        <Stagger className="coll-strip" key={filter}>
          {collections.map((c) => (
            <RevealItem key={c.slug}>
              <Link to={`/collections/${c.slug}`} className="coll coll--small">
                <span className="coll__media"><img src={c.cover} alt="" loading="lazy" /></span>
                <span className="coll__body">
                  <span className="coll__name">{c.short}</span>
                  <span className="coll__arrow" aria-hidden="true">→</span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </Stagger>
      </section>

      <section className="wrap section">
        <div className="section__head">
          <h2 className="display display--md">Products</h2>
          <span className="muted">{products.length} {products.length === 1 ? 'style' : 'styles'}</span>
        </div>
        <Stagger className="product-grid" key={`${filter}-${query}`} gap={0.04}>
          <AnimatePresence>
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </AnimatePresence>
        </Stagger>
        {products.length === 0 && <p className="empty">No products match “{query}”. Try another name, code or colour.</p>}
      </section>
    </Page>
  );
}
