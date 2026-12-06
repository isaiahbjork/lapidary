// Clicks while cutting: a click on a gem keeps it as the next clasp, a click on a tray stone types its letter.
import { pickClasp } from './pick-clasp.js';
import { lettersAvailable } from './letters-available.js';

export function mousePicks(e, game) {
  const s = game.state;
  if (s.phase !== 'play') return;
  const gem = e.target.closest('.baguette[data-clasp]');
  if (gem && gem.dataset.clasp) {
    const last = s.cuts[s.cuts.length - 1];
    const i = last?.choices?.indexOf(gem.dataset.clasp) ?? -1;
    if (i >= 0) pickClasp(game, i);
    return;
  }
  const stone = e.target.closest('.tray-stone');
  if (!stone) return;
  const next = s.typed + s.tray[Number(stone.dataset.slot)];
  if (lettersAvailable(s, next)) { s.typed = next; game.redraw(); }
}
