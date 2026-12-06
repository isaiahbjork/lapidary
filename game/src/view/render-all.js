// Draws the whole stage for the current phase: the workshop in play, the how-to screen, or the results.
import { topStripHtml } from './top-strip.js';
import { ruleRibbonHtml } from './rule-ribbon.js';
import { headlineHtml } from './headline.js';
import { gemBenchHtml } from './gem-bench.js';
import { sideColumnHtml } from './side-column.js';
import { trayRowHtml } from './tray-row.js';
import { keysBarHtml, scaleLineHtml } from './keys-and-scale.js';
import { howtoScreenHtml } from './howto-screen.js';
import { resultsScreenHtml } from './results-screen.js';

export function renderAll(stage, state) {
  let html = topStripHtml(state);
  if (state.phase === 'howto') html += howtoScreenHtml(state);
  else if (state.phase === 'results') html += resultsScreenHtml(state);
  else html += ruleRibbonHtml() + headlineHtml(state) + gemBenchHtml(state) + sideColumnHtml(state) + trayRowHtml(state) + keysBarHtml(state);
  html += scaleLineHtml();
  stage.innerHTML = html;
}

export function fitStage(stage) {
  const s = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
  stage.style.transform = `scale(${s})`;
}
