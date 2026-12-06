// What the bench says when it refuses a cut: too short, not in the tray, nothing added to the clasp, not a word.
export const REFUSE_REASONS = {
  tooShort: () => 'A CUT NEEDS 3 LETTERS OR MORE',
  notInTray: (w) => `NOT IN YOUR TRAY: ${w.toUpperCase()}`,
  onlyTheClasp: () => 'ADD AT LEAST ONE STONE TO THE CLASP',
  notAWord: (w) => `${w.toUpperCase()} IS NOT IN THE WORD BOOK`,
};
