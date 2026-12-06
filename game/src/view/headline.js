// The big line under the rules: the move itself (the clasp kept, the word built around it), how many
// words hide inside, and the sum it paid; or why a word was refused.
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
  const lead = last.clasp ? `<span class="hl-clasp">${last.clasp.toUpperCase()}</span><span class="hl-arrow">→</span>` : '';
  const sum = `${last.facetCount} × ${last.carats}${last.flawless ? ' × 2' : ''}${last.broken ? ' · ½ BROKEN' : ''} = ${last.value.toLocaleString('en-US')}`;
  return `<div class="headline"><h1>${lead}${eq.head.replace(/HIDES (\d+)/, 'HIDES <em>$1</em>')}</h1><h2 class="num">${sum}</h2></div>`;
}
