import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPageMetadata, breadcrumbJsonLd, faqJsonLd, softwareAppJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { AiToolForm } from '@/components/tools/AiToolForm';
import { RelatedTools } from '@/components/RelatedTools';
import { ShareBar } from '@/components/ShareBar';
import { ArticleContent } from '@/components/ArticleContent';
import legendasContent, { faqs } from '@/content/legendas';

export const metadata: Metadata = buildPageMetadata({
  title: 'Gerador de Legendas para Instagram com IA | Fontes IG',
  description:
    'Gere legendas virais para o Instagram com inteligência artificial. Mais de 6 tons disponíveis: viral, estético, casual, negócios e mais. Grátis!',
  path: '/gerador-de-legendas',
});


export default function GeradorDeLegendas() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Gerador de Legendas', path: '/gerador-de-legendas' },
      ])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={softwareAppJsonLd({ name: 'Gerador de Legendas para Instagram', description: 'Gere legendas virais para posts e Reels do Instagram com IA. 100% grátis.', url: 'https://fontesig.com/gerador-de-legendas' })} />

      <section className="border-b border-[var(--border)] bg-[var(--card)] py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--fg-faint)]">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[var(--fg)]">Gerador de Legendas</span>
          </nav>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700 dark:border-purple-800 dark:bg-purple-900/20 dark:text-purple-400">
            🤖 Powered by IA
          </div>
          <h1 className="mb-3 text-3xl font-extrabold text-[var(--fg)] sm:text-4xl">
            Gerador de Legendas para Instagram com IA
          </h1>
          <p className="text-[var(--fg-muted)] leading-relaxed">
            Descreva o tema do seu post e nossa IA cria legendas únicas, criativas e otimizadas
            para engajamento. Funciona para feed, Reels, Stories e muito mais.
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <AiToolForm
            endpoint="/api/gerar-legenda"
            inputLabel="Descreva o tema ou contexto do seu post"
            inputPlaceholder="Ex: foto na praia ao pôr do sol com amigos, viagem para Fernando de Noronha..."
            tones={[
              { value: 'viral', label: 'Viral', emoji: '🔥', group: 'Populares' },
              { value: 'aesthetic', label: 'Estético', emoji: '✨', group: 'Populares' },
              { value: 'casual', label: 'Casual', emoji: '😊', group: 'Populares' },
              { value: 'funny', label: 'Engraçado', emoji: '😂', group: 'Populares' },
              { value: 'inspirational', label: 'Inspirador', emoji: '💪', group: 'Populares' },
              { value: 'sarcastica', label: 'Sarcástica', emoji: '😏', group: 'Populares' },
              { value: 'romantica', label: 'Romântica', emoji: '❤️', group: 'Momentos' },
              { value: 'festa', label: 'Festa', emoji: '🎉', group: 'Momentos' },
              { value: 'verao', label: 'Verão', emoji: '☀️', group: 'Momentos' },
              { value: 'selfie', label: 'Selfie', emoji: '🤳', group: 'Momentos' },
              { value: 'gratidao', label: 'Gratidão', emoji: '🙏', group: 'Momentos' },
              { value: 'reflexiva', label: 'Reflexiva', emoji: '🌙', group: 'Momentos' },
              { value: 'business', label: 'Negócios', emoji: '💼', group: 'Nicho' },
              { value: 'fitness', label: 'Fitness', emoji: '🏋️', group: 'Nicho' },
              { value: 'travel', label: 'Viagem', emoji: '✈️', group: 'Nicho' },
              { value: 'pet', label: 'Pet', emoji: '🐶', group: 'Nicho' },
              { value: 'moda', label: 'Moda', emoji: '👗', group: 'Nicho' },
              { value: 'gastronomia', label: 'Gastronomia', emoji: '🍔', group: 'Nicho' },
            ]}
            outputLabel="Legendas geradas"
            submitLabel="Gerar Legendas com IA"
          />
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-4 text-2xl font-bold text-[var(--fg)]">Dicas para Legendas que Engajam</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { icon: '❓', title: 'Faça perguntas', desc: 'Legendas com perguntas incentivam comentários e aumentam o engajamento.' },
              { icon: '📖', title: 'Conte uma história', desc: 'Pessoas se conectam mais com legendas que contam algo, não só descrevem a foto.' },
              { icon: '#️⃣', title: 'Use hashtags', desc: 'Combine com nosso Gerador de Hashtags para alcançar mais pessoas.' },
              { icon: '⏰', title: 'Poste no horário certo', desc: 'Legendas boas funcionam melhor quando publicadas nos horários de pico do seu público.' },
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

      <ArticleContent html={legendasContent} />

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

      <ShareBar title="Gerador de Legendas para Instagram com IA | Fontes IG" />
      <RelatedTools exclude="/gerador-de-legendas" />
    </>
  );
}
