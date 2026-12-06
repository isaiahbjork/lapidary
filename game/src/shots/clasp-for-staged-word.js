// Before a staged word, keeps as the clasp the longest hidden word of the last cut that the word holds.
import { setClasp } from '../chain/set-clasp.js';

export function claspForStagedWord(state, word) {
  const last = state.cuts[state.cuts.length - 1];
  if (!last) return '';
  const held = (last.choices || []).filter((c) => word.includes(c)).sort((a, b) => b.length - a.length)[0];
  setClasp(state, held ?? last.choices?.[0] ?? null);
  return held ?? '';
}
