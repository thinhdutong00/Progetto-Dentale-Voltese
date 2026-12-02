const base = '/assets/optimized/progetto-dentale-voltese-studio';
// These assets are served with immutable caching.
const photoUrl = (suffix: string) => `${base}${suffix}?v=1`;

export const homeHeroImage = {
  src: photoUrl('.jpg'),
  width: 1920,
  height: 1280,
  alt: 'Sala operativa di Progetto Dentale Voltese con il riunito odontoiatrico',
  desktopSrc: photoUrl('-1440.avif'),
  desktopSrcset: [1440, 1920].map((width) => `${photoUrl(`-${width}.avif`)} ${width}w`).join(', '),
  mobileSrc: photoUrl('-mobile.avif'),
};
