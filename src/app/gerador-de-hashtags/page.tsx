import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPageMetadata, breadcrumbJsonLd, faqJsonLd, softwareAppJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { HashtagGenerator } from '@/components/tools/HashtagGenerator';
import { RelatedTools } from '@/components/RelatedTools';
import { ShareBar } from '@/components/ShareBar';

export const metadata: Metadata = buildPageMetadata({
  title: 'Gerador de Hashtags para Instagram — Grátis | Fontes IG',
  description: 'Gere hashtags para Instagram por nicho: moda, fitness, viagem, comida e mais. Aumente o alcance e engajamento das suas postagens. 100% grátis!',
  path: '/gerador-de-hashtags',
});

const faqs = [
  {
    question: 'Quantas hashtags posso usar no Instagram?',
    answer: 'O Instagram permite até 30 hashtags por post. Recomendamos usar entre 5 e 15 hashtags relevantes para melhor engajamento.',
  },
  {
    question: 'Como escolher as melhores hashtags para o meu post?',
    answer: 'Escolha hashtags relacionadas ao nicho do seu conteúdo e misture hashtags populares com outras mais específicas para alcançar públicos diferentes.',
  },
  {
    question: 'Hashtags realmente aumentam o alcance?',
    answer: 'Sim! Hashtags ajudam o Instagram a categorizar seu conteúdo e mostrá-lo para pessoas interessadas no mesmo assunto, aumentando alcance e engajamento.',
  },
  {
    question: 'Posso combinar várias categorias de hashtags?',
    answer: 'Sim! Selecione mais de um nicho ao mesmo tempo para gerar uma lista mais completa e variada de hashtags para o seu post.',
  },
];

export default function HashtagsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Gerador de Hashtags', path: '/gerador-de-hashtags' },
      ])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={softwareAppJsonLd({ name: 'Gerador de Hashtags para Instagram', description: 'Gere hashtags por nicho para aumentar o alcance no Instagram. Grátis.', url: 'https://fontesig.com/gerador-de-hashtags' })} />

      <section className="border-b border-[var(--border)] bg-[var(--card)] py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--fg-faint)]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[var(--fg)]">Gerador de Hashtags</span>
          </nav>
          <h1 className="mb-3 text-3xl font-extrabold text-[var(--fg)] sm:text-4xl">
            🏷️ Gerador de Hashtags para Instagram
          </h1>
          <p className="text-[var(--fg-muted)] leading-relaxed">
            Escolha o nicho do seu post ou digite uma palavra-chave e gere hashtags relevantes para
            aumentar o alcance e engajamento no Instagram. Grátis e sem cadastro!
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <HashtagGenerator />
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-4 text-2xl font-bold text-[var(--fg)]">Dicas para Usar Hashtags</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { icon: '🎯', title: 'Seja específico', desc: 'Misture hashtags populares com outras de nicho para alcançar públicos certos.' },
              { icon: '📊', title: 'Use até 30', desc: 'O Instagram permite até 30 hashtags por post, mas 5-15 relevantes costuma funcionar melhor.' },
              { icon: '🔄', title: 'Varie sempre', desc: 'Evite usar sempre o mesmo conjunto de hashtags — isso pode reduzir seu alcance com o tempo.' },
              { icon: '📍', title: 'Combine com localização', desc: 'Hashtags de cidade ou região ajudam o público local a encontrar seu conteúdo.' },
            ].map(tip => (
              <div key={tip.title} className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <div className="mb-2 text-2xl">{tip.icon}</div>
                <h3 className="mb-1 font-semibold text-[var(--fg)]">{tip.title}</h3>
                <p className="text-sm text-[var(--fg-muted)]">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
            O Instagram publicou diretrizes sobre o uso de hashtags. Consulte o{' '}
            <a href="https://about.instagram.com/blog/announcements/instagram-ranking-explained" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline">guia oficial sobre o algoritmo do Instagram</a>.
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

      <ShareBar title="Gerador de Hashtags para Instagram | Fontes IG" />
      <RelatedTools exclude="/gerador-de-hashtags" />
    </>
  );
}
