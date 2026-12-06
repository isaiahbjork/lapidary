// The next star a score is chasing: its target, how far short the score is, and which star it is (null when all are won).
export function nextStarTarget(score, stars) {
  const t = stars.find((s) => score < s);
  return t === undefined ? null : { target: t, short: t - score, star: stars.indexOf(t) + 1 };
}
