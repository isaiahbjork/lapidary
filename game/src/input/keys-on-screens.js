// The keys for the rules and results screens: ? toggles the rules, Enter or Escape closes them,
// Enter starts the next commission and R restarts this one. Returns true when the key was handled here.
export function keysOnScreens(e, game) {
  const s = game.state;
  if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
    s.phase = s.phase === 'howto' ? 'play' : 'howto';
    game.redraw();
    return true;
  }
  if (s.phase === 'howto') {
    if (e.key === 'Enter' || e.key === 'Escape') { s.phase = 'play'; game.redraw(); }
    return true;
  }
  if (s.phase === 'results') {
    if (e.key === 'Enter') game.nextCommission();
    if (e.key === 'r' || e.key === 'R') game.restartCommission();
    return true;
  }
  return false;
}
