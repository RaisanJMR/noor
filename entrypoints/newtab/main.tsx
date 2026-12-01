import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/src/App';
import '@/src/styles/fonts.css';
import '@/src/styles/global.css';

const root = document.getElementById('root');
if (!root) throw new Error('Noor: #root element is missing from newtab.html');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
