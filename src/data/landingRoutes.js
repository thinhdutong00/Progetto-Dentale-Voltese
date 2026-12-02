// Landing dedicate alle campagne: al momento il sito non ne prevede.
// Aggiungere qui eventuali percorsi, ad esempio:
//   ortodonzia: { standard: '/visita-ortodonzia/', direct: '/visita-ortodonzia-diretta/' },
export const landingRoutes = {};

export function getLandingRoute(pathname) {
  if (typeof pathname !== 'string') return;
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  for (const [treatment, routes] of Object.entries(landingRoutes)) {
    if (path === routes.standard) return { treatment, variant: 'standard' };
    if (path === routes.direct) return { treatment, variant: 'direct' };
  }
}
