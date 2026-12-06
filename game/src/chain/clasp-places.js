// Every place the clasp sits inside a word, as start indexes (none when there is no clasp).
export function claspPlaces(word, clasp) {
  const places = [];
  if (!clasp) return places;
  for (let i = word.indexOf(clasp); i >= 0; i = word.indexOf(clasp, i + 1)) places.push(i);
  return places;
}
