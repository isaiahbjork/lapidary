// The velvet bench: the last cut's letters as stones, and under them every hidden word
// set as a baguette gem spanning exactly the letters it hides in.
import { packBaguetteLanes } from '../gem/baguette-lanes.js';
import { gradeForValue } from '../gem/gem-cut-names.js';

const BENCH_W = 884;
const BENCH_H = 418;

export function gemBenchHtml(state, cut = state.cuts[state.cuts.length - 1]) {
  if (!cut) {
    return `<section class="bench"><div class="bench-label">THE BENCH</div>
      <div class="bench-empty">Type a word from your tray and press <span class="key">ENTER</span> to cut it.<br>Every word hiding inside it will light up here.</div></section>`;
  }
  const n = cut.word.length;
  const pitch = Math.min(94, Math.floor((BENCH_W - 70) / n));
  const x0 = Math.round((BENCH_W - pitch * n) / 2);
  const stoneTop = 46;
  const stoneH = 80;
  const parts = [];
  for (let i = 0; i < n; i++) {
    const isDust = cut.dust.includes(i);
    parts.push(`<div class="stone${isDust ? ' dust' : ''}" style="left:${x0 + i * pitch + 4}px;top:${stoneTop}px;width:${pitch - 8}px;height:${stoneH}px;font-size:${Math.round(pitch * 0.6)}px">${cut.word[i].toUpperCase()}<span class="idx">${isDust ? 'DUST' : i + 1}</span></div>`);
  }
  const lanes = packBaguetteLanes(cut.facets);
  const laneTop = stoneTop + stoneH + 22;
  const lanePitch = Math.min(50, Math.floor((BENCH_H - laneTop - 12) / Math.max(1, lanes.length)));
  lanes.forEach((lane, li) => {
    for (const f of lane) {
      const x = x0 + f.start * pitch + 3;
      const w = f.len * pitch - 6;
      const y = laneTop + li * lanePitch;
      const g = f.dull ? 'dull' : `g${Math.min(f.len, 7)}`;
      const label = f.dull ? `<s>${f.text.toUpperCase()}</s>` : f.text.toUpperCase();
      parts.push(`<div class="span-tick" style="left:${x + 10}px;width:${w - 20}px;top:${y - 5}px"></div>`);
      parts.push(`<div class="baguette ${g}" style="left:${x}px;top:${y}px;width:${w}px;height:${lanePitch - 8}px">${label}${f.dull ? '' : `<span class="ct">${f.len} CT</span>`}</div>`);
    }
  });
  return `<section class="bench">
    <div class="bench-label">CUT ${cut.number} OF 8 · <b>${cut.facetCount} HIDDEN WORDS SHINE</b>${cut.dullCount ? ` · ${cut.dullCount} CUT BEFORE` : ''} · ${cut.dust.length ? `${cut.dust.length} LETTER${cut.dust.length > 1 ? 'S' : ''} TO DUST` : 'NO DUST'}</div>
    <div class="bench-tag${cut.flawless ? ' flawless' : ''}">${cut.flawless ? 'FLAWLESS × 2' : gradeForValue(cut.value)} · ${cut.value.toLocaleString('en-US')}</div>
    ${parts.join('')}
  </section>`;
}
