// Dust: the letters of a cut that no bright hidden word touches. They crumble away.
// A cut with no dust at all is FLAWLESS and pays double.
export function dustLetters(wordLength, facets) {
  const covered = new Array(wordLength).fill(false);
  for (const f of facets) {
    if (f.dull) continue;
    for (let i = f.start; i < f.start + f.len; i++) covered[i] = true;
  }
  const dust = [];
  covered.forEach((c, i) => { if (!c) dust.push(i); });
  return dust;
}
