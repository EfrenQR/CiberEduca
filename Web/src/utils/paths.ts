/**
 * Resuelve rutas relativas a la base configurada en astro.config.mjs,
 * garantizando compatibilidad con subdirectorios en GitHub Pages.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}
