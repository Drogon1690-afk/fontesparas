'use client';

import { useState } from 'react';

const STYLES = [
  { value: 'cute', label: '🌸 Fofo' },
  { value: 'funny', label: '😂 Engraçado' },
  { value: 'aesthetic', label: '✨ Estético' },
  { value: 'gaming', label: '🎮 Gamer' },
  { value: 'romantic', label: '❤️ Romântico' },
  { value: 'short', label: '⚡ Curto' },
  { value: 'cool', label: '🔥 Estiloso' },
  { value: 'nerd', label: '🤓 Nerd' },
  { value: 'zoeira', label: '😜 Zoeira' },
  { value: 'forte', label: '💪 Forte' },
  { value: 'casal', label: '💑 Casal' },
  { value: 'fitness', label: '🏋️ Fitness' },
  { value: 'diva', label: '💅 Diva' },
  { value: 'mano', label: '🧢 Mano' },
  { value: 'otaku', label: '🌸 Otaku' },
  { value: 'surfista', label: '🏄 Surfista' },
  { value: 'dark', label: '🖤 Dark' },
  { value: 'vip', label: '👑 VIP' },
];

export function NicknameGenerator() {
  const [input, setInput] = useState('');
  const [style, setStyle] = useState('cute');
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
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && generate()}
              placeholder="Ex: Maria, João, Gamer..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[var(--fg)] outline-none focus:border-[var(--color-accent)] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--fg)] mb-2">Estilo</label>
            <div className="flex flex-wrap gap-2">
              {STYLES.map(s => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setStyle(s.value)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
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

          <button
            onClick={generate}
            disabled={loading || !input.trim()}
            className="w-full rounded-xl bg-[var(--color-accent)] py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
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
                  className="shrink-0 rounded-lg bg-[var(--color-accent)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--color-accent)] transition-all hover:bg-[var(--color-accent)] hover:text-white"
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
