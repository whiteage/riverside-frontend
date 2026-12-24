import type { MetadataRoute } from 'next';
import { indexingEnabled } from '@/lib/seo';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return indexingEnabled
    ? {
        rules: { userAgent: '*', allow: '/' },
        sitemap: `${site.url}/sitemap.xml`,
      }
    : { rules: { userAgent: '*', disallow: '/' } };
}
