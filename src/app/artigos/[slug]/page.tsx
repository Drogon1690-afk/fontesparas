import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getRequestContext } from '@cloudflare/next-on-pages';
import { makeArticleStore } from '@/lib/admin-store';
import { siteConfig } from '@/lib/constants';
import { JsonLd } from '@/components/JsonLd';
import type { Metadata } from 'next';

export const runtime = 'edge';

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { env } = getRequestContext();
  const store = makeArticleStore(env.ARTICLES_KV);
  const article = await store.getBySlug(slug);
  if (!article || article.status !== 'published') return {};

  const canonical = article.canonicalUrl || `${siteConfig.url}/artigos/${slug}`;
  const ogImg = article.ogImage || undefined;

  return {
    title: article.metaTitle || `${article.title} | ${siteConfig.name}`,
    description: article.metaDescription || article.excerpt || undefined,
    keywords: article.focusKeyword || undefined,
    robots: article.robots || 'index, follow',
    alternates: { canonical },
    openGraph: {
      title: article.ogTitle || article.metaTitle || article.title,
      description: article.ogDescription || article.metaDescription || article.excerpt || undefined,
      url: canonical,
      type: 'article',
      images: ogImg ? [{ url: ogImg, width: 1200, height: 630 }] : undefined,
      publishedTime: article.publishedAt || article.createdAt,
      modifiedTime: article.updatedAt,
      tags: article.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.ogTitle || article.metaTitle || article.title,
      description: article.ogDescription || article.metaDescription || undefined,
      images: ogImg ? [ogImg] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const { env } = getRequestContext();
  const store = makeArticleStore(env.ARTICLES_KV);
  const article = await store.getBySlug(slug);
  if (!article || article.status !== 'published') notFound();

  const canonical = article.canonicalUrl || `${siteConfig.url}/artigos/${slug}`;
  const publishedDate = article.publishedAt || article.createdAt;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': article.schemaType ?? 'BlogPosting',
    headline: article.title,
    description: article.metaDescription || article.excerpt || '',
    url: canonical,
    datePublished: publishedDate,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Person',
      name: article.author || siteConfig.name,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    ...(article.ogImage ? { image: { '@type': 'ImageObject', url: article.ogImage, width: 1200, height: 630 } } : {}),
    ...(article.tags?.length ? { keywords: article.tags.join(', ') } : {}),
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Artigos', item: `${siteConfig.url}/artigos` },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonical },
    ],
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <nav className="mb-6 text-sm text-[var(--fg-faint)]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[var(--color-accent)]">Início</Link>
          {' › '}
          <Link href="/artigos" className="hover:text-[var(--color-accent)]">Artigos</Link>
          {' › '}
          <span className="text-[var(--fg-muted)]">{article.title}</span>
        </nav>

        <header className="mb-8">
          {article.tags && article.tags.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {article.tags.map(tag => (
                <span key={tag} className="rounded-full bg-[var(--color-accent)]/10 px-3 py-0.5 text-xs text-[var(--color-accent)] font-medium">
                  {tag}
                </span>
              ))}
            </div>
          )}
          <h1 className="text-3xl font-bold text-[var(--fg)] mb-3">{article.title}</h1>
          {article.excerpt && (
            <p className="text-[var(--fg-muted)] leading-relaxed mb-4">{article.excerpt}</p>
          )}
          <div className="flex items-center gap-3 text-sm text-[var(--fg-faint)]">
            {article.author && <span>Por <strong className="text-[var(--fg-muted)]">{article.author}</strong></span>}
            {article.author && <span>·</span>}
            <time dateTime={publishedDate}>
              {new Date(publishedDate).toLocaleDateString('pt-BR', { dateStyle: 'long' })}
            </time>
          </div>
        </header>

        <div
          className="prose prose-sm max-w-none text-[var(--fg)] prose-headings:text-[var(--fg)] prose-a:text-[var(--color-accent)] prose-strong:text-[var(--fg)]"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <footer className="mt-12 border-t border-[var(--border)] pt-6">
          <Link href="/artigos" className="inline-flex items-center gap-2 text-sm text-[var(--color-accent)] hover:underline">
            ← Ver todos os artigos
          </Link>
        </footer>
      </div>
    </>
  );
}
