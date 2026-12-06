// The slim top strip: the name, the commission, the eight cut pips and the score against the next star.
import { nextStarTarget } from '../commission/star-targets.js';
import { COMMISSIONS } from '../commission/clients.js';

export function topStripHtml(state) {
  const c = state.commission;
  const pips = [];
  for (let i = 0; i < state.cutsMax; i++) {
    const cls = i < state.cuts.length ? 'done' : i === state.cuts.length && state.phase === 'play' ? 'now' : '';
    pips.push(`<i class="${cls}"></i>`);
  }
  const next = nextStarTarget(state.score, c.stars);
  const target = next ? `<em>${next.short.toLocaleString('en-US')}</em> TO STAR ${next.star}` : '<em>ALL 3 STARS</em>';
  const where = c.daily ? 'THE DAILY TRAY' : `COMMISSION ${state.index + 1} OF ${COMMISSIONS.length}`;
  return `<header class="top-strip">
    <div class="logo"><b>LAPI<i>D</i>ARY</b><span>every word hides words</span></div>
    <div class="commission-name"><small>${where}</small><strong>${c.name}</strong></div>
    <div class="top-right">
      <div class="cut-pips">CUT ${Math.min(state.cuts.length + 1, state.cutsMax)}/${state.cutsMax} ${pips.join('')}</div>
      <div class="score-box"><b class="num">${state.score.toLocaleString('en-US')}</b><small>${target}</small></div>
    </div>
  </header>`;
}
