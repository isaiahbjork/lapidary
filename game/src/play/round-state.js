// A commission in play: the tray, the bag, the cuts so far and the running score.
import { seededRandom } from '../util/seeded-random.js';
import { fillLetterBag } from '../tray/letter-bag.js';
import { refillTray } from '../tray/tray-refill.js';
import { CUTS_PER_COMMISSION, TUMBLES_PER_COMMISSION } from '../commission/clients.js';

export function startCommission(commission, index = 0) {
  const random = seededRandom(commission.seed * 7919 + 17);
  const bag = fillLetterBag(random);
  const tray = refillTray([], [], bag);
  return {
    commission,
    index,
    random,
    bag,
    tray,
    typed: '',
    cuts: [],
    alreadyCut: new Set(),
    score: 0,
    tumblesLeft: TUMBLES_PER_COMMISSION,
    cutsMax: CUTS_PER_COMMISSION,
    message: null,
    phase: 'play',
  };
}

export function cutsLeft(state) {
  return state.cutsMax - state.cuts.length;
}
