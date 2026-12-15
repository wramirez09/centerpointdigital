import type { MetadataRoute } from 'next';
import { SITE } from '@/components/site';

export const dynamic = 'force-static';

// Cloudflare's managed robots.txt adds its content-signal comments in front of this file.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
