// The chain drawn as a stair of small tiles: each cut word on its own row, shifted so the clasp it
// was built around sits under the same letters in the word before. Carried letters are gold.
export function chainStairHtml(cuts, width = 236) {
  const rows = cuts.slice(-6);
  if (!rows.length) return '<div class="line">No stones cut yet.</div>';
  const offsets = [0];
  for (let r = 1; r < rows.length; r++) {
    const cut = rows[r];
    const prev = rows[r - 1].word;
    const p = cut.clasp ? prev.indexOf(cut.clasp) : -1;
    offsets.push(p >= 0 ? offsets[r - 1] + p - cut.claspAt : offsets[r - 1]);
  }
  const min = Math.min(...offsets);
  const shifted = offsets.map((o) => o - min);
  const extent = Math.max(...rows.map((c, r) => shifted[r] + c.word.length));
  const tile = Math.max(13, Math.min(26, Math.floor(width / extent)));
  const html = rows.map((cut, r) => {
    const next = rows[r + 1];
    const keptAt = next && next.clasp ? cut.word.indexOf(next.clasp) : -1;
    const tiles = cut.word.toUpperCase().split('').map((ch, i) => {
      const held = cut.clasp && i >= cut.claspAt && i < cut.claspAt + cut.clasp.length;
      const kept = keptAt >= 0 && i >= keptAt && i < keptAt + next.clasp.length;
      return `<i class="${held ? 'held' : ''}${kept ? ' kept' : ''}" style="width:${tile - 2}px;height:${tile + 2}px;font-size:${Math.round(tile * 0.62)}px">${ch}</i>`;
    }).join('');
    const tag = cut.broken ? '<em class="br">BROKEN</em>' : '';
    return `<div class="stair-row"><span class="stair-tiles" style="padding-left:${shifted[r] * tile}px">${tiles}</span>${tag}<b class="num">${cut.value}</b></div>`;
  }).join('');
  return `<div class="stair">${html}</div>`;
}
