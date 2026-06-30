'use client';

import { useState, useEffect, FormEvent } from 'react';
import type { SeoUrl } from '@/lib/admin-store';

export default function SeoUrlsPage() {
  const [urls, setUrls] = useState<SeoUrl[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [type, setType] = useState<'redirect' | 'canonical'>('redirect');
  const [statusCode, setStatusCode] = useState<301 | 302>(301);

  async function load() {
    const res = await fetch('/api/admin/seo-urls');
    setUrls(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  }

  function resetForm() {
    setSource(''); setDestination('');
    setType('redirect'); setStatusCode(301);
    setEditId(null); setShowForm(false);
  }

  function startEdit(url: SeoUrl) {
    setSource(url.source); setDestination(url.destination);
    setType(url.type); setStatusCode(url.statusCode);
    setEditId(url.id); setShowForm(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const body = { source, destination, type, statusCode, active: true };
    if (editId) {
      await fetch(`/api/admin/seo-urls/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      showToast('URL atualizada.');
    } else {
      await fetch('/api/admin/seo-urls', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      showToast('URL criada.');
    }
    resetForm();
    load();
  }

  async function toggleActive(url: SeoUrl) {
    await fetch(`/api/admin/seo-urls/${url.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !url.active }),
    });
    load();
  }

  async function handleDelete(id: string) {
    if (!confirm('Deletar esta URL?')) return;
    await fetch(`/api/admin/seo-urls/${id}`, { method: 'DELETE' });
    showToast('URL deletada.');
    load();
  }

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-[var(--fg)]">SEO URLs</h1>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
        >
          + Nova URL
        </button>
      </div>

      {toast && (
        <div className="mb-4 rounded-lg bg-green-500/15 px-4 py-2 text-sm text-green-600">{toast}</div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 space-y-4">
          <h2 className="font-semibold text-[var(--fg)]">{editId ? 'Editar URL' : 'Nova URL'}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[var(--fg)] mb-1">Origem (source)</label>
              <input
                type="text"
                required
                placeholder="/pagina-antiga"
                value={source}
                onChange={e => setSource(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] outline-none focus:border-[var(--color-accent)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--fg)] mb-1">Destino</label>
              <input
                type="text"
                required
                placeholder="/pagina-nova ou https://..."
                value={destination}
                onChange={e => setDestination(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] outline-none focus:border-[var(--color-accent)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--fg)] mb-1">Tipo</label>
              <select
                value={type}
                onChange={e => setType(e.target.value as 'redirect' | 'canonical')}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] outline-none"
              >
                <option value="redirect">Redirect</option>
                <option value="canonical">Canonical</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--fg)] mb-1">Código HTTP</label>
              <select
                value={statusCode}
                onChange={e => setStatusCode(Number(e.target.value) as 301 | 302)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] outline-none"
              >
                <option value={301}>301 — Permanente</option>
                <option value={302}>302 — Temporário</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-1">
            <button type="button" onClick={resetForm} className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm text-[var(--fg-muted)] hover:bg-[var(--bg)] transition-colors">
              Cancelar
            </button>
            <button type="submit" className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity">
              {editId ? 'Salvar' : 'Criar'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-[var(--fg-muted)]">Carregando...</p>
      ) : urls.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border)] p-12 text-center">
          <p className="text-[var(--fg-muted)]">Nenhuma URL configurada ainda.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-[var(--border)] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[var(--card)] border-b border-[var(--border)]">
                <th className="px-4 py-3 text-left font-semibold text-[var(--fg)]">Origem</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--fg)]">Destino</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--fg)]">Tipo</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--fg)]">Código</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--fg)]">Ativo</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {urls.map(url => (
                <tr key={url.id} className="border-b border-[var(--border)] bg-[var(--bg)] last:border-0">
                  <td className="px-4 py-3 font-mono text-xs text-[var(--fg)]">{url.source}</td>
                  <td className="px-4 py-3 font-mono text-xs text-[var(--fg-muted)] max-w-[200px] truncate">{url.destination}</td>
                  <td className="px-4 py-3 text-xs text-[var(--fg-muted)] uppercase">{url.type}</td>
                  <td className="px-4 py-3 text-xs text-[var(--fg-muted)]">{url.statusCode}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleActive(url)}
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        url.active ? 'bg-green-500/15 text-green-600' : 'bg-[var(--card)] text-[var(--fg-faint)]'
                      }`}
                    >
                      {url.active ? 'Sim' : 'Não'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3 justify-end">
                      <button onClick={() => startEdit(url)} className="text-xs text-[var(--color-accent)] hover:underline">Editar</button>
                      <button onClick={() => handleDelete(url.id)} className="text-xs text-red-500 hover:underline">Deletar</button>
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
