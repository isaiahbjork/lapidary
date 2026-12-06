// The two word lists the game reads, built once into Sets.
// ALL_WORDS: every word a player may cut (172,745 words, the public-domain ENABLE list less slurs).
// FACET_WORDS: the everyday words that light up as facets when they hide inside a cut (26,767 words),
// so a facet is always a word a player recognises, never a Scrabble-only oddity.
import { ALL_WORDS } from '../../vendor/lexicon-all.min.js';
import { FACET_WORDS } from '../../vendor/lexicon-facets.min.js';

const allWords = new Set(ALL_WORDS.split(' '));
const facetWords = new Set(FACET_WORDS.split(' '));

export function isCuttableWord(word) {
  return word.length >= 3 && allWords.has(word.toLowerCase());
}

export function isFacetWord(word) {
  return facetWords.has(word.toLowerCase());
}

export function eachFacetWord(fn) {
  for (const w of facetWords) fn(w);
}

export const LEXICON_COUNTS = { cuttable: allWords.size, facets: facetWords.size };
