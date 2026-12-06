// The facets of a cut: every shorter span of it that is an everyday word.
// The cut word itself never counts: only the words hiding inside it pay.
// A hidden word already cut earlier in this commission is kept but marked dull: it shines only once.
import { sliceEverySpan } from './slice-every-span.js';
import { isFacetWord } from '../words/lexicon.js';

export function findHiddenWords(word, alreadyCut = new Set()) {
  const facets = [];
  const seenThisCut = new Set();
  for (const span of sliceEverySpan(word)) {
    if (span.len === word.length || !isFacetWord(span.text)) continue;
    const dull = alreadyCut.has(span.text) || seenThisCut.has(span.text);
    seenThisCut.add(span.text);
    facets.push({ ...span, dull });
  }
  return facets;
}
