// The richest everyday word the tray could have cut, scored against what is already cut.
// Shown after every cut ("best in that tray") so a player learns which words hide the most.
import { eachFacetWord } from '../words/lexicon.js';
import { canSpellFromTray } from '../tray/tray-spell.js';
import { findHiddenWords } from '../gem/find-hidden-words.js';
import { caratValue } from '../gem/carat-value.js';

export function bestInTray(tray, alreadyCut, limit = 1) {
  const found = [];
  eachFacetWord((w) => {
    if (w.length < 3 || w.length > tray.length || !canSpellFromTray(w, tray)) return;
    const v = caratValue(findHiddenWords(w, alreadyCut), w.length);
    found.push({ word: w, ...v });
  });
  found.sort((a, b) => b.value - a.value || b.word.length - a.word.length);
  return limit === 1 ? found[0] ?? null : found.slice(0, limit);
}
