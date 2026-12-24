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
  car,
  sun,
  glasses,
  SUIT,
  stage,
  dash,
  book,
  closed,
  cake,
  mug,
  bowl,
  milk,
  butterfly,
  flower,
  leaf,
  cloud,
  rain,
  hall,
  flag,
  door,
  pane,
  suitcase,
  dog,
  fish,
  stars,
  moon,
  bottle,
} from './art.mjs'
import { dotted, ring, curve, guitar, note, building, sofa } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCD = {
  say: stage(
    'mint',
    0,
    // Navy cat speaking warmly to a listening ginger cat with a sunny message bubble.
    cat(76, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [130, 120],
    }),
    bubble(158, 46, 108, 48, 108, 86, PAPER),
    sun(134, 46, 10),
    house(178, 60, 0.52, '#fffdf8', CORAL),
    cat(244, 172, 0.88, { ...GINGER, ...HAPPY, look: -3 }),
  ),
  all: stage(
    'gold',
    0,
    // A full box of six rainbow colored pencils — every single one present — held happily by the cat!
    rect(128, 86, 148, 66, WOOD, 6),
    each(
      [RED, '#e89548', GOLD, SAGE, SKY, MAUVE],
      (c, i) =>
        rect(142 + i * 21, 44, 14, 48, c, 2) +
        tri(142 + i * 21, 44, 149 + i * 21, 28, 156 + i * 21, 44, '#f0d8b2') +
        tri(146 + i * 21, 35, 149 + i * 21, 28, 152 + i * 21, 35, c),
    ),
    rect(128, 86, 148, 66, '#b98a5a', 6),
    rect(144, 104, 116, 28, PAPER, 4),
    each([RED, '#e89548', GOLD, SAGE, SKY, MAUVE], (c, i) =>
      circle(157 + i * 18, 118, 5, c),
    ),
    cat(66, 172, 0.9, { ...GRIN, look: 3, right: [122, 118] }),
  ),
  mean: stage(
    'sky',
    0,
    // Clear two-row symbol-to-meaning chart linking signs directly to what they stand for!
    rect(112, 18, 190, 134, PAPER, 10),
    // Row 1: Red heart symbol = two smiling cats holding paws
    heart(146, 54, 1.25, RED),
    line('M176 48H194M176 60H194', GOLD, 4.5),
    cat(228, 76, 0.34, { ...HAPPY, look: 3, right: [248, 62], shadow: false }),
    cat(266, 76, 0.34, {
      ...GINGER,
      ...HAPPY,
      look: -3,
      left: [248, 62],
      shadow: false,
    }),
    line('M124 85H290', '#e6edf2', 2.5),
    // Row 2: Red traffic light = red car stopped at white stop line
    rect(134, 96, 22, 44, DARK, 5),
    circle(145, 108, 5.5, RED),
    circle(145, 124, 5, '#596375'),
    line('M176 112H194M176 124H194', GOLD, 4.5),
    car(246, 138, 0.72, TEAL),
    rect(278, 104, 6, 34, RED, 2),
    cat(58, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [110, 104],
    }),
  ),
  interest: stage(
    'lilac',
    0,
    // Ginger cat showing a bright butterfly in a pop-up book; navy cat leans in wide-eyed and fascinated!
    cat(246, 172, 0.88, { ...GINGER, ...HAPPY, look: -3, left: [188, 118] }),
    book(164, 130, 0.9, TEAL),
    butterfly(164, 82, 1.15, CORAL),
    star(132, 54, 0.75, GOLD),
    star(196, 56, 0.75, GOLD),
    cat(76, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [128, 110],
    }),
  ),
  include: stage(
    'green',
    0,
    // Cats on a cozy picnic blanket with cake as navy cat welcomes a shy white kitten right onto the blanket!
    path('M44 134H256L284 166H16Z', '#e88b7d'),
    path('M82 134H116L106 166H68ZM154 134H188L194 166H156Z', '#f4b5aa'),
    cake(146, 148, 0.65),
    cat(86, 146, 0.68, { ...GINGER, ...HAPPY, look: 3, shadow: false }),
    cat(198, 148, 0.74, {
      ...HAPPY,
      look: 3,
      right: [246, 128],
      shadow: false,
    }),
    cat(274, 170, 0.62, {
      ...WHITE,
      ...GRIN,
      look: -3,
      left: [246, 128],
    }),
    heart(236, 62, 0.95, CORAL),
  ),
  state: stage(
    'sand',
    0,
    // Map of a country divided into colored regions, with one gold state highlighted with its own capitol & flag!
    path(
      'M32 62Q96 28 164 40Q238 30 288 68Q294 128 232 146Q144 154 58 136Q20 112 32 62Z',
      '#b8cfb0',
    ),
    // Neighboring regions
    path('M32 62Q96 28 148 40L138 112L58 136Q20 112 32 62Z', '#a9c3d6'),
    path('M148 40Q226 30 288 68L244 102L138 112Z', '#f2cf78'),
    line('M148 40L138 112M138 112L244 102M138 112L152 148', PAPER, 3.5),
    // State capitol building and flag inside the highlighted golden state
    hall(206, 98, 0.52),
    cat(62, 174, 0.66, { ...HAPPY, look: 3 }),
  ),
  fact: stage(
    'sky',
    0,
    // Real bright sun shining clearly outside an open window while cat compares it to a clear science book!
    pane(236, 66, 92, 72, '#a9cbd8'),
    sun(254, 50, 14),
    cat(72, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [134, 126],
    }),
    book(184, 152, 0.85, NAVY),
    sun(168, 134, 6.5),
    tick(200, 134, 0.55, SAGE),
  ),
  area: stage(
    'green',
    0,
    // Park with trees and pond framing one fenced sandy section; back fence sits BEHIND cat so face is completely clear!
    oval(260, 136, 40, 15, '#6fa6c4'),
    tree(42, 132, 0.85, SAGE),
    tree(280, 118, 0.72, SAGE),
    rect(96, 108, 116, 44, '#e6d8b8', 6),
    line('M96 108H212M96 108V152M212 108V152', BARK, 4),
    each([96, 125, 183, 212], (x) => rect(x - 3, 102, 6, 12, WOOD, 1)),
    cat(154, 150, 0.64, { ...HAPPY, shadow: false }),
    line('M96 152H212', BARK, 4),
  ),
  provide: stage(
    'sand',
    0,
    // Friendly navy cat behind a supply stand handing fresh milk, bread, and fruit to a grateful traveler cat!
    rect(36, 118, 136, 38, WOOD, 4),
    rect(30, 112, 148, 10, BARK, 3),
    milk(66, 112, 0.8),
    circle(102, 102, 9, RED),
    circle(118, 104, 9, GOLD),
    cat(104, 116, 0.72, {
      ...HAPPY,
      look: 3,
      right: [164, 96],
      shadow: false,
    }),
    box(174, 108, 30, 22, CORAL),
    cat(248, 172, 0.84, {
      ...GINGER,
      ...GRIN,
      look: -3,
      left: [192, 104],
    }),
  ),
  name: stage(
    'rose',
    0,
    // Friendly ginger cat wearing a clear white name tag pinned on its shirt introducing itself to navy cat!
    cat(86, 172, 0.92, { ...HAPPY, look: 3, right: [138, 120] }),
    cat(224, 172, 0.92, { ...GINGER, ...GRIN, look: -3, left: [176, 120] }),
    // Clear name badge pinned to the ginger cat's shirt
    rect(206, 134, 36, 18, PAPER, 4),
    rect(206, 134, 36, 6, RED, 2),
    rect(213, 144, 22, 4, NAVY, 2),
    // Speech bubble introducing its tag badge
    bubble(214, 42, 72, 40, 220, 82, PAPER),
    rect(194, 34, 40, 16, '#f6e7c8', 3),
    rect(194, 34, 40, 5, RED, 2),
    rect(201, 43, 26, 4, NAVY, 2),
  ),
  issue: stage(
    'blue',
    0,
    // Two cats debating earnestly at a table over a central town issue (factory smoke vs green trees)!
    table(160, 168, 108, 44, WOOD),
    cat(66, 172, 0.84, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [116, 118],
    }),
    cat(254, 172, 0.84, {
      ...GINGER,
      eyes: 'open',
      mouth: 'open',
      look: -3,
      left: [204, 118],
    }),
    // Shared topic cloud in center: factory vs tree
    rect(104, 18, 112, 66, PAPER, 12),
    tree(134, 74, 0.65, SAGE),
    line('M160 28V74', RED, 3),
    rect(172, 46, 32, 26, SLATE, 2),
    rect(192, 30, 8, 18, DARK, 1),
    cloud(198, 24, STONE, 0.25),
  ),
  against: stage(
    'rose',
    0,
    // Two determined cats pushing hard from opposite sides against a central wooden barrier/crate!
    box(160, 152, 48, 66, WOOD),
    cat(86, 172, 0.88, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 3,
      right: [134, 112],
    }),
    cat(234, 172, 0.88, {
      ...GINGER,
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: -3,
      left: [186, 112],
    }),
    arrow(62, 54, 134, 54, TEAL, 5),
    arrow(258, 54, 186, 54, RED, 5),
  ),
  believe: stage(
    'night',
    0,
    // Hopeful cat gazing warmly up under a starry sky at a magical glowing castle on a cloud in its thoughts!
    stars([
      [34, 24],
      [96, 18],
      [274, 22],
      [296, 52],
    ]),
    cat(76, 172, 0.9, { ...HAPPY, look: 3 }),
    thought(208, 66, 154, 88, 126, 108, '#eef3fa'),
    cloud(208, 92, PAPER, 1.05),
    house(208, 86, 0.65, '#fff4dc', MAUVE),
    star(168, 44, 0.85, GOLD),
    star(250, 44, 0.85, GOLD),
    heart(146, 126, 0.9, CORAL),
  ),
  example: stage(
    'sand',
    0,
    // Big fruit basket on left while cat lifts ONE representative red apple onto a display plate to show a friend!
    bowl(78, 150, 96, WOOD, '#d9b584'),
    circle(54, 108, 11, RED),
    circle(78, 104, 11, RED),
    circle(102, 108, 11, RED),
    circle(66, 94, 11, RED),
    circle(90, 94, 11, RED),
    cat(196, 172, 0.9, { ...HAPPY, look: 3, right: [258, 112] }),
    // One single apple held up cleanly as an example
    oval(268, 116, 22, 4, PAPER),
    circle(268, 102, 13, RED),
    line('M268 89L272 80', BARK, 3),
    leaf(274, 83, 0.55, 35, SAGE),
    star(268, 58, 0.85, GOLD),
  ),
  program: stage(
    'lilac',
    0,
    // Event schedule board at a theater listing 3 planned acts (guitar -> star show -> cake supper) with times!
    rect(118, 18, 182, 132, PAPER, 8),
    rect(118, 18, 182, 24, NAVY, 8),
    rect(118, 32, 182, 10, NAVY),
    // Act 1: Music
    clock(146, 60, 12),
    guitar(188, 70, 0.25, -24),
    rect(212, 56, 72, 7, STONE, 3),
    // Act 2: Magic star
    clock(146, 94, 12),
    star(188, 94, 0.8, GOLD),
    rect(212, 90, 62, 7, STONE, 3),
    // Act 3: Cake
    clock(146, 128, 12),
    cake(188, 136, 0.42),
    rect(212, 124, 68, 7, STONE, 3),
    cat(60, 172, 0.88, { ...HAPPY, look: 3, right: [112, 108] }),
  ),
  reason: stage(
    'blue',
    0,
    // Drenched wet cat indoors pointing out the window at heavy pouring rain — explaining WHY it is wet!
    pane(236, 68, 94, 72, '#8fa6bd'),
    cloud(236, 52, '#5a687d', 0.65),
    rain([
      [216, 70],
      [236, 74],
      [256, 70],
    ]),
    // Puddle around wet cat's feet
    oval(96, 168, 44, 8, TEAR),
    cat(96, 172, 0.9, {
      ...SAD,
      eyes: 'open',
      look: 3,
      right: [166, 94],
    }),
    path('M76 92Q80 100 76 103Q72 100 76 92Z', TEAR),
    path('M118 96Q122 104 118 107Q114 104 118 96Z', TEAR),
  ),
  form: stage(
    'sand',
    0,
    // Potter cat shaping clay beside a wooden shelf showing 3 distinct clay forms: bowl, tall vase, square pot!
    rect(128, 78, 174, 10, BARK, 3),
    // Form 1: wide round bowl
    bowl(158, 78, 38, '#c97a62', '#e8a894'),
    // Form 2: tall slender curved vase
    path('M204 78Q194 58 206 44V34H222V44Q234 58 224 78Z', TEAL),
    // Form 3: crisp square box pot
    rect(252, 46, 36, 32, GOLD, 3),
    // Potter's wheel in front of cat
    table(196, 168, 86, 40, WOOD),
    path('M178 128Q174 108 196 108Q218 108 214 128Z', '#c97a62'),
    cat(66, 172, 0.9, { ...HAPPY, look: 3, right: [122, 112] }),
  ),
  experience: stage(
    'gold',
    0,
    // Wise older grey cat with travel-stickered suitcase beside wall photos of mountains, sea boat, and camp!
    rect(126, 20, 56, 46, PAPER, 4),
    tri(132, 60, 154, 30, 176, 60, '#8f9cb3'),
    rect(192, 20, 56, 46, PAPER, 4),
    sun(220, 38, 9),
    rect(196, 50, 48, 12, '#6fa6c4'),
    rect(258, 20, 48, 46, PAPER, 4),
    tree(282, 62, 0.52, SAGE),
    suitcase(218, 154, 1.15, BARK),
    star(206, 134, 0.55, CORAL),
    circle(232, 136, 5.5, SKY),
    cat(82, 172, 0.92, {
      ...GREY,
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [148, 118],
    }),
  ),
  term: stage(
    'green',
    0,
    // Three monthly school calendars bracketed together from start bell to exam star for a school term!
    each(
      [116, 178, 240],
      (x) =>
        rect(x, 34, 52, 54, PAPER, 5) +
        rect(x, 34, 52, 14, RED, 5) +
        rect(x + 8, 56, 36, 5, STONE, 2) +
        rect(x + 8, 68, 26, 5, STONE, 2),
    ),
    // Bracket spanning all 3 months of the school term
    line('M116 98V110H292V98', NAVY, 4),
    book(204, 146, 0.85, TEAL),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [108, 110] }),
  ),
  process: stage(
    'sand',
    0,
    // Baker cat standing naturally behind a counter showing baking steps: mixing bowl -> rolled dough -> baked cake!
    cat(160, 126, 0.7, { ...HAPPY, shadow: false }),
    table(164, 168, 276, 46, WOOD),
    bowl(68, 122, 42, SKY, PAPER),
    arrow(98, 102, 122, 102, RED, 4),
    oval(160, 116, 26, 9, '#f0d8a8'),
    line('M138 106H182', BARK, 6),
    arrow(194, 102, 218, 102, RED, 4),
    cake(256, 122, 0.78),
  ),
  public: stage(
    'sky',
    0,
    // Sunny open city park plaza with a water fountain, green tree, and four varied cats all sharing the park!
    tree(42, 148, 1.1, SAGE),
    // Stone fountain in the park plaza center
    path('M132 134H188Q182 152 160 152Q138 152 132 134Z', STONE),
    rect(154, 112, 12, 24, STONE),
    curve('M160 112Q144 86 134 114', TEAR, 3.5),
    curve('M160 112Q176 86 186 114', TEAR, 3.5),
    sun(280, 34, 15),
    cat(76, 172, 0.68, { ...HAPPY, look: 3 }),
    cat(116, 174, 0.56, { ...GINGER, ...GRIN, look: 2 }),
    cat(214, 172, 0.68, { ...WHITE, ...HAPPY, look: -2 }),
    cat(264, 172, 0.68, { ...GREY, ...HAPPY, look: -3 }),
  ),
  effect: stage(
    'rose',
    0,
    // Ginger cat kicking a soccer ball that knocks over and breaks a flower pot — direct visible result!
    cat(62, 172, 0.82, {
      ...GINGER,
      eyes: 'open',
      mouth: 'open',
      kick: true,
      look: 3,
    }),
    circle(158, 122, 14, PAPER),
    circle(158, 122, 5, DARK),
    dash('M120 124H138M124 134H140', SLATE, 3),
    // Knocked-over pot spilling dirt and tilting flower as the direct effect!
    at(
      236,
      142,
      rect(-16, -24, 32, 28, '#c97a62', 3) + flower(0, -24, 24, CORAL, 0.85),
      1,
      62,
    ),
    oval(266, 154, 20, 6, BARK),
    dash('M210 92l8 -10M230 84v-12M250 92l8 -10', RED, 3.5),
  ),
  base: stage(
    'sky',
    0,
    // Tall red-and-white striped lighthouse resting firmly on a massive wide grey stone base at the bottom!
    // Massive sturdy stone base highlighted
    rect(126, 118, 148, 36, SLATE, 6),
    rect(134, 126, 132, 20, '#96a0b4', 3),
    // Tall lighthouse tower standing on top of the base
    path('M174 118L182 40H218L226 118Z', PAPER),
    rect(178, 64, 44, 16, RED),
    rect(175, 92, 50, 14, RED),
    rect(180, 26, 40, 16, GOLD, 2),
    tri(176, 26, 200, 10, 224, 26, RED),
    cat(70, 172, 0.9, { ...HAPPY, look: 3, right: [128, 134] }),
  ),
  suggest: stage(
    'mint',
    0,
    // Two cats looking at rain out the window; navy cat cheerfully proposes drinking hot cocoa in a bubble!
    pane(64, 62, 68, 56, '#9cb4c7'),
    rain([
      [50, 56],
      [66, 62],
      [80, 56],
    ]),
    cat(116, 172, 0.86, { ...GINGER, ...SAD, eyes: 'open', look: 3 }),
    cat(240, 172, 0.88, { ...HAPPY, look: -3, left: [188, 114] }),
    bubble(184, 44, 78, 46, 212, 84, PAPER),
    mug(184, 58, 0.9, CORAL),
    line('M178 32Q175 26 178 22M190 32Q187 26 190 22', SLATE, 2.5),
  ),
  matter: stage(
    'rose',
    0,
    // Sad ginger cat beside its broken bicycle with a bent wheel while caring navy cat asks gently what's wrong!
    ring(222, 136, 18, DARK, 4.5),
    oval(276, 140, 20, 11, DARK),
    line('M222 136L244 106H268L276 136', TEAL, 4.5),
    cat(176, 172, 0.82, {
      ...GINGER,
      ...SAD,
      eyes: 'cry',
      tears: true,
      look: -3,
    }),
    cat(76, 172, 0.9, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'flat',
      look: 3,
      right: [132, 118],
    }),
    bubble(108, 42, 54, 38, 94, 80, PAPER),
    line('M102 36Q103 29 109 29Q115 29 114 36Q113 40 109 43V45', RED, 3.8),
    circle(109, 52, 2.6, RED),
  ),
  force: stage(
    'sand',
    0,
    // Humorous non-violent physical persuasion: big grey cat shoving a reluctant ginger cat toward a soapy tub!
    // Bubble bath tub on the right
    path('M216 122H302Q296 154 259 154Q222 154 216 122Z', PAPER),
    circle(236, 118, 10, '#dcebf2'),
    circle(258, 112, 12, '#dcebf2'),
    circle(280, 118, 10, '#dcebf2'),
    // Reluctant ginger cat bracing its feet backwards with completely clear face
    cat(176, 172, 0.8, {
      ...GINGER,
      eyes: 'cry',
      brows: 'angry',
      mouth: 'open',
      look: 3,
      right: [214, 128],
    }),
    // Strong navy cat pushing at shoulder/back height
    cat(76, 172, 0.9, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 3,
      left: [124, 138],
      right: [142, 132],
    }),
  ),
  real: stage(
    'green',
    0,
    // Navy cat happily petting a real solid dog sitting on the grass, while a misty cloud-dragon fades away above!
    thought(94, 46, 98, 48, 112, 86, '#ffffff88'),
    path('M68 54Q78 36 96 42Q114 32 122 50Q106 58 68 54Z', '#c5cdd9'),
    cross(94, 46, 0.9, RED),
    dog(226, 166, 0.95),
    heart(214, 78, 0.9, CORAL),
    cat(116, 172, 0.9, { ...GRIN, look: 3, right: [176, 120] }),
  ),
  subject: stage(
    'lilac',
    0,
    // Three cats sitting around one big spotlighted fish in the center — all talking and writing about it!
    circle(160, 88, 38, '#fff7dc'),
    fish(160, 88, 1.5, CORAL),
    cat(54, 172, 0.78, { ...HAPPY, look: 3, right: [108, 110] }),
    cat(266, 172, 0.78, { ...GINGER, ...HAPPY, look: -3, left: [212, 110] }),
    bubble(62, 40, 56, 34, 62, 76, PAPER),
    fish(62, 40, 0.65, CORAL),
    bubble(258, 40, 56, 34, 258, 76, PAPER),
    fish(258, 40, 0.65, CORAL),
  ),
  development: stage(
    'sky',
    0,
    // Small cottage -> two houses -> tall town skyline, with admiring cat standing cleanly on far left!
    cat(34, 172, 0.56, { ...HAPPY, look: 3 }),
    house(84, 150, 0.52, PAPER, RED),
    arrow(108, 108, 128, 108, RED, 4),
    house(148, 150, 0.58, PAPER, TEAL),
    house(182, 150, 0.64, PAPER, GOLD),
    arrow(206, 92, 224, 92, RED, 4),
    building(248, 150, 32, 76, SLATE, '#dcebf2'),
    building(286, 150, 40, 106, TEAL, '#fff4cc'),
  ),
  involve: stage(
    'gold',
    0,
    // Kitchen table where two cats bake together and navy cat hands a spoon to bring a fourth cat into the activity!
    table(142, 168, 136, 44, WOOD),
    bowl(142, 124, 52, CORAL, PAPER),
    cat(76, 172, 0.76, { ...GINGER, ...HAPPY, look: 3, right: [120, 112] }),
    cat(188, 172, 0.78, { ...HAPPY, look: 3, right: [232, 118] }),
    // Wooden spoon handed to welcome the white cat into the cooking
    line('M226 118L244 102', BARK, 4),
    circle(246, 100, 5, BARK),
    cat(272, 172, 0.74, { ...WHITE, ...GRIN, look: -3, left: [238, 116] }),
  ),
  social: stage(
    'green',
    0,
    // Four cheerful cats enjoying a sunny free-time picnic with guitar music and cake on a park blanket!
    sun(282, 32, 14),
    path('M42 142H278L298 168H22Z', '#e88b7d'),
    cake(160, 156, 0.65),
    cat(66, 160, 0.68, { ...HAPPY, look: 3, shadow: false }),
    guitar(98, 152, 0.36, 18),
    note(108, 72, NAVY, 0.8),
    cat(136, 156, 0.66, { ...GINGER, ...GRIN, look: 2, shadow: false }),
    cat(196, 156, 0.66, { ...WHITE, ...GRIN, look: -2, shadow: false }),
    cat(256, 160, 0.68, { ...BROWN, ...HAPPY, look: -3, shadow: false }),
  ),
  period: stage(
    'sand',
    0,
    // Museum exhibit showing a framed dinosaur era clearly bracketed between two stone markers on a timeline!
    rect(114, 20, 186, 98, PAPER, 8),
    // Cute green dinosaur silhouette + volcano inside the historical period frame
    tri(126, 108, 150, 56, 174, 108, '#9a8066'),
    oval(232, 86, 26, 15, SAGE),
    line('M212 82Q202 52 192 48', SAGE, 9),
    circle(190, 48, 7, SAGE),
    line('M254 88L276 96M220 98V110M244 98V110', SAGE, 6),
    // Bracketed timeline segment underneath
    line('M114 134H300', SLATE, 4),
    line('M124 124V144M290 124V144', RED, 5),
    rect(124, 130, 166, 8, RED, 2),
    cat(58, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [108, 114],
    }),
  ),
  note: stage(
    'mint',
    0,
    // Two cats walking in a garden with cleanly separated faces as navy cat points out a rare golden flower!
    cat(50, 172, 0.78, { ...GINGER, eyes: 'open', mouth: 'smile', look: 3 }),
    cat(126, 172, 0.8, { ...HAPPY, look: 3, right: [184, 128] }),
    bubble(166, 42, 70, 40, 138, 84, PAPER),
    flower(166, 56, 20, GOLD, 0.82),
    oval(260, 152, 22, 12, SLATE),
    flower(230, 154, 34, GOLD, 1.15),
    star(230, 104, 0.75, GOLD),
  ),
  create: stage(
    'lilac',
    0,
    // Beaming cat artist on a workbench painting and carving a brand-new colorful toy bird/train into life!
    table(196, 168, 158, 46, WOOD),
    // Colorful new crafted wooden toy house/bird with sparkles
    house(196, 122, 0.92, '#fff4dc', CORAL),
    star(158, 56, 0.85, GOLD),
    star(234, 52, 0.95, GOLD),
    // Paint jars on the right of the bench
    bottle(254, 122, 0.56, TEAL),
    cat(70, 172, 0.9, { ...GRIN, look: 3, right: [148, 102] }),
    line('M148 102L168 88', BARK, 4),
  ),
  along: stage(
    'sky',
    0,
    // Long stone garden path lined with wooden fence posts stretching across the scene as cat strolls along it!
    path(
      'M-10 134Q84 114 168 134T336 130V164Q246 168 168 164T-10 164Z',
      '#dfd3be',
    ),
    // Fence posts lined up along the path
    each([26, 78, 130, 182, 234, 286], (x) => rect(x, 102, 7, 32, WOOD, 2)),
    line('M20 112H296', WOOD, 4.5),
    tree(266, 114, 0.95, SAGE),
    cat(154, 166, 0.82, { ...HAPPY, kick: true, look: 3 }),
  ),
  political: stage(
    'blue',
    0,
    // Lively campaign plaza before a pillared capitol hall with rival red and blue podiums and listening voters!
    hall(160, 102, 0.92),
    // Left candidate podium (red)
    rect(44, 128, 44, 34, RED, 3),
    cat(66, 134, 0.62, {
      ...SUIT,
      eyes: 'open',
      mouth: 'open',
      look: 3,
      shadow: false,
    }),
    // Right candidate podium (teal)
    rect(232, 128, 44, 34, TEAL, 3),
    cat(254, 134, 0.62, {
      ...GINGER,
      ...SUIT,
      eyes: 'open',
      mouth: 'open',
      look: -3,
      shadow: false,
    }),
    // Listening voter cats in the middle foreground
    cat(136, 174, 0.56, { ...WHITE, eyes: 'open', mouth: 'smile', look: -2 }),
    cat(184, 174, 0.56, { ...GREY, eyes: 'open', mouth: 'smile', look: 2 }),
  ),
  policy: stage(
    'sand',
    0,
    // Official framed office/school rules poster showing clear pictured rules (book, recycle leaf) with a wax seal!
    rect(126, 18, 164, 134, WOOD, 6),
    rect(134, 26, 148, 118, PAPER, 3),
    // Rule 1: leaf + tick
    leaf(158, 62, 0.72, 15, SAGE),
    rect(176, 48, 66, 7, STONE, 3),
    tick(262, 52, 0.65, SAGE),
    // Rule 2: book + tick
    book(158, 98, 0.45, TEAL),
    rect(176, 86, 66, 7, STONE, 3),
    tick(262, 90, 0.65, SAGE),
    // Official red wax seal at bottom
    circle(254, 126, 11, RED),
    star(254, 126, 0.55, GOLD),
    cat(64, 172, 0.9, { ...SUIT, ...HAPPY, look: 3, right: [122, 108] }),
  ),
  further: stage(
    'mint',
    0,
    // Cat carrying a stack of 3 books while a friendly friend places ONE EXTRA gleaming red book on top!
    cat(96, 172, 0.88, { ...HAPPY, look: 3, right: [152, 128] }),
    closed(160, 148, 48, TEAL),
    closed(160, 136, 48, GOLD),
    closed(160, 124, 48, MAUVE),
    // Extra book being added on top with curved arrow
    closed(160, 96, 48, RED),
    star(160, 74, 0.85, GOLD),
    cat(248, 172, 0.88, { ...GINGER, ...HAPPY, look: -3, left: [188, 96] }),
  ),
  body: stage(
    'rose',
    0,
    // Smiling cat stretching joyfully in front of a tall full-length wooden bedroom mirror seeing its whole self!
    rect(188, 18, 92, 136, WOOD, 10),
    rect(196, 26, 76, 120, '#dcebf2', 6),
    // Reflection of the whole cat inside the tall mirror
    cat(234, 140, 0.78, {
      ...HAPPY,
      left: [198, 104],
      right: [270, 104],
      shadow: false,
    }),
    line('M206 38L222 54M206 54L216 64', '#ffffff99', 3),
    cat(96, 172, 0.92, { ...GRIN, left: [50, 118], right: [142, 118] }),
  ),
  require: stage(
    'gold',
    0,
    // Gatekeeper cat standing clearly beside a closed red barrier and ticket sign while traveler shows its ticket!
    rect(134, 114, 82, 10, RED, 4),
    rect(134, 114, 14, 42, SLATE, 3),
    rect(136, 30, 64, 44, PAPER, 6),
    rect(150, 42, 36, 20, GOLD, 3),
    circle(150, 52, 4, PAPER),
    circle(186, 52, 4, PAPER),
    cat(258, 172, 0.82, {
      ...GREY,
      ...SUIT,
      eyes: 'open',
      mouth: 'flat',
      look: -3,
      left: [212, 112],
    }),
    cat(70, 172, 0.84, { ...HAPPY, look: 3, right: [118, 122] }),
    rect(112, 112, 24, 14, GOLD, 2),
  ),
}
