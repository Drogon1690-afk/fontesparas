import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/constants';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'Fontes IG',
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#faf8f5',
    theme_color: '#f43f5e',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
