// Gerador de nicks para Free Fire (Wave S): usa o font-engine do site
// (sem modificar o motor) + molduras de símbolos de lib/nicks-data.
// Conta os caracteres de cada resultado e avisa quando passa do limite
// de 12 caracteres do jogo. Mobile standards (Wave 1.5e): input 16px
// no mobile, chips e botões de copiar com min-height 40px.
import { useMemo, useState } from 'preact/hooks';
import { getAllStyles } from '../../lib/font-engine';
import { NICK_DECORATIONS, NICK_LISTS } from '../../lib/nicks-data';

const FF_LIMIT = 12;

// Estilos do conversor que funcionam bem em nicks curtos.
const NICK_STYLE_IDS = [
  'sans-serif-bold', 'bold', 'bold-script', 'script', 'fraktur', 'bold-fraktur',
  'double-struck', 'monospace', 'fullwidth', 'bubble-light', 'sans-serif-bold-italic',
  'italic', 'bold-italic', 'sans-serif', 'parenthesized',
];

const INVISIBLE = '⠀';

function charCount(text: string): number {
  return [...text].length;
}

export function FfNickGenerator() {
  const [input, setInput] = useState('');
  const [invisibleSpace, setInvisibleSpace] = useState(true);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const base = input.trim() || 'Rafa';
  const prepared = invisibleSpace ? base.replace(/ /g, INVISIBLE) : base;

  const results = useMemo(() => {
    const styled = getAllStyles(prepared)
      .filter(r => NICK_STYLE_IDS.includes(r.style.id))
      .map(r => ({ key: `style-${r.style.id}`, label: r.style.name, text: r.result }));
    const decorated = NICK_DECORATIONS.map((d, i) => ({
      key: `deco-${i}`,
      label: `Moldura ${d.name}`,
      text: `${d.prefix}${base}${d.suffix}`,
    }));
    const decoratedStyled = NICK_DECORATIONS.slice(0, 4).map((d, i) => ({
      key: `decostyle-${i}`,
      label: `Moldura ${d.name} + Negrito`,
      text: `${d.prefix}${getAllStyles(prepared).find(r => r.style.id === 'sans-serif-bold')?.result ?? prepared}${d.suffix}`,
    }));
    return [...decoratedStyled, ...styled, ...decorated];
  }, [prepared, base]);

  function copy(text: string, key: string) {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  const copyBtn = (text: string, key: string) => (
    <button
      type="button"
      onClick={() => copy(text, key)}
      className="inline-flex min-h-[40px] shrink-0 items-center rounded-lg bg-[var(--color-accent)]/10 px-3 py-2.5 text-xs font-semibold text-[var(--color-accent)] transition-all hover:bg-[var(--color-accent)] hover:text-white"
    >
      {copiedKey === key ? '✓ Copiado!' : 'Copiar'}
    </button>
  );

  return (
    <div className="space-y-10">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
        <label className="mb-1.5 block text-sm font-medium text-[var(--fg)]" htmlFor="ff-name">Seu nome ou apelido</label>
        <input
          id="ff-name"
          type="text"
          value={input}
          onInput={e => setInput((e.target as HTMLInputElement).value)}
          placeholder="Ex: Rafa, Luna, Sniper..."
          maxLength={30}
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--fg)] outline-none focus:border-[var(--color-accent)] transition-colors"
        />
        <label className="mt-4 flex min-h-[40px] cursor-pointer items-center gap-3 text-sm text-[var(--fg)]">
          <input
            type="checkbox"
            checked={invisibleSpace}
            onChange={e => setInvisibleSpace((e.target as HTMLInputElement).checked)}
            className="h-5 w-5 shrink-0 accent-[var(--color-accent)]"
          />
          <span>Trocar os espaços por <strong>espaço invisível</strong> (o Free Fire não aceita espaço comum no nick)</span>
        </label>
        <p className="mt-2 text-sm text-[var(--fg-faint)]">
          {results.length} nicks gerados para <strong className="text-[var(--fg)]">{base}</strong>. O contador mostra os caracteres de cada nick: o jogo aceita até {FF_LIMIT}.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {results.map(r => {
          const count = charCount(r.text);
          const over = count > FF_LIMIT;
          return (
            <div key={r.key} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3">
              <div className="min-w-0">
                <p className="break-all font-medium text-[var(--fg)]">{r.text}</p>
                <p className={`text-xs ${over ? 'font-semibold text-red-500' : 'text-[var(--fg-faint)]'}`}>
                  {r.label} · {count} caracteres{over ? ' · passou do limite do jogo' : ''}
                </p>
              </div>
              {copyBtn(r.text, r.key)}
            </div>
          );
        })}
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-[var(--fg)]">Nicks Prontos para Copiar</h2>
        {NICK_LISTS.map(list => (
          <section key={list.id}>
            <h3 className="mb-3 text-xl font-bold text-[var(--fg)]">{list.icon} Nicks {list.label} <span className="text-sm font-medium text-[var(--fg-faint)]">({list.nicks.length})</span></h3>
            <div className="flex flex-wrap gap-2">
              {list.nicks.map((nick, i) => {
                const key = `ready-${list.id}-${i}`;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => copy(nick, key)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-all hover:border-[var(--color-accent)]"
                    title="Toque para copiar"
                  >
                    {nick}
                    <span className="text-xs font-semibold text-[var(--color-accent)]">{copiedKey === key ? '✓' : 'Copiar'}</span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
