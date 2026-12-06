// The bag of letter-stones a commission draws from: 98 stones weighted like everyday English.
const BAG_COUNTS = {
  e: 12, a: 9, i: 8, o: 8, t: 7, n: 7, r: 7, s: 6, l: 5, u: 4, d: 4, h: 4, g: 3, m: 3, p: 3,
  c: 3, b: 2, f: 2, w: 2, y: 2, k: 1, v: 1, j: 1, x: 1, q: 1, z: 1,
};

export const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

export function fillLetterBag(random) {
  const bag = [];
  for (const [letter, count] of Object.entries(BAG_COUNTS)) for (let i = 0; i < count; i++) bag.push(letter);
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag;
}

export const BAG_SIZE = Object.values(BAG_COUNTS).reduce((a, b) => a + b, 0);
