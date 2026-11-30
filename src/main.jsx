import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { BASE } from './lib/media.js';
import '@fontsource/bayon/latin-400.css';
import '@fontsource/ruda/latin-400.css';
import '@fontsource/ruda/latin-600.css';
import '@fontsource/ruda/latin-800.css';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';

const el = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter basename={BASE || '/'}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Prerendered pages hydrate; the dev server renders from scratch.
if (el.firstElementChild) hydrateRoot(el, app);
else createRoot(el).render(app);
