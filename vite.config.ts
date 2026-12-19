import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves the site from /LemSpace2.0/; the deploy workflow sets this.
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
});
