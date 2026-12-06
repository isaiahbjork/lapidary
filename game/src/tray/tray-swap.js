// Tumble the tray: all nine stones go back in the bag and nine fresh ones come out.
// A commission allows two tumbles; they cost no cut.
import { refillTray, TRAY_SIZE } from './tray-refill.js';

export function tumbleTray(tray, bag, random) {
  for (const c of tray) bag.splice(Math.floor(random() * (bag.length + 1)), 0, c);
  return refillTray([], [], bag).slice(0, TRAY_SIZE);
}
