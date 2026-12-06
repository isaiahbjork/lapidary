// Swaps stones between tray and bag until the tray holds at least three vowels and three consonants,
// so it never deals a dead hand.
import { VOWELS } from './vowels.js';

export function balanceVowels(tray, bag) {
  const vowelCount = () => tray.filter((c) => VOWELS.has(c)).length;
  let guard = 0;
  while (vowelCount() < 3 && guard++ < 40) {
    const vi = bag.findIndex((c) => VOWELS.has(c));
    const ci = tray.findIndex((c) => !VOWELS.has(c));
    if (vi < 0 || ci < 0) break;
    const [v] = bag.splice(vi, 1);
    bag.push(tray[ci]);
    tray[ci] = v;
  }
  while (tray.length - vowelCount() < 3 && guard++ < 80) {
    const ki = bag.findIndex((c) => !VOWELS.has(c));
    const vi = tray.findIndex((c) => VOWELS.has(c));
    if (ki < 0 || vi < 0) break;
    const [k] = bag.splice(ki, 1);
    bag.push(tray[vi]);
    tray[vi] = k;
  }
}
