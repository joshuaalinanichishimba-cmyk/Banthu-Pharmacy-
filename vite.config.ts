import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    manifest: true,
    rollupOptions: {
      output: {
        // React and the router change rarely: a separate chunk stays cached across content updates.
        manualChunks: (id) => (/node_modules\/(react|react-dom|scheduler|react-router)/.test(id) ? 'vendor' : undefined),
      },
    },
  },
});
