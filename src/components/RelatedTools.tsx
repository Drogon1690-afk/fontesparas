import Link from 'next/link';

const ALL_TOOLS = [
  { href: '/', icon: '✍️', title: 'Gerador de Fontes' },
  { href: '/gerador-de-bio-instagram', icon: '🤖', title: 'Gerador de Bio' },
  { href: '/gerador-de-legendas', icon: '📝', title: 'Gerador de Legendas' },
  { href: '/gerador-de-nomes-instagram', icon: '✨', title: 'Gerador de Nomes' },
  { href: '/gerador-de-apelidos', icon: '😄', title: 'Gerador de Apelidos' },
  { href: '/emojis-para-copiar', icon: '😍', title: 'Emojis para Copiar' },
  { href: '/gerador-de-hashtags', icon: '🏷️', title: 'Gerador de Hashtags' },
] as const;

export function RelatedTools({ exclude }: { exclude: string }) {
  const tools = ALL_TOOLS.filter(t => t.href !== exclude);
  return (
    <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="mb-6 text-center text-2xl font-bold text-[var(--fg)]">Outras Ferramentas Grátis</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {tools.map(tool => (
            <Link
              key={tool.href}
              href={tool.href}
              className="flex flex-col items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-center no-underline transition-colors hover:border-[var(--color-accent)]"
            >
              <span className="text-2xl">{tool.icon}</span>
              <span className="text-sm font-medium text-[var(--fg)]">{tool.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
