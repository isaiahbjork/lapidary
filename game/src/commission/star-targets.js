// How many stars a score has earned, and what the next target is.
export function starsEarned(score, stars) {
  return stars.filter((t) => score >= t).length;
}

export function nextStarTarget(score, stars) {
  const t = stars.find((s) => score < s);
  return t === undefined ? null : { target: t, short: t - score, star: stars.indexOf(t) + 1 };
}
