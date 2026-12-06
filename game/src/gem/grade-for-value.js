// A stone's grade by its value (ROUGH to FLAWLESS), shown on the ledger and the results card.
export function gradeForValue(value) {
  if (value >= 400) return 'FLAWLESS';
  if (value >= 200) return 'BRILLIANT';
  if (value >= 90) return 'FINE';
  if (value >= 30) return 'GOOD';
  return 'ROUGH';
}
