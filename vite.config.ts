import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';

// RELEASE holds the number shown on screen as "V<n>"; tools/deploy.sh raises it by one on every publish
const release = readFileSync(new URL('./RELEASE', import.meta.url), 'utf8').trim();

export default defineConfig({
  base: './',
  define: { __RELEASE__: JSON.stringify(release) },
  build: { chunkSizeWarningLimit: 900 }, // three.js alone is ~600 kB; one chunk is fine for a single-page game
  server: { port: 5173, strictPort: true },
});
