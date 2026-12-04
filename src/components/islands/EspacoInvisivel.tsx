// Ferramenta de espaço invisível (Wave S): cartões de copiar para cada
// caractere invisível + montador de quebra de linha para a bio.
// Mobile standards (Wave 1.5e): botões min-height 44/40px, textarea com
// 16px no mobile (sem zoom do iOS).
import { useState } from 'preact/hooks';

interface InvisibleChar {
  name: string;
  code: string;
  char: string;
  badge?: string;
  desc: string;
}

const CHARS: InvisibleChar[] = [
  {
    name: 'Espaço em Braille',
    code: 'U+2800',
    char: '⠀',
    badge: 'O mais usado',
    desc: 'É o caractere da quebra de linha na bio e do espaço no nick do Free Fire. Funciona na maioria dos aplicativos.',
  },
  {
    name: 'Preenchedor Hangul',
    code: 'U+3164',
    char: 'ㅤ',
    badge: 'Bom para nicks',
    desc: 'Muito usado em nicks de jogos. Em alguns aplicativos ele aparece mais largo que o U+2800.',
  },
  {
    name: 'Espaço de Largura Zero',
    code: 'U+200B',
    char: '​',
    desc: 'Não ocupa largura nenhuma. Muitos aplicativos apagam esse caractere ao salvar, então ele falha na bio com frequência.',
  },
  {
    name: 'Juntor de Palavras',
    code: 'U+2060',
    char: '⁠',
    desc: 'Serve para grudar duas palavras sem espaço visível. Vários aplicativos removem o caractere na hora de salvar.',
  },
  {
    name: 'Sem Quebra, Largura Zero',
    code: 'U+FEFF',
    char: '﻿',
    desc: 'Nasceu como marca de ordem de bytes em arquivos. A maioria dos aplicativos apaga ou ignora esse caractere.',
  },
];

export function EspacoInvisivel() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [bioText, setBioText] = useState('');
  const [bioCopied, setBioCopied] = useState(false);

  function copy(text: string, key: string) {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  function buildBio() {
    const lines = bioText.split('\n').map(l => (l.trim() === '' ? '⠀' : l));
    navigator.clipboard.writeText(lines.join('\n'));
    setBioCopied(true);
    setTimeout(() => setBioCopied(false), 2000);
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-3 sm:grid-cols-2">
        {CHARS.map(c => (
          <div key={c.code} className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-[var(--fg)]">{c.name}</h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-faint)]">{c.code}</p>
              </div>
              {c.badge && (
                <span className="shrink-0 rounded-full bg-[var(--color-accent)]/15 px-2 py-0.5 text-xs font-bold text-[var(--color-accent)]">{c.badge}</span>
              )}
            </div>
            <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-center text-[var(--fg-muted)]" aria-hidden="true">
              Antes[{c.char}]Depois
            </div>
            <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{c.desc}</p>
            <button
              type="button"
              onClick={() => copy(c.char, c.code)}
              className="mt-auto inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--color-accent)] px-4 py-3 font-semibold text-white transition-opacity hover:opacity-90"
            >
              {copiedKey === c.code ? '✓ Copiado!' : 'Copiar caractere'}
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
        <h2 className="mb-1 text-lg font-bold text-[var(--fg)]">Monte a sua bio com quebra de linha</h2>
        <p className="mb-4 text-sm leading-relaxed text-[var(--fg-muted)]">
          Escreva a sua bio abaixo e deixe uma linha em branco onde você quer o espaço. A ferramenta preenche as linhas vazias com o U+2800 e copia tudo pronto.
        </p>
        <label className="mb-1.5 block text-sm font-medium text-[var(--fg)]" htmlFor="bio-builder">Sua bio</label>
        <textarea
          id="bio-builder"
          value={bioText}
          onInput={e => setBioText((e.target as HTMLTextAreaElement).value)}
          rows={5}
          placeholder={'Criadora de conteúdo\n\n📍 São Paulo\nParcerias: chama no direct'}
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--fg)] outline-none focus:border-[var(--color-accent)] transition-colors"
        />
        <button
          type="button"
          onClick={buildBio}
          disabled={!bioText.trim()}
          className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[var(--color-accent)] px-4 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {bioCopied ? '✓ Bio copiada!' : 'Preencher linhas vazias e copiar'}
        </button>
      </div>
    </div>
  );
}
