// Walks every everyday word once, so the best-in-tray search can try each against the tray.
import { facetWords } from './word-sets.js';

export function eachFacetWord(fn) {
  for (const w of facetWords) fn(w);
}
