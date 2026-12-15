import type { MetadataRoute } from 'next';
import { SITE } from '@/components/site';
import PROJECTS from './work/projects';
import SERVICES from './services/services';

export const dynamic = 'force-static';

/** Every page meant to be found in search. No lastmod: Google ignores it unless it's reliably accurate. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/work',
    ...PROJECTS.map((p) => `/work/${p.slug}`),
    ...SERVICES.map((s) => `/services/${s.slug}`),
    '/about',
    '/for-agencies',
    '/contact',
    '/privacy',
    '/terms',
  ];
  // Same form as each page's canonical URL (the home page's has no trailing slash).
  return paths.map((path) => ({ url: path === '/' ? SITE.url : `${SITE.url}${path}` }));
}
