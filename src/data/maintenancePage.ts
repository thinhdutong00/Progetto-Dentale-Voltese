// Pagina "Torniamo presto" mostrata al posto di tutto il sito quando MAINTENANCE_MODE=1 (vedi src/middleware.ts).
import { site } from './site';

const office = site.offices[0];
const mapsUrl = site.googleProfile.url;

export const maintenancePage = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${site.name} | Torniamo presto</title>
<meta name="description" content="Il sito di ${site.name} è in aggiornamento. Lo studio è aperto: chiama il ${office.phone}.">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/assets/brand/favicon-180x180.png">
<link rel="preload" href="/fonts/inter/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter/inter-latin.woff2") format("woff2");
  font-style: normal;
  font-weight: 300 900;
  font-display: swap;
}
:root {
  --primary-dark: #10283D;
  --brand-blue: #5E9ACC;
  --cta-blue: #256D95;
  --cta-hover: #1E5A7C;
  --muted: #5F6F7C;
  --border: #D9E7F2;
}
* { box-sizing: border-box; }
html, body { margin: 0; min-height: 100%; }
body {
  min-height: 100vh;
  min-height: 100svh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  background: #FFFFFF;
  color: var(--primary-dark);
  font-family: "Inter", ui-sans-serif, system-ui, sans-serif;
  letter-spacing: -0.2px;
  word-spacing: 0;
  -webkit-font-smoothing: antialiased;
}
.content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 48px;
  padding: 48px clamp(28px, 6vw, 96px);
}
.logo { display: block; width: min(300px, 70vw); height: auto; }
.eyebrow {
  margin: 0 0 18px;
  color: var(--cta-blue);
  font-size: clamp(1rem, 1.1vw, 1.125rem);
  font-weight: 500;
  line-height: 1.25;
}
h1 {
  margin: 0;
  font-size: clamp(3.5rem, 6.4vw, 6.25rem);
  font-weight: 600;
  line-height: 0.94;
  letter-spacing: -0.025em;
  text-transform: uppercase;
}
.text {
  max-width: 520px;
  margin: 28px 0 0;
  color: var(--muted);
  font-size: clamp(1.05rem, 1.45vw, 1.25rem);
  font-weight: 400;
  line-height: 1.4;
}
.actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 34px; }
.button {
  min-height: 54px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--cta-blue);
  border-radius: 8px;
  padding: 0 24px;
  background: var(--cta-blue);
  color: #FFFFFF;
  font-size: 16px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: -0.2px;
  text-decoration: none;
  text-transform: uppercase;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}
.button:hover { background: var(--cta-hover); border-color: var(--cta-hover); }
.button-outline { background: #FFFFFF; color: var(--cta-blue); border-color: var(--border); }
.button-outline:hover { background: #EEF6FB; border-color: var(--cta-blue); color: var(--cta-hover); }
.details {
  margin: 0;
  border-top: 1px solid var(--border);
  padding-top: 20px;
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.45;
}
.details strong { color: var(--primary-dark); font-weight: 500; }
.photo { position: relative; min-height: 100%; overflow: hidden; background: #EEF6FB; }
.photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
@media (max-width: 860px) {
  body { grid-template-columns: 1fr; grid-template-rows: auto 1fr; }
  .photo { grid-row: 1; height: 34vh; min-height: 220px; }
  .content { padding: 32px 24px 36px; gap: 36px; letter-spacing: -0.16px; }
  .logo { width: min(240px, 70vw); }
  h1 { font-size: clamp(3rem, 14vw, 4.25rem); }
  .actions { flex-direction: column; }
  .button { width: 100%; }
}
</style>
</head>
<body>
<main class="content">
  <img class="logo" src="/assets/optimized/progetto-dentale-voltese-600.webp" width="600" height="78" alt="${site.name}">
  <div>
    <p class="eyebrow">Sito in aggiornamento</p>
    <h1>Torniamo<br>presto</h1>
    <p class="text">Stiamo preparando il nuovo sito di ${site.name}. Lo studio è aperto: per informazioni e appuntamenti chiamaci.</p>
    <div class="actions">
      <a class="button" href="${office.phoneHref}">Chiama ${office.phone}</a>
      <a class="button button-outline" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Come arrivare</a>
    </div>
  </div>
  <p class="details"><strong>${site.name}</strong><br>${office.address}</p>
</main>
<div class="photo" aria-hidden="true">
  <picture>
    <source media="(max-width: 860px)" srcset="/assets/optimized/progetto-dentale-voltese-studio-mobile.avif" type="image/avif">
    <source srcset="/assets/optimized/progetto-dentale-voltese-studio-1440.avif 1440w, /assets/optimized/progetto-dentale-voltese-studio-1920.avif 1920w" sizes="50vw" type="image/avif">
    <img src="/assets/optimized/progetto-dentale-voltese-studio.jpg" alt="" fetchpriority="high">
  </picture>
</div>
</body>
</html>
`;
