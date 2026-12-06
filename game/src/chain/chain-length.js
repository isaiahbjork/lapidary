// How many links the necklace has now: the last cut plus every cut before it joined by a held clasp.
export function chainLength(cuts) {
  let n = 0;
  for (let i = cuts.length - 1; i >= 0; i--) {
    n++;
    if (!cuts[i].clasp) break;
  }
  return n;
}
