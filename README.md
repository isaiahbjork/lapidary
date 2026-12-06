# Lapidary

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/isaiahbjork/lapidary/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/isaiahbjork/lapidary/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Every word hides words.** Lapidary is a word game set on a gem cutter's bench. You cut a word from a tray of
nine letter stones, and the word itself pays nothing: only the words hiding inside it pay. Each hidden word is
set as a baguette-cut gem under the exact letters it spans (amethyst for two letters, ruby for three, topaz,
emerald, sapphire, diamond), and the cut is worth **hidden words × carats**, where carats are the letters
across all of them.

SPACESHIP hides SPA, PA, ACE, PACE, ACES, SPACE, PACES, SPACES, HI, HIP and SHIP: 11 words × 41 carats.
QUICKLY hides only QUICK.

Then the twist that makes it a chain: **keep one of the hidden words as the clasp** and build your next word
around it. The clasp's letters stay on the bench; every other letter comes from the tray. SHIPMENT hides SHIP;
keep SHIP, add S, P, A, C, E and you have SPACESHIP, which hides nine more. Drop the clasp and the chain
breaks: that cut pays half. So every cut is two decisions: which word hides the most, and which of its hidden
words gives the next cut the most room.

A letter that no hidden word touches turns to **dust**. A cut with no dust is **flawless** and pays double.
A hidden word shines only once per commission (the clasp excepted): cut it again and its gem is grey.
After each cut the client says what they think of the stone, and the necklace along the bench shows the chain.

## Play

Serve `game/` with any static server and open `index.html` in desktop Chrome. No install, no network.

- **A–Z** type from your tray and the clasp (or click the stones), **Enter** cuts, **Backspace** erases, **Esc** clears
- **1–9** (or a click on a gem) chooses which hidden word to keep as the next clasp
- **Tab** tumbles the tray for nine fresh stones (twice a commission)
- **?** opens the how-to-play screen

Each commission is eight cuts for a client, with three star targets. After every cut the game shows the
richest word that tray could have cut, and the results screen lists the one that got away.

Twelve commissions, 36 stars, a daily tray for every day of the year, 172,745 words you may cut (the
public-domain ENABLE list) and 26,752 everyday words that can hide inside them.

## Code

`game/src/` is split into small files with one job each: `words/` (the word book), `gem/` (slicing a word,
finding hidden words, dust, carat value, gem lanes), `chain/` (clasp rules, clasp choices, chain pay),
`tray/` (the bag, spelling from the tray, refills, tumbles), `commission/` (clients, stars, the daily tray,
what the client says), `play/` (a commission's state, checking and pricing a cut, best on offer, the steward
that plays staged scenes), `view/` and `input/`. Screenshots are real renders of staged scenes, for example
`?shot=play&c=11&words=women,shipment,spaceship&typed=palaces`.
