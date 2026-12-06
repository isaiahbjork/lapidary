// After a steward's cut, keeps the clasp whose best next cut (still holding it) pays the most.
import { bestInTray } from './best-in-tray.js';
import { setClasp } from '../chain/set-clasp.js';

export function stewardPickClasp(state, cut) {
  let bestText = null;
  let bestValue = -1;
  for (const text of cut.choices) {
    const b = bestInTray(state.tray, state.alreadyCut, 1, text);
    if (b && b.held && b.value > bestValue) { bestValue = b.value; bestText = text; }
  }
  if (bestText) setClasp(state, bestText);
}
