import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Image fallback: never show a broken/blank image anywhere on the site.
const FALLBACK_IMG = '/placeholder-beauty.svg';
document.addEventListener('error', (e) => {
  const el = e.target;
  if (el && el.tagName === 'IMG' && !el.src.endsWith(FALLBACK_IMG)) {
    el.src = FALLBACK_IMG;
  }
}, true);


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
