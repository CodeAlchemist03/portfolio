import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

/* The page and the résumé. Dates are the last content change, not build time,
   so search engines are not told the page changed when it didn't. */
const UPDATED = new Date('2026-12-03');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: UPDATED,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${site.url}/opengraph-image`],
    },
    {
      url: `${site.url}${site.resume}`,
      lastModified: UPDATED,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];
}
