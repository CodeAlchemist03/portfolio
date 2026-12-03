import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}: ${site.role}`,
    short_name: site.name,
    description: site.metaDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F6F0',
    theme_color: '#F7F6F0',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  };
}
