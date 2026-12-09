import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import '@fontsource-variable/public-sans/wght.css';
import '@fontsource-variable/source-serif-4/wght-italic.css';
import './styles/main.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}><App/></BrowserRouter></React.StrictMode>);
