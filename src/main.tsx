import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { initPwa } from './utils/pwa';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/aptis.css';

initPwa();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
