// Testi alternativi per le fotografie della documentazione clinica.
// Aggiungere qui le immagini dei casi quando verranno pubblicati:
//   "/assets/casi/estetica-caso-1-prima.jpg": "Sorriso prima del trattamento estetico",
const originalImageAlt: Record<string, string> = {};

export function getOriginalImageAlt(image: { src: string; alt: string }) {
  return originalImageAlt[image.src] ?? image.alt;
}
