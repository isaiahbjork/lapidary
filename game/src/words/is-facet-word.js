// Whether a span of a cut is an everyday word, and so lights up as a hidden word (a facet).
import { facetWords } from './word-sets.js';

export function isFacetWord(word) {
  return facetWords.has(word.toLowerCase());
}
