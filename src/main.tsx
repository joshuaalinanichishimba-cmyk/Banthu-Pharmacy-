import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './App';
import '@fontsource-variable/public-sans/wght.css';
import '@fontsource-variable/source-serif-4/wght-italic.css';
import './styles/main.css';
// Hash routing only for hosts that cannot rewrite paths (e.g. a static preview); Vercel and GitHub Pages use normal URLs.
const router = import.meta.env.VITE_ROUTER === 'hash'
  ? <HashRouter><App/></HashRouter>
  : <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}><App/></BrowserRouter>;
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode>{router}</React.StrictMode>);
