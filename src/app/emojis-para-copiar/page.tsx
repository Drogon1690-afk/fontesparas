import Link from 'next/link';
import type { Metadata } from 'next';
import { buildPageMetadata, breadcrumbJsonLd, faqJsonLd, softwareAppJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { EmojiPicker } from '@/components/tools/EmojiPicker';
import { RelatedTools } from '@/components/RelatedTools';
import { ShareBar } from '@/components/ShareBar';
import { emojiCategories, heartMeanings } from '@/lib/emoji-data';

const totalEmojis = emojiCategories.reduce((sum, c) => sum + c.emojis.length, 0);

export const metadata: Metadata = buildPageMetadata({
  title: `Emojis para Copiar e Colar — +${totalEmojis} Grátis | Fontes IG`,
  description: `Copie e cole mais de ${totalEmojis} emojis para Instagram, WhatsApp e TikTok. Carinhas, corações, animais, comida, símbolos aesthetic e combos prontos!`,
  path: '/emojis-para-copiar',
});

const faqs = [
  {
    question: 'Como copiar e colar emojis?',
    answer: 'Clique em qualquer emoji da lista para copiá-lo instantaneamente. Depois é só colar na bio, legenda, comentário ou mensagem do Instagram, WhatsApp ou TikTok.',
  },
  {
    question: 'Posso selecionar vários emojis de uma vez?',
    answer: 'Sim! Dê um duplo clique nos emojis para adicioná-los à sua seleção, depois clique em "Copiar seleção" para copiar todos juntos.',
  },
  {
    question: 'Os emojis funcionam em todos os dispositivos?',
    answer: 'Sim, os emojis são caracteres Unicode padrão e funcionam em iPhone, Android, Windows e Mac, em qualquer rede social ou aplicativo de mensagens.',
  },
  {
    question: 'Qual o significado das cores dos corações?',
    answer: 'Cada cor de coração tem um significado diferente: vermelho é paixão, azul é confiança, roxo é espiritualidade. Veja a lista completa mais abaixo na página.',
  },
  {
    question: 'O que são símbolos aesthetic?',
    answer: 'São símbolos minimalistas (como ⋆ ˚ ✧ ☾) usados para deixar a bio ou legenda do Instagram com uma aparência mais clean, estética ou "dark aesthetic".',
  },
];

export default function EmojisPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Início', path: '/' },
        { name: 'Emojis para Copiar', path: '/emojis-para-copiar' },
      ])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={softwareAppJsonLd({ name: 'Emojis para Copiar e Colar', description: 'Copie e cole emojis para Instagram, WhatsApp e TikTok. Centenas de emojis organizados por categoria.', url: 'https://fontesig.com/emojis-para-copiar' })} />

      <section className="border-b border-[var(--border)] bg-[var(--card)] py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <nav className="mb-4 flex items-center gap-2 text-sm text-[var(--fg-faint)]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[var(--color-accent)] transition-colors">Início</Link>
            <span>/</span>
            <span className="text-[var(--fg)]">Emojis para Copiar</span>
          </nav>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--color-accent)]">
            😍 +{totalEmojis} emojis grátis
          </div>
          <h1 className="mb-3 text-3xl font-extrabold text-[var(--fg)] sm:text-4xl">
            Emojis para Copiar e Colar
          </h1>
          <p className="max-w-2xl text-[var(--fg-muted)] leading-relaxed">
            A maior coleção de emojis para Instagram, WhatsApp e TikTok. Carinhas, corações, animais,
            comida, natureza, símbolos aesthetic e muito mais. Clique para copiar, sem precisar de teclado especial!
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <EmojiPicker />
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-6 text-2xl font-bold text-[var(--fg)]">Significado das Cores dos Corações</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {heartMeanings.map(heart => (
              <div key={heart.color} className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <span className="text-2xl">{heart.emoji}</span>
                <div>
                  <h3 className="font-semibold text-[var(--fg)] text-sm">{heart.color}</h3>
                  <p className="text-xs text-[var(--fg-muted)]">{heart.meaning}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-4 text-2xl font-bold text-[var(--fg)]">Como Usar Emojis na Bio do Instagram?</h2>
          <div className="prose prose-sm max-w-none text-[var(--fg-muted)] space-y-3">
            <p>
              Os <strong className="text-[var(--fg)]">emojis aesthetic</strong> são combinações minimalistas usadas para
              dar um ar mais limpo (clean) ou misterioso (dark) ao perfil. Símbolos como <strong className="text-[var(--fg)]">⋆ ˚ ✧ ☾ ⊹</strong>{' '}
              são muito usados por criadores de conteúdo para decorar bio, nome de usuário e legendas sem poluir visualmente.
            </p>
            <p>
              Para usar: escolha os emojis que combinam com o estilo do seu perfil, copie e cole diretamente na bio.
              Combine com nossas <Link href="/" className="text-[var(--color-accent)] hover:underline">fontes especiais</Link> para
              um resultado ainda mais criativo. Os emojis funcionam perfeitamente no Instagram, TikTok, Twitter (X) e WhatsApp.
            </p>
            <p>
              Dica: menos é mais. Bio com 2 a 4 emojis bem escolhidos costuma ter mais engajamento do que bios cheias de símbolos aleatórios.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
            Os emojis fazem parte do padrão Unicode. Saiba mais sobre como funcionam no site do{' '}
            <a href="https://home.unicode.org/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-accent)] hover:underline">Unicode Consortium</a>.
          </p>
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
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

      <ShareBar title="Emojis para Copiar e Colar | Fontes IG" />
      <RelatedTools exclude="/emojis-para-copiar" />
    </>
  );
}
