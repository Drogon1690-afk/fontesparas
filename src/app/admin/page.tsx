import Link from 'next/link';
import { getRequestContext } from '@cloudflare/next-on-pages';
import { makeArticleStore, makeSeoUrlStore } from '@/lib/admin-store';

export const runtime = 'edge';

export default async function AdminDashboard() {
  const { env } = getRequestContext();
  const articles = await makeArticleStore(env.ARTICLES_KV).list();
  const urls = await makeSeoUrlStore(env.ARTICLES_KV).list();

  const published = articles.filter(a => a.status === 'published').length;
  const drafts = articles.filter(a => a.status === 'draft').length;
  const activeUrls = urls.filter(u => u.active).length;

  const stats = [
    { label: 'Total de Artigos', value: articles.length, icon: '📝', href: '/admin/articles' },
    { label: 'Publicados', value: published, icon: '✅', href: '/admin/articles' },
    { label: 'Rascunhos', value: drafts, icon: '📄', href: '/admin/articles' },
    { label: 'URLs Ativas', value: activeUrls, icon: '🔗', href: '/admin/seo-urls' },
  ];

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-[var(--fg)] mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-8">
        {stats.map(stat => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 hover:border-[var(--color-accent)] transition-colors no-underline"
          >
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className="text-2xl font-bold text-[var(--fg)]">{stat.value}</div>
            <div className="text-xs text-[var(--fg-muted)] mt-0.5">{stat.label}</div>
          </Link>
        ))}
      </div>

      <div className="flex gap-3">
        <Link
          href="/admin/articles/new"
          className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity no-underline"
        >
          + Novo Artigo
        </Link>
        <Link
          href="/admin/seo-urls"
          className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-semibold text-[var(--fg)] hover:border-[var(--color-accent)] transition-colors no-underline"
        >
          Gerenciar URLs
        </Link>
      </div>

      {articles.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-semibold text-[var(--fg)] mb-3 uppercase tracking-wider">Artigos Recentes</h2>
          <div className="rounded-xl border border-[var(--border)] overflow-hidden">
            {articles.slice(-5).reverse().map(article => (
              <div key={article.id} className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] last:border-0 bg-[var(--card)]">
                <div>
                  <p className="text-sm font-medium text-[var(--fg)]">{article.title}</p>
                  <p className="text-xs text-[var(--fg-faint)]">/artigos/{article.slug}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    article.status === 'published'
                      ? 'bg-green-500/15 text-green-600'
                      : 'bg-yellow-500/15 text-yellow-600'
                  }`}>
                    {article.status === 'published' ? 'Publicado' : 'Rascunho'}
                  </span>
                  <Link href={`/admin/articles/${article.id}`} className="text-xs text-[var(--color-accent)] hover:underline">
                    Editar
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
