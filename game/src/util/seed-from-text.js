// Hashes a text (FNV-1a) into a 32-bit seed, so a date string can seed the daily tray.
export function seedFromText(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
