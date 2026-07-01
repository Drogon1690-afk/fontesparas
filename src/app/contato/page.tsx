import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/constants';

export const metadata: Metadata = buildPageMetadata({
  title: `Contato | ${siteConfig.name}`,
  description: 'Entre em contato com a equipe do FontesParaIG. Envie dúvidas, sugestões ou parcerias.',
  path: '/contato',
});

export default function ContatoPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Contato', path: '/contato' },
      ])} />

      <section className="border-b border-[var(--border)] bg-[var(--card)] py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--fg-faint)]">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[var(--fg)]">Contato</span>
          </nav>
          <h1 className="mb-3 text-3xl font-extrabold text-[var(--fg)] sm:text-4xl">Fale Conosco</h1>
          <p className="text-[var(--fg-muted)] leading-relaxed">
            Tem uma dúvida, sugestão de nova fonte ou quer propor uma parceria? Adoraríamos ouvir você.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <h2 className="mb-2 font-semibold text-[var(--fg)]">E-mail</h2>
            <a href="mailto:contato@fontesparaig.com.br" className="text-[var(--color-accent)] hover:underline">
              contato@fontesparaig.com.br
            </a>
            <p className="mt-2 text-sm text-[var(--fg-muted)]">
              Respondemos o mais rápido possível, geralmente em até 48 horas úteis.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <h2 className="mb-2 font-semibold text-[var(--fg)]">Sugestões de Ferramentas</h2>
            <p className="text-sm text-[var(--fg-muted)]">
              Quer ver uma nova fonte, estilo ou ferramenta no {siteConfig.name}? Nos conte pelo e-mail acima —
              estamos sempre expandindo o <Link href="/" className="text-[var(--color-accent)] hover:underline">Gerador de Fontes</Link>,{' '}
              o <Link href="/gerador-de-hashtags" className="text-[var(--color-accent)] hover:underline">Gerador de Hashtags</Link>{' '}
              e as demais ferramentas do site com base no feedback dos usuários.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
