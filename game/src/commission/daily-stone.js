// The daily tray: one commission a day for a year, seeded by the date, the same for every player.
import { seedFromText } from '../util/seed-from-text.js';

export const DAILY_COUNT = 365;

export function dailyCommission(date = new Date()) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const dayOfYear = Math.min(DAILY_COUNT, Math.floor((date.getTime() - start) / 86400000));
  const seed = seedFromText(`lapidary-${date.getUTCFullYear()}-${dayOfYear}`);
  return {
    name: `Daily Tray No. ${dayOfYear}`,
    client: 'The counter, open to all',
    seed,
    stars: [250, 450, 700],
    daily: true,
  };
}
