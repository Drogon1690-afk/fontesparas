// Biblioteca de frases para bio do Instagram (Wave S): filtro por
// categoria + botão de copiar em cada frase. Dados em lib/frases-data.
// Mobile standards (Wave 1.5e): chips min-height 40px, botões de copiar
// min-height 40px, busca com 16px no mobile (sem zoom do iOS).
import { useState } from 'preact/hooks';
import { FRASE_CATEGORIES, TOTAL_FRASES } from '../../lib/frases-data';

export function FrasesLibrary() {
  const [category, setCategory] = useState('todas');
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const visible = FRASE_CATEGORIES
    .filter(c => category === 'todas' || c.id === category)
    .map(c => ({ ...c, frases: q ? c.frases.filter(f => f.toLowerCase().includes(q)) : c.frases }))
    .filter(c => c.frases.length > 0);
  const visibleCount = visible.reduce((sum, c) => sum + c.frases.length, 0);

  function copy(text: string, key: string) {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  const chipClass = (active: boolean) =>
    `inline-flex min-h-[40px] items-center rounded-full px-4 py-2.5 text-sm font-medium transition-all ${
      active
        ? 'bg-[var(--color-accent)] text-white shadow-sm'
        : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--color-accent)] hover:text-[var(--fg)]'
    }`;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setCategory('todas')} className={chipClass(category === 'todas')}>
            Todas ({TOTAL_FRASES})
          </button>
          {FRASE_CATEGORIES.map(c => (
            <button key={c.id} type="button" onClick={() => setCategory(c.id)} className={chipClass(category === c.id)}>
              {c.icon} {c.label}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={query}
          onInput={e => setQuery((e.target as HTMLInputElement).value)}
          placeholder="Busque uma palavra: amor, café, fé, sonho..."
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-base text-[var(--fg)] outline-none focus:border-[var(--color-accent)] transition-colors"
          aria-label="Buscar frase"
        />
        <p className="text-sm text-[var(--fg-faint)]">
          {visibleCount} {visibleCount === 1 ? 'frase encontrada' : 'frases encontradas'}. Toque em Copiar e cole direto na sua bio.
        </p>
      </div>

      {visible.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[var(--border)] p-6 text-center sm:p-12">
          <div className="mb-2 text-4xl sm:mb-3 sm:text-5xl">🔍</div>
          <p className="font-semibold text-[var(--fg)]">Nenhuma frase com essa palavra</p>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">Tente outra palavra ou escolha uma categoria acima.</p>
        </div>
      )}

      {visible.map(c => (
        <section key={c.id}>
          <h2 className="mb-3 text-xl font-bold text-[var(--fg)]">
            {c.icon} {c.heading} <span className="text-sm font-medium text-[var(--fg-faint)]">({c.frases.length})</span>
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {c.frases.map((frase, i) => {
              const key = `${c.id}-${i}`;
              return (
                <div key={key} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3">
                  <span className="text-[var(--fg)]">{frase}</span>
                  <button
                    type="button"
                    onClick={() => copy(frase, key)}
                    className="inline-flex min-h-[40px] shrink-0 items-center rounded-lg bg-[var(--color-accent)]/10 px-3 py-2.5 text-xs font-semibold text-[var(--color-accent)] transition-all hover:bg-[var(--color-accent)] hover:text-white"
                  >
                    {copiedKey === key ? '✓ Copiado!' : 'Copiar'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
