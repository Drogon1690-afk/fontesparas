import ArticleForm from '@/components/admin/ArticleForm';

export default function NewArticlePage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-[var(--fg)] mb-6">Novo Artigo</h1>
      <ArticleForm />
    </div>
  );
}
