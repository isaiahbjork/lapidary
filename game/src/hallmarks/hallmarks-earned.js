// Which hallmarks a finished commission earned, in list order, for the results screen.
import { HALLMARKS } from './hallmark-list.js';

export function hallmarksEarned(state) {
  return HALLMARKS.map((h) => ({ name: h.name, earned: !!h.test(state) }));
}

export const HALLMARK_COUNT = HALLMARKS.length;
