import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const QuoteContext = createContext(null);
// One quote list shared by both catalogues (each line remembers its catalogue).
const STORAGE_KEY = 'legacy-quote-list-v2';

function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// A quote line is one product + colour + size combination.
const lineKey = (l) => `${l.id}|${l.color || ''}|${l.size || ''}`;

export function QuoteProvider({ children }) {
  const [items, setItems] = useState(load);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable: the list still works for this visit */
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((product, { color = '', size = '', qty = 1 } = {}) => {
    const line = { id: product.id, div: product.div, code: product.code, name: product.name, image: product.image, color, size, qty };
    setItems((prev) => {
      const k = lineKey(line);
      const found = prev.find((l) => lineKey(l) === k);
      if (found) return prev.map((l) => (lineKey(l) === k ? { ...l, qty: l.qty + qty } : l));
      return [...prev, line];
    });
    setToast({ name: product.name, qty, at: Date.now() });
  }, []);

  const setQty = useCallback((key, qty) => {
    setItems((prev) => prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.max(1, qty) } : l)));
  }, []);

  const remove = useCallback((key) => setItems((prev) => prev.filter((l) => lineKey(l) !== key)), []);
  const clear = useCallback(() => setItems([]), []);
  const has = useCallback((id) => items.some((l) => l.id === id), [items]);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      units: items.reduce((n, l) => n + l.qty, 0),
      add,
      setQty,
      remove,
      clear,
      has,
      lineKey,
      toast,
    }),
    [items, add, setQty, remove, clear, has, toast]
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error('useQuote must be used inside QuoteProvider');
  return ctx;
}
