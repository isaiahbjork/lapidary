// The keys while cutting: 1-9 keep a clasp, Tab tumbles, Enter cuts, Backspace and Escape erase,
// and letters type when the tray and clasp still hold them.
import { cutAWord } from '../play/cut-a-word.js';
import { spendATumble } from '../play/spend-a-tumble.js';
import { pickClasp } from './pick-clasp.js';
import { lettersAvailable } from './letters-available.js';

export function keysInPlay(e, game) {
  const s = game.state;
  if (/^[1-9]$/.test(e.key)) return pickClasp(game, Number(e.key) - 1);
  if (e.key === 'Tab') {
    e.preventDefault();
    spendATumble(s);
    return game.redraw();
  }
  if (e.key === 'Enter') {
    cutAWord(s, s.typed);
    game.say(s.message?.kind === 'refused' ? s.message.text : `Cut ${s.cuts.length}: ${s.cuts[s.cuts.length - 1]?.word ?? ''}`);
    return game.redraw();
  }
  if (e.key === 'Backspace') { s.typed = s.typed.slice(0, -1); return game.redraw(); }
  if (e.key === 'Escape') { s.typed = ''; return game.redraw(); }
  if (/^[a-zA-Z]$/.test(e.key)) {
    const next = s.typed + e.key.toLowerCase();
    if (lettersAvailable(s, next)) { s.typed = next; s.message = null; }
    return game.redraw();
  }
}
