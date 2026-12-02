import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';
import { QuoteProvider } from './context/QuoteContext.jsx';
import './styles.css';

// HashRouter keeps every page working on any static host (no server rewrites needed).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <QuoteProvider>
          <App />
        </QuoteProvider>
      </MotionConfig>
    </HashRouter>
  </StrictMode>
);
