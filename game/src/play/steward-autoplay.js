// The steward plays real cuts for the staged screenshots and the attract loop:
// it picks one of the tray's richest words (the rank'th best), exactly as a player could have typed it.
import { bestInTray } from './best-in-tray.js';
import { cutAWord } from './cut-a-word.js';

export function stewardCut(state, rank = 0) {
  const options = bestInTray(state.tray, state.alreadyCut, rank + 2);
  const pick = options[Math.min(rank, options.length - 1)];
  if (!pick) return null;
  return cutAWord(state, pick.word);
}
