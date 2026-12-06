// Keeps the index'th clasp choice of the last cut (from keys 1-9 or a click on a gem), clears the typing and redraws.
import { setClasp } from '../chain/set-clasp.js';

export function pickClasp(game, index) {
  const s = game.state;
  const last = s.cuts[s.cuts.length - 1];
  const text = last?.choices?.[index];
  if (text) { setClasp(s, text); s.typed = ''; game.redraw(); }
}
