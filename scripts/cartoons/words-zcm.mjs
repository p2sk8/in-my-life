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
  sack,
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
  glasses,
  chefHat,
  SUIT,
  stage,
  dash,
  door,
  book,
  closed,
  page,
  key,
  cake,
  mug,
  bowl,
  plate,
  flower,
  leaf,
  bird,
  mouse,
  butterfly,
  cage,
  horn,
  lens,
  medal,
  fire,
  cloud,
  rain,
  cape,
  cap,
  text,
  hill,
} from './art.mjs'
import { dotted, ring, curve, palm, plane, bush } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCM = {
  input: stage(
    'blue',
    0,
    // Three friends dropping bright idea cards smoothly down into a teal funnel/suggestion box on a central table!
    box(160, 152, 74, 52, TEAL),
    rect(136, 98, 48, 8, DARK, 3),
    // Cards sliding cleanly into the box slot from both sides
    page(140, 62, 24, 30, -18),
    page(180, 62, 24, 30, 18),
    arrow(160, 74, 160, 96, GOLD, 4.5),
    cat(64, 172, 0.84, { ...HAPPY, look: 3, right: [118, 92] }),
    cat(256, 172, 0.84, { ...GINGER, ...HAPPY, look: -3, left: [202, 92] }),
  ),
  secondary: stage(
    'sand',
    0,
    // Big bright crowned golden main prize block on left, while cat points to the smaller muted second-tier block behind on right!
    // Main primary huge golden block on left
    rect(114, 52, 82, 100, GOLD, 8),
    star(155, 102, 1.4, PAPER),
    at(126, 36, crown, 0.56),
    // Smaller secondary block clearly ringed on right
    rect(224, 106, 56, 46, '#a4adbd', 6),
    ring(252, 129, 34, RED, 3.5),
    arrow(252, 62, 252, 88, RED, 4.5),
    cat(58, 172, 0.86, { ...HAPPY, look: 3, right: [108, 118] }),
  ),
  formula: stage(
    'mint',
    0,
    // Chalkboard showing a clear visual recipe equation: sun + water drop + seed = blooming flower while cat scientist points!
    rect(108, 28, 194, 102, DARK, 8),
    rect(116, 36, 178, 86, '#34574e', 4),
    // Sun + Water Drop = Blooming Flower formula!
    sun(146, 78, 11),
    line('M168 78H180M174 72V84', PAPER, 3.5),
    path('M198 64Q207 80 198 88Q189 80 198 64Z', '#86bed9'),
    line('M216 74H230M216 84H230', PAPER, 3.5),
    flower(262, 106, 34, CORAL, 0.95),
    cat(58, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [110, 108],
    }),
  ),
  perceive: stage(
    'green',
    0,
    // Alert cat noticing a tiny camouflaged green butterfly perched quietly on a leafy bush with dotted sight rays!
    bush(232, 152, 1.35, SAGE),
    // Subtle green-teal camouflaged butterfly spotted by sharp eyes
    butterfly(232, 104, 1.05, '#598c72'),
    ring(232, 104, 24, GOLD, 3.5),
    dotted('M124 98L204 102', GOLD, 3.5),
    cat(76, 172, 0.88, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [122, 114],
    }),
    dash('M76 34V46M56 42l8 8M96 42l-8 8', RED, 3.5),
  ),
  vital: stage(
    'gold',
    0,
    // Sunny sandy desert oasis: glowing blue water pool & green palm shining with a red heart as a vital necessity of life!
    // Warm desert dunes
    path('M-10 156Q74 114 158 156Q238 122 330 156V200H-10Z', '#e3c07f'),
    sun(274, 34, 15),
    palm(232, 142, 0.95),
    // Sparkling vital oasis pool glowing with heart & stars
    oval(196, 150, 68, 16, '#5e95b8'),
    oval(196, 150, 52, 10, '#86bed9'),
    heart(196, 102, 1.25, RED),
    star(158, 86, 0.8, GOLD),
    star(234, 86, 0.8, GOLD),
    cat(76, 172, 0.86, { ...GRIN, look: 3, right: [132, 126] }),
  ),
  distinction: stage(
    'lilac',
    0,
    // Three matching brown clay mugs on a shelf — ONE has a gleaming golden star mark spotlighted cleanly inside a clear lens!
    table(196, 172, 184, 44, WOOD),
    mug(136, 128, 0.95, BARK),
    mug(196, 128, 0.95, BARK),
    mug(256, 128, 0.95, BARK),
    // Distinct gleaming gold star mark on the middle mug visible clearly inside an open magnifying ring!
    star(196, 117, 0.72, GOLD),
    ring(196, 117, 17, DARK, 4),
    line('M209 128L222 142', BARK, 5.5),
    cat(60, 172, 0.88, { ...HAPPY, look: 3, right: [116, 110] }),
  ),
  incorporate: stage(
    'rose',
    0,
    // Smiling chef cat smoothly folding fresh red berries into a big mixing bowl of cake batter so they blend into one whole!
    table(196, 172, 158, 42, WOOD),
    bowl(196, 128, 84, TEAL, '#f6e1a8'),
    // Red berries dropping cleanly into the bowl & mixing in
    circle(176, 76, 7, RED),
    circle(196, 62, 7, RED),
    circle(216, 76, 7, RED),
    arrow(196, 74, 196, 94, RED, 4),
    // Berries already incorporated into batter
    circle(182, 102, 5, RED),
    circle(208, 104, 5, RED),
    cat(66, 172, 0.88, { ...GRIN, hat: chefHat, look: 3, right: [132, 102] }),
  ),
  obligation: stage(
    'blue',
    0,
    // Cat dutifully washing a tall stack of soapy dishes at the sink while wistfully picturing a sunny park ball in a thought cloud!
    // Kitchen sink & tall stack of dishes to wash
    rect(144, 112, 134, 42, PAPER, 5),
    rect(152, 104, 118, 12, STONE, 3),
    plate(224, 102, 42),
    plate(224, 94, 40),
    plate(224, 86, 38),
    plate(224, 78, 36),
    circle(182, 98, 6, '#bfe8ff'),
    circle(196, 90, 5, '#bfe8ff'),
    // Dutiful cat at sink glancing wistfully at fun park bubble
    cat(86, 172, 0.86, { ...SAD, eyes: 'open', look: 3, right: [154, 112] }),
    thought(102, 42, 102, 48, 92, 82, PAPER),
    sun(76, 42, 9),
    circle(122, 44, 11, CORAL),
  ),
  perception: stage(
    'lilac',
    0,
    // Cat wearing bright pink rose-tinted glasses looking at a plain dark grey raincloud — in its mind it sees a cute pink heart!
    cloud(248, 108, SLATE, 0.95),
    cat(82, 172, 0.88, {
      ...GRIN,
      hat: `<g fill="#f3a6b888" stroke="${RED}" stroke-width="3.4"><circle cx="31" cy="57" r="15"/><circle cx="69" cy="57" r="15"/><path d="M46 55H54"/></g>`,
      look: 3,
      right: [138, 118],
    }),
    // Rose-tinted perception thought cloud turning the dark cloud into a pink heart!
    thought(228, 42, 114, 52, 128, 76, PAPER),
    cloud(214, 46, '#f3a6b8', 0.52),
    heart(256, 44, 0.9, CORAL),
  ),
  ratio: stage(
    'sand',
    0,
    // Visual ratio chart: top row shows 1 red apple vs 3 green apples; bottom row shows 2 red apples vs 6 green apples!
    rect(112, 22, 188, 126, PAPER, 8),
    line('M188 32V138', STONE, 3),
    // Row 1: 1 red : 3 green
    circle(150, 56, 11, RED),
    each([210, 238, 266], (x) => circle(x, 56, 11, SAGE)),
    // Row 2: 2 red : 6 green (same 1:3 ratio!)
    circle(136, 112, 10, RED),
    circle(164, 112, 10, RED),
    each(
      [208, 236, 264],
      (x) => circle(x, 98, 9.5, SAGE) + circle(x, 124, 9.5, SAGE),
    ),
    cat(58, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [110, 108],
    }),
  ),
  extension: stage(
    'mint',
    0,
    // Wall calendar where the old red deadline circle is crossed lightly and a bright green arrow pushes the deadline 3 days later!
    rect(112, 26, 188, 116, PAPER, 8),
    rect(112, 26, 188, 22, TEAL, 6),
    each([134, 174, 214, 254], (x) => rect(x, 76, 26, 34, '#edf2f5', 4)),
    // Old deadline (left) extended forward to new green deadline (right)!
    ring(147, 93, 12, STONE, 3),
    cross(147, 93, 0.65, SLATE),
    curve('M152 72Q208 46 264 72', SAGE, 4.5),
    tri(256, 64, 270, 74, 254, 78, SAGE),
    ring(267, 93, 13, RED, 3.5),
    circle(267, 93, 5, RED),
    cat(58, 172, 0.88, { ...GRIN, look: 3, right: [110, 108] }),
  ),
  remarkable: stage(
    'sky',
    0,
    // Two cats gazing upward wide-eyed in pure wonder at an enormous sparkling blue-and-gold glowing giant flower!
    // Enormous magical glowing giant flower towering over a meadow
    line('M224 152V78', SAGE, 8),
    each([0, 60, 120, 180, 240, 300], (a) =>
      circle(
        224 + 26 * Math.cos((a * Math.PI) / 180),
        68 + 26 * Math.sin((a * Math.PI) / 180),
        16,
        TEAL,
      ),
    ),
    circle(224, 68, 16, GOLD),
    star(172, 34, 0.95, GOLD),
    star(276, 38, 0.95, GOLD),
    star(278, 106, 0.8, CORAL),
    cat(66, 172, 0.84, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [116, 108],
    }),
    cat(136, 172, 0.72, { ...GINGER, eyes: 'open', mouth: 'open', look: 3 }),
  ),
  extraordinary: stage(
    'gold',
    0,
    // Three ordinary grey mice sitting calmly on the ground while ONE extraordinary mouse flies overhead wearing a bright red cape!
    mouse(146, 152, 0.78),
    mouse(206, 152, 0.78),
    mouse(266, 152, 0.78),
    // Extraordinary flying superhero mouse soaring high above with red cape & golden stars!
    cape(218, 86, 0.72, RED),
    mouse(206, 72, 1.05, '#dce2ed'),
    star(154, 42, 0.95, GOLD),
    star(262, 46, 0.95, GOLD),
    curve('M146 68Q174 56 196 66', GOLD, 3.5),
    cat(64, 172, 0.88, { ...GRIN, look: 3, right: [122, 92] }),
  ),
  mode: stage(
    'blue',
    0,
    // Clean round mode-selector dial on a panel with a red pointer choosing between sleep moon, sunny walk, and fast airplane!
    rect(112, 22, 186, 126, PAPER, 10),
    // Mode icons arranged neatly around top of dial (crisp navy crescent moon on white panel)
    circle(148, 52, 11, NAVY),
    circle(154, 49, 9.5, PAPER),
    sun(205, 44, 10),
    plane(264, 54, 0.4, -12),
    // Rotary selector knob in lower center pointing cleanly up to the sun mode!
    circle(205, 106, 26, SLATE),
    circle(205, 106, 18, '#eef3f7'),
    line('M205 106L205 84', RED, 5),
    circle(205, 106, 5, DARK),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [120, 112] }),
  ),
  god: stage(
    'sky',
    0,
    // Majestic radiant golden sunbeams streaming down through parted clouds over serene mountains while tiny cat looks up in awe!
    // Golden celestial rays fanning down from parted clouds
    path('M160 12L74 152H128Z', '#fff4c288'),
    path('M160 12L142 152H178Z', '#fff4c2aa'),
    path('M160 12L192 152H246Z', '#fff4c288'),
    circle(160, 22, 24, '#f6d658'),
    cloud(92, 44, PAPER, 1.05),
    cloud(228, 44, PAPER, 1.05),
    hill(68, 152, 134, 48, '#8db097'),
    hill(252, 152, 134, 48, '#7ea389'),
    cat(160, 172, 0.72, { ...HAPPY, eyes: 'open' }),
  ),
  extensive: stage(
    'sand',
    0,
    // Giant sprawling map unrolled all the way across a huge table and draping off both sides, packed with mountains, rivers & towns!
    table(160, 172, 248, 46, WOOD),
    // Enormous sprawling map draping down both ends of the table
    path('M24 146V62H296V146L282 140V116H38V140Z', '#f2e2bc'),
    rect(34, 48, 252, 76, '#f2e2bc', 4),
    // Rich details across the entire extensive map
    hill(74, 98, 42, 32, '#8db097'),
    curve('M96 116Q144 64 188 94Q228 118 268 68', '#6fa6c4', 5),
    house(152, 106, 0.48, PAPER, RED),
    house(236, 108, 0.48, PAPER, TEAL),
    dotted('M62 84Q154 58 256 84', RED, 3),
    cat(160, 174, 0.56, { ...GRIN }),
  ),
  independence: stage(
    'sky',
    0,
    // Bright blue bird soaring joyfully out through the wide-open door of a golden cage into sunny blue skies while cat cheers!
    sun(274, 34, 14),
    // Cage on left with its right side wide open!
    rect(112, 76, 68, 76, '#eef3f755', 6),
    cage(146, 152, 68, 74),
    // Open swinging cage door
    rect(180, 92, 22, 46, GOLD, 3),
    // Free joyful bird flying high out into the open sky!
    bird(236, 66, 1.25, TEAL, '#3d7273'),
    dotted('M176 112Q202 86 222 72', GOLD, 3.5),
    cat(58, 172, 0.86, { ...GRIN, look: 3, right: [104, 114] }),
  ),
  consult: stage(
    'mint',
    0,
    // Young cat holding a plan leaning over a desk consulting closely with a wise older specialist cat wearing glasses!
    cat(86, 148, 0.78, { ...HAPPY, look: 3, right: [142, 120], shadow: false }),
    cat(234, 148, 0.8, {
      ...GREY,
      ...SUIT,
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
      left: [178, 120],
      shadow: false,
    }),
    table(160, 172, 218, 44, WOOD),
    page(160, 120, 52, 24, 0),
    bubble(106, 36, 56, 34, 96, 70, PAPER),
    line('M100 30Q101 24 106 24Q111 24 110 30Q109 34 106 36V38', RED, 3.2),
    circle(106, 44, 2.2, RED),
    bubble(214, 36, 56, 34, 224, 70, PAPER),
    circle(214, 34, 9, '#f6d658'),
    rect(210, 42, 8, 4, SLATE, 2),
  ),
  intervention: stage(
    'rose',
    0,
    // Two grumpy cats glaring at each other from left and right while calm navy cat steps right between them raising peace paws!
    cat(58, 172, 0.8, {
      ...GINGER,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: 3,
    }),
    cat(262, 172, 0.8, {
      ...GREY,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: -3,
    }),
    // Calm peacemaker navy cat stepping cleanly into the middle to prevent a fight!
    cat(160, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      left: [106, 116],
      right: [214, 116],
    }),
    heart(160, 44, 1.1, SAGE),
  ),
  vice: stage(
    'night',
    0,
    // Sneaky masked grey cat tiptoeing away at night clutching a stolen coin sack beneath a bold red cross while owl frowns!
    moon(274, 34, 14),
    stars([
      [42, 32],
      [108, 28],
      [218, 38],
    ]),
    // Sneaky masked grey cat sneaking off with stolen sack
    cat(116, 172, 0.86, {
      ...GREY,
      eyes: 'sly',
      mouth: 'smirk',
      look: 3,
      right: [176, 124],
    }),
    sack(194, 152, 0.92),
    // Bold red X showing wrongdoing/vice
    ring(194, 62, 24, RED, 5),
    line('M178 46L210 78', RED, 5),
  ),
  behave: stage(
    'mint',
    0,
    // Well-behaved smiling cat sitting neatly upright at a tidy desk with folded paws while teacher cat awards a shining gold star!
    cat(108, 148, 0.8, { ...HAPPY, look: 3, shadow: false }),
    table(108, 172, 112, 42, WOOD),
    book(108, 128, 0.72, TEAL),
    star(108, 36, 1.25, GOLD),
    cat(246, 172, 0.86, {
      ...GINGER,
      ...GRIN,
      hat: glasses(DARK),
      look: -3,
      left: [192, 112],
    }),
    tick(196, 62, 1.15, SAGE),
  ),
  sustain: stage(
    'night',
    0,
    // Caring cat steadily adding fresh wooden logs to a warm glowing campfire so the bright flame stays alive all night!
    stars([
      [42, 30],
      [116, 26],
      [268, 34],
      [292, 82],
    ]),
    // Warm glowing campfire kept burning bright
    circle(206, 112, 48, '#f5cf6b33'),
    rect(176, 144, 60, 12, BARK, 5),
    fire(206, 146, 1.25),
    // Cat adding a fresh firewood log to keep it going
    rect(122, 118, 36, 12, WOOD, 4),
    arrow(146, 102, 176, 112, GOLD, 3.5),
    cat(76, 172, 0.88, { ...HAPPY, look: 3, right: [128, 124] }),
  ),
  cite: stage(
    'sand',
    0,
    // Cat writing a report page on a desk while quotation curves pull a bright gold line straight from an open source book!
    table(196, 172, 184, 42, WOOD),
    // Open source book on left of desk
    book(146, 128, 0.92, NAVY),
    // Report page on right of desk receiving the cited quote
    page(244, 112, 52, 38, 0),
    rect(226, 106, 36, 5, RED, 2),
    // Curved quote-link arrow with crisp golden quotation marks overhead!
    curve('M152 96Q196 52 240 88', RED, 4),
    tri(232, 82, 244, 92, 240, 76, RED),
    circle(186, 46, 5.5, GOLD),
    curve('M190 48Q191 58 183 62', GOLD, 3.5),
    circle(204, 46, 5.5, GOLD),
    curve('M208 48Q209 58 201 62', GOLD, 3.5),
    cat(60, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [112, 114],
    }),
  ),
  gender: stage(
    'gold',
    0,
    // Peaceful savanna pair: majestic maned male lion on left and sleek gentle lioness on right sitting warmly side by side!
    // Left: Male lion with fluffy golden-brown mane
    circle(96, 86, 38, '#b8763e'),
    oval(96, 134, 24, 22, '#e3b254'),
    circle(96, 86, 24, '#e3b254'),
    circle(88, 82, 3, DARK),
    circle(104, 82, 3, DARK),
    tri(92, 90, 100, 90, 96, 95, BARK),
    line('M90 98Q96 102 102 98', BARK, 2.5),
    rect(80, 140, 10, 14, '#e3b254', 4),
    rect(102, 140, 10, 14, '#e3b254', 4),
    // Right: Sleek lioness (no mane, graceful rounded ears)
    circle(206, 66, 9, '#e3b254'),
    circle(242, 66, 9, '#e3b254'),
    oval(224, 134, 24, 22, '#e3b254'),
    circle(224, 86, 24, '#e3b254'),
    circle(216, 82, 3, DARK),
    circle(232, 82, 3, DARK),
    tri(220, 90, 228, 90, 224, 95, BARK),
    line('M218 98Q224 102 230 98', BARK, 2.5),
    rect(208, 140, 10, 14, '#e3b254', 4),
    rect(230, 140, 10, 14, '#e3b254', 4),
    cat(160, 174, 0.56, { ...HAPPY }),
  ),
  frequency: stage(
    'blue',
    0,
    // Two stacked wave panels comparing low rate (2 slow waves on top) vs high frequency (6 fast tight waves on bottom)!
    rect(112, 22, 188, 56, PAPER, 8),
    curve('M128 50Q154 24 180 50Q206 76 232 50Q258 24 284 50', SLATE, 4.5),
    rect(112, 92, 188, 56, PAPER, 8),
    curve(
      'M124 120Q134 98 144 120Q154 142 164 120Q174 98 184 120Q194 142 204 120Q214 98 224 120Q234 142 244 120Q254 98 264 120Q274 142 284 120',
      RED,
      4.5,
    ),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [110, 114] }),
  ),
  philosophy: stage(
    'night',
    0,
    // Pensive cat sitting calmly under stars pondering a huge cosmic thought cloud filled with Earth, clock, heart, and '?'!
    stars([
      [34, 28],
      [86, 44],
      [286, 36],
    ]),
    cat(76, 172, 0.88, { eyes: 'open', mouth: 'flat', look: 3 }),
    thought(210, 68, 162, 102, 126, 106, PAPER),
    // Deep fundamental questions inside thought cloud
    circle(162, 62, 18, '#5e95b8'),
    path('M152 54Q162 46 172 54Q170 66 160 70Z', SAGE),
    heart(210, 52, 0.9, CORAL),
    circle(254, 62, 16, '#dcebf2'),
    ring(254, 62, 16, SLATE, 2.5),
    line('M254 52V62L262 67', NAVY, 3),
    line('M204 82Q205 74 211 74Q217 74 216 82Q215 86 211 89V91', NAVY, 4),
    circle(211, 98, 2.8, NAVY),
  ),
  attribute: stage(
    'sand',
    0,
    // Shiny red apple in center linked by clean dotted lines to three attribute tags: red color swatch, round circle, and size bar!
    circle(188, 92, 26, RED),
    line('M188 66L192 54', BARK, 4),
    leaf(200, 58, 0.55, 34, SAGE),
    // Three attribute cards around the apple
    rect(112, 22, 46, 34, PAPER, 6),
    circle(135, 39, 10, RED),
    rect(246, 22, 46, 34, PAPER, 6),
    ring(269, 39, 10, TEAL, 3.5),
    rect(246, 112, 46, 34, PAPER, 6),
    line('M256 129H282M256 123V135M282 123V135', NAVY, 3.5),
    dotted('M158 54L172 70M246 54L214 74M246 124L214 106', GOLD, 3),
    cat(60, 172, 0.88, { ...HAPPY, look: 3, right: [116, 108] }),
  ),
  entitle: stage(
    'gold',
    0,
    // Smiling host cat pinning a gleaming golden VIP medal & key badge onto our cat as a red velvet entrance rope opens!
    // Golden ribbon entrance posts on right
    rect(236, 104, 8, 48, GOLD, 2),
    circle(240, 100, 6, GOLD),
    rect(282, 104, 8, 48, GOLD, 2),
    circle(286, 100, 6, GOLD),
    star(262, 62, 1.0, GOLD),
    cat(76, 172, 0.86, {
      ...GINGER,
      ...SUIT,
      ...HAPPY,
      look: 3,
      right: [148, 114],
    }),
    cat(182, 172, 0.88, { ...GRIN, look: -3 }),
    medal(182, 134, 0.95),
    key(124, 42, 0.95, 0),
  ),
  involvement: stage(
    'green',
    0,
    // Two smiling cats already building a colorful tower together while our navy cat steps right in adding its own golden brick!
    rect(144, 132, 44, 20, TEAL, 3),
    rect(192, 132, 44, 20, CORAL, 3),
    rect(166, 110, 44, 20, SAGE, 3),
    // Our cat actively joining in placing the top golden brick!
    rect(114, 96, 40, 18, GOLD, 3),
    arrow(158, 102, 178, 92, RED, 3.5),
    cat(76, 172, 0.86, { ...GRIN, look: 3, right: [122, 106] }),
    cat(262, 172, 0.82, { ...GINGER, ...GRIN, look: -3, left: [224, 118] }),
    heart(188, 52, 1.0, CORAL),
  ),
  exposure: stage(
    'sky',
    0,
    // Cat standing wide-open outdoors with no roof or umbrella directly feeling both warm golden sunbeams and cool raindrops!
    sun(74, 36, 16),
    line('M94 52L126 84M78 62L108 98', GOLD, 3.5),
    cloud(242, 34, SLATE, 0.95),
    rain([
      [214, 56],
      [238, 66],
      [262, 58],
      [202, 84],
      [228, 92],
    ]),
    cat(160, 172, 0.88, {
      ...HAPPY,
      eyes: 'open',
      left: [108, 112],
      right: [212, 112],
    }),
  ),
  conventional: stage(
    'sand',
    0,
    // Three completely uniform matching classic white cottages with red roofs lined up evenly along a neat tidy street!
    house(76, 146, 0.92, PAPER, RED),
    house(160, 146, 0.92, PAPER, RED),
    house(244, 146, 0.92, PAPER, RED),
    cat(160, 174, 0.62, { ...SUIT, ...HAPPY }),
  ),
  advocate: stage(
    'green',
    0,
    // Passionate cat standing on a wooden box holding up a bright green tree-heart sign cleanly beside ear and red megaphone!
    rect(56, 136, 68, 22, WOOD, 4),
    cat(90, 142, 0.76, {
      ...GRIN,
      look: 3,
      left: [38, 84],
      right: [142, 90],
      shadow: false,
    }),
    // Green nature sign held high cleanly to left of head
    line('M36 84V52', BARK, 4),
    rect(12, 14, 48, 38, PAPER, 5),
    tree(28, 48, 0.36, SAGE),
    heart(46, 32, 0.6, CORAL),
    // Red megaphone held in right paw
    horn(158, 84, 0.82, -12),
    cat(218, 172, 0.72, { ...GINGER, ...HAPPY, look: -3 }),
    cat(274, 172, 0.72, { ...WHITE, ...HAPPY, look: -3 }),
  ),
  specify: stage(
    'blue',
    0,
    // Display shelf holding four different treats (apple, mug, cake, book); crisp red spotlight & arrow pick out ONE exact cake!
    table(202, 172, 178, 44, WOOD),
    circle(138, 118, 11, RED),
    mug(180, 128, 0.78, TEAL),
    cake(224, 128, 0.68),
    closed(268, 128, 30, NAVY),
    // Crisp red target ring & arrow specifying ONLY the cake!
    ring(224, 114, 24, RED, 4),
    arrow(224, 46, 224, 82, RED, 5),
    cat(60, 172, 0.88, { ...HAPPY, look: 3, right: [118, 110] }),
  ),
  anticipate: stage(
    'rose',
    0,
    // Excited cat setting out cake and party cups early on a table while picturing friends walking happily up the path!
    table(144, 172, 114, 42, WOOD),
    cake(144, 130, 0.72),
    mug(106, 128, 0.68, TEAL),
    mug(182, 128, 0.68, GOLD),
    cat(62, 172, 0.86, { ...GRIN, look: 3, right: [112, 118] }),
    thought(238, 54, 118, 72, 126, 86, PAPER),
    cat(214, 80, 0.42, { ...GINGER, ...GRIN, look: 3, shadow: false }),
    cat(260, 80, 0.42, { ...WHITE, ...GRIN, look: -3, shadow: false }),
    heart(238, 34, 0.75, CORAL),
  ),
  moderate: stage(
    'mint',
    0,
    // Three soup bowls on a table: tiny cup on left, giant overflowing cauldron on right, and a balanced medium bowl highlighted!
    table(196, 172, 186, 44, WOOD),
    // Tiny bowl on left
    bowl(128, 128, 22, STONE, '#f4d98c'),
    // Balanced moderate medium bowl highlighted cleanly in center!
    bowl(188, 128, 44, SAGE, '#f4d98c'),
    tick(188, 76, 1.05, SAGE),
    // Huge oversized giant bowl on right
    bowl(258, 128, 68, CORAL, '#f4d98c'),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [110, 114] }),
  ),
  significance: stage(
    'blue',
    0,
    // One tiny glowing golden pebble dropping into calm water and creating HUGE expanding golden ripple waves across the whole lake!
    oval(196, 134, 108, 30, '#5e95b8'),
    `<ellipse cx="196" cy="134" rx="30" ry="9" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
    `<ellipse cx="196" cy="134" rx="58" ry="17" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`,
    `<ellipse cx="196" cy="134" rx="88" ry="25" fill="none" stroke="${PAPER}" stroke-width="3"/>`,
    circle(196, 78, 8, GOLD),
    star(196, 48, 1.15, GOLD),
    arrow(196, 90, 196, 116, RED, 4),
    cat(58, 172, 0.86, { ...GRIN, look: 3, right: [112, 108] }),
  ),
  ethnic: stage(
    'rose',
    0,
    // Three smiling cats in colorful traditional woven patterned scarves sharing a patterned festive tapestry beneath bunting!
    // Colorful festive traditional banner across top
    line('M20 32Q160 54 300 32', BARK, 3),
    each([56, 108, 160, 212, 264], (x, i) =>
      tri(
        x - 14,
        38 + (i === 2 ? 6 : 2),
        x + 14,
        38 + (i === 2 ? 6 : 2),
        x,
        58,
        [RED, GOLD, TEAL, CORAL, SAGE][i],
      ),
    ),
    // Woven patterned cloth on table behind cats
    cat(76, 172, 0.8, {
      ...HAPPY,
      shirt: RED,
      sleeve: '#ae4d3e',
      front: rect(34, 90, 32, 8, GOLD, 2),
      look: 3,
    }),
    cat(160, 172, 0.82, {
      ...GINGER,
      ...GRIN,
      shirt: TEAL,
      sleeve: '#3d7273',
      front: rect(34, 90, 32, 8, CORAL, 2),
    }),
    cat(244, 172, 0.8, {
      ...BROWN,
      ...HAPPY,
      shirt: GOLD,
      sleeve: '#b98a38',
      front: rect(34, 90, 32, 8, RED, 2),
      look: -3,
    }),
  ),
  segment: stage(
    'gold',
    0,
    // Bright juicy sliced orange circle divided cleanly into neat wedges, with ONE distinct orange segment lifted out!
    // Sliced orange wheel with top-right wedge removed
    circle(192, 102, 46, '#e88b3a'),
    circle(192, 102, 39, '#f7b252'),
    line('M192 63V141M153 102H231M164 74L220 130M164 130L220 74', PAPER, 3),
    // Cutout gap where the lifted segment came from
    path('M192 102L192 54A48 48 0 0 1 236 74Z', '#f4ead2'),
    // The one distinct orange wedge lifted cleanly up & right!
    at(
      238,
      62,
      path('M0 0L0 -36A36 36 0 0 1 32 -16Z', '#e88b3a') +
        path('M3 -4L3 -30A28 28 0 0 1 26 -14Z', '#f7b252'),
      1,
    ),
    cat(64, 172, 0.88, { ...GRIN, look: 3, right: [122, 108] }),
  ),
  custom: stage(
    'rose',
    0,
    // Traditional warm greeting: two cats politely bowing to each other beside a doorway with neat pairs of shoes lined up!
    door(262, 152, 48, 98, WOOD),
    // Two neat pairs of shoes lined up by the doorway (home custom)
    oval(206, 156, 8, 4.5, NAVY),
    oval(222, 156, 8, 4.5, NAVY),
    oval(244, 156, 8, 4.5, RED),
    oval(260, 156, 8, 4.5, RED),
    // Two smiling cats greeting each other politely beneath pink blossoms
    cat(76, 172, 0.82, { ...HAPPY, eyes: 'closed', look: 3 }),
    cat(158, 172, 0.82, { ...GINGER, ...HAPPY, eyes: 'closed', look: -3 }),
    flower(118, 48, 0, CORAL, 0.9),
    flower(88, 36, 0, '#f3a6b8', 0.8),
    flower(148, 38, 0, '#f3a6b8', 0.8),
  ),
  prompt: stage(
    'mint',
    0,
    // Alarm clock ringing sharply at top -> smiling cat already dressed & bursting eagerly out the open door with zero delay!
    clock(126, 42, 22),
    dash('M98 28l-8 -8M154 28l8 -8', RED, 3.5),
    door(254, 152, 54, 104, '#fff8de'),
    line('M32 104H96M44 122H104', '#7fa8c4', 4),
    cat(164, 172, 0.86, {
      ...GRIN,
      hat: cap(RED),
      look: 3,
      kick: true,
      right: [216, 114],
    }),
    tick(206, 44, 1.2, SAGE),
  ),
}
