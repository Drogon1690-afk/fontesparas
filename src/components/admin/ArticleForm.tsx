'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import type { Article } from '@/lib/admin-store';

const TipTapEditor = dynamic(() => import('./TipTapEditor'), { ssr: false });

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

interface ArticleFormProps {
  initial?: Partial<Article>;
  articleId?: string;
}

export default function ArticleForm({ initial, articleId }: ArticleFormProps) {
  const router = useRouter();
  const isEdit = !!articleId;

  // Core fields
  const [title, setTitle] = useState(initial?.title ?? '');
  const [slug, setSlug] = useState(initial?.slug ?? '');
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? '');
  const [content, setContent] = useState(initial?.content ?? '');
  const [status, setStatus] = useState<'draft' | 'published'>(initial?.status ?? 'draft');
  const [author, setAuthor] = useState(initial?.author ?? '');
  const [publishedAt, setPublishedAt] = useState(
    initial?.publishedAt ? initial.publishedAt.slice(0, 10) : ''
  );
  const [tags, setTags] = useState((initial?.tags ?? []).join(', '));

  // SEO fields
  const [metaTitle, setMetaTitle] = useState(initial?.metaTitle ?? '');
  const [metaDescription, setMetaDescription] = useState(initial?.metaDescription ?? '');
  const [focusKeyword, setFocusKeyword] = useState(initial?.focusKeyword ?? '');
  const [canonicalUrl, setCanonicalUrl] = useState(initial?.canonicalUrl ?? '');
  const [ogTitle, setOgTitle] = useState(initial?.ogTitle ?? '');
  const [ogDescription, setOgDescription] = useState(initial?.ogDescription ?? '');
  const [ogImage, setOgImage] = useState(initial?.ogImage ?? '');
  const [robots, setRobots] = useState(initial?.robots ?? 'index, follow');
  const [schemaType, setSchemaType] = useState<Article['schemaType']>(initial?.schemaType ?? 'BlogPosting');

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ msg: '', type: 'ok' });
  const [activeTab, setActiveTab] = useState<'content' | 'seo' | 'og'>('content');

  function onTitleChange(val: string) {
    setTitle(val);
    if (!isEdit) setSlug(slugify(val));
    if (!metaTitle) setMetaTitle(val);
    if (!ogTitle) setOgTitle(val);
  }

  const handleContent = useCallback((html: string) => setContent(html), []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const body: Omit<Article, 'id' | 'createdAt' | 'updatedAt'> = {
      title, slug, excerpt, content, status, author,
      publishedAt: publishedAt ? new Date(publishedAt).toISOString() : '',
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      metaTitle, metaDescription, focusKeyword, canonicalUrl,
      ogTitle, ogDescription, ogImage, robots, schemaType,
    };
    const url = isEdit ? `/api/admin/articles/${articleId}` : '/api/admin/articles';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      setToast({ msg: isEdit ? 'Artigo atualizado!' : 'Artigo criado!', type: 'ok' });
      setTimeout(() => router.push('/admin/articles'), 800);
    } catch {
      setToast({ msg: 'Erro ao salvar. Tente novamente.', type: 'err' });
    } finally {
      setSaving(false);
      setTimeout(() => setToast({ msg: '', type: 'ok' }), 3000);
    }
  }

  const inputClass = 'w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] outline-none focus:border-[var(--color-accent)]';
  const labelClass = 'block text-sm font-medium text-[var(--fg)] mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {toast.msg && (
        <div className={`rounded-lg px-4 py-2 text-sm ${toast.type === 'ok' ? 'bg-green-500/15 text-green-600' : 'bg-red-500/15 text-red-500'}`}>
          {toast.msg}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[var(--border)]">
        {(['content', 'seo', 'og'] as const).map(tab => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab
                ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                : 'border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]'
            }`}
          >
            {tab === 'content' ? '📝 Conteúdo' : tab === 'seo' ? '🔍 SEO' : '📱 Open Graph'}
          </button>
        ))}
      </div>

      {/* Content Tab */}
      {activeTab === 'content' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass}>Título *</label>
              <input type="text" required value={title} onChange={e => onTitleChange(e.target.value)} className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Slug (URL)</label>
              <div className="flex items-center gap-1">
                <span className="text-xs text-[var(--fg-faint)] whitespace-nowrap">/artigos/</span>
                <input
                  type="text" required value={slug}
                  onChange={e => setSlug(e.target.value)}
                  className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] font-mono outline-none focus:border-[var(--color-accent)]"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Autor</label>
              <input type="text" value={author} onChange={e => setAuthor(e.target.value)} className={inputClass} placeholder="Nome do autor" />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Resumo / Excerpt</label>
              <textarea
                value={excerpt} onChange={e => setExcerpt(e.target.value)}
                rows={2} placeholder="Resumo curto exibido nas listagens..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <div>
              <label className={labelClass}>Tags (separadas por vírgula)</label>
              <input type="text" value={tags} onChange={e => setTags(e.target.value)} className={inputClass} placeholder="instagram, fontes, bio" />
            </div>

            <div>
              <label className={labelClass}>Data de Publicação</label>
              <input type="date" value={publishedAt} onChange={e => setPublishedAt(e.target.value)} className={inputClass} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Conteúdo</label>
            <TipTapEditor value={content} onChange={handleContent} />
          </div>
        </div>
      )}

      {/* SEO Tab */}
      {activeTab === 'seo' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-sm text-[var(--fg-muted)]">
            <strong className="text-[var(--fg)]">💡 Dica SEO:</strong> O meta título ideal tem entre 50–60 caracteres. A meta descrição entre 140–160 caracteres. A palavra-chave foco deve aparecer no título, descrição e no conteúdo.
          </div>

          <div>
            <label className={labelClass}>
              Palavra-chave Foco
              {focusKeyword && <span className="ml-2 text-xs font-normal text-[var(--color-accent)]">✓ Definida</span>}
            </label>
            <input type="text" value={focusKeyword} onChange={e => setFocusKeyword(e.target.value)} className={inputClass} placeholder="Ex: fontes para instagram" />
          </div>

          <div>
            <label className={labelClass}>
              Meta Título <span className="font-normal text-[var(--fg-faint)]">({metaTitle.length}/60)</span>
            </label>
            <input
              type="text" value={metaTitle} onChange={e => setMetaTitle(e.target.value)} maxLength={80}
              className={`${inputClass} ${metaTitle.length > 60 ? 'border-yellow-500' : ''}`}
            />
            {metaTitle.length > 60 && <p className="mt-1 text-xs text-yellow-600">⚠️ Ideal: máximo 60 caracteres</p>}
          </div>

          <div>
            <label className={labelClass}>
              Meta Descrição <span className="font-normal text-[var(--fg-faint)]">({metaDescription.length}/160)</span>
            </label>
            <textarea
              value={metaDescription} onChange={e => setMetaDescription(e.target.value)}
              rows={3} maxLength={200}
              className={`${inputClass} resize-none ${metaDescription.length > 160 ? 'border-yellow-500' : ''}`}
            />
            {metaDescription.length > 160 && <p className="mt-1 text-xs text-yellow-600">⚠️ Ideal: máximo 160 caracteres</p>}
          </div>

          <div>
            <label className={labelClass}>URL Canônica</label>
            <input type="url" value={canonicalUrl} onChange={e => setCanonicalUrl(e.target.value)} className={inputClass} placeholder="https://fontesparaig.com.br/artigos/meu-artigo" />
            <p className="mt-1 text-xs text-[var(--fg-faint)]">Deixe vazio para usar a URL padrão do artigo.</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Robots Meta</label>
              <select value={robots} onChange={e => setRobots(e.target.value)} className={inputClass}>
                <option value="index, follow">index, follow (padrão)</option>
                <option value="noindex, follow">noindex, follow</option>
                <option value="index, nofollow">index, nofollow</option>
                <option value="noindex, nofollow">noindex, nofollow</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Tipo de Schema</label>
              <select value={schemaType} onChange={e => setSchemaType(e.target.value as Article['schemaType'])} className={inputClass}>
                <option value="BlogPosting">BlogPosting (post de blog)</option>
                <option value="Article">Article (artigo jornalístico)</option>
                <option value="HowTo">HowTo (tutorial passo a passo)</option>
                <option value="FAQPage">FAQPage (perguntas frequentes)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* OG Tab */}
      {activeTab === 'og' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-sm text-[var(--fg-muted)]">
            <strong className="text-[var(--fg)]">📱 Open Graph:</strong> Tags usadas quando o artigo é compartilhado no Facebook, WhatsApp, Twitter/X e outras redes sociais. Se vazio, usará os campos de SEO padrão.
          </div>

          <div>
            <label className={labelClass}>OG Título</label>
            <input type="text" value={ogTitle} onChange={e => setOgTitle(e.target.value)} className={inputClass} placeholder="Título para redes sociais (padrão: Meta Título)" />
          </div>

          <div>
            <label className={labelClass}>OG Descrição</label>
            <textarea
              value={ogDescription} onChange={e => setOgDescription(e.target.value)}
              rows={3}
              className={`${inputClass} resize-none`}
              placeholder="Descrição para redes sociais (padrão: Meta Descrição)"
            />
          </div>

          <div>
            <label className={labelClass}>OG Imagem (URL)</label>
            <input type="url" value={ogImage} onChange={e => setOgImage(e.target.value)} className={inputClass} placeholder="https://fontesparaig.com.br/og/imagem.jpg" />
            <p className="mt-1 text-xs text-[var(--fg-faint)]">Recomendado: 1200×630px. Use URLs absolutas.</p>
          </div>

          {ogImage && (
            <div className="rounded-xl border border-[var(--border)] overflow-hidden">
              <div className="bg-[var(--bg)] px-3 py-2 text-xs text-[var(--fg-faint)]">Prévia da imagem OG:</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ogImage} alt="OG preview" className="w-full max-h-48 object-cover" />
            </div>
          )}
        </div>
      )}

      {/* Footer actions */}
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-5">
        <button
          type="button"
          onClick={() => setStatus(s => s === 'published' ? 'draft' : 'published')}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
            status === 'published' ? 'bg-green-500/20 text-green-600' : 'bg-yellow-500/20 text-yellow-600'
          }`}
        >
          {status === 'published' ? '✅ Publicado' : '📄 Rascunho'}
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/admin/articles')}
            className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--fg-muted)] hover:bg-[var(--card)] transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-[var(--color-accent)] px-5 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {saving ? 'Salvando...' : isEdit ? 'Salvar alterações' : 'Criar artigo'}
          </button>
        </div>
      </div>
    </form>
  );
}
