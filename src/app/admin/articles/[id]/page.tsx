import { notFound } from 'next/navigation';
import { getRequestContext } from '@cloudflare/next-on-pages';
import { makeArticleStore } from '@/lib/admin-store';
import ArticleForm from '@/components/admin/ArticleForm';

export const runtime = 'edge';

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { env } = getRequestContext();
  const article = await makeArticleStore(env.ARTICLES_KV).get(id);
  if (!article) notFound();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-[var(--fg)] mb-6">Editar Artigo</h1>
      <ArticleForm initial={article} articleId={id} />
    </div>
  );
}
