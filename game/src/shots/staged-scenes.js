// Staged scenes for the screenshots (?shot=play|howto|results|early&c=N&words=a,b,c&typed=x).
// Each scene runs the real game: for every listed word the tray is dealt the stones it needs
// from the bag (the rest of the tray stays as dealt), then the word is cut with the same cutAWord a player uses.
import { cutAWord } from '../play/cut-a-word.js';
import { stewardCut } from '../play/steward-autoplay.js';
import { refillTray } from '../tray/tray-refill.js';

export function dealStonesFor(state, word) {
  const need = word.toLowerCase().split('');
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

export function runStagedScene(state, params) {
  const words = (params.get('words') || '').split(',').filter(Boolean);
  for (const w of words) {
    if (w === '*') { stewardCut(state, 0); continue; }
    dealStonesFor(state, w);
    cutAWord(state, w);
  }
  const typed = params.get('typed');
  if (typed) {
    dealStonesFor(state, typed);
    state.typed = typed;
  }
  const shot = params.get('shot');
  if (shot === 'howto') state.phase = 'howto';
  if (shot === 'results') state.phase = 'results';
  return state;
}

export { refillTray };
