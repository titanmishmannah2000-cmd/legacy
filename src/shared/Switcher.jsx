import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const SwitcherContext = createContext(null);

const WIPE = {
  leather: { label: 'Leather & Race', className: 'wipe wipe--leather' },
  sports: { label: 'Sportswear', className: 'wipe wipe--sports' },
};
const ease = [0.7, 0, 0.3, 1];

// Moves between catalogues behind a full-screen diagonal wipe in the incoming
// catalogue's colours: the wipe covers the page, the route changes underneath,
// then the wipe uncovers the new catalogue.
export function SwitcherProvider({ children }) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [wipe, setWipe] = useState(null); // { div, to, dir, phase }
  const busy = useRef(false);

  const switchTo = useCallback(
    (div, to = `/${div}`) => {
      if (busy.current) return;
      if (reduce) {
        navigate(to);
        return;
      }
      busy.current = true;
      setWipe({ div, to, dir: div === 'sports' ? 1 : -1, phase: 'cover' });
    },
    [navigate, reduce]
  );

  const onDone = () => {
    if (!wipe) return;
    if (wipe.phase === 'cover') {
      navigate(wipe.to);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => setWipe((w) => (w ? { ...w, phase: 'reveal' } : w)), 180);
    } else if (wipe.phase === 'reveal') {
      setWipe(null);
      busy.current = false;
    }
  };

  const w = wipe && WIPE[wipe.div];
  const x = !wipe ? 0 : wipe.phase === 'reveal' ? `${-wipe.dir * 135}%` : '0%';

  return (
    <SwitcherContext.Provider value={switchTo}>
      {children}
      <AnimatePresence>
        {wipe && (
          <motion.div
            key="wipe"
            className={w.className}
            aria-hidden="true"
            initial={{ x: `${wipe.dir * 135}%`, skewX: -12 }}
            animate={{ x, skewX: -12 }}
            transition={{ duration: wipe.phase === 'reveal' ? 0.55 : 0.45, ease }}
            onAnimationComplete={onDone}
          >
            <motion.span
              className="wipe__label"
              initial={{ opacity: 0, letterSpacing: '0.3em' }}
              animate={{ opacity: 1, letterSpacing: '0.04em' }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              {w.label}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </SwitcherContext.Provider>
  );
}

export function useSwitcher() {
  const ctx = useContext(SwitcherContext);
  if (!ctx) throw new Error('useSwitcher must be used inside SwitcherProvider');
  return ctx;
}
