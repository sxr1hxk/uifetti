import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages hosts this project under /uifetti/, so assets must stay relative.
// Explicit inputs ensure every top-level route is emitted into the production site.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: [
        'index.html',
        'components.html',
        'docs.html',
        'pricing.html',
        'faq.html',
        'privacy.html',
        'terms.html',
        'refunds.html',
        'license.html',
      ],
    },
  },
});
