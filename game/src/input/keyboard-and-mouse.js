// Keyboard and mouse: letters type from the tray, Enter cuts, Backspace erases, Tab tumbles, ? opens the rules.
import { cutAWord } from '../play/cut-a-word.js';
import { traySlotsFor } from '../tray/tray-spell.js';
import { tumbleTray } from '../tray/tray-swap.js';

export function bindInput(stage, game) {
  window.addEventListener('keydown', (e) => {
    const s = game.state;
    if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
      s.phase = s.phase === 'howto' ? 'play' : 'howto';
      return game.redraw();
    }
    if (s.phase === 'howto') {
      if (e.key === 'Enter' || e.key === 'Escape') { s.phase = 'play'; game.redraw(); }
      return;
    }
    if (s.phase === 'results') {
      if (e.key === 'Enter') game.nextCommission();
      if (e.key === 'r' || e.key === 'R') game.restartCommission();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      if (s.tumblesLeft > 0) {
        s.tray = tumbleTray(s.tray, s.bag, s.random);
        s.tumblesLeft--;
        s.typed = '';
        s.message = null;
      }
      return game.redraw();
    }
    if (e.key === 'Enter') {
      cutAWord(s, s.typed);
      game.say(s.message?.kind === 'refused' ? s.message.text : `Cut ${s.cuts.length}: ${s.cuts[s.cuts.length - 1]?.word ?? ''}`);
      return game.redraw();
    }
    if (e.key === 'Backspace') { s.typed = s.typed.slice(0, -1); return game.redraw(); }
    if (e.key === 'Escape') { s.typed = ''; return game.redraw(); }
    if (/^[a-zA-Z]$/.test(e.key)) {
      const next = s.typed + e.key.toLowerCase();
      if (traySlotsFor(next, s.tray)) { s.typed = next; s.message = null; }
      return game.redraw();
    }
  });
  stage.addEventListener('click', (e) => {
    const s = game.state;
    const stone = e.target.closest('.tray-stone');
    if (!stone || s.phase !== 'play') return;
    const letter = s.tray[Number(stone.dataset.slot)];
    const next = s.typed + letter;
    if (traySlotsFor(next, s.tray)) { s.typed = next; game.redraw(); }
  });
}
