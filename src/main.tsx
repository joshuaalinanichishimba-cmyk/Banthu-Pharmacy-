import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App, { preloadNotFound, routePreloads } from './App';
import './styles/fonts.css';
import './styles/app.css';

// Static hosts without SPA fallback (e.g. GitHub Pages previews) can build with VITE_ROUTER=hash.
const Router = import.meta.env.VITE_ROUTER === 'hash' ? HashRouter : BrowserRouter;
const path = import.meta.env.VITE_ROUTER === 'hash' ? window.location.hash.slice(1).split('?')[0] || '/' : window.location.pathname.replace(/\/$/, '') || '/';
const preload = path === '/' ? Promise.resolve() : (routePreloads[path] ?? preloadNotFound)();
preload.catch(() => undefined).finally(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Router><App /></Router></React.StrictMode>);
});
