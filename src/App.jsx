import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import Gateway from './shared/Gateway.jsx';
import DivisionLayout from './shared/DivisionLayout.jsx';
import leather from './leather/index.js';
import sports from './sports/index.js';

// Set VITE_START=sports (or leather) to skip the entrance and open one catalogue.
const START = import.meta.env.VITE_START;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

// Links from the old single-catalogue sites (/#/collections, /#/product/lr-01...)
// keep working by sending them into the right catalogue.
function LegacyRedirect() {
  const { pathname } = useLocation();
  const { id } = useParams();
  let div = START || 'leather';
  if (id) div = sports.PRODUCTS.some((p) => p.id === id) ? 'sports' : leather.PRODUCTS.some((p) => p.id === id) ? 'leather' : div;
  return <Navigate to={`/${div}${pathname}`} replace />;
}

// A fresh layout per catalogue, so the old catalogue's page transition never
// runs against the new catalogue's address.
function DivisionRoute() {
  const { div } = useParams();
  return <DivisionLayout key={div} />;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={START ? <Navigate to={`/${START}`} replace /> : <Gateway />} />
        <Route path="/collections/*" element={<LegacyRedirect />} />
        <Route path="/product/:id" element={<LegacyRedirect />} />
        <Route path="/quote" element={<LegacyRedirect />} />
        <Route path="/custom" element={<LegacyRedirect />} />
        <Route path="/contact" element={<LegacyRedirect />} />
        <Route path="/:div/*" element={<DivisionRoute />} />
      </Routes>
    </>
  );
}
