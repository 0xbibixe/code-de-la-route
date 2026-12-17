import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { registerPwa } from './pwa/registerPwa';
import { installCrossTabSync } from './store';
import { applyTheme, readTheme } from './ui/lib/prefs';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/pages.css';
import './assets/motion/keyframes.css';
import './ui/motion/setup';

const container = document.getElementById('root');
if (!container) throw new Error('Élément #root introuvable');

// index.html already applied the theme before first paint; this keeps both in sync.
applyTheme(readTheme());
registerPwa();
installCrossTabSync();

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
