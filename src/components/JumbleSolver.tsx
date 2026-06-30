'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { rankMatches, type SortMode } from '@/lib/jumble/best-play';
import { loadDictionary } from '@/lib/jumble/dictionary';
import { solveJumble } from '@/lib/jumble/solver';
import type { DictionaryId, JumbleMatch, JumbleResult } from '@/lib/jumble/types';
import { cn } from '@/lib/utils';
import { usePro } from './ProProvider';

const DICTIONARY_LABELS: Record<DictionaryId, string> = {
  enable: 'ENABLE — General English',
  nwl: 'NWL — US / Canada Scrabble',
  csw: 'CSW — UK / International Scrabble',
};

const EXAMPLE_INPUTS = ['elvi', 'listen', 'silent', 'a?ple', 'scrabble'];

interface GroupedMatches {
  length: number;
  matches: JumbleMatch[];
}

function groupByLength(matches: JumbleMatch[]): GroupedMatches[] {
  const map = new Map<number, JumbleMatch[]>();
  for (const match of matches) {
    const bucket = map.get(match.word.length);
    if (bucket) bucket.push(match);
    else map.set(match.word.length, [match]);
  }

  return [...map.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([length, items]) => ({ length, matches: items }));
}

function copyText(text: string) {
  void navigator.clipboard.writeText(text);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function badgeLabel(badge: any): string {
  if (badge === 'bingo') return 'BINGO';
  if (badge === 'top-score') return 'Top';
  return 'Long';
}

function ResultGroup({
  title,
  groups,
  defaultOpen = true,
  sortMode,
  isPro,
}: {
  title: string;
  groups: GroupedMatches[];
  defaultOpen?: boolean;
  sortMode: SortMode;
  isPro: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  if (groups.length === 0) return null;

  const total = groups.reduce((sum, group) => sum + group.matches.length, 0);

  return (
    <section className="rounded-md border border-[var(--border)] bg-[var(--card)]">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-medium text-[var(--fg)]">
          {title}{' '}
          <span className="text-[var(--fg-faint)]">({total})</span>
        </span>
        <span className="text-sm text-[var(--fg-muted)]">{open ? 'Hide' : 'Show'}</span>
      </button>

      {open && (
        <div className="border-t border-[var(--border)] px-4 py-4">
          {groups.map((group) => (
            <div key={group.length} className="mb-5 last:mb-0">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--fg-muted)]">
                  {group.length}-letter words ({group.matches.length})
                </h3>
                <button
                  type="button"
                  className="text-xs text-accent hover:text-accent-hover"
                  onClick={() => copyText(group.matches.map((m) => m.word).join(', '))}
                >
                  Copy all
                </button>
              </div>
              <ul className="flex flex-wrap gap-2">
                {rankMatches(group.matches, sortMode).map((match) => (
                  <li key={match.word}>
                    <button
                      type="button"
                      className="group inline-flex items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-sm transition-colors hover:border-accent hover:text-accent"
                      onClick={() => copyText(match.word)}
                      title={`Copy "${match.word}" (${match.score} pts)`}
                    >
                      <span className="font-medium">{match.word}</span>
                      <span className="text-xs text-[var(--fg-faint)] group-hover:text-accent">
                        {match.score}
                      </span>
                      {isPro && sortMode === 'smart' && match.badges.includes('bingo') && (
                        <span className="text-[0.6rem] font-bold text-accent">BINGO</span>
                      )}
                      {isPro && sortMode === 'smart' && match.badges.includes('top-score') && !match.badges.includes('bingo') && (
                        <span className="text-[0.6rem] font-semibold text-accent">{badgeLabel('top-score')}</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function JumbleSolver() {
  const { isPro } = usePro();
  const [letters, setLetters] = useState('');
  const [dictionary, setDictionary] = useState<DictionaryId>('enable');
  const [sortMode, setSortMode] = useState<SortMode>('score');
  const [mustInclude, setMustInclude] = useState('');
  const [startsWith, setStartsWith] = useState('');
  const [endsWith, setEndsWith] = useState('');
  const [minLength, setMinLength] = useState(2);
  const [showOptions, setShowOptions] = useState(false);
  const [loadingDict, setLoadingDict] = useState(true);
  const [dictError, setDictError] = useState<string | null>(null);
  const [dictWordCount, setDictWordCount] = useState(0);
  const [result, setResult] = useState<JumbleResult | null>(null);
  const [copied, setCopied] = useState(false);

  const slotCount = useMemo(() => {
    let count = 0;
    for (const char of letters.toLowerCase()) {
      if (char === '?' || char === ' ' || (char >= 'a' && char <= 'z')) count += 1;
    }
    return count;
  }, [letters]);

  const runSolve = useCallback(async () => {
    setCopied(false);
    try {
      const index = await loadDictionary(dictionary);
      setDictWordCount(index.totalWords);
      setLoadingDict(false);
      setDictError(null);

      const solved = solveJumble(letters, index, {
        dictionary,
        filters: { mustInclude, startsWith, endsWith, minLength },
      });
      setResult(solved);
    } catch {
      setDictError('Could not load the word dictionary. Please refresh and try again.');
      setLoadingDict(false);
    }
  }, [letters, dictionary, mustInclude, startsWith, endsWith, minLength]);

  useEffect(() => {
    void loadDictionary(dictionary)
      .then((index) => {
        setDictWordCount(index.totalWords);
        setLoadingDict(false);
      })
      .catch(() => {
        setDictError('Could not load the word dictionary.');
        setLoadingDict(false);
      });
  }, [dictionary]);

  useEffect(() => {
    if (slotCount === 0) {
      setResult(null);
      return;
    }

    const timer = window.setTimeout(() => {
      void runSolve();
    }, 300);

    return () => window.clearTimeout(timer);
  }, [slotCount, runSolve]);

  const effectiveSort = isPro ? sortMode : sortMode === 'smart' ? 'score' : sortMode;

  const exactGroups = useMemo(
    () => (result ? groupByLength(result.exact) : []),
    [result],
  );
  const shorterGroups = useMemo(
    () => (result ? groupByLength(result.shorter) : []),
    [result],
  );
  const totalMatches = (result?.exact.length ?? 0) + (result?.shorter.length ?? 0);

  const copyAllResults = () => {
    if (!result) return;
    const words = [...result.exact, ...result.shorter].map((m) => m.word);
    copyText(words.join('\n'));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <form
        className="rounded-md border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--shadow-soft)] sm:p-6"
        onSubmit={(event) => {
          event.preventDefault();
          void runSolve();
        }}
      >
        <label htmlFor="jumble-letters" className="block text-sm font-medium text-[var(--fg)]">
          Scrambled letters
        </label>
        <p className="mt-1 text-sm text-[var(--fg-muted)]">
          Up to 15 letters. Use <kbd className="rounded-sm border border-[var(--border)] px-1">?</kbd>{' '}
          or space for a blank tile.
        </p>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            id="jumble-letters"
            type="text"
            value={letters}
            onChange={(event) => setLetters(event.target.value)}
            placeholder="e.g. elvi or a?ple"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={20}
            className="w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-4 py-3 font-mono text-lg tracking-widest text-[var(--fg)] uppercase placeholder:normal-case placeholder:tracking-normal placeholder:text-[var(--fg-faint)] focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-sm bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-50"
            disabled={slotCount === 0 || loadingDict}
          >
            Solve
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--fg-muted)]">
          <span>
            Letters used:{' '}
            <strong className="text-[var(--fg)]">
              {slotCount}/15
            </strong>
          </span>
          {dictWordCount > 0 && (
            <span>
              Dictionary:{' '}
              <strong className="text-[var(--fg)]">{dictWordCount.toLocaleString()}</strong> words
            </span>
          )}
          <Link
            href="/tools/jumble-solver/today"
            className="text-accent hover:text-accent-hover"
          >
            Today&apos;s Jumble →
          </Link>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_INPUTS.map((example) => (
              <button
                key={example}
                type="button"
                className="rounded-sm border border-[var(--border)] px-2 py-0.5 text-xs hover:border-accent hover:text-accent"
                onClick={() => setLetters(example)}
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 border-t border-[var(--border)] pt-5">
          <button
            type="button"
            className="text-sm font-medium text-accent hover:text-accent-hover"
            onClick={() => setShowOptions(!showOptions)}
            aria-expanded={showOptions}
          >
            {showOptions ? 'Hide options' : 'Show options'}
          </button>

          {showOptions && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="dictionary" className="block text-sm font-medium">
                  Dictionary
                </label>
                <select
                  id="dictionary"
                  value={dictionary}
                  onChange={(event) => {
                    const next = event.target.value as DictionaryId;
                    if (!isPro && next !== 'enable') return;
                    setDictionary(next);
                  }}
                  className="mt-1 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                >
                  {(Object.keys(DICTIONARY_LABELS) as DictionaryId[]).map((id) => (
                    <option key={id} value={id} disabled={!isPro && id !== 'enable'}>
                      {DICTIONARY_LABELS[id]}
                      {!isPro && id !== 'enable' ? ' (Pro)' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sort-mode" className="block text-sm font-medium">
                  Sort results
                </label>
                <select
                  id="sort-mode"
                  value={sortMode}
                  onChange={(event) => {
                    const next = event.target.value as SortMode;
                    if (!isPro && next === 'smart') return;
                    setSortMode(next);
                  }}
                  className="mt-1 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                >
                  <option value="score">Scrabble score</option>
                  <option value="alpha">A → Z</option>
                  <option value="smart" disabled={!isPro}>
                    Smart Best Play{!isPro ? ' (Pro)' : ''}
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="min-length" className="block text-sm font-medium">
                  Minimum word length
                </label>
                <select
                  id="min-length"
                  value={minLength}
                  onChange={(event) => setMinLength(Number(event.target.value))}
                  className="mt-1 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                >
                  {[2, 3, 4, 5, 6, 7].map((n) => (
                    <option key={n} value={n}>
                      {n}+ letters
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="must-include" className="block text-sm font-medium">
                  Must include
                </label>
                <input
                  id="must-include"
                  type="text"
                  value={mustInclude}
                  onChange={(event) => setMustInclude(event.target.value)}
                  className="mt-1 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                  placeholder="e.g. ing"
                />
              </div>

              <div>
                <label htmlFor="starts-with" className="block text-sm font-medium">
                  Starts with
                </label>
                <input
                  id="starts-with"
                  type="text"
                  value={startsWith}
                  onChange={(event) => setStartsWith(event.target.value)}
                  className="mt-1 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                  placeholder="e.g. re"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ends-with" className="block text-sm font-medium">
                  Ends with
                </label>
                <input
                  id="ends-with"
                  type="text"
                  value={endsWith}
                  onChange={(event) => setEndsWith(event.target.value)}
                  className="mt-1 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm"
                  placeholder="e.g. ed"
                />
              </div>
            </div>
          )}
        </div>
      </form>

      {dictError && (
        <p className="rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          {dictError}
        </p>
      )}

      {result && slotCount > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[var(--fg-muted)]">
              Found{' '}
              <strong className="text-[var(--fg)]">{totalMatches.toLocaleString()}</strong> words
              in{' '}
              <strong className="text-[var(--fg)]">{result.elapsedMs.toFixed(0)}ms</strong>
              {result.wildcardCount > 0 && (
                <>
                  {' '}
                  · {result.wildcardCount} blank
                  {result.wildcardCount === 1 ? '' : 's'}
                </>
              )}
            </p>
            {totalMatches > 0 && (
              <button
                type="button"
                onClick={copyAllResults}
                className={cn(
                  'text-sm font-medium',
                  copied ? 'text-[var(--fg-muted)]' : 'text-accent hover:text-accent-hover',
                )}
              >
                {copied ? 'Copied!' : 'Copy all results'}
              </button>
            )}
          </div>

          {totalMatches === 0 ? (
            <p className="rounded-md border border-[var(--border)] bg-[var(--card)] px-4 py-6 text-center text-[var(--fg-muted)]">
              No words match your letters and filters. Try removing a filter or adding a blank tile.
            </p>
          ) : (
            <div className="space-y-4">
              <ResultGroup
                title={`Exact length (${result.inputLength} letters)`}
                groups={exactGroups}
                sortMode={effectiveSort}
                isPro={isPro}
              />
              <ResultGroup
                title="Shorter words"
                groups={shorterGroups}
                defaultOpen={exactGroups.length === 0}
                sortMode={effectiveSort}
                isPro={isPro}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
