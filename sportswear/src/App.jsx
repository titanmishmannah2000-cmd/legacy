import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import QuoteToast from './components/QuoteToast.jsx';
import Home from './pages/Home.jsx';
import Collections from './pages/Collections.jsx';
import Collection from './pages/Collection.jsx';
import Product from './pages/Product.jsx';
import Quote from './pages/Quote.jsx';
import Custom from './pages/Custom.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollToTop />
      <Header />
      <main id="main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/collections/:slug" element={<Collection />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/custom" element={<Custom />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <QuoteToast />
    </>
  );
}
