import { fileURLToPath, URL } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/*
 * Tangram build. Port 5193 is this sibling's own so five dev servers can run at
 * once. Vendor chunks are split with Rolldown's codeSplitting groups (Vite 8
 * removed manualChunks); apexcharts and leaflet are dynamically imported by the
 * components that need them, so the groups only name where they land.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  server: { port: 5193, strictPort: true },
  preview: { port: 5193, strictPort: true },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    /* Apex is one lazy chunk by design (§10); the 500 kB default warns on it. Budgets live in scripts/check-size.mjs. */
    chunkSizeWarningLimit: 1000,
    target: 'es2022',
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'router', test: /node_modules[\\/](react-router|cookie-es)[\\/]/ },
            { name: 'floating-ui', test: /node_modules[\\/]@floating-ui[\\/]/ },
            { name: 'apexcharts', test: /node_modules[\\/]apexcharts[\\/]/ },
            { name: 'leaflet', test: /node_modules[\\/]leaflet[\\/]/ },
          ],
        },
      },
    },
  },
});
