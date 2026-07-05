import type { Metadata } from 'next';
import { buildPageMetadata, softwareAppJsonLd } from '@/lib/seo';
import { NicknameGenerator } from '@/components/tools/NicknameGenerator';
import { JsonLd } from '@/components/JsonLd';
import { RelatedTools } from '@/components/RelatedTools';
import { ShareBar } from '@/components/ShareBar';
import Link from 'next/link';

export const metadata: Metadata = buildPageMetadata({
  title: 'Gerador de Apelidos — Criativos e Divertidos | Fontes IG',
  description:
    'Gere apelidos criativos, fofos, engraçados e estéticos para qualquer nome. Perfeito para Instagram, jogos e WhatsApp. 100% grátis com IA!',
  path: '/gerador-de-apelidos',
});

const faqs = [
  {
    question: 'Como funciona o gerador de apelidos?',
    answer: 'Digite um nome e escolha o estilo desejado (fofo, engraçado, estético, gamer, romântico ou curto). A IA gera apelidos únicos e criativos baseados no nome inserido.',
  },
  {
    question: 'Posso usar os apelidos no Instagram?',
    answer: 'Sim! Os apelidos são perfeitos para Instagram, WhatsApp, grupos de amigos, nomes de perfil e muito mais.',
  },
  {
    question: 'O gerador é gratuito?',
    answer: 'Sim, completamente gratuito! Sem cadastro e sem limites de uso.',
  },
];

export default function GeradorDeApelidosPage() {
  const schemaFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={schemaFaq} />
      <JsonLd data={softwareAppJsonLd({ name: 'Gerador de Apelidos', description: 'Gere apelidos criativos, fofos e engraçados para Instagram, jogos e WhatsApp. Grátis.', url: 'https://fontesig.com/gerador-de-apelidos' })} />

      <section className="border-b border-[var(--border)] bg-[var(--card)] py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--fg-faint)]">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[var(--fg)]">Gerador de Apelidos</span>
          </nav>
          <h1 className="mb-3 text-3xl font-extrabold text-[var(--fg)] sm:text-4xl">
            😄 Gerador de Apelidos
          </h1>
          <p className="text-[var(--fg-muted)] leading-relaxed max-w-2xl">
            Crie apelidos únicos e criativos para qualquer nome. Escolha o estilo — fofo, engraçado,
            estético, gamer ou romântico — e deixe a IA fazer a magia!
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {['IA grátis', 'Vários estilos', 'Sem cadastro', 'Copie instantaneamente'].map(tag => (
              <span key={tag} className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--fg-faint)]">
                ✓ {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <NicknameGenerator />
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-4 text-2xl font-bold text-[var(--fg)]">Como Criar um Bom Apelido?</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: '🎨', title: 'Combine com a personalidade', desc: 'Escolha um estilo (fofo, engraçado, gamer) que combine com quem vai usar o apelido.' },
              { icon: '🔤', title: 'Mantenha curto', desc: 'Apelidos curtos são mais fáceis de lembrar e de usar no dia a dia.' },
              { icon: '💬', title: 'Teste antes de usar', desc: 'Fale o apelido em voz alta para ver se soa bem e é fácil de pronunciar.' },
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
            Para entender a diferença entre nome de exibição e username, consulte a{' '}
            <a href="https://help.instagram.com/583107688369069" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline">Central de Ajuda do Instagram sobre perfis</a>.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-6 text-2xl font-bold text-[var(--fg)]">Perguntas Frequentes</h2>
          <div className="flex flex-col gap-4">
            {faqs.map(faq => (
              <div key={faq.question} className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5">
                <h3 className="mb-2 font-semibold text-[var(--fg)]">{faq.question}</h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ShareBar title="Gerador de Apelidos | Fontes IG" />
      <RelatedTools exclude="/gerador-de-apelidos" />
    </>
  );
}
