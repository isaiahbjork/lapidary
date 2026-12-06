// Shuffles the bag in place (Fisher-Yates) with the commission's seeded random, so every deal repeats.
export function shuffleBag(bag, random) {
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag;
}
