// How many cuts the commission has left; at zero the results card opens.
export function cutsLeft(state) {
  return state.cutsMax - state.cuts.length;
}
