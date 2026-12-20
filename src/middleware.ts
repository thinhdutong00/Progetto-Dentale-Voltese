import { defineMiddleware } from 'astro:middleware';
import { maintenancePage } from './data/maintenancePage';

// Modalità "Torniamo presto": con MAINTENANCE_MODE=1 al momento della build (variabile impostata su Vercel,
// solo in produzione) ogni pagina HTML del sito viene sostituita dalla pagina di cortesia.
// In locale (npm run dev / npm run build senza la variabile) il sito resta quello completo.
const maintenance = process.env.MAINTENANCE_MODE === '1';

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!maintenance) return response;
  if (!(response.headers.get('content-type') || '').includes('text/html')) return response;
  return new Response(maintenancePage, {
    status: response.status,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
});
