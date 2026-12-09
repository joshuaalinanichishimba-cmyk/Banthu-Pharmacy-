import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vercel and local development serve the site from the domain root.
// The GitHub Pages workflow sets VITE_BASE_PATH=/Banthu-Pharmacy-/ because Pages serves it from a subdirectory.
export default defineConfig({ base: process.env.VITE_BASE_PATH || '/', plugins: [react()] });