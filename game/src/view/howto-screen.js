// The how-to-play screen: the twist in one line, the rules, a worked two-cut chain, the controls and the year ahead.
import { findHiddenWords } from '../gem/find-hidden-words.js';
import { caratValue } from '../gem/carat-value.js';
import { COMMISSIONS } from '../commission/clients.js';
import { packBaguetteLanes } from '../gem/baguette-lanes.js';

function miniGem(word, left, clasp = '', mark = '') {
  const at = clasp ? word.indexOf(clasp) : -1;
  const facets = findHiddenWords(word, new Set(), clasp, at);
  const v = caratValue(facets, word.length);
  const pitch = 38;
  const parts = [];
  for (let i = 0; i < word.length; i++) {
    const held = at >= 0 && i >= at && i < at + clasp.length;
    parts.push(`<div class="stone${held ? ' held' : ''}" style="left:${left + i * pitch + 2}px;top:0;width:${pitch - 4}px;height:40px;font-size:23px">${word[i].toUpperCase()}</div>`);
  }
  const lanes = packBaguetteLanes(facets);
  lanes.forEach((lane, li) => {
    for (const f of lane) {
      const isMark = f.text === mark;
      parts.push(`<div class="baguette g${Math.min(f.len, 7)}${f.clasp ? ' clasp' : ''}${isMark ? ' next' : ''}" style="left:${left + f.start * pitch + 2}px;top:${52 + li * 24}px;width:${f.len * pitch - 4}px;height:20px;font-size:11px;letter-spacing:1.5px">${f.text.toUpperCase()}</div>`);
    }
  });
  return { html: parts.join(''), v, lanes: lanes.length };
}

export function howtoScreenHtml(state) {
  const a = miniGem('spaceship', 0, '', 'ship');
  const b = miniGem('worship', 420, 'ship');
  const ladder = COMMISSIONS.map((c, i) => `<li class="${i === state.index ? 'here' : ''}"><b>${i + 1}</b>${c.name}</li>`).join('');
  return `<section class="screen howto">
    <div class="howto-head"><h1>LAPI<i>D</i>ARY</h1><p>Every word hides words. Cut one, and they all shine.</p></div>
    <div class="howto-grid">
      <div class="howto-rules">
        <div class="rule"><b>1</b><div><h3>Cut a word from your tray</h3><p>Nine letter stones. Spell a real word of 3+ letters and press Enter. Used stones come back from the bag.</p></div></div>
        <div class="rule"><b>2</b><div><h3>It pays nothing. The words inside it pay.</h3><p>Every shorter word hiding in it is set as a gem under its letters. Worth = hidden words × carats (their letters).</p></div></div>
        <div class="rule"><b>3</b><div><h3>Keep one as the clasp</h3><p>Pick a hidden word (keys 1–9). Your next word must be built around it: its letters stay, the rest come from the tray. Drop it and the chain breaks: half pay.</p></div></div>
        <div class="rule"><b>4</b><div><h3>Dust, flawless, once only</h3><p>A letter no hidden word touches is dust; no dust pays × 2. A hidden word shines once a commission.</p></div></div>
      </div>
      <div class="howto-example">
        <h3>A WORKED CHAIN · TWO CUTS</h3>
        <div class="ex-gem" style="height:${58 + Math.max(a.lanes, b.lanes) * 24}px">${a.html}<div class="ex-arrow" style="left:352px">keep<br><b>SHIP</b><br>→</div>${b.html}</div>
        <div class="ex-sum">SPACESHIP hides 11 words (SPA, ACE, PACE, SPACE, SHIP...) = <b>${a.v.facetCount} × ${a.v.carats} × 2 = ${a.v.value}</b><br>Keep SHIP. W, O, R from the tray make WORSHIP: <b>${b.v.facetCount} × ${b.v.carats} = ${b.v.value}</b>. Its hidden words are the next clasps.</div>
        <div class="twist-card"><h3>WHAT MAKES IT UNUSUAL</h3><p>Other word games pay for the word you play. Here it is worth nothing, and every word you cut must be built around a word hidden in the one before.</p></div>
        <div class="ex-keys"><span class="key">A–Z</span> type <span class="key">ENTER</span> cut <span class="key">1–9</span> pick the clasp <span class="key">⌫</span> erase <span class="key">TAB</span> tumble tray <span class="key">?</span> rules</div>
      </div>
      <div class="howto-ladder"><h3>THE WORKSHOP YEAR · 12 COMMISSIONS · 8 CUTS EACH · A DAILY TRAY</h3><ol>${ladder}</ol></div>
    </div>
    <div class="howto-go"><span class="key">ENTER</span> OPEN THE WORKSHOP</div>
  </section>`;
}
