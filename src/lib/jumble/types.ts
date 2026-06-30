export type DictionaryId = 'enable' | 'nwl' | 'csw';

export interface JumbleFilters {
  mustInclude: string;
  startsWith: string;
  endsWith: string;
  minLength: number;
}

export interface JumbleOptions {
  dictionary: DictionaryId;
  filters: JumbleFilters;
}

export interface JumbleMatch {
  word: string;
  score: number;
}

export interface JumbleResult {
  exact: JumbleMatch[];
  shorter: JumbleMatch[];
  inputLength: number;
  wildcardCount: number;
  elapsedMs: number;
}

export interface ParsedInput {
  letters: Map<string, number>;
  wildcardCount: number;
  totalSlots: number;
}
