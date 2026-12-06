// The tray of nine stones, the gold clasp carried from the last cut, and the word being typed,
// with a live check of whether it can be cut and whether it holds the clasp.
import { slotsAroundClasp } from '../chain/clasp-rules.js';
import { VOWELS } from '../tray/letter-bag.js';
import { isCuttableWord } from '../words/lexicon.js';

export function trayRowHtml(state) {
  const typed = state.typed.toLowerCase();
  const clasp = state.clasp?.text ?? '';
  const fit = typed ? slotsAroundClasp(typed, clasp, state.tray) : null;
  const slots = fit?.slots ?? [];
  const stones = state.tray.map((ch, i) => `<div class="tray-stone${slots.includes(i) ? ' picked' : ''}${VOWELS.has(ch) ? ' vowel' : ''}" data-slot="${i}">${ch.toUpperCase()}</div>`).join('');
  const claspStone = clasp ? `<div class="clasp-stone${fit?.held ? ' picked' : ''}"><small>CLASP</small>${clasp.toUpperCase()}</div>` : '';
  let hint = `<div class="typed-hint">${clasp ? `BUILD A WORD AROUND ${clasp.toUpperCase()}` : 'TYPE OR CLICK STONES'}</div>`;
  let ok = false;
  if (typed.length >= 3 && isCuttableWord(typed) && fit) {
    ok = true;
    hint = clasp && !fit.held
      ? '<div class="typed-hint bad">DROPS THE CLASP: CHAIN BREAKS, HALF PAY</div>'
      : `<div class="typed-hint">✓ ${clasp ? `HOLDS ${clasp.toUpperCase()}` : 'A REAL WORD'} · ENTER TO CUT</div>`;
  } else if (typed.length > 0) {
    hint = `<div class="typed-hint bad">${typed.length < 3 ? '3 LETTERS OR MORE' : 'NOT A WORD YET'}</div>`;
  }
  const letters = typed.toUpperCase().split('').map((c, i) => `<span class="${fit?.held && i >= fit.claspAt && i < fit.claspAt + clasp.length ? 'gold' : ''}">${c}</span>`).join('');
  return `<section class="tray-zone">
    <div class="label">YOUR TRAY · <b>9 STONES</b>${clasp ? ' + <b class="gold">THE CLASP</b>' : ''}</div>
    <div class="tray-stones">${claspStone}${stones}</div>
    <div class="typed-line"><small>NEXT CUT</small><div class="typed-word${ok ? ' ok' : ''}">${letters}<span class="caret"></span></div>${hint}</div>
  </section>`;
}
