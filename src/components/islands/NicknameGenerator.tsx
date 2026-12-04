// Ported from source src/components/tools/NicknameGenerator.tsx
// (React -> Preact). Behaviour and the POST to /api/gerar-apelido with
// { input, style } are identical to the source. Mobile standards applied
// (Wave 1.5e): submit min-height 44px, style chips and copy buttons
// min-height 40px, input text-base (16px on mobile, no iOS zoom).
import { useState } from 'preact/hooks';

const STYLES = [
  { value: 'cute', label: '🌸 Fofo', group: 'Populares' },
  { value: 'funny', label: '😂 Engraçado', group: 'Populares' },
  { value: 'aesthetic', label: '✨ Estético', group: 'Populares' },
  { value: 'cool', label: '🔥 Estiloso', group: 'Populares' },
  { value: 'short', label: '⚡ Curto', group: 'Populares' },
  { value: 'zoeira', label: '😜 Zoeira', group: 'Populares' },
  { value: 'romantic', label: '❤️ Romântico', group: 'Personalidade' },
  { value: 'casal', label: '💑 Casal', group: 'Personalidade' },
  { value: 'diva', label: '💅 Diva', group: 'Personalidade' },
  { value: 'mano', label: '🧢 Mano', group: 'Personalidade' },
  { value: 'nerd', label: '🤓 Nerd', group: 'Personalidade' },
  { value: 'forte', label: '💪 Forte', group: 'Personalidade' },
  { value: 'gaming', label: '🎮 Gamer', group: 'Nicho & Estilo' },
  { value: 'fitness', label: '🏋️ Fitness', group: 'Nicho & Estilo' },
  { value: 'otaku', label: '🌸 Otaku', group: 'Nicho & Estilo' },
  { value: 'surfista', label: '🏄 Surfista', group: 'Nicho & Estilo' },
  { value: 'dark', label: '🖤 Dark', group: 'Nicho & Estilo' },
  { value: 'vip', label: '👑 VIP', group: 'Nicho & Estilo' },
];

export function NicknameGenerator() {
  const [input, setInput] = useState('');
  const [style, setStyle] = useState('cute');
  const [showAllStyles, setShowAllStyles] = useState(false);

  const styleGroups = STYLES.reduce<{ name: string; items: typeof STYLES }[]>((acc, s) => {
    let g = acc.find(x => x.name === s.group);
    if (!g) {
      g = { name: s.group, items: [] };
      acc.push(g);
    }
    g.items.push(s);
    return acc;
  }, []);
  const hiddenStyleCount = STYLES.length - styleGroups[0].items.length;
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  async function generate() {
    if (!input.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/gerar-apelido', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: input.trim(), style }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResults(data.results ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao gerar apelidos.');
    } finally {
      setLoading(false);
    }
  }

  function copy(text: string, idx: number) {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">
              Nome ou palavra-chave
            </label>
            <input
              type="text"
              value={input}
              onInput={e => setInput((e.target as HTMLInputElement).value)}
              onKeyDown={e => e.key === 'Enter' && generate()}
              placeholder="Ex: Maria, João, Gamer..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--fg)] outline-none focus:border-[var(--color-accent)] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--fg)] mb-2">Estilo</label>
            <div className="flex flex-col gap-3">
              {styleGroups.map((g, gi) => {
                if (gi > 0 && !showAllStyles) return null;
                return (
                  <div key={g.name}>
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--fg-faint)]">
                      {g.name}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map(s => (
                        <button
                          key={s.value}
                          type="button"
                          onClick={() => setStyle(s.value)}
                          className={`inline-flex min-h-[40px] items-center rounded-full px-4 py-2.5 text-sm font-medium transition-all ${
                            style === s.value
                              ? 'bg-[var(--color-accent)] text-white shadow-sm'
                              : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--color-accent)] hover:text-[var(--fg)]'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            {!showAllStyles && (
              <button
                type="button"
                onClick={() => setShowAllStyles(true)}
                className="mt-3 inline-flex min-h-[40px] items-center text-sm font-medium text-[var(--color-accent)] hover:underline"
              >
                + Mais estilos ({hiddenStyleCount})
              </button>
            )}
          </div>

          <button
            onClick={generate}
            disabled={loading || !input.trim()}
            className="min-h-[44px] w-full rounded-xl bg-[var(--color-accent)] py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? '✨ Gerando apelidos...' : '😄 Gerar Apelidos'}
          </button>
        </div>
      </div>

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </p>
      )}

      {results.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-[var(--fg)]">
            {results.length} apelidos gerados ✨
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {results.map((nickname, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3"
              >
                <span className="text-[var(--fg)] font-medium">{nickname}</span>
                <button
                  onClick={() => copy(nickname, i)}
                  className="inline-flex min-h-[40px] shrink-0 items-center rounded-lg bg-[var(--color-accent)]/10 px-3 py-2.5 text-xs font-semibold text-[var(--color-accent)] transition-all hover:bg-[var(--color-accent)] hover:text-white"
                >
                  {copiedIdx === i ? '✓ Copiado!' : 'Copiar'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
