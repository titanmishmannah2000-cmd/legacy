import { motion } from 'framer-motion';

const ease = [0.2, 0.7, 0.2, 1];

// Wraps each page for the enter/exit transition between routes.
export function Page({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease } }}
      exit={{ opacity: 0, y: -16, transition: { duration: 0.3, ease } }}
    >
      {children}
    </motion.div>
  );
}

// Fades and lifts content in as it scrolls into view.
export function Reveal({ children, delay = 0, y = 36, x = 0, as = 'div', className = '', style }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Tag>
  );
}

// Staggers children (use with RevealItem) as the group scrolls into view.
export function Stagger({ children, className = '', gap = 0.08, style }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function RevealItem({ children, className = '', style }) {
  return (
    <motion.div className={className} style={style} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

export function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label="Highlights">
      <div className="marquee__track">
        {row.map((t, i) => (
          <span key={i} className="marquee__item" aria-hidden={i >= items.length}>
            {t}
            <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
