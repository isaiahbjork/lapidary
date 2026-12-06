// Sets (or clears) the clasp the next word must be built around, noting which cut it came from.
export function setClasp(state, text) {
  state.clasp = text ? { text, from: state.cuts[state.cuts.length - 1]?.word ?? '' } : null;
}
