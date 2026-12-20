# Progetto Dentale Voltese

Sito Astro 6 dello studio dentistico Progetto Dentale Voltese (Volta Mantovana, MN), pronto per il deploy su Vercel.
Design, tipografia e componenti derivano dal progetto `studiodentisticofederzonigranata`; contenuti, recapiti e
fotografie sono quelli dello studio di Volta Mantovana.

## Comandi

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Deploy

Vercel rileva automaticamente Astro dal `package.json`.

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Quando verrà collegato il dominio definitivo aggiornare:

- `site` in `astro.config.mjs` e `source` in `src/data/site.ts`;
- `Sitemap` in `public/robots.txt`;
- `hosts` in `src/data/siteContacts.js`.

Finché il sito vive su `progetto-dentale-voltese.vercel.app`, `vercel.json` invia l'header `X-Robots-Tag` con
`noindex` rivolto a Googlebot e Bingbot solo per quell'host, così la versione provvisoria non viene indicizzata.
La direttiva è rivolta ai singoli bot (e non generica) perché Lighthouse/PageSpeed considera bloccata la pagina solo
con un `noindex` generico: in questo modo il punteggio SEO misurato sul dominio provvisorio corrisponde a quello del
dominio definitivo, dove l'header non viene inviato affatto.

## Modalità "Torniamo presto"

Con la variabile d'ambiente `MAINTENANCE_MODE=1` presente al momento della build, `src/middleware.ts` sostituisce
ogni pagina HTML (404 compresa) con la pagina di cortesia di `src/data/maintenancePage.ts`.

- Su Vercel la variabile è impostata solo per **Production**: il sito pubblico mostra "Torniamo presto" anche se si
  fanno altri push su `main`.
- In locale (`npm run dev`, `npm run build`) la variabile non c'è e si vede il sito completo. Per vedere la pagina di
  cortesia in locale: `MAINTENANCE_MODE=1 npm run build && npm run preview`.
- Per rimettere online il sito: cancellare `MAINTENANCE_MODE` da Vercel (Settings → Environment Variables) e fare
  un nuovo deploy di produzione (Redeploy dell'ultimo deploy, o un nuovo push su `main`).

## Dove si modificano i contenuti

| Cosa | File |
| --- | --- |
| Recapiti, orari, social, pagine e testi legali | `src/data/site.ts` |
| Recapiti usati dalle email dei moduli | `src/data/siteContacts.js` |
| Recensioni Google | `src/data/reviews.ts` |
| Testi delle pagine trattamento | `src/data/treatmentMarketing.ts` |
| Home | `src/components/ScrapedHome.astro` |
| Chi siamo (équipe) | `src/pages/chi-siamo.astro` |
| Qualità e tecnologia | `src/pages/strumentazioni-attrezzature-tecniche.astro` |
| FAQ, urgenze, convenzioni, aree cliniche | `src/components/ContentPage.astro` |
| Fotografie dello studio | `public/assets/voltese/` |

## Moduli ed email

I moduli usano la funzione Vercel `api/booking.js`: ogni richiesta viene inviata tramite Resend all'indirizzo dello
studio e, se configurato, registrata in un foglio Google tramite una web app Apps Script
(`integrations/google-apps-script/`). La conferma viene mostrata soltanto quando i servizi configurati accettano
l'operazione.

Variabili d'ambiente (Production), vedi `.env.example`:

- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`: obbligatorie. Finché mancano, i moduli rispondono con l'invito a contattare
  lo studio per telefono.
- `BOOKING_RECIPIENT_EMAIL`: facoltativa, destinatario delle richieste.
- `GOOGLE_SHEETS_WEBHOOK_URL`, `GOOGLE_SHEETS_WEBHOOK_SECRET`, `GOOGLE_SHEETS_RECORD_TYPE`: facoltative, per il
  registro su Google Sheets.

## Google Ads

`src/utils/googleAds.js` contiene l'integrazione con consenso esplicito, disattivata finché `ADS_TAG_ID` è vuoto.
Per attivarla inserire ID dell'account, etichette di conversione e dominio in `SITE_HOSTS`.

## Casi clinici

Le pagine delle aree cliniche (`/estetica/`, `/protesi/`, …) mostrano introduzione e domande frequenti. Per
pubblicare i casi aggiungere i blocchi (`heading`, `paragraph`, `image`) alla pagina corrispondente in
`src/data/site.ts`, le immagini in `public/assets/` e i testi alternativi in `src/data/originalImageAlt.ts`.

## Immagini

- Le foto dello studio sono in `public/assets/voltese/` in WebP (`nome.webp`), con varianti ridotte `nome-640.webp` e
  `nome-960.webp` elencate in `src/data/imageVariants.ts`. Accanto a ogni foto resta la copia JPEG (`nome.jpg`), usata
  solo come anteprima per i social (`og:image`).
- `responsiveImage()` in `src/utils/responsiveImage.ts` genera `srcset`, `width` e `height` per le immagini che il CSS
  dimensiona già (hero delle aree cliniche e della sede, carosello delle aree cliniche).
- Le immagini in `voltese`, `menu`, `cta`, `brand` e `social` restano in cache 30 giorni: quando si sostituisce una foto
  conviene darle un nome nuovo, altrimenti chi ha già visitato il sito continua a vedere la vecchia.
- Il preloader della home è in `src/components/HomePreloader.astro` (solo CSS, 2 secondi).
