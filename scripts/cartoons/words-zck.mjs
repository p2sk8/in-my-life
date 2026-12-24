import {
  NAVY,
  PAPER,
  CORAL,
  RED,
  TEAL,
  GOLD,
  SAGE,
  MAUVE,
  SKY,
  WOOD,
  BARK,
  STONE,
  SLATE,
  DARK,
  TEAR,
  path,
  line,
  circle,
  oval,
  rect,
  each,
  cat,
  WHITE,
  GINGER,
  BROWN,
  GREY,
  heart,
  star,
  clock,
  tri,
  at,
  tick,
  cross,
  arrow,
  bubble,
  thought,
  table,
  box,
  house,
  tree,
  sun,
  moon,
  stars,
  crown,
  helmet,
  glasses,
  topHat,
  chefHat,
  SUIT,
  stage,
  dash,
  door,
  book,
  closed,
  page,
  suitcase,
  mug,
  bowl,
  flower,
  leaf,
  butterfly,
  fish,
  flag,
  balloon,
  horn,
  lens,
  gift,
  cloud,
  rain,
  rainbow,
  rock,
  cap,
  text,
  hill,
  hall,
  boat,
  stairs,
} from './art.mjs'
import { dotted, ring, curve, note, guitar, straw, building } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCK = {
  atmosphere: stage(
    'night',
    0,
    // Earth globe floating in starry space wrapped in a glowing translucent sky-blue atmospheric layer admired by our cat!
    stars([
      [32, 30],
      [74, 48],
      [268, 34],
      [292, 86],
      [248, 128],
    ]),
    // Glowing outer atmosphere halo around Earth
    circle(194, 90, 62, '#a8d8f044'),
    ring(194, 90, 56, '#bfe8ff', 6),
    circle(194, 90, 44, '#4e8bb5'),
    path('M170 72Q188 58 214 68Q220 88 200 100Q176 102 170 72Z', SAGE),
    path('M192 106Q214 102 224 116Q208 128 188 122Z', SAGE),
    cat(66, 172, 0.86, { ...GRIN, look: 3, right: [122, 108] }),
  ),
  characteristic: stage(
    'gold',
    0,
    // Tall spotted giraffe standing beside the cat with a magnifying ring spotlighting its signature long spotted neck!
    // Cute spotted giraffe on right
    rect(218, 118, 10, 34, '#e3b254', 3),
    rect(256, 118, 10, 34, '#e3b254', 3),
    oval(242, 112, 30, 18, '#e3b254'),
    // Long giraffe neck & head
    rect(210, 42, 16, 68, '#e3b254', 6),
    oval(214, 38, 16, 11, '#e3b254'),
    circle(208, 36, 2.5, DARK),
    line('M216 28V18M224 28V18', BARK, 3),
    circle(216, 18, 3.5, BARK),
    circle(224, 18, 3.5, BARK),
    // Distinct brown spots on neck & body
    circle(218, 62, 4, BARK),
    circle(216, 82, 4.5, BARK),
    circle(244, 108, 5, BARK),
    circle(258, 114, 4, BARK),
    // Highlight ring emphasizing the long spotted neck characteristic!
    ring(218, 72, 26, RED, 3.5),
    cat(76, 172, 0.88, { ...HAPPY, look: 3, right: [152, 84] }),
  ),
  seriously: stage(
    'grey',
    0,
    // Two cats sitting solemnly across a desk having a grave, earnest discussion while a silly party balloon sits crossed out!
    cat(86, 146, 0.8, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 3,
      right: [144, 122],
      shadow: false,
    }),
    cat(234, 146, 0.8, {
      ...GINGER,
      eyes: 'open',
      brows: 'sad',
      mouth: 'flat',
      look: -3,
      shadow: false,
    }),
    table(160, 172, 212, 44, WOOD),
    bubble(160, 46, 56, 38, 134, 78, PAPER),
    line('M160 34V48', RED, 5),
    circle(160, 56, 3, RED),
    // Crossed-out silly party balloon in top-right corner ("no joking")
    balloon(282, 42, 0.56, CORAL),
    cross(282, 44, 1.0, RED),
  ),
  commission: stage(
    'blue',
    0,
    // Official investigative panel of three suited cats seated together behind a long formal bench with magnifying lens & reports!
    // Official badge on wall behind panel
    circle(160, 34, 18, GOLD),
    star(160, 34, 0.9, PAPER),
    cat(84, 144, 0.72, {
      ...GREY,
      ...SUIT,
      eyes: 'open',
      mouth: 'flat',
      hat: glasses(DARK),
      shadow: false,
    }),
    cat(160, 144, 0.76, {
      ...SUIT,
      eyes: 'open',
      mouth: 'flat',
      shadow: false,
    }),
    cat(236, 144, 0.72, {
      ...GINGER,
      ...SUIT,
      eyes: 'open',
      mouth: 'flat',
      shadow: false,
    }),
    table(160, 172, 252, 46, WOOD),
    closed(112, 126, 40, NAVY),
    page(160, 118, 36, 20, 0),
    lens(212, 114, 0.62, 24),
  ),
  practical: stage(
    'mint',
    0,
    // Muddy rain puddle: silly jeweled crown slipper crossed out on left vs sensible sturdy yellow rain boot on right!
    cloud(160, 26, SLATE, 0.9),
    rain([
      [124, 46],
      [160, 52],
      [196, 46],
    ]),
    // Left: impractical fancy tiny slipper crossed out
    rect(114, 86, 68, 52, PAPER, 8),
    path('M128 124Q148 128 168 118L164 112Q148 120 132 114Z', CORAL),
    star(148, 108, 0.5, GOLD),
    cross(148, 112, 1.1, RED),
    // Right: sturdy practical yellow rain boot standing solidly in puddle with green tick!
    oval(244, 152, 34, 9, '#6fa6c4'),
    path('M226 98H252V134H272Q280 134 280 146H226Z', GOLD),
    rect(226, 98, 26, 8, RED, 2),
    tick(278, 78, 1.1, SAGE),
    cat(58, 172, 0.88, { ...GRIN, look: 3, right: [116, 118] }),
  ),
  expectation: stage(
    'sand',
    0,
    // Eager smiling cat waiting by a mailbox looking down the path, picturing a bright red gift parcel arriving soon!
    // Mailbox on post
    rect(134, 104, 8, 48, BARK, 2),
    path('M114 86Q114 70 138 70H162V104H114Z', TEAL),
    rect(144, 78, 5, 22, RED, 1),
    cat(72, 172, 0.88, { ...GRIN, look: 3, right: [120, 118] }),
    thought(234, 62, 118, 82, 134, 92, PAPER),
    gift(234, 82, 1.15, RED),
    star(194, 42, 0.75, GOLD),
    star(274, 42, 0.75, GOLD),
  ),
  outcome: stage(
    'green',
    0,
    // Clear cause -> result: small potted sprout being watered on left -> arrow -> rich basket of ripe red apples on right!
    // Input on left: tiny sprout in pot
    rect(34, 128, 36, 24, '#c97a62', 3),
    leaf(52, 126, 0.65, -22, SAGE),
    leaf(52, 126, 0.65, 22, SAGE),
    arrow(86, 120, 128, 120, GOLD, 5),
    // Rich final outcome on right: full basket overflowing with apples & blooming flower!
    path('M146 124H234L222 154H158Z', WOOD),
    circle(166, 118, 12, RED),
    circle(190, 114, 13, RED),
    circle(214, 118, 12, RED),
    circle(178, 104, 11, GOLD),
    circle(202, 104, 11, RED),
    star(190, 74, 1.0, GOLD),
    cat(270, 172, 0.82, { ...GRIN, look: -3, left: [232, 118] }),
  ),
  explanation: stage(
    'sky',
    0,
    // Teacher cat pointing to a clear visual board (cloud -> rain -> flower) while previously puzzled ginger cat gets a lightbulb!
    rect(96, 18, 146, 78, PAPER, 8),
    cloud(126, 48, SLATE, 0.45),
    rain([
      [120, 62],
      [132, 62],
    ]),
    arrow(152, 56, 176, 56, TEAL, 3.5),
    flower(208, 84, 34, CORAL, 0.9),
    cat(60, 172, 0.84, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [112, 104],
    }),
    cat(264, 172, 0.84, { ...GINGER, ...GRIN, look: -3 }),
    circle(264, 42, 12, '#f6d658'),
    rect(260, 53, 8, 5, SLATE, 2),
  ),
  declare: stage(
    'gold',
    0,
    // Herald cat standing cleanly BEHIND a stone balcony announcing through a red horn while holding up a sealed scroll!
    cat(96, 134, 0.78, {
      ...SUIT,
      ...GRIN,
      look: 3,
      left: [50, 92],
      right: [148, 86],
      shadow: false,
    }),
    // Stone balcony rail drawn in front of cat
    rect(26, 114, 146, 40, STONE, 4),
    rect(22, 106, 154, 12, PAPER, 3),
    // Unrolled official scroll in left paw
    rect(34, 62, 28, 36, '#fff8de', 3),
    circle(48, 88, 5, RED),
    // Red megaphone horn held in right paw with bold announcement rays!
    horn(172, 76, 0.95, -14),
    dash('M206 56l20 -12M212 74h22M206 92l20 12', RED, 4.5),
    cat(262, 172, 0.66, { ...GINGER, eyes: 'open', mouth: 'open', look: -3 }),
  ),
  ordinary: stage(
    'sand',
    0,
    // Shelf with three plain simple everyday mugs (cat happily chooses one) beside a flashy jeweled gold crown chalice!
    table(196, 172, 184, 44, WOOD),
    // Three plain matching everyday mugs with crisp contrast against sand wall
    mug(136, 128, 0.88, '#959eb0'),
    mug(174, 128, 0.88, '#959eb0'),
    mug(212, 128, 0.88, '#959eb0'),
    // One flashy sparkling golden jeweled chalice on far right for contrast
    path('M246 98H274Q272 118 260 120Q248 118 246 98Z', GOLD),
    rect(257, 118, 6, 10, GOLD),
    rect(250, 124, 20, 4, GOLD),
    circle(260, 108, 4, RED),
    star(260, 82, 0.75, GOLD),
    cat(64, 172, 0.88, { ...HAPPY, look: 3, right: [122, 118] }),
  ),
  anywhere: stage(
    'sky',
    0,
    // Traveler cat with suitcase in the center with four dotted paths fanning out to mountains, beach sun, cottage, and city!
    // Top-left: snowy mountain
    hill(54, 66, 62, 42, '#7d9cb3', PAPER),
    // Top-right: sunny palm/sun beach
    sun(268, 40, 13),
    oval(268, 68, 28, 8, GOLD),
    // Bottom-left: cozy forest cottage
    house(48, 152, 0.68, PAPER, RED),
    // Bottom-right: city building
    building(272, 152, 42, 56, SLATE, '#dcebf2'),
    // Four open travel arrows fanning out in every direction from the cat
    arrow(128, 82, 90, 58, RED, 3.5),
    arrow(192, 82, 232, 58, RED, 3.5),
    arrow(122, 126, 86, 138, RED, 3.5),
    arrow(198, 126, 236, 138, RED, 3.5),
    suitcase(194, 168, 0.62, BARK),
    cat(154, 172, 0.76, { ...GRIN }),
  ),
  personality: stage(
    'lilac',
    0,
    // Two distinct friends standing side by side with vivid contrasting inner clouds: lively musical extrovert vs calm booklover!
    // Left cat: lively musical outgoing personality
    cat(82, 172, 0.84, { ...GRIN, look: 3 }),
    thought(82, 48, 118, 64, 82, 84, PAPER),
    guitar(62, 62, 0.34, -24),
    note(92, 44, RED, 0.78),
    star(114, 52, 0.78, GOLD),
    // Right cat: calm reflective bookish personality
    cat(238, 172, 0.84, { ...GINGER, ...HAPPY, hat: glasses(DARK), look: -3 }),
    thought(238, 48, 118, 64, 238, 84, PAPER),
    book(222, 60, 0.65, TEAL),
    mug(266, 60, 0.66, CORAL),
  ),
  fellow: stage(
    'green',
    0,
    // Two hiker cats wearing matching red caps and backpacks strolling cheerfully together as buddies along a sunny trail!
    sun(276, 34, 14),
    tree(44, 150, 1.0, SAGE),
    cat(118, 172, 0.86, { ...GRIN, hat: cap(RED), look: 3, right: [160, 128] }),
    cat(202, 172, 0.86, {
      ...GINGER,
      ...GRIN,
      hat: cap(RED),
      look: -3,
      left: [160, 128],
    }),
    heart(160, 56, 1.0, CORAL),
  ),
  constant: stage(
    'blue',
    0,
    // Three consecutive time panels (morning, noon, night) ALL showing the exact same steady rain falling nonstop without pause!
    each(
      [
        [20, '#e6eef5', sun(80, 54, 8)],
        [118, '#dce6f0', sun(160, 52, 9)],
        [216, '#8f9cc4', moon(276, 52, 9)],
      ],
      ([x, bg, sky]) =>
        rect(x, 26, 84, 124, bg, 8) +
        sky +
        cloud(x + 42, 76, SLATE, 0.58) +
        rain([
          [x + 26, 94],
          [x + 44, 98],
          [x + 62, 94],
        ]) +
        rain([
          [x + 24, 120],
          [x + 44, 124],
          [x + 64, 120],
        ]),
    ),
  ),
  ideal: stage(
    'gold',
    0,
    // Dreamy idyllic sunny cottage with rainbow, bright flowers, sparkling stars, and beaming cat with a heart!
    rainbow(196, 148, 88),
    sun(272, 34, 15),
    house(196, 148, 1.15, PAPER, RED),
    flower(126, 152, 26, CORAL, 0.9),
    flower(266, 152, 26, GOLD, 0.9),
    star(132, 42, 0.85, GOLD),
    star(196, 26, 0.95, GOLD),
    cat(68, 172, 0.86, { ...GRIN, look: 3 }),
    heart(68, 52, 0.95, CORAL),
  ),
  folk: stage(
    'sand',
    0,
    // Warm village gathering of four everyday ordinary townsfolk cats (straw hat, glasses, apron, cap) smiling together!
    house(48, 148, 0.72, PAPER, TEAL),
    house(272, 148, 0.72, PAPER, RED),
    cat(64, 172, 0.72, { ...GINGER, ...HAPPY, hat: straw, look: 3 }),
    cat(128, 172, 0.74, { ...HAPPY, hat: cap(RED), look: 2 }),
    cat(192, 172, 0.72, { ...WHITE, ...HAPPY, hat: chefHat, look: -2 }),
    cat(256, 172, 0.72, { ...GREY, ...HAPPY, hat: glasses(DARK), look: -3 }),
  ),
  tone: stage(
    'rose',
    0,
    // Two speech bubbles side by side showing voice tone: gentle smooth blue music waves with heart vs sharp jagged red spikes!
    // Left: Gentle kind tone
    cat(66, 172, 0.82, { ...HAPPY, look: 3 }),
    bubble(84, 46, 114, 52, 70, 86, PAPER),
    curve('M42 52Q56 34 70 52Q84 70 98 52', TEAL, 4),
    heart(122, 48, 0.85, CORAL),
    // Right: Harsh angry tone
    cat(254, 172, 0.82, {
      ...GREY,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: -3,
    }),
    bubble(236, 46, 114, 52, 250, 86, PAPER),
    line('M192 54L204 34L216 60L228 32L240 60L252 36L264 56', RED, 4),
  ),
  phase: stage(
    'night',
    0,
    // Four clear distinct moon phases across a starry night sky (crescent -> half -> gibbous -> full), one ringed in gold!
    stars([
      [30, 26],
      [116, 22],
      [202, 26],
      [290, 24],
    ]),
    // Phase 1: Thin crescent
    circle(56, 72, 20, '#f3ecd0'),
    circle(64, 70, 18, '#8f9cc4'),
    // Phase 2: Half moon (highlighted in gold ring!)
    circle(124, 72, 20, '#f3ecd0'),
    rect(124, 50, 24, 44, '#8f9cc4'),
    ring(124, 72, 28, GOLD, 4),
    // Phase 3: Full bright moon
    circle(196, 72, 20, '#f3ecd0'),
    // Phase 4: Waning crescent
    circle(264, 72, 20, '#f3ecd0'),
    circle(256, 70, 18, '#8f9cc4'),
    cat(124, 174, 0.64, { ...GRIN }),
  ),
  frequently: stage(
    'mint',
    0,
    // Weekly wall calendar showing bright red dots on ALMOST EVERY SINGLE DAY (10 of 12 squares marked!) while cat points!
    rect(114, 24, 184, 122, PAPER, 8),
    rect(114, 24, 184, 22, TEAL, 6),
    each([0, 1, 2], (r) =>
      each([0, 1, 2, 3], (c) => {
        const x = 132 + c * 40
        const y = 60 + r * 28
        const marked = !(r === 1 && c === 1) && !(r === 2 && c === 3)
        return (
          rect(x, y, 28, 20, '#edf2f5', 4) +
          (marked ? circle(x + 14, y + 10, 6.5, RED) : '')
        )
      }),
    ),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [112, 108] }),
  ),
  impression: stage(
    'sand',
    0,
    // Smiling cat pressing its paw into soft clay leaving a crisp clear pawprint mark, while friend remembers it warmly!
    // Soft clay block on table with crisp indented pawprint
    table(158, 172, 118, 42, WOOD),
    rect(122, 106, 72, 22, '#d8b48a', 5),
    circle(158, 118, 7, BARK),
    circle(148, 111, 3.5, BARK),
    circle(158, 108, 3.5, BARK),
    circle(168, 111, 3.5, BARK),
    cat(66, 172, 0.84, { ...GRIN, look: 3, right: [128, 114] }),
    // Friend on right carrying a lasting star memory impression in its mind
    cat(254, 172, 0.84, { ...GINGER, ...HAPPY, look: -3 }),
    thought(246, 44, 88, 48, 252, 82, PAPER),
    star(246, 44, 1.25, GOLD),
  ),
  unable: stage(
    'grey',
    0,
    // Straining cat sweating and tugging with all its might at a huge immovable grey boulder that won't budge, red X above!
    rock(224, 154, 1.85, SLATE),
    cat(116, 172, 0.88, {
      ...SAD,
      eyes: 'cry',
      look: 3,
      right: [174, 128],
    }),
    path('M82 72Q87 82 82 86Q77 82 82 72Z', TEAR),
    cross(224, 52, 1.2, RED),
  ),
  impose: stage(
    'rose',
    0,
    // Tall stern grey cat in top hat placing a heavy stamped rule-block down onto a small reluctant ginger cat's desk!
    cat(86, 172, 0.94, {
      ...GREY,
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      hat: topHat,
      look: 3,
      right: [164, 100],
    }),
    // Heavy rule block pressed firmly downward onto the smaller cat's table
    table(196, 172, 104, 42, WOOD),
    rect(158, 92, 66, 36, RED, 5),
    text(170, 104, [42, 32], 10, PAPER, 4),
    arrow(191, 52, 191, 86, DARK, 5),
    cat(264, 172, 0.72, { ...GINGER, ...SAD, eyes: 'open', look: -3 }),
  ),
  closely: stage(
    'mint',
    0,
    // Two smiling cats sitting snug shoulder-to-shoulder right next to each other on a wooden park bench!
    // Park bench
    rect(64, 114, 192, 16, WOOD, 4),
    rect(64, 134, 192, 12, WOOD, 4),
    rect(78, 114, 10, 56, BARK, 2),
    rect(232, 114, 10, 56, BARK, 2),
    // Two cats sitting right next to each other closely
    cat(130, 152, 0.84, { ...HAPPY, look: 3, shadow: false }),
    cat(190, 152, 0.84, { ...GINGER, ...HAPPY, look: -3, shadow: false }),
    heart(160, 32, 1.05, CORAL),
  ),
  county: stage(
    'green',
    0,
    // Map of a state divided into neat jigsaw county regions, with ONE golden county highlighted containing its own little town hall!
    rect(112, 24, 188, 128, '#e8efe6', 10),
    // Neighboring counties in soft pastel greens/blues
    path('M124 36H202V92H124Z', '#c3d9c5'),
    path('M206 36H288V84H206Z', '#cde0d4'),
    path('M124 96H192V140H124Z', '#bdd4c4'),
    // One highlighted county with golden border and tiny local hall inside!
    path('M196 88H288V140H196Z', '#fff4cc'),
    `<rect x="196" y="88" width="92" height="52" fill="none" stroke="${RED}" stroke-width="3.5"/>`,
    hall(242, 134, 0.48),
    cat(60, 172, 0.88, { ...HAPPY, look: 3, right: [120, 110] }),
  ),
  implement: stage(
    'sky',
    0,
    // Park blueprint cleanly at top-left -> arrow down -> hard-hat cat actually building real house & trees!
    rect(16, 14, 86, 58, NAVY, 6),
    tree(44, 66, 0.42, '#bfe3f7'),
    house(76, 66, 0.38, '#bfe3f7', GOLD),
    curve('M108 42Q156 38 176 76', RED, 4.5),
    tri(168, 70, 178, 84, 184, 68, RED),
    // Real park being built right now below!
    tree(252, 152, 1.15, SAGE),
    house(198, 152, 0.86, PAPER, RED),
    cat(96, 174, 0.74, {
      ...GRIN,
      hat: helmet(GOLD),
      look: 3,
      right: [148, 126],
    }),
  ),
  advise: stage(
    'sand',
    0,
    // Wise older grey cat in glasses pointing out the safe sunny bridge route on a map while young cat traveler listens!
    table(160, 172, 148, 42, WOOD),
    rect(116, 114, 88, 16, '#ecd2a0', 3),
    cat(76, 172, 0.86, {
      ...GREY,
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [134, 118],
    }),
    bubble(142, 46, 108, 48, 106, 86, PAPER),
    curve('M102 58Q142 32 182 58', WOOD, 5),
    tick(178, 36, 0.72, SAGE),
    cat(244, 172, 0.84, { ...GRIN, look: -3, left: [194, 124] }),
  ),
  acknowledge: stage(
    'mint',
    0,
    // Honest cat looking at a spilled paint/broken pot, placing paw calmly to its chest with a green tick bubble admitting truth!
    at(238, 150, mug(0, 0, 1.0, RED), 1, 76),
    oval(260, 160, 18, 5, TEAR),
    cat(116, 172, 0.88, { ...HAPPY, look: 3, right: [176, 126] }),
    bubble(174, 48, 76, 46, 142, 86, PAPER),
    tick(174, 48, 1.25, SAGE),
  ),
  remark: stage(
    'gold',
    0,
    // Two friends strolling past a giant blooming sunflower; navy cat smiles and makes a cheerful passing flower comment!
    // Giant blooming sunflower on right
    line('M258 152V74', SAGE, 6),
    circle(258, 66, 24, GOLD),
    circle(258, 66, 12, BARK),
    leaf(258, 122, 0.75, -45, SAGE),
    leaf(258, 112, 0.75, 45, SAGE),
    cat(66, 172, 0.84, { ...GRIN, look: 3, right: [118, 116] }),
    bubble(112, 42, 74, 42, 86, 82, PAPER),
    star(112, 42, 1.05, GOLD),
    cat(172, 172, 0.82, { ...GINGER, ...HAPPY, look: -3 }),
  ),
  intention: stage(
    'blue',
    0,
    // Cat holding a paint roller facing a blank plain wall while picturing a vibrant colorful rainbow mural painted on it!
    // Blank plain white wall on right
    rect(152, 26, 144, 124, PAPER, 6),
    // Thought bubble showing cat's clear intended colorful rainbow mural!
    thought(224, 78, 112, 74, 134, 108, '#eef6fa'),
    rainbow(224, 98, 36),
    sun(256, 62, 8),
    // Paint roller held in cat's paw
    line('M114 118L136 96', BARK, 4),
    rect(128, 86, 20, 10, CORAL, 3),
    cat(72, 172, 0.88, { ...GRIN, look: 3, right: [120, 112] }),
  ),
  variable: stage(
    'lilac',
    0,
    // Interactive weather slider/dial panel switching smoothly between sun, cloud, and rain icons as the cat slides the knob!
    rect(114, 30, 184, 108, PAPER, 10),
    // Three changeable states across the top of the panel
    sun(148, 64, 12),
    cloud(206, 68, SLATE, 0.45),
    cloud(264, 62, SLATE, 0.42),
    rain([
      [258, 76],
      [270, 76],
    ]),
    // Slider track with movable red knob & double-headed arrows!
    rect(134, 106, 144, 10, STONE, 5),
    circle(206, 111, 12, RED),
    arrow(188, 111, 148, 111, TEAL, 3.5),
    arrow(224, 111, 264, 111, TEAL, 3.5),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [124, 112] }),
  ),
  resolution: stage(
    'sand',
    0,
    // Three cats around a council table raising their paws in unanimous vote beneath a clear stamped official paper!
    cat(72, 150, 0.7, { ...HAPPY, left: [38, 100], shadow: false }),
    cat(160, 150, 0.72, {
      ...GINGER,
      ...GRIN,
      right: [204, 102],
      shadow: false,
    }),
    cat(248, 150, 0.7, { ...GREY, ...HAPPY, right: [282, 100], shadow: false }),
    table(160, 172, 248, 42, WOOD),
    // Official passed resolution scroll cleanly above without overlapping paws
    rect(122, 12, 76, 52, '#fff8de', 6),
    `<rect x="122" y="12" width="76" height="52" rx="6" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`,
    text(134, 24, [48, 36], 9, SLATE, 4),
    tick(160, 50, 0.85, SAGE),
  ),
  illustrate: stage(
    'sky',
    0,
    // Teacher cat drawing a bright red sailboat example right beside plain text lines on a whiteboard so friend lights up!
    rect(98, 22, 142, 86, PAPER, 8),
    text(112, 38, [44, 38, 42, 32], 12, STONE, 4.5),
    boat(198, 92, 0.72, RED, SKY),
    cat(56, 172, 0.84, { ...HAPPY, look: 3, right: [110, 108] }),
    cat(270, 172, 0.82, { ...GINGER, ...GRIN, look: -3 }),
    circle(270, 42, 12, '#f6d658'),
    rect(266, 53, 8, 5, SLATE, 2),
  ),
  imply: stage(
    'lilac',
    0,
    // Cat glancing slyly up at a late wall clock while ginger guest catches the unspoken hint and pictures the front door!
    clock(126, 44, 24),
    cat(72, 172, 0.84, {
      eyes: 'sly',
      mouth: 'smile',
      look: 3,
      right: [120, 96],
    }),
    cat(242, 172, 0.84, { ...GINGER, eyes: 'open', mouth: 'open', look: -3 }),
    // Guest's thought bubble reading the implied hint: open exit door!
    thought(228, 46, 98, 56, 238, 84, PAPER),
    door(216, 66, 22, 38, WOOD),
    arrow(238, 50, 264, 50, RED, 3.5),
  ),
  liberal: stage(
    'mint',
    0,
    // Bright open-windowed community center where caring cats welcome everyone, sharing books and warm bowls of soup!
    house(160, 146, 1.35, PAPER, TEAL),
    sun(272, 34, 14),
    cat(66, 172, 0.78, { ...GRIN, look: 3, right: [112, 126] }),
    book(118, 134, 0.65, GOLD),
    cat(254, 172, 0.78, { ...GINGER, ...GRIN, look: -3, left: [208, 126] }),
    bowl(202, 134, 30, CORAL, '#f6e1a8'),
    heart(160, 42, 1.05, CORAL),
  ),
  qualify: stage(
    'gold',
    0,
    // Cat climbing neat green-checked steps cleanly up past a tall golden qualifying bar to earn a gleaming gold star badge!
    stairs(44, 152, 3, 38, 22, SAGE),
    // Tall qualifying bar line across the top
    dotted('M44 76H294', RED, 3.5),
    rect(192, 66, 94, 86, '#fff7dc', 8),
    `<rect x="192" y="66" width="94" height="86" rx="8" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
    cat(239, 144, 0.68, { ...GRIN, shadow: false }),
    star(239, 44, 1.2, GOLD),
    tick(282, 44, 0.95, SAGE),
  ),
  hi: stage(
    'sky',
    0,
    // Two smiling cats meeting on a sunny sidewalk waving enthusiastically at each other with friendly wave motion arcs!
    sun(160, 34, 14),
    cat(96, 172, 0.88, { ...GRIN, look: 3, right: [148, 92] }),
    dash('M154 78l10 -6M158 92h12', GOLD, 3.5),
    cat(224, 172, 0.88, { ...GINGER, ...GRIN, look: -3, left: [172, 92] }),
  ),
  self: stage(
    'rose',
    0,
    // Cat standing calmly before a tall oval floor mirror seeing its own reflection smiling back with a glowing heart!
    // Tall wooden-framed oval mirror on right
    oval(218, 92, 54, 72, WOOD),
    oval(218, 92, 46, 64, '#e6f2f8'),
    cat(218, 142, 0.68, { ...HAPPY, look: -2, shadow: false }),
    heart(218, 50, 0.8, CORAL),
    cat(92, 172, 0.9, { ...HAPPY, look: 3, right: [146, 120] }),
  ),
  existence: stage(
    'green',
    0,
    // Radiant sunrise over green hills with a sprouting tree, fluttering butterfly, fish in a blue brook, and smiling cat!
    sun(160, 44, 22),
    hill(74, 148, 130, 56, '#9fc2a2'),
    hill(246, 148, 130, 56, '#8db594'),
    oval(160, 152, 82, 14, '#6fa6c4'),
    fish(160, 152, 0.72, GOLD),
    butterfly(236, 72, 0.95, CORAL),
    flower(66, 152, 26, GOLD, 0.9),
    cat(108, 172, 0.76, { ...GRIN }),
  ),
  prime: stage(
    'gold',
    0,
    // Market display showing three red apples on pedestals — the center apple gleams huge with a golden crown and sparkles!
    // Side smaller ordinary apples
    rect(112, 132, 38, 22, STONE, 3),
    circle(131, 120, 12, '#c97a6a'),
    rect(256, 132, 38, 22, STONE, 3),
    circle(275, 120, 12, '#c97a6a'),
    // Center prime ruby-red huge apple on tall gold pedestal with crown cleanly above!
    rect(164, 112, 78, 42, GOLD, 4),
    circle(203, 88, 25, RED),
    leaf(222, 62, 0.58, 44, SAGE),
    at(177, 42, crown, 0.52),
    star(160, 62, 0.85, GOLD),
    star(246, 62, 0.85, GOLD),
    cat(58, 172, 0.86, { ...GRIN, look: 3, right: [110, 114] }),
  ),
  emphasize: stage(
    'blue',
    0,
    // Cat using a bright yellow highlighter marker to boldly highlight ONE central line on a document with bright rays!
    rect(126, 22, 162, 130, PAPER, 8),
    text(146, 40, [118, 104], 14, STONE, 5),
    // Bold glowing golden highlighted key line!
    rect(138, 70, 138, 24, '#ffe57a', 4),
    rect(146, 78, 116, 8, RED, 4),
    text(146, 108, [112, 92], 14, STONE, 5),
    star(286, 82, 0.95, GOLD),
    // Yellow highlighter held in cat's paw
    line('M114 102L144 84', GOLD, 8),
    cat(64, 172, 0.9, { ...GRIN, look: 3, right: [120, 98] }),
  ),
}
