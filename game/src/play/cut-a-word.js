// The one move of the game: cut the typed word from the tray.
// It checks the word, lights its facets, scores it, refills the tray and records what the tray could have done.
import { isCuttableWord } from '../words/lexicon.js';
import { traySlotsFor } from '../tray/tray-spell.js';
import { findHiddenWords } from '../gem/find-hidden-words.js';
import { caratValue } from '../gem/carat-value.js';
import { refillTray } from '../tray/tray-refill.js';
import { bestInTray } from './best-in-tray.js';
import { cutsLeft } from './round-state.js';

export function checkCut(state, word) {
  const w = word.toLowerCase();
  if (w.length < 3) return { ok: false, why: 'A CUT NEEDS 3 LETTERS OR MORE' };
  const slots = traySlotsFor(w, state.tray);
  if (!slots) return { ok: false, why: `NOT IN YOUR TRAY: ${w.toUpperCase()}` };
  if (!isCuttableWord(w)) return { ok: false, why: `${w.toUpperCase()} IS NOT IN THE WORD BOOK` };
  return { ok: true, slots };
}

export function cutAWord(state, word) {
  const check = checkCut(state, word);
  if (!check.ok) {
    state.message = { kind: 'refused', text: check.why };
    return null;
  }
  const w = word.toLowerCase();
  const trayBefore = [...state.tray];
  const best = bestInTray(trayBefore, state.alreadyCut);
  const facets = findHiddenWords(w, state.alreadyCut);
  const v = caratValue(facets, w.length);
  for (const f of facets) state.alreadyCut.add(f.text);
  const cut = { word: w, facets, ...v, trayBefore, best, number: state.cuts.length + 1 };
  state.cuts.push(cut);
  state.score += v.value;
  state.tray = refillTray(state.tray, check.slots, state.bag);
  state.typed = '';
  state.message = { kind: 'cut', text: '' };
  if (cutsLeft(state) <= 0) state.phase = 'results';
  return cut;
}
