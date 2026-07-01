'use client';

import { useMemo, useState } from 'react';
import { emojiCategories, emojiCombos } from '@/lib/emoji-data';

export function EmojiPicker() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(emojiCategories[0].id);
  const [copied, setCopied] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  function copy(emoji: string) {
    navigator.clipboard.writeText(emoji);
    setCopied(emoji);
    setTimeout(() => setCopied(null), 1200);
  }

  function toggleSelect(emoji: string) {
    setSelected(prev => (prev.includes(emoji) ? prev.filter(e => e !== emoji) : [...prev, emoji]));
  }

  function copySelected() {
    navigator.clipboard.writeText(selected.join(''));
    setCopied('__selection__');
    setTimeout(() => setCopied(null), 1500);
  }

  const filtered = useMemo(() => {
    if (!search.trim()) {
      return emojiCategories.find(c => c.id === activeCategory)?.emojis ?? [];
    }
    const q = search.toLowerCase();
    const matches = emojiCategories.filter(c => c.label.toLowerCase().includes(q));
    const source = matches.length > 0 ? matches : emojiCategories;
    return source.flatMap(c => c.emojis).slice(0, 200);
  }, [search, activeCategory]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar categoria: carinhas, corações, animais..."
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[var(--fg)] outline-none focus:border-[var(--color-accent)] transition-colors"
        />

        {!search.trim() && (
          <div className="mt-4 flex flex-wrap gap-2">
            {emojiCategories.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[var(--color-accent)] text-white shadow-sm'
                    : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--color-accent)] hover:text-[var(--fg)]'
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-5 grid grid-cols-8 gap-2 sm:grid-cols-10 md:grid-cols-12">
          {filtered.map((emoji, i) => (
            <button
              key={`${emoji}-${i}`}
              type="button"
              onClick={() => copy(emoji)}
              onDoubleClick={() => toggleSelect(emoji)}
              title="Clique para copiar · duplo clique para selecionar"
              className={`flex aspect-square items-center justify-center rounded-lg border text-xl transition-all hover:scale-110 hover:border-[var(--color-accent)] ${
                selected.includes(emoji)
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10'
                  : 'border-[var(--border)] bg-[var(--bg)]'
              } ${copied === emoji ? 'ring-2 ring-[var(--color-accent)]' : ''}`}
            >
              {emoji}
            </button>
          ))}
        </div>

        {copied && copied !== '__selection__' && (
          <p className="mt-3 text-center text-sm text-[var(--color-accent)]">✓ {copied} copiado!</p>
        )}
      </div>

      {selected.length > 0 && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--color-accent)] bg-[var(--color-accent)]/10 px-4 py-3">
          <span className="text-lg text-[var(--fg)]">{selected.join(' ')}</span>
          <div className="flex shrink-0 gap-2">
            <button
              onClick={copySelected}
              className="rounded-lg bg-[var(--color-accent)] px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              {copied === '__selection__' ? '✓ Copiado!' : 'Copiar seleção'}
            </button>
            <button
              onClick={() => setSelected([])}
              className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--fg-muted)] hover:text-[var(--fg)]"
            >
              Limpar
            </button>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-[var(--fg)]">✨ Combos Prontos</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {emojiCombos.map(combo => (
            <button
              key={combo.name}
              type="button"
              onClick={() => copy(combo.emojis)}
              className="flex flex-col items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 text-center transition-colors hover:border-[var(--color-accent)]"
            >
              <span className="text-xl">{combo.emojis}</span>
              <span className="text-xs text-[var(--fg-faint)]">{combo.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
