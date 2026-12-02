import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { DIVISIONS, DivisionContext } from './Division.jsx';
import DivisionStrip from './DivisionStrip.jsx';
import leather from '../leather/index.js';
import sports from '../sports/index.js';

const MODULES = { leather, sports };

// Wraps one catalogue: its theme, header, catalogue switch strip, pages and footer.
export default function DivisionLayout() {
  const { div } = useParams();
  const location = useLocation();
  const mod = MODULES[div];

  useEffect(() => {
    if (!mod) return;
    document.title = DIVISIONS[div].title;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', DIVISIONS[div].themeColor);
  }, [div, mod]);

  if (!mod) return <Navigate to="/" replace />;
  const { Header, Footer, QuoteToast, pages: P } = mod;

  return (
    <DivisionContext.Provider value={div}>
      <div className={`theme-${div}`}>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <DivisionStrip />
        <main id="main">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route index element={<P.Home />} />
              <Route path="collections" element={<P.Collections />} />
              <Route path="collections/:slug" element={<P.Collection />} />
              <Route path="product/:id" element={<P.Product />} />
              <Route path="quote" element={<P.Quote />} />
              <Route path="custom" element={<P.Custom />} />
              <Route path="contact" element={<P.Contact />} />
              <Route path="*" element={<P.NotFound />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
        <QuoteToast />
      </div>
    </DivisionContext.Provider>
  );
}
