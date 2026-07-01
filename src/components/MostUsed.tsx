import Link from 'next/link';
import { getTrendingStyles } from '@/lib/font-engine';
import { emojiCombos } from '@/lib/emoji-data';
import { hashtagNiches } from '@/lib/hashtag-data';

const bioExamples = [
  '✨ Vivendo um dia de cada vez | 📍 São Paulo | 🎨 Criadora de conteúdo',
  '🌙 Sonhadora incorrigível ☕ Apaixonada por café e viagens ✈️',
  '💼 Empreendedora | 📈 Marketing Digital | 🔗 Link abaixo',
  '🦋 Seja você mesmo, todo o resto já foi feito',
];

const legendaExamples = [
  'Alguns momentos merecem ser guardados para sempre ✨',
  'Vivendo o hoje sem esquecer de sonhar com o amanhã 🌅',
  'A vida é feita de pequenos grandes momentos 💫',
  'Foco, força e fé — o resto o tempo resolve 🔥',
];

const nomeExamples = ['luna.aesthetic', 'joao_criativo', 'bela.mood', 'pedro.oficial', 'ana.vibes', 'gustavo.style'];

const apelidoExamples = ['Nina 🌸', 'Bebê 🍼', 'Fofura ✨', 'Anjo 👼', 'Princesa 👑', 'Xuxu 🐰'];

export function MostUsed() {
  const trendingFonts = getTrendingStyles('Instagram').slice(0, 6);
  const topHashtags = hashtagNiches.find(n => n.id === 'geral')?.tags.slice(0, 10) ?? [];

  return (
    <section className="border-t border-[var(--border)] bg-[var(--card)] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-2 text-center text-2xl font-bold text-[var(--fg)]">Mais Usados no Instagram</h2>
        <p className="mb-8 text-center text-sm text-[var(--fg-muted)]">
          Veja os exemplos mais populares gerados pela nossa comunidade
        </p>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5">
            <h3 className="mb-3 font-semibold text-[var(--fg)]">✍️ Fontes Mais Usadas</h3>
            <div className="space-y-2">
              {trendingFonts.map(({ style, result }) => (
                <div key={style.id} className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] px-3 py-2">
                  <span className="truncate text-sm text-[var(--fg)]">{result}</span>
                  <span className="shrink-0 text-xs text-[var(--fg-faint)]">{style.name}</span>
                </div>
              ))}
            </div>
            <Link href="/" className="mt-3 inline-block text-sm font-medium text-[var(--color-accent)] hover:underline">
              Ver todas as fontes →
            </Link>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5">
            <h3 className="mb-3 font-semibold text-[var(--fg)]">🤖 Bios Mais Usadas</h3>
            <div className="space-y-2">
              {bioExamples.map(bio => (
                <p key={bio} className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--fg)]">
                  {bio}
                </p>
              ))}
            </div>
            <Link href="/gerador-de-bio-instagram" className="mt-3 inline-block text-sm font-medium text-[var(--color-accent)] hover:underline">
              Gerar minha bio →
            </Link>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5">
            <h3 className="mb-3 font-semibold text-[var(--fg)]">📸 Legendas Mais Usadas</h3>
            <div className="space-y-2">
              {legendaExamples.map(legenda => (
                <p key={legenda} className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--fg)]">
                  {legenda}
                </p>
              ))}
            </div>
            <Link href="/gerador-de-legendas" className="mt-3 inline-block text-sm font-medium text-[var(--color-accent)] hover:underline">
              Gerar minha legenda →
            </Link>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5">
            <h3 className="mb-3 font-semibold text-[var(--fg)]">🎯 Nomes e Apelidos Mais Usados</h3>
            <div className="mb-2 flex flex-wrap gap-2">
              {nomeExamples.map(nome => (
                <span key={nome} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--fg)]">
                  @{nome}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {apelidoExamples.map(apelido => (
                <span key={apelido} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--fg)]">
                  {apelido}
                </span>
              ))}
            </div>
            <div className="mt-3 flex gap-4">
              <Link href="/gerador-de-nomes-instagram" className="text-sm font-medium text-[var(--color-accent)] hover:underline">
                Gerar nomes →
              </Link>
              <Link href="/gerador-de-apelidos" className="text-sm font-medium text-[var(--color-accent)] hover:underline">
                Gerar apelidos →
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5">
            <h3 className="mb-3 font-semibold text-[var(--fg)]">😍 Combos de Emojis Mais Usados</h3>
            <div className="flex flex-wrap gap-2">
              {emojiCombos.slice(0, 6).map(combo => (
                <span key={combo.name} className="rounded-full border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--fg)]">
                  {combo.emojis}
                </span>
              ))}
            </div>
            <Link href="/emojis-para-copiar" className="mt-3 inline-block text-sm font-medium text-[var(--color-accent)] hover:underline">
              Ver todos os emojis →
            </Link>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5">
            <h3 className="mb-3 font-semibold text-[var(--fg)]">🏷️ Hashtags Mais Usadas</h3>
            <div className="flex flex-wrap gap-2">
              {topHashtags.map(tag => (
                <span key={tag} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--fg)]">
                  #{tag}
                </span>
              ))}
            </div>
            <Link href="/gerador-de-hashtags" className="mt-3 inline-block text-sm font-medium text-[var(--color-accent)] hover:underline">
              Gerar hashtags →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
