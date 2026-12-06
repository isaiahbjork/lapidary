// The richest everyday word the tray could have cut around the clasp, scored against what is already cut.
// Shown after every cut ("best in that tray") so a player learns which words hide the most.
import { eachFacetWord } from '../words/each-facet-word.js';
import { slotsAroundClasp } from '../chain/slots-around-clasp.js';
import { priceACut } from './price-a-cut.js';

export function bestInTray(tray, alreadyCut, limit = 1, clasp = '') {
  const found = [];
  eachFacetWord((w) => {
    if (w.length < 3 || w.length > tray.length + clasp.length) return;
    const fit = slotsAroundClasp(w, clasp, tray);
    if (!fit || (fit.held && w.length <= clasp.length)) return;
    const { v, pay } = priceACut(w, alreadyCut, clasp, fit);
    found.push({ word: w, ...v, value: pay.value, held: fit.held });
  });
  found.sort((a, b) => b.value - a.value || b.word.length - a.word.length);
  return limit === 1 ? found[0] ?? null : found.slice(0, limit);
}
