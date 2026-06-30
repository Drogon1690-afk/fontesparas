import { describe, expect, it } from 'vitest';
import { effectiveScore, pickBestExactMatch, rankMatches } from './best-play';
import type { JumbleMatch } from './types';

const matches = (words: string[]): JumbleMatch[] =>
  words.map((word) => ({ word, score: word.length }));

describe('effectiveScore', () => {
  it('adds bingo bonus for 7-letter words', () => {
    expect(effectiveScore('abcdefg')).toBeGreaterThan(7);
  });
});

describe('rankMatches', () => {
  it('sorts smart mode by effective score', () => {
    const ranked = rankMatches(
      [
        { word: 'abc', score: 3 },
        { word: 'abcdefg', score: 7 },
      ],
      'smart',
    );
    expect(ranked[0].word).toBe('abcdefg');
    expect(ranked[0].badges).toContain('bingo');
  });

  it('sorts alphabetically in alpha mode', () => {
    const ranked = rankMatches(matches(['zebra', 'apple', 'mango']), 'alpha');
    expect(ranked.map((m) => m.word)).toEqual(['apple', 'mango', 'zebra']);
  });
});

describe('pickBestExactMatch', () => {
  it('returns highest ranked exact match', () => {
    const best = pickBestExactMatch([
      { word: 'evil', score: 7 },
      { word: 'live', score: 7 },
      { word: 'veil', score: 7 },
    ]);
    expect(best?.word).toBeTruthy();
  });

  it('returns null for empty input', () => {
    expect(pickBestExactMatch([])).toBeNull();
  });
});
