/**
 * Zenova Enterprises — Centralized Production Site URL & SEO Configuration
 */

export const SITE_CONFIG = {
  url: 'https://zenova-enterprises.vercel.app',
  name: 'Zenova Enterprises',
  shortName: 'Zenova',
  ogImage: '/media/hero_natural_agency.webp',
} as const;

export function getCanonicalUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.url}${clean === '/' ? '/' : clean.endsWith('/') ? clean : `${clean}/`}`;
}
