import { Link } from '../../shared/DivLink.jsx';
import { motion } from 'framer-motion';
import { useQuote } from '../../shared/QuoteContext.jsx';
import { COLOR_HEX } from '../data/catalogue.js';
import { itemVariants } from './Motion.jsx';

export default function ProductCard({ product }) {
  const { add, has } = useQuote();
  const inList = has(product.id);
  return (
    <motion.article className="pcard" variants={itemVariants} layout>
      <Link to={`/product/${product.id}`} className="pcard__media" aria-label={`${product.name}, view details`}>
        <img src={product.image} alt={`${product.name}, front and back view`} loading="lazy" />
        {product.tags[0] && <span className={`tag tag--${product.tags[0].toLowerCase()}`}>{product.tags[0]}</span>}
        <span className="pcard__peek" aria-hidden="true">View details →</span>
      </Link>
      <div className="pcard__body">
        <div className="pcard__top">
          <span className="pcard__code">{product.code}</span>
          <span className="swatches" aria-label={`Colours: ${product.colors.join(', ')}`}>
            {product.colors.slice(0, 4).map((c) => (
              <span key={c} className="swatch" style={{ background: COLOR_HEX[c] || '#777' }} title={c} />
            ))}
          </span>
        </div>
        <Link to={`/product/${product.id}`} className="pcard__name">{product.name}</Link>
        <span className="pcard__price">Price on request</span>
        <button
          type="button"
          className={`btn btn--block ${inList ? 'btn--ghost-dark' : 'btn--dark'}`}
          onClick={() => add(product, { color: product.colors[0], qty: 1 })}
        >
          {inList ? 'Added ✓ Add another' : 'Add to quote'}
        </button>
      </div>
    </motion.article>
  );
}
