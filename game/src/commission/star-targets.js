// How many stars a score has earned; the next target to chase is gathered from next-star-target.js.
export function starsEarned(score, stars) {
  return stars.filter((t) => score >= t).length;
}

export { nextStarTarget } from './next-star-target.js';
