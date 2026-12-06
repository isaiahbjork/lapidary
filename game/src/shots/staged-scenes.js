// Staged scenes for the screenshots (?shot=play|howto|results|early&c=N&words=a,b,c&typed=x).
// Each scene runs the real game: for every listed word the tray is dealt the stones it needs
// from the bag (the rest of the tray stays as dealt), then the word is cut with the same cutAWord a player uses.
import { cutAWord } from '../play/cut-a-word.js';
import { stewardCut } from '../play/steward-autoplay.js';
import { refillTray } from '../tray/tray-refill.js';
import { claspForStagedWord } from './clasp-for-staged-word.js';
import { dealStonesFor } from './deal-stones-for.js';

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

export { claspForStagedWord, dealStonesFor, refillTray };
