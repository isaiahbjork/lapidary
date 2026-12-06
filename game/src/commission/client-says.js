// What the client says when a stone is set before them: one line of feedback on every cut,
// in their own voice, so a player hears what went right or wrong.
export function clientSays(cut) {
  if (!cut) return 'Show me what hides in your words.';
  const w = cut.word.toUpperCase();
  if (cut.broken && cut.facetCount <= 1) return `You let the clasp go, and ${w} hides almost nothing. Half pay, I'm afraid.`;
  if (cut.broken) return `A fine stone, but you dropped the clasp. The chain is broken: half pay.`;
  if (cut.facetCount === 0) return `${w}? Not one word hides in it. That is rough rock.`;
  if (cut.flawless && cut.facetCount >= 8) return `${cut.facetCount} words in ${w} and not a grain of dust. Splendid!`;
  if (cut.flawless) return `No dust at all. Every letter of ${w} sits in a hidden word.`;
  if (cut.dust.length >= 2) return `${cut.dust.length} letters of ${w} fell to dust. Cut closer next time.`;
  if (cut.dullCount >= 2) return `${cut.dullCount} of those I have seen before. Show me new words.`;
  return `${cut.facetCount} hidden words. ${cut.dust.length ? 'One letter to dust.' : 'Clean work.'}`;
}
