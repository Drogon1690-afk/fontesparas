import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/constants';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: '/tools/jumble-solver/today',
    display: 'standalone',
    background_color: '#faf8f5',
    theme_color: '#1a1a2e',
    shortcuts: [
      {
        name: "Today's Jumble",
        short_name: 'Today',
        url: '/tools/jumble-solver/today',
      },
      {
        name: 'Jumble Solver',
        short_name: 'Solver',
        url: '/tools/jumble-solver',
      },
    ],
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
