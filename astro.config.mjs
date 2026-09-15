// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  server: {
    host: true,
    port: 4321,
  },
  vite: {
    server: {
      allowedHosts: ['carpintelab.sytes.net'],
      // o para no pelearte en dev:
      // allowedHosts: true,
    },
  },
});