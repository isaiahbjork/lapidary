// The 24 hallmarks a commission can earn, each a test on the finished commission's cuts.
import { starsEarned } from '../commission/star-targets.js';

const longestChain = (cuts) => {
  let best = 0;
  let run = 0;
  for (const c of cuts) { run = c.clasp ? run + 1 : 1; best = Math.max(best, run); }
  return best;
};
const hidden = (cuts) => cuts.reduce((s, c) => s + c.facetCount, 0);
const anyFacet = (cuts, test) => cuts.some((c) => c.facets.some((f) => !f.dull && test(f)));

export const HALLMARKS = [
  { name: 'FIRST LIGHT', test: (s) => hidden(s.cuts) > 0 },
  { name: 'FLAWLESS', test: (s) => s.cuts.some((c) => c.flawless) },
  { name: 'THRICE FLAWLESS', test: (s) => s.cuts.filter((c) => c.flawless).length >= 3 },
  { name: 'FIVE IN ONE', test: (s) => s.cuts.some((c) => c.facetCount >= 5) },
  { name: 'TEN IN ONE', test: (s) => s.cuts.some((c) => c.facetCount >= 10) },
  { name: 'SAPPHIRE', test: (s) => anyFacet(s.cuts, (f) => f.len >= 6) },
  { name: 'DIAMOND', test: (s) => anyFacet(s.cuts, (f) => f.len >= 7) },
  { name: 'CHAIN OF 3', test: (s) => longestChain(s.cuts) >= 3 },
  { name: 'CHAIN OF 5', test: (s) => longestChain(s.cuts) >= 5 },
  { name: 'UNBROKEN', test: (s) => s.cuts.length === s.cutsMax && longestChain(s.cuts) === s.cuts.length },
  { name: 'LONG CLASP', test: (s) => s.cuts.some((c) => c.clasp && c.clasp.length >= 5) },
  { name: 'TINY CLASP', test: (s) => s.cuts.some((c) => c.clasp && c.clasp.length === 2) },
  { name: 'HUNDRED', test: (s) => s.cuts.some((c) => c.value >= 100) },
  { name: 'THREE HUNDRED', test: (s) => s.cuts.some((c) => c.value >= 300) },
  { name: 'SIX HUNDRED', test: (s) => s.cuts.some((c) => c.value >= 600) },
  { name: 'WORD HOARD', test: (s) => hidden(s.cuts) >= 30 },
  { name: 'TREASURY', test: (s) => hidden(s.cuts) >= 50 },
  { name: 'NINE STONES', test: (s) => s.cuts.some((c) => c.word.length - (c.clasp ? c.clasp.length : 0) >= 9) },
  { name: 'NO GREY', test: (s) => s.cuts.length === s.cutsMax && s.cuts.every((c) => c.dullCount === 0) },
  { name: 'NO TUMBLE', test: (s) => s.cuts.length === s.cutsMax && s.tumblesLeft === 2 },
  { name: 'RICHEST CUT', test: (s) => s.cuts.some((c) => c.best && c.value >= c.best.value && c.facetCount >= 4) },
  { name: 'ONE STAR', test: (s) => starsEarned(s.score, s.commission.stars) >= 1 },
  { name: 'TWO STARS', test: (s) => starsEarned(s.score, s.commission.stars) >= 2 },
  { name: 'THREE STARS', test: (s) => starsEarned(s.score, s.commission.stars) >= 3 },
];
