import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: { chunkSizeWarningLimit: 900 }, // three.js alone is ~600 kB; one chunk is fine for a single-page game
  server: { port: 5173, strictPort: true },
});
