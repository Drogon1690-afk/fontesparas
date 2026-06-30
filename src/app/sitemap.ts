import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  return [
    { url: base, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/gerador-de-fontes`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${base}/gerador-de-bio-instagram`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/gerador-de-legendas`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/gerador-de-nomes-instagram`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
  ];
}
