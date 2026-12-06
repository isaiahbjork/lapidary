// Checks a typed word before it is cut: long enough, spelled from the tray around the clasp,
// adds a stone to the clasp, and in the word book. Returns where it fits, or why it is refused.
import { isCuttableWord } from '../words/is-cuttable-word.js';
import { slotsAroundClasp } from '../chain/slots-around-clasp.js';
import { REFUSE_REASONS } from './refuse-reasons.js';

export function checkCut(state, word) {
  const w = word.toLowerCase();
  if (w.length < 3) return { ok: false, why: REFUSE_REASONS.tooShort(w) };
  const fit = slotsAroundClasp(w, state.clasp?.text ?? '', state.tray);
  if (!fit) return { ok: false, why: REFUSE_REASONS.notInTray(w) };
  if (fit.held && w.length <= (state.clasp?.text.length ?? 0)) return { ok: false, why: REFUSE_REASONS.onlyTheClasp(w) };
  if (!isCuttableWord(w)) return { ok: false, why: REFUSE_REASONS.notAWord(w) };
  return { ok: true, ...fit };
}
