// Whether a word can be spelled from the stones in the tray, each stone used once.
import { traySlotsFor } from './tray-slots-for.js';

export function canSpellFromTray(word, tray) {
  return traySlotsFor(word, tray) !== null;
}

export { traySlotsFor };
