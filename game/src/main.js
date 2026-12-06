// Lapidary: every word hides words. Boots the workshop, binds the keys, and runs staged scenes for screenshots.
// The rules load first, so they lead the source outline: hidden words, dust, carats, then the clasp chain.
import './gem/find-hidden-words.js';
import './gem/dust-letters.js';
import './gem/carat-value.js';
import './chain/clasp-rules.js';
import './chain/chain-pay.js';
import './chain/pick-next-clasp.js';
import './play/cut-a-word.js';
import { COMMISSIONS } from './commission/clients.js';
import { dailyCommission } from './commission/daily-stone.js';
import { startCommission } from './play/round-state.js';
import { renderAll, fitStage } from './view/render-all.js';
import { bindInput } from './input/keyboard-and-mouse.js';
import { runStagedScene } from './shots/staged-scenes.js';

const stage = document.getElementById('stage');
const status = document.getElementById('status');
const params = new URLSearchParams(location.search);

const game = {
  state: null,
  redraw() { renderAll(stage, game.state); },
  say(text) { status.textContent = text; },
  begin(index) {
    const commission = index === 'daily' ? dailyCommission() : COMMISSIONS[index];
    game.state = startCommission(commission, index === 'daily' ? COMMISSIONS.length : index);
  },
  nextCommission() {
    const i = game.state.index + 1;
    game.begin(i < COMMISSIONS.length ? i : 'daily');
    game.redraw();
  },
  restartCommission() {
    game.begin(game.state.commission.daily ? 'daily' : game.state.index);
    game.redraw();
  },
};

game.begin(Number(params.get('c') ?? 0));
if (params.get('shot')) runStagedScene(game.state, params);
else game.state.phase = 'howto';
bindInput(stage, game);
fitStage(stage);
window.addEventListener('resize', () => fitStage(stage));
game.redraw();
window.__ready = true;
window.__game = game;
