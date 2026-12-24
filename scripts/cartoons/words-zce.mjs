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
  coin,
  stack,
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
  crown,
  glasses,
  SUIT,
  DOCTOR,
  stage,
  dash,
  book,
  bird,
  cake,
  mug,
  bowl,
  flower,
  leaf,
  butterfly,
  trophy,
  flag,
  door,
  cloud,
  rain,
  thermometer,
  bandage,
  boat,
  balloon,
  bill,
  plate,
} from './art.mjs'
import { dotted, ring, curve, guitar, note, umbrellaUp } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCE = {
  general: stage(
    'sky',
    0,
    // Sunny neighborhood street where 4 ordinary matching houses share the usual, normal look!
    house(48, 148, 0.72, PAPER, CORAL),
    house(114, 148, 0.72, PAPER, CORAL),
    house(180, 148, 0.72, PAPER, CORAL),
    house(246, 148, 0.72, PAPER, CORAL),
    sun(286, 32, 14),
    cat(286, 172, 0.64, { ...HAPPY, look: -3 }),
  ),
  easy: stage(
    'mint',
    0,
    // Grinning navy cat whistling while effortlessly balancing a box cleanly out in front on ONE paw!
    box(144, 88, 44, 36, WOOD),
    cat(82, 172, 0.88, { ...HAPPY, right: [144, 92] }),
    note(108, 36, TEAL, 0.85),
    cat(244, 172, 0.84, { ...GINGER, eyes: 'open', mouth: 'open', look: -3 }),
  ),
  sense: stage(
    'rose',
    0,
    // Cat in a sunny garden closing its eyes happily to smell a blooming rose, hear a singing bird, and feel the sun!
    sun(52, 36, 15),
    bird(264, 52, 1.05, SKY, '#6f9cb8'),
    note(226, 44, NAVY, 0.85),
    flower(222, 154, 46, RED, 1.2),
    curve('M196 104Q204 94 196 84M210 100Q218 90 210 80', CORAL, 2.5),
    cat(126, 172, 0.92, {
      eyes: 'closed',
      mouth: 'smile',
      look: 3,
      right: [184, 126],
    }),
  ),
  perhaps: stage(
    'blue',
    0,
    // Cat heading out holding BOTH an umbrella and an ice cream cone, thinking of half-sun / half-raincloud with ?
    cat(116, 172, 0.88, {
      eyes: 'open',
      mouth: 'flat',
      left: [56, 114],
      right: [176, 114],
    }),
    umbrellaUp(48, 92, 0.62, RED),
    tri(170, 114, 184, 114, 177, 138, '#d9a35f'),
    circle(177, 108, 9, '#f3c7d0'),
    thought(246, 52, 108, 62, 184, 86, PAPER),
    sun(220, 50, 11),
    cloud(270, 54, SLATE, 0.45),
    line('M244 36Q245 30 250 30Q255 30 254 36Q253 40 250 42V44', NAVY, 3),
    circle(250, 50, 2.2, NAVY),
  ),
  add: stage(
    'gold',
    0,
    // Kitchen table where cat puts 2 red apples + 2 red apples together into one basket of 4 apples!
    table(188, 168, 224, 42, WOOD),
    // Two apples + two apples -> basket of four apples
    circle(102, 114, 10, RED),
    circle(124, 114, 10, RED),
    line('M144 114H160M152 106V122', NAVY, 4.5),
    circle(178, 114, 10, RED),
    circle(200, 114, 10, RED),
    arrow(216, 114, 240, 114, RED, 4.5),
    bowl(272, 126, 56, TEAL, PAPER),
    circle(258, 102, 8.5, RED),
    circle(272, 100, 8.5, RED),
    circle(286, 102, 8.5, RED),
    circle(272, 88, 8.5, RED),
    cat(46, 172, 0.84, { ...GRIN, look: 3 }),
  ),
  rule: stage(
    'sand',
    0,
    // Clear wall rule poster in a room: tidy trash in bin (green tick) vs litter on floor (red cross), cat obeying!
    rect(122, 18, 174, 112, WOOD, 6),
    rect(130, 26, 158, 96, PAPER, 3),
    // Left half: neat bin with tick
    path('M152 64H182L178 94H156Z', TEAL),
    tick(167, 44, 0.85, SAGE),
    line('M209 34V112', STONE, 3),
    // Right half: crossed-out messy spill
    circle(244, 84, 8, CORAL),
    circle(258, 86, 7, GOLD),
    cross(251, 56, 0.9, RED),
    cat(64, 172, 0.9, { ...HAPPY, look: 3, right: [118, 106] }),
  ),
  everything: stage(
    'lilac',
    0,
    // Smiling cat opening its arms wide inside one huge warm circle embracing house, food, book, flower, and sun!
    circle(160, 92, 74, '#fff8e8'),
    `<circle cx="160" cy="92" r="74" fill="none" stroke="${GOLD}" stroke-width="5"/>`,
    house(114, 76, 0.45, PAPER, RED),
    sun(160, 42, 11),
    flower(208, 76, 22, CORAL, 0.8),
    book(106, 134, 0.45, TEAL),
    cake(212, 134, 0.45),
    cat(160, 154, 0.72, {
      ...GRIN,
      left: [118, 112],
      right: [202, 112],
      shadow: false,
    }),
  ),
  position: stage(
    'green',
    0,
    // Park path with a bright red map pin hovering directly over the exact wooden bench where our cat sits!
    rect(116, 128, 94, 10, WOOD, 3),
    rect(124, 138, 8, 18, BARK, 2),
    rect(194, 138, 8, 18, BARK, 2),
    tree(48, 150, 1.05, SAGE),
    tree(272, 150, 0.95, SAGE),
    cat(163, 132, 0.68, { ...HAPPY, shadow: false }),
    // Bright red location pin directly above the cat's exact spot
    path(
      'M163 14Q178 14 178 29Q178 42 163 58Q148 42 148 29Q148 14 163 14Z',
      RED,
    ),
    circle(163, 29, 5.5, PAPER),
  ),
  situation: stage(
    'storm',
    0,
    // Cat sitting in a tiny rowboat in the middle of a rainy pond with a broken oar looking around at its situation!
    cloud(160, 32, '#5a687d', 1.1),
    rain([
      [114, 54],
      [160, 58],
      [206, 54],
    ]),
    oval(160, 152, 122, 22, '#5e95b8'),
    path('M116 126H204L192 148H128Z', WOOD),
    cat(160, 132, 0.66, {
      ...SAD,
      eyes: 'open',
      left: [126, 106],
      right: [194, 106],
      shadow: false,
    }),
    // Broken oar floating beside boat
    line('M216 138L244 128M252 134L274 142', BARK, 4),
  ),
  activity: stage(
    'sky',
    0,
    // Three lively cats doing different real activities cleanly separated: soccer, painting on easel, watering a flower!
    cat(48, 172, 0.62, { ...HAPPY, kick: true, look: 3 }),
    circle(92, 152, 9, PAPER),
    circle(92, 152, 3.5, DARK),
    // Middle: ginger cat painting on an easel standing cleanly to its right
    cat(144, 172, 0.6, { ...GINGER, ...GRIN, look: 3, right: [182, 122] }),
    rect(176, 86, 40, 34, PAPER, 3),
    line('M184 120L178 154M208 120L214 154', BARK, 3.5),
    sun(196, 102, 7),
    // Right: white cat watering a blooming flower
    flower(290, 152, 34, CORAL, 0.95),
    cat(250, 172, 0.62, { ...WHITE, ...HAPPY, look: 3, right: [280, 126] }),
  ),
  major: stage(
    'gold',
    0,
    // Cat on far left looking past one tiny minor green hill up at a colossal snow-capped mountain!
    cat(48, 172, 0.68, { eyes: 'open', mouth: 'open', look: 3 }),
    path('M96 152L122 122L148 152Z', '#a4b29c'),
    path('M138 152L228 18L320 152Z', '#7c8ba6'),
    path('M198 60L228 18L258 60L243 52L228 64L213 52Z', PAPER),
  ),
  someone: stage(
    'grey',
    0,
    // Mysterious silhouetted shadowy cat figure in a doorway with a ? over its blank silhouette while navy cat wonders!
    door(234, 152, 64, 114, '#8d96a8'),
    rect(208, 44, 52, 106, '#dfe5ee', 2),
    // Blank shadowy cat silhouette standing in the doorway
    oval(234, 134, 14, 18, SLATE),
    circle(234, 102, 16, SLATE),
    tri(220, 92, 224, 78, 232, 88, SLATE),
    tri(248, 92, 244, 78, 236, 88, SLATE),
    line('M228 96Q229 90 234 90Q239 90 238 96Q237 100 234 102V104', PAPER, 3),
    circle(234, 110, 2, PAPER),
    cat(86, 172, 0.9, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [148, 116],
    }),
  ),
  design: stage(
    'blue',
    0,
    // Cat architect at a drafting table sketching a neat cottage plan with a ruler and pencil before building!
    table(202, 168, 166, 54, WOOD),
    rect(134, 44, 138, 70, '#2c4f82', 6),
    // Crisp white cottage blueprint on the drafting board
    line('M162 102V68H222V102H162M154 68L192 48L230 68', PAPER, 3),
    rect(184, 80, 16, 22, '#5e88be', 2),
    // Pencil held by architect cat
    cat(66, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [132, 102],
    }),
    at(
      144,
      96,
      rect(-3, -18, 6, 28, GOLD, 2) + tri(-3, 10, 3, 10, 0, 18, DARK),
      1,
      45,
    ),
  ),
  event: stage(
    'rose',
    0,
    // Festive town celebration with colorful bunting, floating balloons, a stage star, and excited cats gathering!
    curve('M16 18Q160 52 304 18', SLATE, 3),
    tri(56, 24, 74, 28, 62, 44, RED),
    tri(126, 34, 144, 34, 134, 52, GOLD),
    tri(196, 34, 214, 32, 206, 50, TEAL),
    tri(254, 26, 272, 22, 266, 42, MAUVE),
    balloon(52, 74, 0.75, CORAL),
    balloon(272, 74, 0.75, SKY),
    rect(112, 128, 96, 28, WOOD, 4),
    cat(160, 132, 0.64, { ...GRIN, hat: crown, shadow: false }),
    cat(82, 174, 0.6, { ...GINGER, ...GRIN, look: 3 }),
    cat(238, 174, 0.6, { ...WHITE, ...GRIN, look: -3 }),
  ),
  special: stage(
    'lilac',
    0,
    // Bakery display tray with 3 plain brown cupcakes and ONE tall sparkling pink-frosted cupcake with stars!
    rect(112, 132, 192, 14, PAPER, 5),
    each(
      [138, 182, 278],
      (x) =>
        path(
          `M${x - 13} 132L${x - 10} 112H${x + 10}L${x + 13} 132Z`,
          '#b98a5a',
        ) + oval(x, 112, 13, 6, '#d9b584'),
    ),
    // Tall special sparkling pink-frosted cupcake with cherry & stars
    path('M214 132L218 106H246L250 132Z', GOLD),
    path('M212 106Q214 82 232 82Q250 82 252 106Z', CORAL),
    circle(232, 76, 6, RED),
    star(206, 66, 0.8, GOLD),
    star(258, 66, 0.85, GOLD),
    cat(58, 172, 0.88, { ...GRIN, look: 3, right: [110, 114] }),
  ),
  sometimes: stage(
    'sand',
    0,
    // Weekly 5-day calendar strip where only 2 scattered days have a bright sunny ice-cream treat while 3 are plain!
    rect(114, 42, 192, 72, PAPER, 8),
    rect(114, 42, 192, 18, TEAL, 8),
    rect(114, 52, 192, 8, TEAL),
    each(
      [134, 170, 206, 242, 278],
      (x, i) =>
        rect(x - 14, 68, 28, 36, '#eef2f7', 4) +
        (i === 1 || i === 4
          ? sun(x, 86, 8)
          : line(`M${x - 6} 86H${x + 6}`, STONE, 3)),
    ),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [110, 108] }),
  ),
  condition: stage(
    'mint',
    0,
    // Two side-by-side health cards: left cat healthy and smiling under a red heart; right cat in bandage & thermometer!
    rect(18, 24, 128, 134, PAPER, 10),
    heart(82, 46, 1.05, RED),
    cat(82, 150, 0.72, {
      ...GRIN,
      left: [50, 112],
      right: [114, 112],
      shadow: false,
    }),
    rect(174, 24, 128, 134, '#eceef2', 10),
    thermometer(276, 86, 0.8),
    cat(232, 150, 0.72, { ...SAD, eyes: 'cry', shadow: false }),
    bandage(220, 88, -15, 0.7),
  ),
  decision: stage(
    'sky',
    0,
    // Cat standing at a fork in the road: snowy mountain sign on left vs sunny palm beach sign on right, thinking!
    path('M140 154L160 112L180 154Z', '#dfd3be'),
    line('M160 112L74 74', '#dfd3be', 14),
    line('M160 112L246 74', '#dfd3be', 14),
    // Left choice: snowy peak
    tri(30, 82, 58, 34, 86, 82, '#9aa8bd'),
    tri(48, 52, 58, 34, 68, 52, PAPER),
    // Right choice: sunny beach & palm
    sun(268, 44, 14),
    oval(268, 80, 26, 7, '#e3c07f'),
    cat(160, 172, 0.82, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [204, 116],
    }),
  ),
  main: stage(
    'sand',
    0,
    // Wide grand golden central avenue leading straight to a large arch, flanked by two tiny narrow side paths!
    path('M114 156L138 66H182L206 156Z', '#f2cf78'),
    line('M160 72V150', PAPER, 3),
    // Narrow minor side paths
    line('M124 128L34 114', STONE, 7),
    line('M196 128L286 114', STONE, 7),
    // Grand arch at top of main avenue
    path('M126 68V34H194V68H180V48A20 20 0 0 0 140 48V68Z', RED),
    cat(160, 172, 0.74, { ...HAPPY }),
  ),
  available: stage(
    'green',
    0,
    // Cozy sunlit park with a free empty wooden bench waiting beside a bright green open circle as cat walks over!
    tree(276, 150, 1.1, SAGE),
    // Empty waiting wooden park bench
    rect(144, 114, 102, 12, WOOD, 3),
    rect(144, 128, 102, 10, WOOD, 3),
    rect(152, 138, 8, 16, BARK, 2),
    rect(230, 138, 8, 16, BARK, 2),
    circle(195, 72, 18, SAGE),
    tick(195, 72, 0.9, PAPER),
    cat(72, 172, 0.88, { ...GRIN, kick: true, look: 3, right: [128, 122] }),
  ),
  maybe: stage(
    'lilac',
    0,
    // Cat playfully flipping a spinning gold coin up in the air — sun vs moon in a '?' thought bubble!
    cat(86, 172, 0.9, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [148, 104],
    }),
    // Spinning coin midair with flip motion lines
    oval(156, 62, 14, 6, GOLD),
    curve('M140 52Q156 34 172 52', RED, 3),
    curve('M172 72Q156 90 140 72', RED, 3),
    thought(242, 62, 106, 64, 188, 92, PAPER),
    sun(216, 60, 10),
    moon(266, 60, 11),
  ),
  community: stage(
    'green',
    0,
    // Three colorful neighborhood cottages around a shared green yard where different cats wave and garden together!
    house(56, 128, 0.72, PAPER, RED),
    house(160, 118, 0.76, '#fff4dc', TEAL),
    house(264, 128, 0.72, PAPER, GOLD),
    flower(108, 152, 22, CORAL, 0.85),
    flower(212, 152, 22, GOLD, 0.85),
    cat(72, 172, 0.62, { ...HAPPY, look: 3 }),
    cat(160, 172, 0.64, { ...GINGER, ...GRIN }),
    cat(248, 172, 0.62, { ...WHITE, ...HAPPY, look: -3 }),
  ),
  economic: stage(
    'gold',
    0,
    // Bustling harbor market: cargo boat, shop stall, coin stacks, and two cats trading goods happily!
    boat(260, 110, 0.75, TEAL, PAPER),
    rect(120, 114, 96, 38, WOOD, 4),
    rect(114, 108, 108, 10, RED, 3),
    stack(146, 108, 4),
    bill(192, 98, 0.68, -12),
    cat(168, 112, 0.66, { ...SUIT, ...HAPPY, shadow: false }),
    cat(66, 172, 0.82, { ...GINGER, ...HAPPY, look: 3, right: [116, 120] }),
    coin(118, 114, 8),
  ),
  site: stage(
    'sky',
    0,
    // Fenced empty grassy building plot with wooden corner stakes and a dotted outline of the house to be built!
    rect(118, 134, 168, 18, '#c8d6b8', 4),
    // Wooden corner stakes & tape marking the site
    rect(122, 118, 6, 30, BARK, 1),
    rect(278, 118, 6, 30, BARK, 1),
    line('M125 124H281', GOLD, 3.5),
    // Dotted blueprint outline of the future house right on the building site
    dotted('M156 134V82H246V134M144 82L201 44L258 82', NAVY, 3.5),
    cat(62, 172, 0.88, { ...HAPPY, look: 3, right: [116, 118] }),
  ),
  approach: stage(
    'mint',
    0,
    // Smiling cat walking steadily along footprints getting very close to a cozy glowing cottage door just ahead!
    house(256, 152, 1.25, PAPER, RED),
    each([44, 72, 100], (x) => oval(x, 162, 6, 3, '#00000022')),
    cat(146, 172, 0.84, { ...GRIN, kick: true, look: 3, right: [192, 122] }),
    arrow(138, 64, 206, 64, RED, 5),
  ),
  finally: stage(
    'gold',
    0,
    // Relieved beaming cat cheering on the summit cleanly beside the red flag after a long mountain climb!
    path('M18 156L134 114L204 128L258 56L320 156Z', '#8f9cb3'),
    path('M236 84L258 56L280 84L269 78L258 86L247 78Z', PAPER),
    dotted('M32 146Q104 126 164 120T242 74', PAPER, 3.5),
    flag(282, 66, 36, RED),
    cat(244, 88, 0.52, {
      ...GRIN,
      left: [220, 56],
      right: [268, 56],
      shadow: false,
    }),
    star(206, 26, 0.85, GOLD),
    star(296, 22, 0.85, GOLD),
  ),
  claim: stage(
    'rose',
    0,
    // Smug ginger cat grabbing a shiny trophy on a table claiming it as its own while two cats look doubtful!
    table(160, 168, 86, 44, WOOD),
    trophy(160, 124, 0.9),
    cat(90, 172, 0.86, {
      ...GINGER,
      eyes: 'sly',
      mouth: 'smirk',
      look: 3,
      right: [144, 106],
    }),
    bubble(86, 40, 62, 38, 88, 76, PAPER),
    trophy(86, 52, 0.52),
    cat(246, 172, 0.86, { eyes: 'sly', mouth: 'flat', look: -3 }),
    line('M240 42Q241 34 248 34Q255 34 254 42Q253 47 248 50V53', SLATE, 3.8),
    circle(248, 61, 2.8, SLATE),
  ),
  relationship: stage(
    'rose',
    0,
    // Two smiling cats holding paws warmly together under a bright pink heart and rainbow arch!
    curve('M56 146A104 96 0 0 1 264 146', '#f2b8b0', 6),
    heart(160, 48, 1.6, RED),
    cat(108, 172, 0.88, { ...HAPPY, look: 3, right: [160, 134] }),
    cat(212, 172, 0.88, { ...GINGER, ...HAPPY, look: -3, left: [160, 134] }),
  ),
  nice: stage(
    'mint',
    0,
    // Sunny flower-lined garden where a beaming cat enjoys a pink ice-cream cone as a butterfly flutters by!
    sun(276, 36, 15),
    flower(52, 152, 34, CORAL, 1),
    flower(264, 152, 38, GOLD, 1.05),
    butterfly(206, 56, 1, MAUVE),
    cat(136, 172, 0.92, { ...GRIN, look: 3, right: [192, 114] }),
    tri(184, 112, 200, 112, 192, 138, '#d9a35f'),
    circle(192, 106, 10, '#f3c7d0'),
    circle(192, 94, 8, PAPER),
    heart(136, 44, 0.95, CORAL),
  ),
  amount: stage(
    'sand',
    0,
    // Market scale weighing a big pile of oranges with a clear pointer dial showing the measured quantity!
    // Base and dial of a kitchen/market scale
    rect(152, 104, 102, 48, TEAL, 8),
    circle(203, 128, 18, PAPER),
    line('M203 128L214 116', RED, 3.5),
    circle(203, 128, 3.5, DARK),
    // Scale pan piled high with bright oranges
    path('M144 92H262Q252 106 203 106Q154 106 144 92Z', SLATE),
    each(
      [
        [170, 82],
        [192, 82],
        [214, 82],
        [236, 82],
        [182, 66],
        [204, 66],
        [226, 66],
        [204, 52],
      ],
      ([x, y]) => circle(x, y, 11, '#eb9846'),
    ),
    cat(70, 172, 0.9, { ...HAPPY, look: 3, right: [130, 114] }),
  ),
  regard: stage(
    'lilac',
    0,
    // Navy cat gazing attentively upward with clear respect and a shining crown-star thought bubble at a wise elder cat!
    // Wise respected elder grey cat standing on a low wooden step
    rect(196, 134, 96, 20, WOOD, 4),
    cat(244, 140, 0.84, {
      ...GREY,
      ...SUIT,
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
      shadow: false,
    }),
    // Attentive navy cat looking up respectfully with focused sightlines & admiring star-crown thought
    cat(76, 172, 0.88, { eyes: 'open', mouth: 'smile', look: 3 }),
    dotted('M124 106L194 84', GOLD, 3),
    thought(138, 44, 94, 52, 98, 82, PAPER),
    at(112, 34, crown, 0.56),
    star(166, 44, 0.85, GOLD),
    heart(146, 88, 0.85, CORAL),
  ),
  organization: stage(
    'blue',
    0,
    // Four suited cats working neatly together around a big meeting table beneath a shared star emblem!
    rect(128, 16, 64, 34, PAPER, 6),
    star(160, 33, 1, GOLD),
    cat(72, 146, 0.64, { ...SUIT, ...HAPPY, look: 3, shadow: false }),
    cat(130, 134, 0.62, { ...GINGER, ...SUIT, ...HAPPY, shadow: false }),
    cat(190, 134, 0.62, { ...WHITE, ...SUIT, ...HAPPY, shadow: false }),
    cat(248, 146, 0.64, {
      ...GREY,
      ...SUIT,
      ...HAPPY,
      look: -3,
      shadow: false,
    }),
    table(160, 172, 224, 42, WOOD),
    rect(126, 122, 24, 8, PAPER, 2),
    rect(170, 122, 24, 8, PAPER, 2),
  ),
  opportunity: stage(
    'gold',
    0,
    // Wide-open grand wooden door revealing a bright golden sunlit path and stars as cat steps eagerly forward!
    rect(172, 34, 96, 118, '#fff7dc', 4),
    `<rect x="172" y="34" width="96" height="118" rx="4" fill="none" stroke="${BARK}" stroke-width="6"/>`,
    sun(220, 72, 18),
    star(194, 52, 0.85, GOLD),
    star(246, 54, 0.85, GOLD),
    // Door swung wide open to the right
    path('M268 34L304 46V162L268 152Z', WOOD),
    cat(96, 172, 0.9, { ...GRIN, kick: true, look: 3, right: [158, 116] }),
  ),
  accord: stage(
    'mint',
    0,
    // Two different cats shaking paws in warm harmony beneath musical notes and a glowing pink heart!
    cat(92, 172, 0.9, { ...HAPPY, look: 3, right: [160, 132] }),
    cat(228, 172, 0.9, { ...BROWN, ...HAPPY, look: -3, left: [160, 132] }),
    heart(160, 56, 1.35, CORAL),
    note(116, 48, TEAL, 0.9),
    note(204, 48, TEAL, 0.9),
  ),
  kill: stage(
    'storm',
    0,
    // Non-graphic nature scene: harsh icy frost cloud freezing a blooming potted flower into lifeless grey!
    cloud(208, 38, '#5a687d', 1.1),
    // Freezing frost crystals falling onto the flower
    line('M186 64L194 76M208 62V78M230 64L222 76', '#a9dbe8', 3.5),
    rect(186, 116, 46, 36, '#8d7a72', 4),
    // Completely lifeless grey drooped flower stem with fallen grey petals
    line('M209 116Q204 92 222 86Q234 86 236 104', '#7b8290', 4),
    circle(236, 108, 6, '#969eab'),
    oval(172, 152, 6, 3, '#969eab'),
    oval(244, 152, 6, 3, '#969eab'),
    cat(76, 172, 0.9, { ...SAD, eyes: 'open', look: 3 }),
  ),
  instead: stage(
    'sand',
    0,
    // Cat pushing away a plate of plain green broccoli (crossed out) and gladly choosing a cake plate in its place!
    table(164, 168, 256, 42, WOOD),
    plate(76, 126, 62),
    circle(66, 114, 9, SAGE),
    circle(84, 114, 9, SAGE),
    circle(75, 104, 9, SAGE),
    cross(76, 82, 0.95, RED),
    plate(248, 126, 68),
    cake(248, 124, 0.78),
    tick(248, 64, 0.95, SAGE),
    cat(162, 128, 0.76, { ...GRIN, look: 3, right: [216, 114], shadow: false }),
  ),
  realize: stage(
    'sky',
    0,
    // Cat halfway out the door into rain suddenly getting a bright lightbulb realization about its umbrella by the door!
    door(236, 150, 56, 106, WOOD),
    rain([
      [268, 34],
      [292, 46],
      [282, 82],
    ]),
    // Forgotten red umbrella leaning right beside the door
    umbrellaUp(186, 106, 0.68, RED),
    cat(116, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [164, 116],
    }),
    // Bright lightbulb bursting overhead in realization
    circle(116, 32, 16, '#f6d658'),
    rect(110, 46, 12, 7, SLATE, 2),
    dash('M90 22l-8 -6M142 22l8 -6M116 6v8', GOLD, 3.5),
  ),
  society: stage(
    'mint',
    0,
    // Lively town panorama with school, hospital, bakery, and diverse cats (doctor, baker, student) living together!
    house(52, 128, 0.74, PAPER, RED),
    house(160, 122, 0.84, PAPER, TEAL),
    line('M160 88V102M153 95H167', RED, 3.5),
    house(268, 128, 0.74, '#fff4dc', GOLD),
    cat(64, 174, 0.6, { ...HAPPY, look: 2 }),
    cat(136, 174, 0.6, { ...DOCTOR, ...HAPPY }),
    cat(196, 174, 0.6, { ...GINGER, ...SUIT, ...HAPPY }),
    cat(262, 174, 0.6, { ...WHITE, ...HAPPY, look: -2 }),
  ),
  mention: stage(
    'blue',
    0,
    // Two cats strolling casually together as navy cat briefly brings up a little red bicycle in a small side bubble!
    cat(86, 172, 0.88, { ...HAPPY, look: 3, right: [134, 120] }),
    cat(236, 172, 0.88, { ...GINGER, ...HAPPY, look: -3 }),
    bubble(154, 48, 86, 46, 116, 86, PAPER),
    ring(136, 56, 10, DARK, 3),
    ring(172, 56, 10, DARK, 3),
    line('M136 56L150 40H168L172 56M150 40L156 56H172', RED, 3),
  ),
  culture: stage(
    'rose',
    0,
    // Festive cultural celebration: traditional red temple gate, glowing hanging lanterns, drum, and happy cats!
    path('M82 36H238V48H82ZM96 48V150H108V48ZM212 48V150H224V48Z', RED),
    rect(72, 26, 176, 12, GOLD, 4),
    // Glowing red lanterns hanging from the gate
    rect(122, 48, 20, 26, GOLD, 8),
    rect(178, 48, 20, 26, GOLD, 8),
    note(160, 72, NAVY, 0.9),
    cat(120, 172, 0.74, { ...HAPPY, look: 3 }),
    cat(200, 172, 0.74, { ...GINGER, ...GRIN, look: -3 }),
  ),
}
