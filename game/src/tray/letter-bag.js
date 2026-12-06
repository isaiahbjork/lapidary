// The bag of letter-stones a commission draws from: every stone from the counts, shuffled by the seed.
import { BAG_COUNTS } from './bag-counts.js';
import { shuffleBag } from './shuffle-bag.js';

export function fillLetterBag(random) {
  const bag = [];
  for (const [letter, count] of Object.entries(BAG_COUNTS)) for (let i = 0; i < count; i++) bag.push(letter);
  return shuffleBag(bag, random);
}

export { VOWELS } from './vowels.js';
export { BAG_SIZE } from './bag-counts.js';
