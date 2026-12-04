// Ported from source src/components/tools/HashtagGenerator.tsx
// (React -> Preact). Fully client-side, same mechanism as the source:
// generateFromKeyword + generateHashtags from lib/hashtag-data (already
// ported in Wave 1, byte-identical to the source). Mobile standards
// applied (Wave 1.5e): submit min-height 44px, niche chips and the
// "Copiar Todas" button min-height 40px, input text-base (16px mobile).
import { useState } from 'preact/hooks';
import { hashtagNiches, generateHashtags, generateFromKeyword } from '../../lib/hashtag-data';

export function HashtagGenerator() {
  const [keyword, setKeyword] = useState('');
  const [selectedNiches, setSelectedNiches] = useState<string[]>(['geral']);
  const [results, setResults] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  function toggleNiche(id: string) {
    setSelectedNiches(prev => (prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id]));
  }

  function generate() {
    const fromKeyword = keyword.trim() ? generateFromKeyword(keyword, 20) : [];
    const fromNiches = generateHashtags(selectedNiches.length ? selectedNiches : ['geral'], 30);
    const combined = Array.from(new Set([...fromKeyword, ...fromNiches])).slice(0, 30);
    setResults(combined);
  }

  function copyAll() {
    if (!results.length) return;
    const text = results.map(t => `#${t}`).join(' ');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--fg)] mb-1.5">
              Palavra-chave (opcional)
            </label>
            <input
              type="text"
              value={keyword}
              onInput={e => setKeyword((e.target as HTMLInputElement).value)}
              onKeyDown={e => e.key === 'Enter' && generate()}
              placeholder="Ex: fotografia, cachorro, viagem..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--fg)] outline-none focus:border-[var(--color-accent)] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--fg)] mb-2">Escolha o nicho</label>
            <div className="flex flex-wrap gap-2">
              {hashtagNiches.map(niche => (
                <button
                  key={niche.id}
                  type="button"
                  onClick={() => toggleNiche(niche.id)}
                  className={`inline-flex min-h-[40px] items-center rounded-full px-3 py-2.5 text-sm font-medium transition-all ${
                    selectedNiches.includes(niche.id)
                      ? 'bg-[var(--color-accent)] text-white shadow-sm'
                      : 'border border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:border-[var(--color-accent)] hover:text-[var(--fg)]'
                  }`}
                >
                  {niche.icon} {niche.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generate}
            className="min-h-[44px] w-full rounded-xl bg-[var(--color-accent)] py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            🏷️ Gerar Hashtags
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[var(--fg)]">
              {results.length} hashtags geradas
            </h2>
            <button
              onClick={copyAll}
              className="inline-flex min-h-[40px] items-center rounded-lg bg-[var(--color-accent)]/10 px-3 py-2.5 text-xs font-semibold text-[var(--color-accent)] transition-all hover:bg-[var(--color-accent)] hover:text-white"
            >
              {copied ? '✓ Copiado!' : 'Copiar Todas'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
            {results.map(tag => (
              <span
                key={tag}
                className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-sm text-[var(--fg)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
