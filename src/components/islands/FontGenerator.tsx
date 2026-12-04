
import { useState, useMemo, useCallback, useRef, useEffect } from 'preact/hooks';
import { getAllStyles, getCategories, type FontStyle } from '../../lib/font-engine';
import { legibilityFor, type LegibilityLevel } from '../../lib/legibility';

interface StyleResult {
  style: FontStyle;
  result: string;
}

type FilterMode = 'all' | 'trending' | string;

const PAGE_SIZE = 60;

export function FontGenerator() {
  const [inputText, setInputText] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [allCopied, setAllCopied] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const categories = useMemo(() => getCategories(), []);

  const allResults = useMemo((): StyleResult[] => {
    if (!inputText.trim()) return [];
    return getAllStyles(inputText);
  }, [inputText]);

  const filteredResults = useMemo((): StyleResult[] => {
    let results = allResults;

    if (filter === 'trending') {
      results = results.filter(r => r.style.trending);
    } else if (filter !== 'all') {
      results = results.filter(r => r.style.category === filter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        r =>
          r.style.name.toLowerCase().includes(q) ||
          r.style.category.toLowerCase().includes(q) ||
          r.result.toLowerCase().includes(q),
      );
    }

    return results;
  }, [allResults, filter, searchQuery]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filter, searchQuery, inputText]);

  const visibleResults = useMemo(
    () => filteredResults.slice(0, visibleCount),
    [filteredResults, visibleCount],
  );

  const handleCopy = useCallback(async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // fallback
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  }, []);

  const handleCopyAll = useCallback(async () => {
    const allText = filteredResults.map(r => r.result).join('\n');
    try {
      await navigator.clipboard.writeText(allText);
      setAllCopied(true);
      setTimeout(() => setAllCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }, [filteredResults]);

  const placeholder = 'Digite seu texto aqui...';

  return (
    <div className="w-full">
      {/* Input Area */}
      <div className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
        <label htmlFor="font-input" className="mb-2 block text-sm font-medium text-[var(--fg-muted)]">
          Digite seu texto para transformar
        </label>
        <textarea
          id="font-input"
          ref={textareaRef}
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          placeholder={placeholder}
          rows={3}
          maxLength={200}
          className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-lg text-[var(--fg)] placeholder-[var(--fg-faint)] outline-none transition-all focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/20"
        />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-[var(--fg-faint)]">
            {inputText.length}/200 caracteres
          </span>
          {inputText && (
            <button
              onClick={() => setInputText('')}
              className="px-2 py-2 text-xs text-[var(--fg-faint)] hover:text-[var(--color-accent)] transition-colors"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {/* Controls */}
      {inputText.trim() && (
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <svg
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--fg-faint)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Buscar estilo..."
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] py-2 pl-9 pr-3 text-base sm:text-sm text-[var(--fg)] outline-none focus:border-[var(--color-accent)]"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-[var(--fg-faint)]">
              {filteredResults.length} estilos
            </span>
            {filteredResults.length > 0 && (
              <button
                onClick={handleCopyAll}
                className={`rounded-lg px-3 py-2.5 min-h-[40px] text-xs font-medium transition-all ${
                  allCopied
                    ? 'bg-green-500 text-white'
                    : 'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]'
                }`}
              >
                {allCopied ? '✓ Copiado!' : 'Copiar Todos'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Filter tabs */}
      {inputText.trim() && (
        <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
          <FilterTab label="Todos" value="all" active={filter === 'all'} onClick={setFilter} />
          <FilterTab label="🔥 Trending" value="trending" active={filter === 'trending'} onClick={setFilter} />
          {categories.map(cat => (
            <FilterTab key={cat} label={cat} value={cat} active={filter === cat} onClick={setFilter} />
          ))}
        </div>
      )}

      {/* Legibility legend (Wave 1.5: accessibility badges) */}
      {inputText.trim() && (
        <p className="mb-5 text-xs text-[var(--fg-faint)]">
          Selo de legibilidade em cada estilo:{' '}
          <span className="font-semibold text-green-600 dark:text-green-400">Alta</span> lê bem em
          qualquer tela ·{' '}
          <span className="font-semibold text-amber-600 dark:text-amber-400">Moderada</span> pede
          textos curtos ·{' '}
          <span className="font-semibold text-red-600 dark:text-red-400">Baixa</span> é decorativa,
          use só como destaque.
        </p>
      )}

      {/* Results Grid */}
      {!inputText.trim() && (
        <div className="rounded-2xl border-2 border-dashed border-[var(--border)] p-6 sm:p-12 text-center">
          <div className="mb-2 sm:mb-3 text-4xl sm:text-5xl">✍️</div>
          {/* Empty-state prompt, not a section heading: a <p> keeps the
              homepage outline clean (H1 -> H2) instead of skipping H1 -> H3. */}
          <p className="mb-2 text-lg font-semibold text-[var(--fg)]">
            Digite algo para ver as fontes
          </p>
          <p className="text-sm text-[var(--fg-faint)]">
            Mais de 900 estilos únicos aparecerão aqui instantaneamente
          </p>
          <div className="mt-4 sm:mt-6 flex flex-wrap justify-center gap-2 text-xs">
            {['𝓢𝓮𝓾 𝓝𝓸𝓶𝓮', '★ Seu Nome ★', '꧁ 𝕊𝕖𝕦 𝕹𝕠𝕞𝕖 ꧂', '🔥𝐍𝐎𝐌𝐄🔥'].map(ex => (
              <button
                key={ex}
                onClick={() => setInputText(ex.replace(/[^\x00-\x7F]/g, '').trim() || 'Seu Nome')}
                className="rounded-full border border-[var(--fg-faint)] px-3 py-2 text-[var(--fg-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      )}

      {inputText.trim() && filteredResults.length === 0 && (
        <div className="rounded-xl border border-[var(--border)] p-8 text-center text-[var(--fg-muted)]">
          Nenhum estilo encontrado para &quot;{searchQuery}&quot;
        </div>
      )}

      {visibleResults.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleResults.map(({ style, result }) => (
              <StyleCard
                key={style.id}
                style={style}
                result={result}
                isCopied={copiedId === style.id}
                onCopy={() => handleCopy(result, style.id)}
              />
            ))}
          </div>

          {visibleCount < filteredResults.length && (
            <div className="mt-6 flex flex-col items-center gap-2">
              <p className="text-xs text-[var(--fg-faint)]">
                Mostrando {visibleResults.length} de {filteredResults.length} estilos
              </p>
              <button
                onClick={() => setVisibleCount(c => c + PAGE_SIZE)}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-6 py-2.5 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                Carregar Mais Estilos ↓
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function FilterTab({
  label,
  value,
  active,
  onClick,
}: {
  label: string;
  value: string;
  active: boolean;
  onClick: (v: string) => void;
}) {
  return (
    <button
      onClick={() => onClick(value)}
      className={`shrink-0 rounded-full px-3 py-2.5 min-h-[40px] text-xs font-medium transition-all whitespace-nowrap ${
        active
          ? 'bg-[var(--color-accent)] text-white shadow-sm'
          : 'border border-[var(--border)] bg-[var(--card)] text-[var(--fg-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]'
      }`}
    >
      {label}
    </button>
  );
}

const LEGIBILITY_BADGE_CLASSES: Record<LegibilityLevel, string> = {
  Alta: 'bg-green-500/10 text-green-600 dark:text-green-400',
  Moderada: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Baixa: 'bg-red-500/10 text-red-600 dark:text-red-400',
};

function StyleCard({
  style,
  result,
  isCopied,
  onCopy,
}: {
  style: FontStyle;
  result: string;
  isCopied: boolean;
  onCopy: () => void;
}) {
  const legibility = legibilityFor(style);
  return (
    <div
      className={`group relative flex flex-col gap-2 rounded-xl border p-3 transition-all hover:shadow-md ${
        isCopied
          ? 'border-green-400 bg-green-50 dark:bg-green-900/20'
          : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--color-accent)]/40'
      }`}
    >
      {style.trending && (
        <span className="absolute -top-1.5 -right-1.5 rounded-full bg-[var(--color-accent)] px-1.5 py-0.5 text-[10px] font-bold text-white">
          🔥
        </span>
      )}

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--fg-faint)]">
            {style.category}
          </span>
          <span
            title={legibility.hint}
            aria-label={`Legibilidade ${legibility.level}`}
            className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${LEGIBILITY_BADGE_CLASSES[legibility.level]}`}
          >
            Legibilidade {legibility.level}
          </span>
        </div>
        <span className="text-xs text-[var(--fg-faint)] opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
          {style.name}
        </span>
      </div>

      <div className="min-h-[2.5rem] flex-1 break-all text-base leading-snug text-[var(--fg)] select-all">
        {result}
      </div>

      <button
        onClick={onCopy}
        className={`mt-1 w-full rounded-lg py-3 min-h-[44px] text-sm font-semibold transition-all ${
          isCopied
            ? 'bg-green-500 text-white'
            : 'bg-[var(--bg)] text-[var(--fg-muted)] hover:bg-[var(--color-accent)] hover:text-white border border-[var(--border)] hover:border-transparent'
        }`}
      >
        {isCopied ? '✓ Copiado!' : 'Copiar'}
      </button>
    </div>
  );
}
