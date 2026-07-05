import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo';

const articleSlugs = [
  'fontes-para-instagram',
  'bio-para-instagram',
  'legendas-para-instagram',
  'nomes-para-instagram',
  'apelidos-para-instagram',
  'hashtags-para-instagram',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/gerador-de-bio-instagram`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/gerador-de-legendas`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/gerador-de-nomes-instagram`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/gerador-de-apelidos`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/emojis-para-copiar`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/gerador-de-hashtags`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/artigos`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    ...articleSlugs.map(slug => ({
      url: `${base}/artigos/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${base}/sobre`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/contato`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/politica-de-privacidade`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${base}/termos-de-uso`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
