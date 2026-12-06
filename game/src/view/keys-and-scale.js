// The controls bar and the scale line of everything the game holds, counted from its own data.
import { COMMISSIONS, STAR_COUNT } from '../commission/clients.js';
import { DAILY_COUNT } from '../commission/daily-stone.js';
import { LEXICON_COUNTS } from '../words/lexicon.js';
import { HALLMARK_COUNT } from '../hallmarks/hallmarks-earned.js';

export function keysBarHtml(state) {
  return `<div class="keys-bar">
    <span><span class="key">A–Z</span> type</span>
    <span><span class="key">ENTER</span> cut</span>
    <span><span class="key">1–9</span> keep a clasp</span>
    <span><span class="key">⌫</span> erase</span>
    <span><span class="key">TAB</span> tumble tray (${state.tumblesLeft} left)</span>
    <span><span class="key">?</span> how to play</span>
    <span>mouse: click stones and gems</span>
  </div>`;
}

export function scaleLineHtml() {
  const n = (v) => v.toLocaleString('en-US');
  return `<footer class="scale-line">
    <span><b>${COMMISSIONS.length}</b> COMMISSIONS</span>·<span><b>${STAR_COUNT}</b> STARS</span>·<span><b>${HALLMARK_COUNT}</b> HALLMARKS</span>·<span><b>${DAILY_COUNT}</b> DAILY TRAYS</span>·<span><b>${n(LEXICON_COUNTS.cuttable)}</b> WORDS TO CUT</span>·<span><b>${n(LEXICON_COUNTS.facets)}</b> HIDDEN WORDS TO FIND</span>
  </footer>`;
}
