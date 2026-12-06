// The card that says, in play, what makes this word game unlike others: nothing is hidden for you to find.
// You build the word, it pays only for what hides inside it, and one of those words seeds your next.
export function whatsNewCardHtml(bestLine) {
  return `<div class="card new-card"><h3>NEW KIND OF WORD GAME</h3>
    <div class="line"><b>Not a word search. Not anagrams.</b> You build the word. It pays only for the words inside it, and one of them becomes the seed of your next word.</div>
    ${bestLine}</div>`;
}
