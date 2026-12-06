// The hidden words of a cut the player may keep as the next clasp: bright ones (or the held clasp),
// each once, longest first, at most nine (keys 1-9).
export function claspChoices(cut) {
  const seen = new Set();
  return cut.facets
    .filter((f) => !f.dull || f.clasp)
    .filter((f) => (seen.has(f.text) ? false : seen.add(f.text)))
    .sort((a, b) => b.len - a.len || a.start - b.start)
    .slice(0, 9)
    .map((f) => f.text);
}
