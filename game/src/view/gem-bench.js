// The velvet bench: the last cut's letters as stones, and under them every hidden word
// set as a baguette gem spanning exactly the letters it hides in. The clasp carried in from the
// cut before is set in gold; the hidden words on offer as the next clasp carry their key number.
import { packBaguetteLanes } from '../gem/baguette-lanes.js';
import { gradeForValue } from '../gem/gem-cut-names.js';
import { necklaceStripHtml } from './necklace-strip.js';

const BENCH_W = 884;
const BENCH_H = 418;

function stoneHtml(cut, i, x, top, w, h, pitch) {
  const isDust = cut.dust.includes(i);
  const inClasp = cut.clasp && i >= cut.claspAt && i < cut.claspAt + cut.clasp.length;
  const cls = isDust ? ' dust' : inClasp ? ' held' : '';
  const tag = isDust ? 'DUST' : inClasp ? 'CLASP' : '';
  return `<div class="stone${cls}" style="left:${x}px;top:${top}px;width:${w}px;height:${h}px;font-size:${Math.round(pitch * 0.6)}px">${cut.word[i].toUpperCase()}<span class="idx">${tag}</span></div>`;
}

export function gemBenchHtml(state, cut = state.cuts[state.cuts.length - 1]) {
  if (!cut) {
    return `<section class="bench"><div class="bench-label">THE BENCH</div>
      <div class="bench-empty"><div>Type a word from your tray and press <span class="key">ENTER</span> to cut it.<br>Every word hiding inside it will light up here.</div></div></section>`;
  }
  const n = cut.word.length;
  const pitch = Math.min(94, Math.floor((BENCH_W - 70) / n));
  const x0 = Math.round((BENCH_W - pitch * n) / 2);
  const stoneTop = 46;
  const stoneH = 80;
  const parts = [];
  for (let i = 0; i < n; i++) parts.push(stoneHtml(cut, i, x0 + i * pitch + 4, stoneTop, pitch - 8, stoneH, pitch));
  const lanes = packBaguetteLanes(cut.facets);
  const laneTop = stoneTop + stoneH + 22;
  const lanePitch = Math.min(48, Math.floor((BENCH_H - laneTop - 58) / Math.max(1, lanes.length)));
  const nextClasp = state.clasp && state.cuts[state.cuts.length - 1] === cut ? state.clasp.text : '';
  const choices = cut.choices || [];
  lanes.forEach((lane, li) => {
    for (const f of lane) {
      const x = x0 + f.start * pitch + 3;
      const w = f.len * pitch - 6;
      const y = laneTop + li * lanePitch;
      const g = f.dull ? 'dull' : `g${Math.min(f.len, 7)}`;
      const key = choices.indexOf(f.text);
      const isNext = f.text === nextClasp && !f.dull;
      const label = f.dull ? `<s>${f.text.toUpperCase()}</s>` : f.text.toUpperCase();
      const badge = !f.dull && key >= 0 && state.phase === 'play' ? `<span class="pick${isNext ? ' on' : ''}">${key + 1}</span>` : '';
      const ct = f.clasp ? '<span class="ct clasp-ct">CLASP</span>' : f.dull ? '' : `<span class="ct">${f.len} CT</span>`;
      parts.push(`<div class="baguette ${g}${f.clasp ? ' clasp' : ''}${isNext ? ' next' : ''}" data-clasp="${f.dull ? '' : f.text}" style="left:${x}px;top:${y}px;width:${w}px;height:${lanePitch - 8}px">${badge}${label}${ct}</div>`);
    }
  });
  const link = cut.clasp ? `<b class="gold">BUILT AROUND ${cut.clasp.toUpperCase()}</b> FROM ${cut.claspFrom.toUpperCase()} · ` : cut.broken ? '<b class="red">CHAIN BROKEN · HALF PAY</b> · ' : '';
  return `<section class="bench">
    <div class="bench-label">${link}<b>${cut.facetCount} HIDDEN WORDS</b> · ${cut.dust.length ? `${cut.dust.length} TO DUST` : 'NO DUST'}</div>
    <div class="bench-tag${cut.flawless ? ' flawless' : ''}">${cut.flawless ? 'FLAWLESS × 2' : gradeForValue(cut.value)} · ${cut.value.toLocaleString('en-US')}</div>
    ${necklaceStripHtml(state)}
    ${parts.join('')}
  </section>`;
}
