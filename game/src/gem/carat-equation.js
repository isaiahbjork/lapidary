// Writes a cut's worth as the headline sum: "SPACESHIP HIDES 10 WORDS" over "10 × 39 CARATS × 2 FLAWLESS = 780".
export function caratEquation(word, v) {
  const head = `${word.toUpperCase()} HIDES ${v.facetCount} WORD${v.facetCount === 1 ? '' : 'S'}`;
  const sum = `${v.facetCount} × ${v.carats} CARATS${v.flawless ? ' × 2 FLAWLESS' : ` · ${v.dust.length} DUST`} = ${v.value.toLocaleString('en-US')}`;
  return { head, sum };
}
