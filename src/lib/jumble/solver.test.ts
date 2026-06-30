import { describe, expect, it } from 'vitest';
import { buildIndex } from './dictionary';
import { parseJumbleInput, solveJumble } from './solver';

// Inline minimal index builder for tests (avoids fetch in vitest).
function miniIndex(words: string[]) {
  const raw = words.join('\n');
  return buildIndex('enable', raw);
}

describe('parseJumbleInput', () => {
  it('parses letters and wildcards', () => {
    const parsed = parseJumbleInput('a?ple');
    expect(parsed?.totalSlots).toBe(5);
    expect(parsed?.wildcardCount).toBe(1);
    expect(parsed?.letters.get('a')).toBe(1);
    expect(parsed?.letters.get('p')).toBe(1);
  });

  it('rejects empty or overlong input', () => {
    expect(parseJumbleInput('')).toBeNull();
    expect(parseJumbleInput('abcdefghijklmnop')).toBeNull();
  });
});

describe('solveJumble', () => {
  const index = miniIndex(['evil', 'live', 'veil', 'vile', 'lie', 'el', 'i']);

  it('finds exact and shorter anagrams for elvi', () => {
    const result = solveJumble('elvi', index, {
      dictionary: 'enable',
      filters: { mustInclude: '', startsWith: '', endsWith: '', minLength: 2 },
    });

    expect(result).not.toBeNull();
    expect(result!.exact.map((m) => m.word).sort()).toEqual(['evil', 'live', 'veil', 'vile']);
    expect(result!.shorter.map((m) => m.word)).toContain('lie');
  });

  it('respects must-include filter', () => {
    const result = solveJumble('elvi', index, {
      dictionary: 'enable',
      filters: { mustInclude: 'v', startsWith: '', endsWith: '', minLength: 2 },
    });

    expect(result!.exact.every((m) => m.word.includes('v'))).toBe(true);
  });

  it('handles blank tiles', () => {
    const appleIndex = miniIndex(['apple', 'ape', 'ale', 'pea']);
    const result = solveJumble('a?ple', appleIndex, {
      dictionary: 'enable',
      filters: { mustInclude: '', startsWith: '', endsWith: '', minLength: 2 },
    });

    expect(result!.exact.some((m) => m.word === 'apple')).toBe(true);
  });
});
