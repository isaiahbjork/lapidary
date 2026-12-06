// The tray slots a word needs around the clasp, and where the clasp sits; null if the tray cannot supply it.
// Without a clasp (or when the word drops it) the whole word comes from the tray.
import { claspPlaces } from './clasp-places.js';
import { traySlotsFor } from '../tray/tray-slots-for.js';

export function slotsAroundClasp(word, clasp, tray) {
  for (const at of claspPlaces(word, clasp)) {
    const rest = word.slice(0, at) + word.slice(at + clasp.length);
    const slots = traySlotsFor(rest, tray);
    if (slots) return { slots, claspAt: at, held: true };
  }
  const slots = traySlotsFor(word, tray);
  return slots ? { slots, claspAt: -1, held: false } : null;
}
