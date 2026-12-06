// Whether a word can be spelled from the stones in the tray, each stone used once,
// and which tray slots it would take (left to right), so the view can lift those stones.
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

export function canSpellFromTray(word, tray) {
  return traySlotsFor(word, tray) !== null;
}
