import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPageMetadata, breadcrumbJsonLd, faqJsonLd, softwareAppJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { AiToolForm } from '@/components/tools/AiToolForm';
import { RelatedTools } from '@/components/RelatedTools';
import { ShareBar } from '@/components/ShareBar';
import { ArticleContent } from '@/components/ArticleContent';
import bioContent, { faqs } from '@/content/bio';

export const metadata: Metadata = buildPageMetadata({
  title: 'Gerador de Bio para Instagram com IA | Fontes IG',
  description:
    'Gere bios incríveis para o Instagram com inteligência artificial. Escolha o tom: engraçado, profissional, estético ou viral. Grátis e sem cadastro!',
  path: '/gerador-de-bio-instagram',
});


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
              { value: 'aesthetic', label: 'Estética', emoji: '✨', group: 'Populares' },
              { value: 'funny', label: 'Engraçada', emoji: '😂', group: 'Populares' },
              { value: 'viral', label: 'Viral', emoji: '🔥', group: 'Populares' },
              { value: 'romantic', label: 'Romântica', emoji: '❤️', group: 'Populares' },
              { value: 'motivational', label: 'Motivacional', emoji: '💪', group: 'Populares' },
              { value: 'minimalist', label: 'Minimalista', emoji: '◽', group: 'Populares' },
              { value: 'professional', label: 'Profissional', emoji: '💼', group: 'Trabalho & Nicho' },
              { value: 'business', label: 'Empreendedora', emoji: '📈', group: 'Trabalho & Nicho' },
              { value: 'fitness', label: 'Fitness', emoji: '🏋️', group: 'Trabalho & Nicho' },
              { value: 'gamer', label: 'Gamer', emoji: '🎮', group: 'Trabalho & Nicho' },
              { value: 'student', label: 'Estudante', emoji: '📚', group: 'Trabalho & Nicho' },
              { value: 'artist', label: 'Artista', emoji: '🎨', group: 'Trabalho & Nicho' },
              { value: 'spiritual', label: 'Fé / Gospel', emoji: '🙏', group: 'Estilo de vida' },
              { value: 'kawaii', label: 'Kawaii', emoji: '🎀', group: 'Estilo de vida' },
              { value: 'travel', label: 'Viagem', emoji: '✈️', group: 'Estilo de vida' },
              { value: 'foodie', label: 'Gastronomia', emoji: '🍔', group: 'Estilo de vida' },
              { value: 'music', label: 'Música', emoji: '🎵', group: 'Estilo de vida' },
              { value: 'luxury', label: 'Luxo', emoji: '💎', group: 'Estilo de vida' },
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

      <ArticleContent html={bioContent} />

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
