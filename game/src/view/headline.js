// The big line under the rules: what the last cut hid and the sum it paid, or why a word was refused.
import { caratEquation } from '../gem/carat-value.js';

export function headlineHtml(state) {
  const last = state.cuts[state.cuts.length - 1];
  if (state.message && state.message.kind === 'refused') {
    return `<div class="headline refused"><h1>${state.message.text}</h1><h2>NO CUT SPENT · TRY ANOTHER</h2></div>`;
  }
  if (!last) {
    return `<div class="headline"><h1>EVERY WORD <em>HIDES</em> WORDS</h1><h2>SPACESHIP HIDES 11 · QUICKLY HIDES 1</h2></div>`;
  }
  const eq = caratEquation(last.word, last);
  const tail = last.broken ? ` · ½ BROKEN = ${last.value.toLocaleString('en-US')}` : '';
  const sum = last.broken ? eq.sum.replace(/ = [\d,]+$/, tail) : eq.sum;
  return `<div class="headline"><h1>${eq.head.replace(/HIDES (\d+)/, 'HIDES <em>$1</em>')}</h1><h2 class="num">${sum}</h2></div>`;
}
