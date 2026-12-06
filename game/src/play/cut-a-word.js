// The one move of the game: cut the typed word, built around the clasp from the last cut.
// It checks the word, lights its hidden words, scores it, refills the tray, offers the next clasp
// and records the richest word the tray and clasp could have made.
import { refillTray } from '../tray/tray-refill.js';
import { claspChoices } from '../chain/clasp-choices.js';
import { setClasp } from '../chain/set-clasp.js';
import { checkCut } from './check-cut.js';
import { priceACut } from './price-a-cut.js';
import { bestInTray } from './best-in-tray.js';
import { cutsLeft } from './cuts-left.js';

export function cutAWord(state, word) {
  const check = checkCut(state, word);
  if (!check.ok) {
    state.message = { kind: 'refused', text: check.why };
    return null;
  }
  const w = word.toLowerCase();
  const clasp = state.clasp?.text ?? '';
  const trayBefore = [...state.tray];
  const best = bestInTray(trayBefore, state.alreadyCut, 1, clasp);
  const { facets, v, pay } = priceACut(w, state.alreadyCut, clasp, check);
  for (const f of facets) state.alreadyCut.add(f.text);
  const cut = { word: w, facets, ...v, value: pay.value, fullValue: v.value, broken: pay.broken, clasp: check.held ? clasp : '', claspFrom: state.clasp?.from ?? '', claspAt: check.claspAt, trayBefore, best, number: state.cuts.length + 1 };
  state.cuts.push(cut);
  state.score += pay.value;
  state.tray = refillTray(state.tray, check.slots, state.bag);
  state.typed = '';
  state.message = { kind: 'cut', text: '' };
  cut.choices = claspChoices(cut);
  setClasp(state, cut.choices[0] ?? null);
  if (cutsLeft(state) <= 0) state.phase = 'results';
  return cut;
}

export { checkCut };
