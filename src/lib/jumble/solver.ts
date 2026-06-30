import { scrabbleScore } from './scrabble';
import type { DictionaryIndex } from './dictionary';
import type { JumbleFilters, JumbleMatch, JumbleOptions, JumbleResult, ParsedInput } from './types';

const MAX_INPUT_LENGTH = 15;

export function parseJumbleInput(raw: string): ParsedInput | null {
  const letters = new Map<string, number>();
  let wildcardCount = 0;
  let totalSlots = 0;

  for (const char of raw.toLowerCase()) {
    if (char === '?' || char === ' ') {
      wildcardCount += 1;
      totalSlots += 1;
      continue;
    }
    if (char >= 'a' && char <= 'z') {
      letters.set(char, (letters.get(char) ?? 0) + 1);
      totalSlots += 1;
    }
  }

  if (totalSlots === 0 || totalSlots > MAX_INPUT_LENGTH) return null;
  return { letters, wildcardCount, totalSlots };
}

function canFormWord(wordCounts: Int16Array, available: Map<string, number>, wildcards: number): boolean {
  let wildcardsLeft = wildcards;

  for (let i = 0; i < 26; i += 1) {
    const needed = wordCounts[i];
    if (needed === 0) continue;

    const letter = String.fromCharCode(97 + i);
    const have = available.get(letter) ?? 0;

    if (needed > have) {
      wildcardsLeft -= needed - have;
      if (wildcardsLeft < 0) return false;
    }
  }

  return true;
}

function passesFilters(word: string, filters: JumbleFilters): boolean {
  const lower = word.toLowerCase();
  const mustInclude = filters.mustInclude.trim().toLowerCase();
  const startsWith = filters.startsWith.trim().toLowerCase();
  const endsWith = filters.endsWith.trim().toLowerCase();

  if (word.length < filters.minLength) return false;
  if (mustInclude && !lower.includes(mustInclude)) return false;
  if (startsWith && !lower.startsWith(startsWith)) return false;
  if (endsWith && !lower.endsWith(endsWith)) return false;
  return true;
}

function sortMatches(matches: JumbleMatch[]): JumbleMatch[] {
  return matches.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.word.length !== a.word.length) return b.word.length - a.word.length;
    return a.word.localeCompare(b.word);
  });
}

export function solveJumble(
  rawInput: string,
  index: DictionaryIndex,
  options: JumbleOptions,
): JumbleResult | null {
  const start = performance.now();
  const parsed = parseJumbleInput(rawInput);
  if (!parsed) return null;

  const { letters, wildcardCount, totalSlots } = parsed;
  const exact: JumbleMatch[] = [];
  const shorter: JumbleMatch[] = [];

  for (let length = options.filters.minLength; length <= totalSlots; length += 1) {
    const bucket = index.wordsByLength.get(length);
    if (!bucket) continue;

    for (const entry of bucket) {
      if (!passesFilters(entry.word, options.filters)) continue;
      if (!canFormWord(entry.counts, letters, wildcardCount)) continue;

      const match: JumbleMatch = {
        word: entry.word,
        score: scrabbleScore(entry.word),
      };

      if (length === totalSlots) exact.push(match);
      else shorter.push(match);
    }
  }

  return {
    exact: sortMatches(exact),
    shorter: sortMatches(shorter),
    inputLength: totalSlots,
    wildcardCount,
    elapsedMs: performance.now() - start,
  };
}
