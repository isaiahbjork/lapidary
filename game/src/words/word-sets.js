// Builds the two vendor word lists into Sets once, and counts them for the scale line.
// allWords: every word a player may cut. facetWords: the everyday words that can hide inside a cut.
import { ALL_WORDS } from '../../vendor/lexicon-all.min.js';
import { FACET_WORDS } from '../../vendor/lexicon-facets.min.js';

export const allWords = new Set(ALL_WORDS.split(' '));
export const facetWords = new Set(FACET_WORDS.split(' '));

export const LEXICON_COUNTS = { cuttable: allWords.size, facets: facetWords.size };
