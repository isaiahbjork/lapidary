// After a cut, the stones it used leave the tray, new ones come from the bag, and the vowels are balanced.
import { balanceVowels } from './vowel-balance.js';

export const TRAY_SIZE = 9;

export function refillTray(tray, usedSlots, bag) {
  const kept = tray.filter((_, i) => !usedSlots.includes(i));
  while (kept.length < TRAY_SIZE && bag.length) kept.push(bag.shift());
  balanceVowels(kept, bag);
  return kept;
}
