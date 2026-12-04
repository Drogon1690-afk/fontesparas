// Biblioteca de símbolos para nick e bio (Wave S): cada símbolo é um
// chip de tocar e copiar, com pelo menos 40px de altura (mobile).
// Dados em lib/simbolos-data. Inclui uma caixa para montar e copiar
// combinações (molduras de nick).
import { useState } from 'preact/hooks';
import { SIMBOLO_CATEGORIES, TOTAL_SIMBOLOS } from '../../lib/simbolos-data';

export function SymbolLibrary() {
  const [category, setCategory] = useState('todas');
  const [combo, setCombo] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [comboCopied, setComboCopied] = useState(false);

  const visible = SIMBOLO_CATEGORIES.filter(c => category === 'todas' || c.id === category);

  function feedback(key: string) {
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  function copySymbol(symbol: string, key: string) {
    navigator.clipboard.writeText(symbol);
    feedback(key);
  }

  function addToCombo(symbol: string, key: string) {
    setCombo(prev => prev + symbol);
    feedback(key);
  }

  function copyCombo() {
    if (!combo) return;
    navigator.clipboard.writeText(combo);
    setComboCopied(true);
    setTimeout(() => setComboCopied(false), 2000);
  }

  const chipClass = (active: boolean) =>
    `inline-flex min-h-[40px] items-center rounded-full px-4 py-2.5 text-sm font-medium transition-all ${
      active
        ? 'bg-[var(--color-accent)] text-white shadow-sm'
        : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--color-accent)] hover:text-[var(--fg)]'
    }`;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
        <label className="mb-1.5 block text-sm font-medium text-[var(--fg)]" htmlFor="combo-box">Sua combinação</label>
        <p className="mb-3 text-sm text-[var(--fg-muted)]">Toque duas vezes em um símbolo para montar uma moldura aqui. Toque uma vez para copiar o símbolo sozinho.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="combo-box"
            type="text"
            value={combo}
            onInput={e => setCombo((e.target as HTMLInputElement).value)}
            placeholder="Ex: ꧁༺ SeuNick ༻꧂"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--fg)] outline-none focus:border-[var(--color-accent)] transition-colors"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={copyCombo}
              disabled={!combo}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[var(--color-accent)] px-4 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 sm:flex-none"
            >
              {comboCopied ? '✓ Copiado!' : 'Copiar combinação'}
            </button>
            <button
              type="button"
              onClick={() => setCombo('')}
              disabled={!combo}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 font-semibold text-[var(--fg)] transition-colors hover:border-[var(--color-accent)] disabled:opacity-50"
            >
              Limpar
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setCategory('todas')} className={chipClass(category === 'todas')}>
          Todos ({TOTAL_SIMBOLOS})
        </button>
        {SIMBOLO_CATEGORIES.map(c => (
          <button key={c.id} type="button" onClick={() => setCategory(c.id)} className={chipClass(category === c.id)}>
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      {visible.map(c => (
        <section key={c.id}>
          <h2 className="mb-3 text-xl font-bold text-[var(--fg)]">
            {c.icon} {c.label} <span className="text-sm font-medium text-[var(--fg-faint)]">({c.symbols.length})</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {c.symbols.map((symbol, i) => {
              const key = `${c.id}-${i}`;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => copySymbol(symbol, key)}
                  onDblClick={() => addToCombo(symbol, key)}
                  className={`inline-flex min-h-[44px] min-w-[52px] items-center justify-center rounded-xl border px-3 py-2 text-xl transition-all ${
                    copiedKey === key
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                      : 'border-[var(--border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--color-accent)]'
                  }`}
                  title={`Copiar ${symbol}`}
                  aria-label={`Copiar símbolo ${symbol}`}
                >
                  {copiedKey === key ? '✓' : symbol}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
