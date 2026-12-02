import { imageVariants } from '../data/imageVariants';

/**
 * Attributi per un <img> responsivo: `src`, `srcset` con le varianti ridotte, `width` e `height`.
 * Da usare solo dove il CSS fissa già larghezza e altezza dell'immagine (es. object-fit: cover),
 * aggiungendo sempre l'attributo `sizes` adatto al contenitore.
 */
export const responsiveImage = (src: string) => {
  const info = imageVariants[src];
  if (!info) return { src };
  const base = src.replace(/\.webp$/, '');
  const candidates = [...info.widths.map((width) => `${base}-${width}.webp ${width}w`), `${src} ${info.width}w`];
  return { src, srcset: candidates.join(', '), width: info.width, height: info.height };
};
