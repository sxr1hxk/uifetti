import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset URLs are required because this project is deployed at
// https://sxr1hxk.github.io/uifetti/ rather than a domain root.
export default defineConfig({
  base: './',
  plugins: [react()],
});
