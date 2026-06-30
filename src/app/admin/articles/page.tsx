'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import type { Article } from '@/lib/admin-store';

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  async function load() {
    const res = await fetch('/api/admin/articles');
    setArticles(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Deletar "${title}"?`)) return;
    await fetch(`/api/admin/articles/${id}`, { method: 'DELETE' });
    setToast('Artigo deletado.');
    setTimeout(() => setToast(''), 3000);
    load();
  }

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[var(--fg)]">Artigos</h1>
        <Link
          href="/admin/articles/new"
          className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity no-underline"
        >
          + Novo Artigo
        </Link>
      </div>

      {toast && (
        <div className="mb-4 rounded-lg bg-green-500/15 px-4 py-2 text-sm text-green-600">{toast}</div>
      )}

      {loading ? (
        <p className="text-[var(--fg-muted)]">Carregando...</p>
      ) : articles.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border)] p-12 text-center">
          <p className="text-[var(--fg-muted)] mb-4">Nenhum artigo ainda.</p>
          <Link
            href="/admin/articles/new"
            className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity no-underline"
          >
            Criar primeiro artigo
          </Link>
        </div>
      ) : (
        <div className="rounded-xl border border-[var(--border)] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[var(--card)] border-b border-[var(--border)]">
                <th className="px-4 py-3 text-left font-semibold text-[var(--fg)]">Título</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--fg)]">Slug</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--fg)]">Idioma</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--fg)]">Status</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--fg)]">Atualizado</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {articles.map(article => (
                <tr key={article.id} className="border-b border-[var(--border)] bg-[var(--bg)] last:border-0">
                  <td className="px-4 py-3 text-[var(--fg)] font-medium">{article.title}</td>
                  <td className="px-4 py-3 text-[var(--fg-faint)] font-mono text-xs">/artigos/{article.slug}</td>
                  <td className="px-4 py-3 text-[var(--fg-muted)] uppercase text-xs">{article.locale}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      article.status === 'published'
                        ? 'bg-green-500/15 text-green-600'
                        : 'bg-yellow-500/15 text-yellow-600'
                    }`}>
                      {article.status === 'published' ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[var(--fg-faint)] text-xs">
                    {new Date(article.updatedAt).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3 justify-end">
                      {article.status === 'published' && (
                        <Link
                          href={`/artigos/${article.slug}`}
                          target="_blank"
                          className="text-xs text-[var(--fg-faint)] hover:text-[var(--fg)]"
                        >
                          Ver ↗
                        </Link>
                      )}
                      <Link
                        href={`/admin/articles/${article.id}`}
                        className="text-xs text-[var(--color-accent)] hover:underline"
                      >
                        Editar
                      </Link>
                      <button
                        onClick={() => handleDelete(article.id, article.title)}
                        className="text-xs text-red-500 hover:underline"
                      >
                        Deletar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
