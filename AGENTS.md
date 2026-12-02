# Project Memory

## Origine del progetto

Sito di Progetto Dentale Voltese (Volta Mantovana). Struttura, componenti e stile sono ripresi dal progetto
`studiodentisticofederzonigranata`: il design deve restare identico a quel riferimento (font, misure, colori,
spaziature). Contenuti, recapiti e fotografie sono dello studio di Volta Mantovana.

Non riutilizzare fotografie di persone, ambienti o casi clinici di altri studi.

## Nostro font

Quando l'utente dice "nostro font", "il nostro font" o chiede di usare la tipografia appresa, significa usare il
riferimento tipografico rilevato dal sito Centro di medicina.

Regole principali:

- Font principale: `Inter, sans-serif`.
- Word spacing: `0px`.
- Letter spacing desktop: `-0.2px`, salvo micro-comandi con `normal`.
- Letter spacing mobile: `-0.16px`, salvo micro-comandi con `normal`.
- Hero title: grande, leggero, uppercase, line-height stretto.
- Hero description: peso `500`, line-height circa `1.25-1.3`.
- Titoli sezione/card: peso `500`.
- Testi descrittivi/card: peso `400`.
- CTA: `16px`, peso `500`, uppercase, line-height `16px`.

## Colori brand

Palette ereditata dal progetto di riferimento (definita in `src/components/BaseLayout.astro`):

- Primary dark: `#10283D`
- Brand blue: `#5E9ACC`
- CTA blue: `#256D95`
- CTA hover: `#1E5A7C`
- Text dark: `#1D1D1D`
- Muted text: `#5F6F7C`
- Background: `#F7FAFC`
- Soft blue bg: `#EEF6FB`
- Surface white: `#FFFFFF`
- Border: `#D9E7F2`
- Success: `#2E7D5B`
- Warning: `#B7791F`
- Error: `#C94A4A`

## Dati dello studio

- Fonte dei dati: scheda Google Business di Progetto Dentale Voltese e precedente sito `poliambulatoriovoltese`.
- Recapiti e orari: `src/data/site.ts` (e `src/data/siteContacts.js` per le email dei moduli).
- Il logo in `public/assets/optimized/progetto-dentale-voltese*.webp` è un marchio provvisorio.
