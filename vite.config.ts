import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Vercel and local development serve the site from the domain root.
// The GitHub Pages workflow sets VITE_BASE_PATH=/Banthu-Pharmacy-/ because Pages serves it from a subdirectory.
// Preview builds set VITE_NOINDEX=1 so they never compete with the production site in search results.
const noindex = (): Plugin => ({
  name: 'bantu-noindex',
  transformIndexHtml: (html) =>
    process.env.VITE_NOINDEX === '1' ? html.replace('<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n    <meta name="robots" content="noindex, nofollow" />') : html,
});

export default defineConfig({ base: process.env.VITE_BASE_PATH || '/', plugins: [react(), noindex()] });
