// Packs the facets of a cut into rows under the letters they span, so no two gems overlap.
// Shorter facets sit closest to the letters; the whole word hangs lowest, like the point of a pendant.
export function packBaguetteLanes(facets) {
  const order = [...facets].sort((a, b) => a.len - b.len || a.start - b.start);
  const lanes = [];
  for (const f of order) {
    let lane = lanes.find((row) => row.every((g) => f.start >= g.start + g.len || f.start + f.len <= g.start) && row[0].len <= f.len + 1 && !row.some((g) => g.whole) && !f.whole);
    if (!lane) {
      lane = [];
      lanes.push(lane);
    }
    lane.push(f);
  }
  return lanes;
}
