// Which stone a facet is set in, by its length: two letters make an amethyst, seven or more a diamond.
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
