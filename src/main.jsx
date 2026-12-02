import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';
import { QuoteProvider } from './shared/QuoteContext.jsx';
import { SwitcherProvider } from './shared/Switcher.jsx';
import './shared/shared.css';

// HashRouter keeps every page working on any static host (no server rewrites needed).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <QuoteProvider>
          <SwitcherProvider>
            <App />
          </SwitcherProvider>
        </QuoteProvider>
      </MotionConfig>
    </HashRouter>
  </StrictMode>
);
