// The twelve commissions of the workshop's year. Each client brings a seed for the bag,
// a name for the piece, and three star targets for eight cuts.
export const COMMISSIONS = [
  { name: "The Baker's Wedding Band", client: 'Mrs Penhallow, baker', seed: 11, stars: [180, 380, 620] },
  { name: 'A Brooch for the Ferryman', client: 'Old Tam of the ferry', seed: 23, stars: [190, 395, 640] },
  { name: "The Mayor's Watch Fob", client: 'Mayor Quillon', seed: 37, stars: [200, 410, 660] },
  { name: "The Lighthouse Keeper's Ring", client: 'Ada Lune, keeper', seed: 41, stars: [210, 425, 680] },
  { name: 'A Locket for the Twins', client: 'The Ashby twins', seed: 53, stars: [220, 440, 700] },
  { name: "The Choir's Pendant", client: 'Brother Anselm', seed: 67, stars: [230, 455, 720] },
  { name: "The Gardener's Hatpin", client: 'Miss Vetch', seed: 71, stars: [240, 470, 740] },
  { name: 'A Clasp for the Cartographer', client: 'Ines Morrow', seed: 83, stars: [250, 485, 760] },
  { name: "The Astronomer's Cufflinks", client: 'Dr Halloran', seed: 97, stars: [260, 500, 780] },
  { name: "The Harbourmaster's Seal", client: 'Captain Ruddle', seed: 101, stars: [270, 515, 800] },
  { name: 'A Tiara for the Winter Ball', client: 'Lady Ermine', seed: 113, stars: [280, 530, 820] },
  { name: "The Queen's Own Diadem", client: 'Her Majesty', seed: 127, stars: [300, 600, 1000] },
];

export const CUTS_PER_COMMISSION = 8;
export const TUMBLES_PER_COMMISSION = 2;
export const STAR_COUNT = COMMISSIONS.length * 3;
