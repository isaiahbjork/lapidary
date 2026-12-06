// The right column: who the stone is for, the ledger of cuts, and the best word the last tray held.
import { starsEarned } from '../commission/star-targets.js';

function facetDots(cut) {
  return cut.facets.map((f) => `<i class="d-${f.dull ? 'dull' : `g${Math.min(f.len, 7)}`}"></i>`).join('');
}

export function sideColumnHtml(state) {
  const c = state.commission;
  const got = starsEarned(state.score, c.stars);
  const stars = c.stars.map((t, i) => `<span class="${i < got ? 'got' : ''}">★ ${t.toLocaleString('en-US')}</span>`).join('');
  const rows = state.cuts.slice(-7).map((cut, i, arr) => `<div class="ledger-row${i === arr.length - 1 ? ' latest' : ''}">
      <span class="n">${cut.number}</span>
      <span class="w">${cut.word.toUpperCase()}</span>
      <span class="f"><span class="dots">${facetDots(cut)}</span> ${cut.facetCount}×${cut.carats}</span>
      <span class="v num">${cut.value}</span></div>`).join('');
  const last = state.cuts[state.cuts.length - 1];
  let best = '<div class="line">After each cut, the richest word your tray held shows here.</div>';
  if (last && last.best) {
    if (last.best.word === last.word || last.best.value <= last.value) {
      best = `<div class="line you">✓ <b>${last.word.toUpperCase()}</b> was the richest word in that tray.</div>`;
    } else {
      best = `<div class="line">That tray also hid <b>${last.best.word.toUpperCase()}</b>: ${last.best.facetCount} facets × ${last.best.carats} = ${last.best.value}.</div>`;
    }
  }
  return `<aside class="side">
    <div class="card client-card"><h3>FOR ${c.client.toUpperCase()}</h3>
      <div class="stars-row">${stars}</div></div>
    <div class="card ledger"><h3>THE LEDGER · ${state.cuts.length} OF ${state.cutsMax} CUT</h3>${rows || '<div class="line">No stones cut yet.</div>'}</div>
    <div class="card best-card"><h3>BEST IN THAT TRAY</h3>${best}</div>
  </aside>`;
}
