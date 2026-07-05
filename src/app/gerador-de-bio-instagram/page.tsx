import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPageMetadata, breadcrumbJsonLd, faqJsonLd, softwareAppJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { AiToolForm } from '@/components/tools/AiToolForm';
import { RelatedTools } from '@/components/RelatedTools';
import { ShareBar } from '@/components/ShareBar';

export const metadata: Metadata = buildPageMetadata({
  title: 'Gerador de Bio para Instagram com IA | Fontes IG',
  description:
    'Gere bios incríveis para o Instagram com inteligência artificial. Escolha o tom: engraçado, profissional, estético ou viral. Grátis e sem cadastro!',
  path: '/gerador-de-bio-instagram',
});

const faqs = [
  {
    question: 'Como funciona o gerador de bio com IA?',
    answer:
      'Você digita palavras-chave sobre você ou seu perfil, escolhe o tom desejado e nossa IA gera múltiplas opções de bio personalizadas. É rápido e grátis!',
  },
  {
    question: 'Quantas bios são geradas por vez?',
    answer:
      'Geramos 5 opções de bio diferentes a cada solicitação, para você ter variedade e escolher a que mais combina com seu perfil.',
  },
  {
    question: 'Posso usar as bios geradas diretamente no Instagram?',
    answer:
      'Sim! Basta copiar a bio e colar no seu perfil do Instagram. Você também pode combinar com as fontes especiais do nosso Gerador de Fontes.',
  },
];

export default function GeradorDeBioPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Gerador de Bio Instagram', path: '/gerador-de-bio-instagram' },
      ])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={softwareAppJsonLd({ name: 'Gerador de Bio para Instagram', description: 'Crie bios criativas para o Instagram com inteligência artificial. Grátis e sem cadastro.', url: 'https://fontesig.com/gerador-de-bio-instagram' })} />

      <section className="border-b border-[var(--border)] bg-[var(--card)] py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--fg-faint)]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[var(--fg)]">Gerador de Bio Instagram</span>
          </nav>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700 dark:border-purple-800 dark:bg-purple-900/20 dark:text-purple-400">
            🤖 Powered by IA
          </div>
          <h1 className="mb-3 text-3xl font-extrabold text-[var(--fg)] sm:text-4xl">
            Gerador de Bio para Instagram com IA
          </h1>
          <p className="text-[var(--fg-muted)] leading-relaxed">
            Digite palavras sobre você e nossa inteligência artificial cria bios únicas e criativas
            para o seu perfil do Instagram. Escolha entre diferentes tons e estilos.
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <AiToolForm
            endpoint="/api/gerar-bio"
            inputLabel="Palavras-chave sobre você ou seu perfil"
            inputPlaceholder="Ex: fotógrafa, viagens, café, natureza, São Paulo..."
            tones={[
              { value: 'aesthetic', label: 'Estética', emoji: '✨' },
              { value: 'funny', label: 'Engraçada', emoji: '😂' },
              { value: 'professional', label: 'Profissional', emoji: '💼' },
              { value: 'viral', label: 'Viral', emoji: '🔥' },
              { value: 'romantic', label: 'Romântica', emoji: '❤️' },
              { value: 'motivational', label: 'Motivacional', emoji: '💪' },
            ]}
            outputLabel="Bios geradas"
            submitLabel="Gerar Bios com IA"
          />
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-4 text-2xl font-bold text-[var(--fg)]">Dicas para uma Bio Perfeita</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { icon: '📝', title: 'Seja conciso', desc: 'O Instagram tem limite de 150 caracteres. Vá direto ao ponto.' },
              { icon: '🎯', title: 'Defina seu nicho', desc: 'Deixe claro do que se trata o seu perfil logo na bio.' },
              { icon: '✨', title: 'Use emojis', desc: 'Emojis tornam a bio mais visual e chamativa no feed.' },
              { icon: '📞', title: 'Inclua CTA', desc: 'Adicione um call-to-action: "Siga para mais", "Link abaixo" etc.' },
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
            Para dicas oficiais sobre como otimizar seu perfil, consulte o{' '}
            <a href="https://help.instagram.com/370452623149242" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline">Centro de Ajuda do Instagram</a>.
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

      <ShareBar title="Gerador de Bio para Instagram com IA | Fontes IG" />
      <RelatedTools exclude="/gerador-de-bio-instagram" />
    </>
  );
}
