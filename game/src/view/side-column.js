// The right column: what the client says of the last stone and the stars, the chain of cuts so far
// drawn as a stair aligned on each clasp, and the richest word the last tray and clasp could have made.
import { starsEarned } from '../commission/star-targets.js';
import { chainLength } from '../chain/chain-pay.js';
import { clientSays } from '../commission/client-says.js';
import { chainStairHtml } from './chain-stair.js';

export function sideColumnHtml(state) {
  const c = state.commission;
  const got = starsEarned(state.score, c.stars);
  const stars = c.stars.map((t, i) => `<span class="${i < got ? 'got' : ''}">★ ${t.toLocaleString('en-US')}</span>`).join('');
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
    <div class="card ledger"><h3>THE CHAIN · ${state.cuts.length} OF ${state.cutsMax} CUT · ${chain} LINKED</h3>${chainStairHtml(state.cuts)}</div>
    <div class="card best-card"><h3>BEST ON OFFER</h3>${best}</div>
  </aside>`;
}
