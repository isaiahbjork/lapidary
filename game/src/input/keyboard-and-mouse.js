// Binds the keyboard and mouse to the game: screen keys first (rules, results), then the keys and clicks of play.
import { keysOnScreens } from './keys-on-screens.js';
import { keysInPlay } from './keys-in-play.js';
import { mousePicks } from './mouse-picks.js';

export function bindInput(stage, game) {
  window.addEventListener('keydown', (e) => {
    if (keysOnScreens(e, game)) return;
    keysInPlay(e, game);
  });
  stage.addEventListener('click', (e) => mousePicks(e, game));
}
