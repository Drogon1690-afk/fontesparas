import { scrabbleScore } from './scrabble';
import type { JumbleMatch } from './types';

export type SortMode = 'alpha' | 'score' | 'smart';

export type MatchBadge = 'bingo' | 'top-score' | 'longest';

export interface RankedMatch extends JumbleMatch {
  effectiveScore: number;
  badges: MatchBadge[];
}

const BINGO_BONUS = 50;

export function effectiveScore(word: string): number {
  const base = scrabbleScore(word);
  return word.length === 7 ? base + BINGO_BONUS : base;
}

export function rankMatches(matches: JumbleMatch[], mode: SortMode): RankedMatch[] {
  if (matches.length === 0) return [];

  const ranked: RankedMatch[] = matches.map((match) => ({
    ...match,
    effectiveScore: effectiveScore(match.word),
    badges: [],
  }));

  let maxScore = -1;
  let maxLength = -1;
  for (const match of ranked) {
    if (match.score > maxScore) maxScore = match.score;
    if (match.word.length > maxLength) maxLength = match.word.length;
  }

  for (const match of ranked) {
    if (match.word.length === 7) match.badges.push('bingo');
    if (match.score === maxScore) match.badges.push('top-score');
    if (match.word.length === maxLength) match.badges.push('longest');
  }

  return ranked.sort((a, b) => compareRanked(a, b, mode));
}

function compareRanked(a: RankedMatch, b: RankedMatch, mode: SortMode): number {
  if (mode === 'alpha') return a.word.localeCompare(b.word);

  if (mode === 'score') {
    if (b.score !== a.score) return b.score - a.score;
    return a.word.localeCompare(b.word);
  }

  // smart: effective score (bingo-aware), then length, then alpha
  if (b.effectiveScore !== a.effectiveScore) return b.effectiveScore - a.effectiveScore;
  if (b.word.length !== a.word.length) return b.word.length - a.word.length;
  return a.word.localeCompare(b.word);
}

export function pickBestExactMatch(exact: JumbleMatch[]): JumbleMatch | null {
  const ranked = rankMatches(exact, 'smart');
  return ranked[0] ?? null;
}
