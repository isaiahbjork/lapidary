// The how-to-play screen: the twist in one line, three rules, a worked example cut, the controls and the year ahead.
import { findHiddenWords } from '../gem/find-hidden-words.js';
import { caratValue } from '../gem/carat-value.js';
import { COMMISSIONS } from '../commission/clients.js';
import { packBaguetteLanes } from '../gem/baguette-lanes.js';

function exampleGem(word) {
  const facets = findHiddenWords(word);
  const v = caratValue(facets, word.length);
  const pitch = 50;
  const x0 = 10;
  const parts = [];
  for (let i = 0; i < word.length; i++) parts.push(`<div class="stone" style="left:${x0 + i * pitch + 2}px;top:0;width:${pitch - 4}px;height:48px;font-size:28px">${word[i].toUpperCase()}</div>`);
  packBaguetteLanes(facets).forEach((lane, li) => {
    for (const f of lane) {
      parts.push(`<div class="baguette g${Math.min(f.len, 7)}" style="left:${x0 + f.start * pitch + 2}px;top:${62 + li * 30}px;width:${f.len * pitch - 4}px;height:25px;font-size:13px;letter-spacing:2px">${f.text.toUpperCase()}</div>`);
    }
  });
  return { html: parts.join(''), v, lanes: packBaguetteLanes(facets).length };
}

export function howtoScreenHtml(state) {
  const ex = exampleGem('planets');
  const ladder = COMMISSIONS.slice(0, 12).map((c, i) => `<li class="${i === state.index ? 'here' : ''}"><b>${i + 1}</b>${c.name}</li>`).join('');
  return `<section class="screen howto">
    <div class="howto-head"><h1>LAPI<i>D</i>ARY</h1><p>Every word hides words. Cut one, and they all shine.</p></div>
    <div class="howto-grid">
      <div class="howto-rules">
        <div class="rule"><b>1</b><div><h3>Cut any word from your tray</h3><p>Nine letter stones. Spell a real word of 3+ letters and press Enter. Used stones are replaced from the bag.</p></div></div>
        <div class="rule"><b>2</b><div><h3>The word itself pays nothing</h3><p>Only the words hiding inside it pay. Each one is set as a gem under the letters it spans: hidden words \u00d7 their carats (letters).</p></div></div>
        <div class="rule"><b>3</b><div><h3>Untouched letters turn to dust</h3><p>A letter no hidden word covers crumbles. Leave no dust and the cut is FLAWLESS: \u00d7 2.</p></div></div>
        <div class="twist-card"><h3>WHAT MAKES IT UNUSUAL</h3><p>Other word games pay for the word you play. Here it is worth nothing: SPACESHIP pays for SPA, ACE, PACE, SPACE, HIP, SHIP... QUICKLY hides only QUICK.</p></div>
        <div class="rule"><b>4</b><div><h3>A hidden word shines only once</h3><p>Ones you cut before turn grey. Eight cuts a commission, three star targets.</p></div></div>
      </div>
      <div class="howto-example">
        <h3>A WORKED CUT</h3>
        <div class="ex-gem" style="height:${66 + ex.lanes * 30}px">${ex.html}</div>
        <div class="ex-sum">PLANETS hides ${ex.v.facetCount} words: AN, NET, PLAN, LANE, NETS, PLANE, PLANET. No dust.<br><b>${ex.v.facetCount} × ${ex.v.carats} carats × 2 flawless = ${ex.v.value}</b> · QUICKLY: QUICK only, L Y to dust = 5</div>
        <div class="ex-keys"><span class="key">A–Z</span> type <span class="key">ENTER</span> cut <span class="key">⌫</span> erase <span class="key">TAB</span> tumble tray (2 a commission) <span class="key">?</span> rules · mouse: click stones</div>
      </div>
      <div class="howto-ladder"><h3>THE WORKSHOP YEAR · 12 COMMISSIONS</h3><ol>${ladder}</ol></div>
    </div>
    <div class="howto-go"><span class="key">ENTER</span> OPEN THE WORKSHOP</div>
  </section>`;
}
