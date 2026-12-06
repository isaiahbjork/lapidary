// Spends one of the commission's tumbles, if any are left: fresh stones for the tray, and the typing clears.
import { tumbleTray } from '../tray/tray-swap.js';

export function spendATumble(state) {
  if (state.tumblesLeft > 0) {
    state.tray = tumbleTray(state.tray, state.bag, state.random);
    state.tumblesLeft--;
    state.typed = '';
    state.message = null;
  }
}
