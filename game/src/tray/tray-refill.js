// After a cut, the stones it used leave the tray and new ones come from the bag.
// The tray always keeps at least three vowels and two consonants, so it never deals a dead hand.
import { VOWELS } from './letter-bag.js';

export const TRAY_SIZE = 9;

export function refillTray(tray, usedSlots, bag) {
  const kept = tray.filter((_, i) => !usedSlots.includes(i));
  while (kept.length < TRAY_SIZE && bag.length) kept.push(bag.shift());
  balanceVowels(kept, bag);
  return kept;
}

function balanceVowels(tray, bag) {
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
