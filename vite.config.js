import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes the built site work on any path, such as a GitHub Pages project site.
export default defineConfig({
  plugins: [react()],
  base: './',
});
