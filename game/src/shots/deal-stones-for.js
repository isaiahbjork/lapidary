// Deals the tray the stones a staged word needs around its clasp, swapping them in from the bag;
// the rest of the tray stays as dealt.
import { claspForStagedWord } from './clasp-for-staged-word.js';

export function dealStonesFor(state, word) {
  const clasp = claspForStagedWord(state, word);
  const at = clasp ? word.indexOf(clasp) : -1;
  const rest = at >= 0 ? word.slice(0, at) + word.slice(at + clasp.length) : word;
  const need = rest.toLowerCase().split('');
  const tray = [...state.tray];
  const keep = [];
  for (const ch of need) {
    const i = tray.findIndex((t, k) => t === ch && !keep.includes(k));
    if (i >= 0) keep.push(i);
  }
  const missing = [...need];
  for (const k of keep) missing.splice(missing.indexOf(tray[k]), 1);
  let slot = 0;
  for (const ch of missing) {
    while (keep.includes(slot)) slot++;
    const bi = state.bag.indexOf(ch);
    if (bi >= 0) state.bag.splice(bi, 1);
    state.bag.push(tray[slot]);
    tray[slot] = ch;
    keep.push(slot);
  }
  state.tray = tray;
}
