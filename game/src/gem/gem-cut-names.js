// Each facet is set as a baguette-cut gem whose stone depends on its length.
export const GEM_BY_LENGTH = [
  null, null,
  { stone: 'amethyst', label: 'AMETHYST' },
  { stone: 'ruby', label: 'RUBY' },
  { stone: 'topaz', label: 'TOPAZ' },
  { stone: 'emerald', label: 'EMERALD' },
  { stone: 'sapphire', label: 'SAPPHIRE' },
  { stone: 'diamond', label: 'DIAMOND' },
];

export function gemForLength(len) {
  return GEM_BY_LENGTH[Math.min(len, 7)];
}

// A stone's grade by its value, shown on the ledger and the results card.
export function gradeForValue(value) {
  if (value >= 400) return 'FLAWLESS';
  if (value >= 200) return 'BRILLIANT';
  if (value >= 90) return 'FINE';
  if (value >= 30) return 'GOOD';
  return 'ROUGH';
}
