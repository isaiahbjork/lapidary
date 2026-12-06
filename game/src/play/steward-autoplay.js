// The steward plays real cuts for the staged screenshots and the attract loop:
// it cuts one of the richest words the tray and clasp allow (the rank'th best), exactly as a player could
// have typed it, then keeps the clasp that leaves the richest next cut.
import { bestInTray } from './best-in-tray.js';
import { cutAWord } from './cut-a-word.js';
import { stewardPickClasp } from './steward-pick-clasp.js';

export function stewardCut(state, rank = 0) {
  const options = bestInTray(state.tray, state.alreadyCut, rank + 2, state.clasp?.text ?? '');
  const pick = options[Math.min(rank, options.length - 1)];
  if (!pick) return null;
  const cut = cutAWord(state, pick.word);
  if (cut && state.phase === 'play') stewardPickClasp(state, cut);
  return cut;
}

export { stewardPickClasp };
