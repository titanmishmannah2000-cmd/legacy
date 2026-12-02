import { Link } from '../../shared/DivLink.jsx';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuote } from '../../shared/QuoteContext.jsx';

export default function QuoteToast() {
  const { toast, count } = useQuote();
  return (
    <div className="toast-region" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.at}
            className="toast"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          >
            <span className="toast__check" aria-hidden="true">✓</span>
            <span>
              <strong>{toast.qty} × {toast.name}</strong> added. Your quote list has {count} {count === 1 ? 'product' : 'products'}.
            </span>
            <Link to="/quote" className="toast__link">View list</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
