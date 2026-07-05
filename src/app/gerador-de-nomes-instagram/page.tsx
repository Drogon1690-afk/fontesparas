import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPageMetadata, breadcrumbJsonLd, faqJsonLd, softwareAppJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { AiToolForm } from '@/components/tools/AiToolForm';
import { RelatedTools } from '@/components/RelatedTools';
import { ShareBar } from '@/components/ShareBar';

export const metadata: Metadata = buildPageMetadata({
  title: 'Gerador de Nomes para Instagram — Nomes Únicos | Fontes IG',
  description:
    'Gere nomes únicos e criativos para o Instagram com IA. Encontre o nome perfeito para o seu perfil com estilos aesthetic, profissional, engraçado e mais!',
  path: '/gerador-de-nomes-instagram',
});

const faqs = [
  {
    question: 'Como escolher um bom nome para o Instagram?',
    answer:
      'Um bom nome deve ser fácil de lembrar, relacionado ao seu nicho e disponível. Nossa IA gera opções criativas baseadas nas suas preferências.',
  },
  {
    question: 'Os nomes gerados são únicos?',
    answer:
      'Nossa IA cria combinações criativas e únicas. Após copiar, verifique a disponibilidade diretamente no Instagram antes de usar.',
  },
  {
    question: 'Posso usar os nomes em outras redes sociais?',
    answer:
      'Sim! Os nomes gerados funcionam para Instagram, TikTok, YouTube, Twitter, Pinterest e qualquer outra rede social.',
  },
];

export default function GeradorDeNomesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Gerador de Nomes Instagram', path: '/gerador-de-nomes-instagram' },
      ])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={softwareAppJsonLd({ name: 'Gerador de Nomes para Instagram', description: 'Gere nomes únicos e criativos para o Instagram com IA. Grátis e sem cadastro.', url: 'https://fontesig.com/gerador-de-nomes-instagram' })} />

      <section className="border-b border-[var(--border)] bg-[var(--card)] py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--fg-faint)]">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[var(--fg)]">Gerador de Nomes Instagram</span>
          </nav>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400">
            ✨ Novo
          </div>
          <h1 className="mb-3 text-3xl font-extrabold text-[var(--fg)] sm:text-4xl">
            Gerador de Nomes para Instagram
          </h1>
          <p className="text-[var(--fg-muted)] leading-relaxed">
            Encontre o nome perfeito para o seu perfil do Instagram. Nossa IA cria nomes únicos,
            criativos e que combinam com o seu estilo e nicho.
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <AiToolForm
            endpoint="/api/gerar-nomes"
            inputLabel="Sobre o que é seu perfil? (palavras-chave)"
            inputPlaceholder="Ex: moda feminina, fitness, culinária saudável, fotografia, viagens..."
            tones={[
              { value: 'aesthetic', label: 'Aesthetic', emoji: '✨' },
              { value: 'professional', label: 'Profissional', emoji: '💼' },
              { value: 'funny', label: 'Engraçado', emoji: '😂' },
              { value: 'short', label: 'Curto', emoji: '⚡' },
              { value: 'unique', label: 'Único', emoji: '🦋' },
              { value: 'branded', label: 'Marca', emoji: '🏷️' },
            ]}
            outputLabel="Nomes sugeridos"
            submitLabel="Gerar Nomes com IA"
          />
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-4 text-2xl font-bold text-[var(--fg)]">Dicas para Escolher seu Nome</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: '🎯', title: 'Seja memorável', desc: 'Nomes simples e fáceis de lembrar têm mais chance de crescer.' },
              { icon: '🔍', title: 'Use palavras do nicho', desc: 'Inclua termos relacionados ao seu conteúdo para aparecer nas buscas.' },
              { icon: '📱', title: 'Verifique disponibilidade', desc: 'Antes de publicar, confirme se o nome está disponível no Instagram.' },
            ].map(tip => (
              <div key={tip.title} className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-center">
                <div className="mb-2 text-2xl">{tip.icon}</div>
                <h3 className="mb-1 font-semibold text-[var(--fg)] text-sm">{tip.title}</h3>
                <p className="text-xs text-[var(--fg-muted)]">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
            Confira as diretrizes oficiais sobre nomes de usuário nas{' '}
            <a href="https://help.instagram.com/225430580847009" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline">Diretrizes da Comunidade do Instagram</a>.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-6 text-2xl font-bold text-[var(--fg)]">Perguntas Frequentes</h2>
          <div className="flex flex-col gap-4">
            {faqs.map(faq => (
              <div key={faq.question} className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
                <h3 className="mb-2 font-semibold text-[var(--fg)]">{faq.question}</h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ShareBar title="Gerador de Nomes para Instagram | Fontes IG" />
      <RelatedTools exclude="/gerador-de-nomes-instagram" />
    </>
  );
}
