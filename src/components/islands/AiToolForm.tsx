// Ported from source src/components/tools/AiToolForm.tsx (React -> Preact).
// Behaviour, fetch payload ({ input, tone } POST JSON to `endpoint`) and
// response handling are identical to the source. Mobile standards applied
// (Wave 1.5e): submit min-height 44px, tone chips and copy buttons
// min-height 40px, textarea text-base (16px on mobile, no iOS zoom).
import { useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';

interface ToneOption {
  value: string;
  label: string;
  emoji: string;
  group?: string;
}

interface AiToolFormProps {
  endpoint: string;
  inputLabel: string;
  inputPlaceholder: string;
  tones: ToneOption[];
  outputLabel: string;
  submitLabel: string;
  extraFields?: ComponentChildren;
}

export function AiToolForm({
  endpoint,
  inputLabel,
  inputPlaceholder,
  tones,
  outputLabel,
  submitLabel,
  extraFields,
}: AiToolFormProps) {
  const [input, setInput] = useState('');
  const [tone, setTone] = useState(tones[0]?.value ?? '');
  const [showAllTones, setShowAllTones] = useState(false);

  // Group tones by their `group` label, preserving first-seen order.
  const toneGroups = tones.reduce<{ name: string; items: ToneOption[] }[]>((acc, t) => {
    const name = t.group ?? '';
    let g = acc.find(x => x.name === name);
    if (!g) {
      g = { name, items: [] };
      acc.push(g);
    }
    g.items.push(t);
    return acc;
  }, []);
  const hasGroups = toneGroups.length > 1;
  const hiddenCount = hasGroups ? tones.length - toneGroups[0].items.length : 0;
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError('');
    setResults([]);

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: input.trim(), tone }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? 'Erro ao gerar. Tente novamente.');
      }

      const data = await res.json();
      setResults(data.results ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro inesperado.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
        <div className="mb-4">
          <label className="mb-1.5 block text-sm font-medium text-[var(--fg)]">{inputLabel}</label>
          <textarea
            value={input}
            onInput={e => setInput((e.target as HTMLTextAreaElement).value)}
            placeholder={inputPlaceholder}
            rows={3}
            maxLength={300}
            className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--fg)] placeholder-[var(--fg-faint)] outline-none focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20"
          />
        </div>

        {extraFields}

        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-[var(--fg)]">Tom / Estilo</label>
          <div className="flex flex-col gap-3">
            {toneGroups.map((g, gi) => {
              if (hasGroups && gi > 0 && !showAllTones) return null;
              return (
                <div key={g.name || gi}>
                  {hasGroups && g.name && (
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--fg-faint)]">
                      {g.name}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {g.items.map(t => (
                      <button
                        key={t.value}
                        type="button"
                        onClick={() => setTone(t.value)}
                        className={`inline-flex min-h-[40px] items-center rounded-full px-3 py-2.5 text-sm font-medium transition-all ${
                          tone === t.value
                            ? 'bg-[var(--color-accent)] text-white shadow-sm'
                            : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--color-accent)]'
                        }`}
                      >
                        {t.emoji} {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          {hasGroups && !showAllTones && (
            <button
              type="button"
              onClick={() => setShowAllTones(true)}
              className="mt-3 inline-flex min-h-[40px] items-center text-sm font-medium text-[var(--color-accent)] hover:underline"
            >
              + Mais estilos ({hiddenCount})
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="min-h-[44px] w-full rounded-xl bg-[var(--color-accent)] py-3 font-semibold text-white transition-all hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Gerando com IA...
            </span>
          ) : (
            `🤖 ${submitLabel}`
          )}
        </button>
      </form>

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--fg-faint)]">
            {outputLabel} ({results.length})
          </h3>
          <div className="flex flex-col gap-3">
            {results.map((result, idx) => (
              <div
                key={idx}
                className={`group rounded-xl border p-4 transition-all ${
                  copiedIdx === idx
                    ? 'border-green-400 bg-green-50 dark:bg-green-900/20'
                    : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--color-accent)]/40'
                }`}
              >
                <p className="mb-3 whitespace-pre-line text-[var(--fg)] leading-relaxed">{result}</p>
                <button
                  onClick={() => handleCopy(result, idx)}
                  className={`inline-flex min-h-[40px] items-center rounded-lg px-4 py-2.5 text-xs font-semibold transition-all ${
                    copiedIdx === idx
                      ? 'bg-green-500 text-white'
                      : 'bg-[var(--bg)] text-[var(--fg-muted)] border border-[var(--border)] hover:bg-[var(--color-accent)] hover:text-white hover:border-transparent'
                  }`}
                >
                  {copiedIdx === idx ? '✓ Copiado!' : 'Copiar'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
