import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import './responsive.css';
import './theme.css';
import './cream.css';
import './accent.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Fade out the first-paint loader once React has mounted and fonts are ready.
const boot = document.getElementById('boot-loader');
if (boot) {
  const done = () => { boot.classList.add('lg-loader--out'); setTimeout(() => boot.remove(), 500); };
  const ready = (document.fonts && document.fonts.ready) || Promise.resolve();
  Promise.race([ready, new Promise((r) => setTimeout(r, 2500))]).then(() => setTimeout(done, 450));
}
