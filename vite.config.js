const { defineConfig } = require('vite');
const react = require('@vitejs/plugin-react');
const path = require('node:path');

module.exports = defineConfig({
  plugins: [react()],
  base: '/uifetti/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: path.resolve(process.cwd(), 'index.html'),
        components: path.resolve(process.cwd(), 'components.html'),
        docs: path.resolve(process.cwd(), 'docs.html'),
        pricing: path.resolve(process.cwd(), 'pricing.html'),
        faq: path.resolve(process.cwd(), 'faq.html')
      }
    }
  }
});