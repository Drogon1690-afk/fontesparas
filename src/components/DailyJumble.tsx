'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { pickBestExactMatch, rankMatches, type SortMode } from '@/lib/jumble/best-play';
import { loadDictionary } from '@/lib/jumble/dictionary';
import { solveJumble } from '@/lib/jumble/solver';
import type { DictionaryId, JumbleMatch } from '@/lib/jumble/types';
import { cn } from '@/lib/utils';
import { usePro } from './ProProvider';

const DEFAULT_WORD_COUNT = 4;

interface WordResult {
  scramble: string;
  exact: JumbleMatch[];
  best: JumbleMatch | null;
  error: string | null;
}

function copyText(text: string) {
  void navigator.clipboard.writeText(text);
}

function slotCount(raw: string): number {
  let count = 0;
  for (const char of raw.toLowerCase()) {
    if (char === '?' || char === ' ' || (char >= 'a' && char <= 'z')) count += 1;
  }
  return count;
}

export function DailyJumble() {
  const { isPro } = usePro();
  const [words, setWords] = useState<string[]>(Array(DEFAULT_WORD_COUNT).fill(''));
  const [results, setResults] = useState<WordResult[]>([]);
  const [selections, setSelections] = useState<string[]>(Array(DEFAULT_WORD_COUNT).fill(''));
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const solveAll = useCallback(async () => {
    try {
      const index = await loadDictionary('enable');
      setLoading(false);

      const nextResults: WordResult[] = words.map((scramble) => {
        const slots = slotCount(scramble);
        if (slots === 0) {
          return { scramble, exact: [], best: null, error: null };
        }

        const solved = solveJumble(scramble, index, {
          dictionary: 'enable' as DictionaryId,
          filters: { mustInclude: '', startsWith: '', endsWith: '', minLength: 2 },
        });

        if (!solved) {
          return { scramble, exact: [], best: null, error: 'Too many letters (max 15).' };
        }

        const exact = solved.exact;
        const best = pickBestExactMatch(exact);

        return {
          scramble,
          exact,
          best,
          error: exact.length === 0 ? 'No exact-length match found.' : null,
        };
      });

      setResults(nextResults);

      setSelections((prev) =>
        nextResults.map((result, index) => {
          if (isPro && result.best) return result.best.word;
          return prev[index] || result.exact[0]?.word || '';
        }),
      );
    } catch {
      setLoading(false);
    }
  }, [words, isPro]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void solveAll();
    }, 300);
    return () => window.clearTimeout(timer);
  }, [solveAll]);

  const phrase = useMemo(
    () => selections.filter(Boolean).join(' '),
    [selections],
  );

  const solvedCount = results.filter((r) => r.exact.length > 0).length;

  const updateWord = (index: number, value: string) => {
    setWords((prev) => prev.map((word, i) => (i === index ? value : word)));
  };

  const addWord = () => {
    if (words.length >= 6) return;
    setWords((prev) => [...prev, '']);
    setSelections((prev) => [...prev, '']);
  };

  const removeWord = (index: number) => {
    if (words.length <= 2) return;
    setWords((prev) => prev.filter((_, i) => i !== index));
    setSelections((prev) => prev.filter((_, i) => i !== index));
  };

  const copyPhrase = () => {
    if (!phrase) return;
    copyText(phrase);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-[var(--fg-muted)]">
        Paste each scrambled word from today&apos;s puzzle below. We solve only the letters you
        enter — no copyrighted answers are stored or published.
      </p>

      <div className="space-y-4">
        {words.map((word, index) => {
          const result = results[index];
          const ranked = result ? rankMatches(result.exact, isPro ? 'smart' : 'score') : [];
          const displayMatches = isPro ? ranked : ranked.slice(0, 8);

          return (
            <div
              key={index}
              className="rounded-md border border-[var(--border)] bg-[var(--card)] p-4"
            >
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <label
                    htmlFor={`daily-word-${index}`}
                    className="block text-sm font-medium text-[var(--fg)]"
                  >
                    Word {index + 1}
                  </label>
                  <input
                    id={`daily-word-${index}`}
                    type="text"
                    value={word}
                    onChange={(event) => updateWord(index, event.target.value)}
                    placeholder="Paste scrambled letters"
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    className="mt-1 w-full rounded-sm border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-lg tracking-widest text-[var(--fg)] uppercase focus:border-accent focus:outline-none"
                  />
                </div>
                {words.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeWord(index)}
                    className="mt-7 text-xs text-[var(--fg-faint)] hover:text-accent"
                    aria-label={`Remove word ${index + 1}`}
                  >
                    Remove
                  </button>
                )}
              </div>

              {result?.error && (
                <p className="mt-2 text-sm text-[var(--fg-faint)]">{result.error}</p>
              )}

              {isPro && result?.best && (
                <div className="mt-3 rounded-sm border border-accent/30 bg-accent/5 px-3 py-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                    Pro best pick
                  </p>
                  <p className="mt-0.5 font-mono text-lg font-semibold text-[var(--fg)]">
                    {result.best.word}
                    <span className="ml-2 text-sm font-normal text-[var(--fg-faint)]">
                      {result.best.score} pts
                    </span>
                  </p>
                </div>
              )}

              {displayMatches.length > 0 && (
                <div className="mt-3">
                  <p className="mb-2 text-xs font-medium text-[var(--fg-muted)]">
                    {isPro ? 'All exact matches (smart ranked)' : 'Exact matches'}
                    {!isPro && result && result.exact.length > 8 && ' — showing top 8'}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {displayMatches.map((match) => (
                      <li key={match.word}>
                        <button
                          type="button"
                          onClick={() =>
                            setSelections((prev) =>
                              prev.map((sel, i) => (i === index ? match.word : sel)),
                            )
                          }
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-sm transition-colors',
                            selections[index] === match.word
                              ? 'border-accent bg-accent/10 text-accent'
                              : 'border-[var(--border)] bg-[var(--bg)] hover:border-accent',
                          )}
                        >
                          <span className="font-medium">{match.word}</span>
                          <span className="text-xs text-[var(--fg-faint)]">{match.score}</span>
                          {isPro && match.badges.includes('bingo') && (
                            <span className="text-[0.65rem] font-semibold text-accent">BINGO</span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={addWord}
          disabled={words.length >= 6}
          className="rounded-sm border border-[var(--border)] px-3 py-1.5 text-sm hover:border-accent hover:text-accent disabled:opacity-50"
        >
          Add word
        </button>
        <button
          type="button"
          onClick={() => void solveAll()}
          disabled={loading}
          className="rounded-sm bg-accent px-3 py-1.5 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-50"
        >
          Solve all
        </button>
      </div>

      {solvedCount > 0 && (
        <div className="rounded-md border border-[var(--border)] bg-[var(--card)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[var(--fg)]">Your answer phrase</p>
              <p className="mt-1 font-mono text-lg text-[var(--fg)]">
                {phrase || 'Select a word for each line above'}
              </p>
              <p className="mt-1 text-xs text-[var(--fg-faint)]">
                {solvedCount} of {words.length} words solved
                {isPro ? ' · Pro auto-selected best picks' : ''}
              </p>
            </div>
            {phrase && (
              <button
                type="button"
                onClick={copyPhrase}
                className="text-sm font-medium text-accent hover:text-accent-hover"
              >
                {copied ? 'Copied!' : 'Copy phrase'}
              </button>
            )}
          </div>
        </div>
      )}

      {!isPro && (
        <p className="text-sm text-[var(--fg-muted)]">
          <strong className="text-[var(--fg)]">Pro</strong> auto-picks the best word per scramble and
          unlocks daily mobile reminders. Enable the demo above to try it.
        </p>
      )}
    </div>
  );
}
