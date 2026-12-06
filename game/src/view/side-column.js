// The right column: what the client says of the last stone and the stars, the ledger of cuts so far
// (each linked to the one before by the clasp it held), and the richest word the last tray and clasp offered.
import { starsEarned } from '../commission/star-targets.js';
import { chainLength } from '../chain/chain-pay.js';
import { clientSays } from '../commission/client-says.js';
import { whatsNewCardHtml } from './whats-new-card.js';

export function sideColumnHtml(state) {
  const c = state.commission;
  const got = starsEarned(state.score, c.stars);
  const stars = c.stars.map((t, i) => `<span class="${i < got ? 'got' : ''}">★ ${t.toLocaleString('en-US')}</span>`).join('');
  const rows = state.cuts.slice(-3).map((cut, i, arr) => {
    const link = cut.clasp ? `<div class="link">↳ held <b>${cut.clasp.toUpperCase()}</b></div>` : cut.broken ? '<div class="link broken">✕ chain broken · half pay</div>' : '';
    return `${link}<div class="ledger-row${i === arr.length - 1 ? ' latest' : ''}">
      <span class="n">${cut.number}</span>
      <span class="w">${cut.word.toUpperCase()}</span>
      <span class="f">${cut.facetCount} hidden</span>
      <span class="v num">${cut.value}</span></div>`;
  }).join('');
  const last = state.cuts[state.cuts.length - 1];
  let best = '<div class="line">After each cut, the richest word your tray and clasp could make shows here.</div>';
  if (last && last.best) {
    if (last.best.word === last.word || last.best.value <= last.value) {
      best = `<div class="line you">✓ <b>${last.word.toUpperCase()}</b> was the richest cut on offer.</div>`;
    } else {
      best = `<div class="line">Also on offer: <b>${last.best.word.toUpperCase()}</b>, ${last.best.facetCount} hidden × ${last.best.carats} = ${last.best.value}.</div>`;
    }
  }
  const chain = state.cuts.length ? chainLength(state.cuts) : 0;
  return `<aside class="side">
    <div class="card client-card"><h3>${c.client.toUpperCase()}:</h3>
      <div class="says">“${clientSays(last)}”</div>
      <div class="stars-row">${stars}</div></div>
    <div class="card ledger"><h3>THE LEDGER · ${state.cuts.length} OF ${state.cutsMax} CUT · CHAIN ${chain}</h3>${rows || '<div class="line">No stones cut yet.</div>'}</div>
    ${whatsNewCardHtml(best)}
  </aside>`;
}
