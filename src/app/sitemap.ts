import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/site';
import { PROJECTS } from '@/config/projects';
import { SERVICES_LIST } from '@/config/services';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-11-29T00:00:00Z');

  const staticRoutes = ['', '/work/', '/services/', '/about/', '/contact/'].map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.85,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${SITE_CONFIG.url}/work/${p.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: p.featured ? 0.8 : 0.7,
  }));

  const serviceRoutes = SERVICES_LIST.map((s) => ({
    url: `${SITE_CONFIG.url}/services/${s.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes, ...serviceRoutes];
}
