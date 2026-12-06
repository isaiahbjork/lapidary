// A word that keeps the clasp extends the necklace and pays in full.
// A word that drops it breaks the chain and pays half. The first cut of a commission has no clasp.
export function chainPay(value, claspHeld, hadClasp) {
  if (!hadClasp || claspHeld) return { value, broken: false };
  return { value: Math.floor(value / 2), broken: true };
}

export { chainLength } from './chain-length.js';
