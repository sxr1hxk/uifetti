import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  base: '/uifetti/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), 'index.html'),
        components: resolve(process.cwd(), 'components.html'),
        docs: resolve(process.cwd(), 'docs.html'),
        pricing: resolve(process.cwd(), 'pricing.html'),
        faq: resolve(process.cwd(), 'faq.html')
      }
    }
  }
});