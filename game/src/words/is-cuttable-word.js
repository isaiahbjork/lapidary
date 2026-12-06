// Whether a typed word may be cut: three letters or more and in the full word book.
import { allWords } from './word-sets.js';

export function isCuttableWord(word) {
  return word.length >= 3 && allWords.has(word.toLowerCase());
}
