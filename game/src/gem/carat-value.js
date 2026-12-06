// What a cut is worth: hidden words x carats, where carats are the letters across every bright hidden word.
// SPACESHIP: 10 hidden words x 39 carats = 390, and no letter is dust, so it is FLAWLESS: x 2 = 780.
import { dustLetters } from './dust-letters.js';

export function caratValue(facets, wordLength) {
  const bright = facets.filter((f) => !f.dull);
  const carats = bright.reduce((sum, f) => sum + f.len, 0);
  const dust = dustLetters(wordLength, facets);
  const flawless = bright.length > 0 && dust.length === 0;
  const base = bright.length * carats;
  return { facetCount: bright.length, dullCount: facets.length - bright.length, carats, dust, flawless, value: flawless ? base * 2 : base };
}

export function caratEquation(word, v) {
  const head = `${word.toUpperCase()} HIDES ${v.facetCount} WORD${v.facetCount === 1 ? '' : 'S'}`;
  const sum = `${v.facetCount} × ${v.carats} CARATS${v.flawless ? ' × 2 FLAWLESS' : ` · ${v.dust.length} DUST`} = ${v.value.toLocaleString('en-US')}`;
  return { head, sum };
}
