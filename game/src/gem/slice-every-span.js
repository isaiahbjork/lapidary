// Every contiguous span of a word of two letters or more, longest last.
// PLANETS has 21 such spans (PL, LA ... PLANET, LANETS, PLANETS): each is a place a hidden word could sit.
export function sliceEverySpan(word) {
  const spans = [];
  for (let len = 2; len <= word.length; len++) {
    for (let start = 0; start + len <= word.length; start++) {
      spans.push({ start, len, text: word.slice(start, start + len) });
    }
  }
  return spans;
}
