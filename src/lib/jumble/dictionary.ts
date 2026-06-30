import type { DictionaryId } from './types';

export interface IndexedWord {
  word: string;
  length: number;
  counts: Int16Array;
}

export interface DictionaryIndex {
  id: DictionaryId;
  wordsByLength: Map<number, IndexedWord[]>;
  totalWords: number;
}

const DICTIONARY_PATHS: Record<DictionaryId, string> = {
  enable: '/dictionaries/enable.txt',
  // NWL/CSW use ENABLE for now; swap in dedicated lists when available.
  nwl: '/dictionaries/enable.txt',
  csw: '/dictionaries/enable.txt',
};

const cache = new Map<DictionaryId, Promise<DictionaryIndex>>();

function letterCounts(word: string): Int16Array {
  const counts = new Int16Array(26);
  for (const char of word) {
    const code = char.charCodeAt(0) - 97;
    if (code >= 0 && code < 26) counts[code] += 1;
  }
  return counts;
}

export function buildIndex(id: DictionaryId, raw: string): DictionaryIndex {
  const wordsByLength = new Map<number, IndexedWord[]>();
  let totalWords = 0;

  for (const line of raw.split('\n')) {
    const word = line.trim().toLowerCase();
    if (word.length < 2 || word.length > 15 || !/^[a-z]+$/.test(word)) continue;

    const entry: IndexedWord = {
      word,
      length: word.length,
      counts: letterCounts(word),
    };

    const bucket = wordsByLength.get(word.length);
    if (bucket) bucket.push(entry);
    else wordsByLength.set(word.length, [entry]);
    totalWords += 1;
  }

  return { id, wordsByLength, totalWords };
}

export function loadDictionary(id: DictionaryId): Promise<DictionaryIndex> {
  const existing = cache.get(id);
  if (existing) return existing;

  const promise = fetch(DICTIONARY_PATHS[id])
    .then((response) => {
      if (!response.ok) throw new Error(`Failed to load dictionary: ${id}`);
      return response.text();
    })
    .then((raw) => buildIndex(id, raw));

  cache.set(id, promise);
  return promise;
}

export function clearDictionaryCache(): void {
  cache.clear();
}
