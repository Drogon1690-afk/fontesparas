import Link from 'next/link';
import { getRequestContext } from '@cloudflare/next-on-pages';
import { makeArticleStore } from '@/lib/admin-store';
import { siteConfig } from '@/lib/constants';
import type { Metadata } from 'next';

export const runtime = 'edge';

export const metadata: Metadata = {
  title: `Artigos sobre Fontes para Instagram | ${siteConfig.name}`,
  description: 'Dicas, tutoriais e guias sobre como usar fontes e letras diferentes no Instagram.',
};

export default async function ArticlesIndexPage() {
  const { env } = getRequestContext();
  const all = await makeArticleStore(env.ARTICLES_KV).list();
  const articles = all.filter(a => a.status === 'published');

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-[var(--fg)] mb-2">Artigos</h1>
      <p className="text-[var(--fg-muted)] mb-8">Dicas e tutoriais sobre fontes para Instagram.</p>

      {articles.length === 0 ? (
        <p className="text-[var(--fg-faint)]">Nenhum artigo publicado ainda.</p>
      ) : (
        <div className="space-y-4">
          {articles.map(article => (
            <Link
              key={article.id}
              href={`/artigos/${article.slug}`}
              className="block rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 hover:border-[var(--color-accent)] transition-colors no-underline"
            >
              <h2 className="font-semibold text-[var(--fg)] mb-1">{article.title}</h2>
              {article.excerpt || article.metaDescription ? (
                <p className="text-sm text-[var(--fg-muted)] line-clamp-2">
                  {article.excerpt || article.metaDescription}
                </p>
              ) : null}
              <p className="mt-2 text-xs text-[var(--fg-faint)]">
                {new Date(article.updatedAt).toLocaleDateString('pt-BR', { dateStyle: 'long' })}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
