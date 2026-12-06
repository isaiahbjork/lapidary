// Which tray slots a word would take (left to right, each stone used once), or null if the tray cannot spell it.
// The view lifts those stones as the player types.
export function traySlotsFor(word, tray) {
  const used = new Array(tray.length).fill(false);
  const slots = [];
  for (const ch of word.toLowerCase()) {
    const i = tray.findIndex((t, k) => !used[k] && t === ch);
    if (i < 0) return null;
    used[i] = true;
    slots.push(i);
  }
  return slots;
}
