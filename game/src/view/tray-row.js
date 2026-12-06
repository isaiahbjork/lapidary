// The tray of nine stones and the word being typed, with a live check of whether it can be cut.
import { traySlotsFor } from '../tray/tray-spell.js';
import { VOWELS } from '../tray/letter-bag.js';
import { isCuttableWord } from '../words/lexicon.js';

export function trayRowHtml(state) {
  const typed = state.typed.toLowerCase();
  const slots = traySlotsFor(typed, state.tray) ?? [];
  const stones = state.tray.map((ch, i) => `<div class="tray-stone${slots.includes(i) ? ' picked' : ''}${VOWELS.has(ch) ? ' vowel' : ''}" data-slot="${i}">${ch.toUpperCase()}</div>`).join('');
  let hint = '<div class="typed-hint">TYPE OR CLICK STONES</div>';
  let ok = false;
  if (typed.length >= 3 && isCuttableWord(typed)) {
    ok = true;
    hint = '<div class="typed-hint">✓ A REAL WORD · PRESS ENTER TO CUT</div>';
  } else if (typed.length > 0) {
    hint = `<div class="typed-hint bad">${typed.length < 3 ? '3 LETTERS OR MORE' : 'NOT A WORD YET'}</div>`;
  }
  const letters = typed.toUpperCase().split('').map((c) => `<span>${c}</span>`).join('');
  return `<section class="tray-zone">
    <div class="label">YOUR TRAY · <b>9 STONES</b> · ${state.bag.length} IN THE BAG</div>
    <div class="tray-stones">${stones}</div>
    <div class="typed-line"><small>NEXT CUT</small><div class="typed-word${ok ? ' ok' : ''}">${letters}<span class="caret"></span></div>${hint}</div>
  </section>`;
}
