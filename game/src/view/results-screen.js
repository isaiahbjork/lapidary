// The end of a commission: the eight stones as a finished piece, the stars, the richest cut,
// the hidden words found, and the best word each tray held that the player missed.
import { starsEarned } from '../commission/star-targets.js';
import { gradeForValue } from '../gem/gem-cut-names.js';
import { COMMISSIONS } from '../commission/clients.js';
import { hallmarksEarned, HALLMARK_COUNT } from '../hallmarks/hallmarks-earned.js';

export function resultsScreenHtml(state) {
  const c = state.commission;
  const got = starsEarned(state.score, c.stars);
  const best = [...state.cuts].sort((a, b) => b.value - a.value)[0];
  const found = state.cuts.reduce((s, cut) => s + cut.facetCount, 0);
  const missed = state.cuts.filter((cut) => cut.best && cut.best.value > cut.value).sort((a, b) => (b.best.value - b.value) - (a.best.value - a.value))[0];
  const rows = state.cuts.map((cut) => `<div class="res-row"><span class="n">${cut.number}</span><span class="w">${cut.word.toUpperCase()}</span>
      <span class="dots">${cut.clasp ? `<em class="lk">↳ ${cut.clasp.toUpperCase()}</em>` : cut.broken ? '<em class="lk br">✕ broken</em>' : ''}${cut.facets.filter((f) => !f.dull).map((f) => `<i class="d-g${Math.min(f.len, 7)}"></i>`).join('')}</span>
      <span class="f">${cut.facetCount} × ${cut.carats}${cut.flawless ? ' × 2' : ''}</span><span class="g">${gradeForValue(cut.value)}</span><span class="v num">${cut.value}</span></div>`).join('');
  const marks = hallmarksEarned(state);
  const markHtml = marks.map((m) => `<span class="${m.earned ? 'on' : ''}">${m.name}</span>`).join('');
  const starHtml = [0, 1, 2].map((i) => `<span class="${i < got ? 'got' : ''}">★</span>`).join('');
  const nextName = COMMISSIONS[state.index + 1]?.name ?? 'The Daily Tray';
  return `<section class="screen results">
    <div class="res-head"><small>COMMISSION ${state.index + 1} OF ${COMMISSIONS.length} · DELIVERED TO ${c.client.toUpperCase()}</small>
      <h1>${c.name}</h1>
      <div class="res-stars">${starHtml}</div></div>
    <div class="res-grid">
      <div class="res-ledger card"><h3>THE EIGHT STONES</h3>${rows}
        <div class="res-total"><span>WORTH</span><b class="num">${state.score.toLocaleString('en-US')}</b><span>★ ${c.stars.join(' · ★ ')}</span></div>
        <h3 style="margin-top:12px">THE JEWEL BOX · EVERY HIDDEN WORD YOU SET</h3><div class="jewel-box">${state.cuts.flatMap((cut) => cut.facets.filter((f) => !f.dull)).sort((a, b) => b.len - a.len).map((f) => `<span class="d-g${Math.min(f.len, 7)}">${f.text.toUpperCase()}</span>`).join('')}</div></div>
      <div class="res-side">
        <div class="card res-big"><h3>RICHEST CUT</h3><b>${best.word.toUpperCase()}</b><p>${best.facetCount} facets × ${best.carats} carats = ${best.value}</p><p class="hid">${best.facets.filter((f) => !f.dull).map((f) => f.text.toUpperCase()).join(' · ')}</p></div>
        <div class="card res-marks"><h3>HALLMARKS · ${marks.filter((m) => m.earned).length} OF ${HALLMARK_COUNT} EARNED</h3><div class="marks">${markHtml}</div></div>
        <div class="card res-missed"><h3>THE ONE THAT GOT AWAY</h3>${missed ? `<p>Cut ${missed.number}: you cut <b>${missed.word.toUpperCase()}</b> (${missed.value}); the tray also held <b class="r">${missed.best.word.toUpperCase()}</b> = ${missed.best.value}.</p>` : '<p>None: every cut was the richest word its tray held.</p>'}</div>
      </div>
    </div>
    <div class="res-go"><span class="key">ENTER</span> NEXT: ${nextName.toUpperCase()} · <span class="key">R</span> RECUT THIS COMMISSION</div>
  </section>`;
}
