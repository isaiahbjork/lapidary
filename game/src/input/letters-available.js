// Whether a typed word can still be spelled from the tray stones plus the clasp's letters, each used once.
export function lettersAvailable(state, word) {
  const pool = [...state.tray, ...(state.clasp?.text ?? '').split('')];
  for (const ch of word) {
    const i = pool.indexOf(ch);
    if (i < 0) return false;
    pool.splice(i, 1);
  }
  return true;
}
