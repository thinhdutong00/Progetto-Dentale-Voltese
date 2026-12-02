// @ts-check
import { defineConfig } from 'astro/config';
import bookingApiDev from './scripts/booking-api-dev.mjs';
import imageSitemap from './scripts/image-sitemap.mjs';

// https://astro.build/config
export default defineConfig({
  // Aggiornare con il dominio definitivo quando verrà collegato al progetto Vercel.
  site: 'https://progetto-dentale-voltese.vercel.app',
  integrations: [imageSitemap],
  build: {
    inlineStylesheets: 'always',
  },
  vite: { plugins: [bookingApiDev()] },
});
