// The necklace drawn along the foot of the bench: every cut so far as a bead, joined by gold links
// that name the clasp each word was built around, ending in the clasp the next word must hold.
export function necklaceStripHtml(state) {
  const cuts = state.cuts.slice(-4);
  if (!cuts.length) return '';
  const skipped = state.cuts.length - cuts.length;
  const parts = [];
  if (skipped > 0) parts.push(`<span class="nk-more">+${skipped}</span>`);
  cuts.forEach((cut, i) => {
    if (i > 0 || skipped > 0) {
      parts.push(cut.clasp
        ? `<span class="nk-link"><i></i><em>${cut.clasp.toUpperCase()}</em><i></i></span>`
        : '<span class="nk-link broken"><i></i><em>BROKEN</em><i></i></span>');
    }
    const tier = cut.value >= 300 ? 'g6' : cut.value >= 150 ? 'g5' : cut.value >= 60 ? 'g4' : cut.value >= 20 ? 'g3' : 'g2';
    parts.push(`<span class="nk-bead ${tier}">${cut.word.toUpperCase()}<small>${cut.value}</small></span>`);
  });
  if (state.clasp && state.phase === 'play') parts.push(`<span class="nk-link next"><i></i><em>${state.clasp.text.toUpperCase()}</em><i></i></span><span class="nk-bead open">NEXT ?</span>`);
  return `<div class="necklace"><span class="nk-title">NECKLACE</span>${parts.join('')}</div>`;
}
