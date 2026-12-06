// Prices a word cut around the clasp: its hidden words, their carat value, and the chain pay
// (half when the word drops the clasp). Shared by a real cut and the best-in-tray search.
import { findHiddenWords } from '../gem/find-hidden-words.js';
import { caratValue } from '../gem/carat-value.js';
import { chainPay } from '../chain/chain-pay.js';

export function priceACut(word, alreadyCut, clasp, fit) {
  const facets = findHiddenWords(word, alreadyCut, clasp, fit.claspAt);
  const v = caratValue(facets, word.length);
  const pay = chainPay(v.value, fit.held, !!clasp);
  return { facets, v, pay };
}
