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
  bill,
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
  moon,
  crown,
  helmet,
  glasses,
  DOCTOR,
  SUIT,
  stage,
  dash,
  book,
  closed,
  page,
  key,
  cake,
  mug,
  bowl,
  flower,
  leaf,
  bird,
  fish,
  trophy,
  flag,
  balloon,
  horn,
  lens,
  fire,
  cloud,
  rain,
  rainbow,
  cap,
  text,
  hill,
  hall,
  castle,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  note,
  guitar,
  umbrellaUp,
  flask,
} from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCN = {
  react: stage(
    'rose',
    0,
    // Red balloon suddenly popping with sharp burst lines right behind the cat as the cat leaps startled high off the floor!
    // Popped balloon burst on left
    dash(
      'M78 72l-18 -14M104 68l16 -16M74 96l-20 8M106 94l18 12M92 60v-18',
      RED,
      4.5,
    ),
    tri(80, 84, 96, 74, 102, 92, CORAL),
    tri(72, 92, 86, 86, 80, 102, RED),
    // Cat leaping off the ground in instant startled reaction!
    dash('M196 156v12M182 152l-6 12M210 152l6 12', SLATE, 3),
    cat(196, 138, 0.86, {
      eyes: 'open',
      mouth: 'open',
      look: -3,
      left: [142, 84],
      right: [250, 84],
      shadow: false,
    }),
  ),
  comprehensive: stage(
    'blue',
    0,
    // Huge wide-open encyclopedia spread covering ALL subjects neatly inside (globe, tree, house, music, flask, clock) + tick!
    path(
      'M98 144V34Q148 24 198 38Q248 24 298 34V144Q248 134 198 148Q148 134 98 144Z',
      NAVY,
    ),
    path(
      'M106 136V40Q150 32 198 44Q246 32 290 40V136Q246 128 198 140Q150 128 106 136Z',
      PAPER,
    ),
    line('M198 44V140', STONE, 2.5),
    // Left page topics: globe, tree, music note
    circle(136, 72, 14, '#5e95b8'),
    path('M128 66Q136 60 144 66Q144 76 136 80Z', SAGE),
    tree(174, 96, 0.56, SAGE),
    note(136, 114, RED, 0.85),
    // Right page topics: house, flask, sun
    house(226, 92, 0.54, '#eef5fa', RED),
    flask(268, 92, 0.55, GOLD),
    sun(226, 118, 8),
    star(268, 118, 0.72, GOLD),
    tick(292, 30, 0.95, SAGE),
    cat(54, 172, 0.84, { ...GRIN, look: 3, right: [104, 112] }),
  ),
  capability: stage(
    'gold',
    0,
    // Confident capable cat standing beside an open red toolbox stocked with wrench, paintbrush, and magnifying glass!
    // Open red toolbox on right
    rect(152, 98, 128, 54, RED, 6),
    rect(152, 92, 128, 12, '#ae4d3e', 4),
    line('M196 92V78H236V92', DARK, 5),
    // Tools rising neatly out of toolbox
    line('M176 92V56', SLATE, 6),
    circle(176, 54, 9, SLATE),
    circle(176, 54, 3.5, '#f4ead2'),
    line('M216 92V54', WOOD, 5),
    rect(210, 44, 12, 14, GOLD, 2),
    lens(256, 62, 0.72, 0),
    star(142, 46, 0.85, GOLD),
    star(284, 52, 0.85, GOLD),
    cat(76, 172, 0.9, { ...GRIN, look: 3, right: [134, 112] }),
  ),
  frequent: stage(
    'sky',
    0,
    // Busy bus stop where three bright red buses roll along one right after another on a quick clock schedule!
    clock(160, 34, 18),
    rect(-1000, 144, 2320, 44, '#c3cad6'),
    // Three matching buses following closely one after another cleanly inside frame
    each(
      [86, 164, 242],
      (x) =>
        rect(x, 102, 64, 38, RED, 6) +
        rect(x + 7, 110, 15, 14, '#dcebf2', 2) +
        rect(x + 26, 110, 15, 14, '#dcebf2', 2) +
        rect(x + 45, 110, 12, 14, '#dcebf2', 2) +
        circle(x + 14, 142, 7.5, DARK) +
        circle(x + 50, 142, 7.5, DARK),
    ),
    arrow(152, 120, 162, 120, GOLD, 3.5),
    arrow(230, 120, 240, 120, GOLD, 3.5),
    cat(44, 172, 0.64, { ...HAPPY, look: 3 }),
  ),
  possess: stage(
    'green',
    0,
    // Proud smiling cat holding a big shining brass key right beside its own cozy cottage and bright red car!
    house(218, 150, 1.15, PAPER, RED),
    car(142, 156, 0.95, TEAL),
    cat(66, 172, 0.88, { ...GRIN, look: 3, right: [118, 108] }),
    key(124, 104, 1.05, -24),
    heart(218, 46, 0.95, CORAL),
  ),
  visible: stage(
    'night',
    0,
    // Tall striped lighthouse sweeping a golden searchlight across dark night water, clearly lighting up a white sailboat!
    rect(-1000, 144, 2320, 1200, '#3f5a7a'),
    // Lighthouse on left rock
    path('M44 148L52 54H78L86 148Z', PAPER),
    rect(50, 84, 30, 14, RED),
    rect(48, 116, 34, 14, RED),
    rect(52, 38, 26, 16, '#f6d658', 2),
    tri(48, 38, 65, 22, 82, 38, RED),
    // Sweeping bright golden spotlight illuminating the sailboat clearly!
    path('M78 44L296 84V152L78 52Z', '#fff2b855'),
    // Clearly visible sailboat in the light beam
    rect(218, 118, 4, 24, BARK),
    tri(222, 100, 222, 128, 246, 128, PAPER),
    path('M198 132H254L244 146H208Z', RED),
    cat(128, 172, 0.72, { ...GRIN, look: 3 }),
  ),
  awareness: stage(
    'mint',
    0,
    // Alert smiling cat outdoors with gentle concentric sensing arcs noticing a singing bird above, flower ahead, and cloud!
    // Gentle concentric awareness ripples radiating around cat
    ring(156, 102, 52, GOLD, 2.5),
    ring(156, 102, 82, '#d3a24c66', 2.5),
    bird(66, 48, 0.95, SKY, '#6f9cb8'),
    sun(258, 42, 14),
    flower(256, 152, 32, CORAL, 1.0),
    oval(62, 152, 28, 8, '#6fa6c4'),
    cat(156, 172, 0.86, { eyes: 'open', mouth: 'smile', look: 0 }),
  ),
  acceptable: stage(
    'sand',
    0,
    // Cat calmly inspecting a neat ordinary home-baked pie on a counter, giving a pleasant satisfied nod and green checkmark!
    table(196, 172, 148, 44, WOOD),
    // Simple solid home-baked pie
    path('M152 114H240L230 128H162Z', '#c97a62'),
    path('M154 114Q196 90 238 114Z', '#e3b254'),
    tick(196, 62, 1.4, SAGE),
    cat(76, 172, 0.9, { ...HAPPY, look: 3, right: [134, 114] }),
  ),
  depress: stage(
    'storm',
    0,
    // Heavy dark storm cloud pressing gently downward with a red down-arrow above a droopy sad cat sitting on a park bench!
    cloud(160, 34, DARK, 1.15),
    rain([
      [126, 56],
      [160, 62],
      [194, 56],
    ]),
    arrow(256, 56, 256, 128, RED, 6),
    // Park bench
    rect(72, 134, 148, 12, SLATE, 4),
    rect(86, 146, 8, 22, DARK),
    rect(198, 146, 8, 22, DARK),
    cat(146, 156, 0.82, { ...SAD, eyes: 'cry', tears: true, shadow: false }),
  ),
  privilege: stage(
    'lilac',
    0,
    // VIP golden rope entrance: two waiting cats BEHIND red velvet rope while crowned cat steps onto red carpet!
    cat(54, 168, 0.7, { ...GINGER, eyes: 'open', mouth: 'flat', look: 3 }),
    cat(106, 168, 0.7, { ...GREY, eyes: 'open', mouth: 'flat', look: 3 }),
    // Golden stanchion posts + velvet rope clearly IN FRONT of waiting cats
    rect(144, 106, 8, 52, GOLD, 2),
    circle(148, 102, 6, GOLD),
    curve('M18 122Q84 140 148 122', RED, 5),
    // Privileged VIP cat stepping onto gleaming red carpet on right with crown & gold star cleanly above!
    rect(168, 150, 124, 14, RED, 3),
    cat(234, 172, 0.84, { ...GRIN, hat: crown, look: -2, left: [186, 120] }),
    star(234, 24, 1.0, GOLD),
  ),
  motivate: stage(
    'gold',
    0,
    // Energetic coach cat waving a bright red flag and cheering while a tired friend perks up grinning and sprints forward!
    cat(68, 172, 0.84, { ...GRIN, hat: cap(RED), look: 3, right: [118, 92] }),
    flag(116, 114, 52, RED),
    star(144, 42, 0.9, GOLD),
    star(178, 34, 0.75, CORAL),
    // Energized friend charging ahead with speed lines!
    line('M148 124H182M142 138H176', GOLD, 4),
    cat(236, 172, 0.84, {
      ...GINGER,
      ...GRIN,
      look: 3,
      kick: true,
      right: [284, 114],
    }),
  ),
  fulfill: stage(
    'mint',
    0,
    // Smiling cat handing a finished ribboned cake over to an overjoyed friend while ticking off the final box on a wall list!
    // Completed checklist high on wall
    rect(122, 16, 76, 56, PAPER, 6),
    tick(138, 32, 0.52, SAGE),
    rect(152, 29, 34, 5, STONE, 2),
    tick(138, 52, 0.52, SAGE),
    rect(152, 49, 34, 5, STONE, 2),
    cat(76, 172, 0.86, { ...GRIN, look: 3, right: [132, 124] }),
    cake(156, 134, 0.76),
    cat(244, 172, 0.84, { ...GINGER, ...GRIN, look: -3, left: [192, 124] }),
    heart(244, 48, 0.95, CORAL),
  ),
  dedicate: stage(
    'rose',
    0,
    // Devoted cat tending a lush rose garden faithfully across both sunny day and starry night icons overhead with a big heart!
    sun(74, 34, 13),
    arrow(102, 34, 134, 34, GOLD, 3.5),
    circle(162, 34, 12, NAVY),
    circle(168, 31, 10, '#f0e4e0'),
    // Lush flourishing rose bush tended with love
    rect(164, 134, 116, 20, BARK, 6),
    flower(188, 134, 42, RED, 1.05),
    flower(222, 134, 50, CORAL, 1.15),
    flower(256, 134, 38, RED, 1.0),
    heart(222, 44, 1.15, CORAL),
    cat(86, 172, 0.88, { ...HAPPY, look: 3, right: [148, 116] }),
  ),
  province: stage(
    'blue',
    0,
    // Large country island map divided cleanly into four colorful provinces, with ONE teal province lifted slightly out!
    // Base country silhouette divided into 4 large distinct provinces
    path('M112 72Q138 36 196 36V92H112Z', '#b9d4c2'),
    path('M196 36Q256 36 286 76L278 92H196Z', '#d6c8e0'),
    path('M112 92H196V146Q136 146 112 114Z', '#e8d8b0'),
    // Highlighted lifted province puzzle piece shifted slightly right & down!
    path('M206 100H286Q276 146 206 152Z', TEAL),
    `<path d="M206 100H286Q276 146 206 152Z" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`,
    star(242, 122, 0.72, PAPER),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [110, 110] }),
  ),
  evaluation: stage(
    'sand',
    0,
    // Inspector cat in glasses holding a clipboard checking a gleaming red car beside three score meters on a wall panel!
    car(172, 148, 1.15, RED),
    // Evaluation rating panel with three horizontal quality bars
    rect(224, 24, 78, 92, PAPER, 8),
    rect(236, 40, 54, 10, '#e6eef2', 5),
    rect(236, 40, 44, 10, SAGE, 5),
    rect(236, 64, 54, 10, '#e6eef2', 5),
    rect(236, 64, 34, 10, GOLD, 5),
    rect(236, 88, 54, 10, '#e6eef2', 5),
    rect(236, 88, 48, 10, TEAL, 5),
    cat(62, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      hat: glasses(DARK),
      look: 3,
      right: [118, 114],
    }),
  ),
  compromise: stage(
    'mint',
    0,
    // Left cat wanted 2 red apples; right cat wanted 2 blue fish; both meet smiling sharing 1 apple AND 1 fish together!
    cat(66, 172, 0.84, { ...HAPPY, look: 3, right: [122, 126] }),
    thought(68, 38, 76, 38, 66, 74, PAPER),
    circle(54, 38, 8, RED),
    circle(80, 38, 8, RED),
    cat(254, 172, 0.84, { ...GINGER, ...HAPPY, look: -3, left: [198, 126] }),
    thought(252, 38, 76, 38, 254, 74, PAPER),
    fish(238, 38, 0.52, '#5e95b8'),
    fish(266, 38, 0.52, '#5e95b8'),
    // Happy middle compromise plate with ONE red apple + ONE blue fish!
    table(160, 172, 104, 42, WOOD),
    circle(138, 120, 9, RED),
    fish(178, 120, 0.68, '#5e95b8'),
    heart(160, 62, 1.0, CORAL),
  ),
  accomplish: stage(
    'sky',
    0,
    // Beaming hiker cat standing proudly atop a snowy mountain peak planting a bright red summit flag beneath sparkling stars!
    hill(160, 176, 224, 108, '#7d9cb3', PAPER),
    flag(192, 76, 48, RED),
    cat(146, 98, 0.68, { ...GRIN, right: [188, 64], shadow: false }),
    star(86, 44, 0.9, GOLD),
    star(244, 48, 0.9, GOLD),
    sun(276, 30, 12),
  ),
  announcement: stage(
    'gold',
    0,
    // Public town notice board cleanly above three reading cats with zero overlap!
    rect(96, 12, 128, 68, WOOD, 6),
    rect(104, 18, 112, 56, PAPER, 3),
    circle(160, 26, 4.5, RED),
    text(118, 36, [84, 68, 76], 10, SLATE, 4.5),
    horn(252, 34, 0.76, -14),
    dash('M278 22l12 -8M282 34h14', RED, 3.5),
    cat(76, 174, 0.68, { ...HAPPY, look: 3 }),
    cat(160, 174, 0.7, { ...GINGER, ...GRIN, look: 0 }),
    cat(244, 174, 0.68, { ...GREY, ...HAPPY, look: -3 }),
  ),
  genetic: stage(
    'lilac',
    0,
    // Clean DNA double-helix ladder glowing beside a ginger parent cat and matching ginger kitten showing inherited traits!
    // Clean DNA double helix on left
    curve('M46 28Q78 52 46 78Q14 104 46 130Q78 152 46 164', TEAL, 4.5),
    curve('M78 28Q46 52 78 78Q110 104 78 130Q46 152 78 164', RED, 4.5),
    each([40, 64, 90, 116, 142], (y) => line(`M52 ${y}H72`, GOLD, 3.5)),
    // Parent ginger cat + matching ginger baby kitten with matching ear/fur traits!
    cat(172, 172, 0.9, { ...GINGER, ...HAPPY, look: 3 }),
    cat(254, 172, 0.62, { ...GINGER, ...GRIN, look: -3 }),
    heart(214, 68, 0.95, CORAL),
  ),
  literary: stage(
    'sand',
    0,
    // Cozy library desk with stacked classic books, an open storybook, a feather quill pen in an inkwell, and reading cat!
    cat(116, 148, 0.78, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      shadow: false,
    }),
    table(160, 172, 232, 44, WOOD),
    book(134, 128, 0.95, RED),
    closed(224, 128, 56, NAVY),
    closed(224, 118, 52, TEAL),
    closed(224, 108, 48, GOLD),
    // Feather quill pen in inkpot
    rect(256, 114, 14, 14, DARK, 3),
    path('M264 114Q276 74 294 64Q286 92 266 114Z', PAPER),
    line('M264 114L288 70', GOLD, 2.5),
  ),
  govern: stage(
    'blue',
    0,
    // Dignified leader cat behind a formal desk with town buildings before a clean pillared hall!
    hall(160, 82, 0.64),
    cat(160, 154, 0.72, { ...SUIT, ...HAPPY, hat: crown, shadow: false }),
    table(160, 172, 212, 42, WOOD),
    // Town buildings & official seal on the governing desk
    house(96, 130, 0.56, PAPER, RED),
    house(224, 130, 0.56, PAPER, TEAL),
    page(160, 122, 44, 22, 0),
    circle(172, 124, 4.5, RED),
  ),
  compensation: stage(
    'rose',
    0,
    // Sad ginger cat beside a tipped broken red flowerpot while apologetic navy cat hands over a fair stack of gold coins!
    // Broken pot on left beside sad ginger cat
    at(126, 152, rect(-12, -16, 24, 20, '#c97a62', 3), 1, 74),
    flower(144, 156, 14, CORAL, 0.7),
    cat(66, 172, 0.82, {
      ...GINGER,
      ...SAD,
      eyes: 'open',
      look: 3,
      right: [132, 114],
    }),
    // Fair payment of coins & green bill handed over by navy cat
    bill(160, 102, 0.95, 0),
    coin(160, 82, 9),
    arrow(194, 82, 134, 82, SAGE, 4),
    cat(248, 172, 0.84, { ...HAPPY, look: -3, left: [188, 110] }),
  ),
  classical: stage(
    'sand',
    0,
    // Elegant white fluted marble temple columns and a golden antique harp playing graceful timeless musical notes!
    // Classic marble pediment & fluted columns
    rect(112, 34, 178, 12, '#e6dcc8', 2),
    each([126, 170, 218, 264], (x) => rect(x, 46, 16, 106, PAPER, 2)),
    rect(108, 146, 186, 10, '#d8ccb4', 2),
    // Golden antique lyre/harp in center between columns
    curve(
      'M180 132Q168 86 184 74M216 132Q228 86 212 74M180 78H216M178 132H218',
      GOLD,
      5,
    ),
    each([188, 198, 208], (x) => line(`M${x} 80V130`, BARK, 2)),
    note(152, 68, NAVY, 0.85),
    note(246, 64, RED, 0.85),
    cat(60, 172, 0.86, { ...HAPPY, look: 3, right: [110, 116] }),
  ),
  modify: stage(
    'mint',
    0,
    // Plain red car on left -> small wrench tweak arrow -> exact same red car on right modified with a cute gold roof box!
    car(76, 138, 1.05, RED),
    arrow(128, 116, 172, 116, TEAL, 5),
    // Small wrench above arrow showing slight modification
    line('M138 86L164 86', SLATE, 5),
    circle(166, 86, 7, SLATE),
    circle(166, 86, 3, '#dfebe9'),
    // Modified car on right: same red car now with a yellow roof luggage rack & racing stripe!
    car(238, 138, 1.05, RED),
    rect(224, 88, 28, 10, GOLD, 3),
    rect(206, 120, 64, 4, GOLD, 1),
    star(238, 66, 0.85, GOLD),
    cat(154, 174, 0.56, { ...GRIN }),
  ),
  profession: stage(
    'blue',
    0,
    // Three skilled educated specialist cats side by side: doctor cat, hard-hat architect cat with blueprint, and suited lawyer cat!
    cat(64, 172, 0.8, { ...DOCTOR, ...HAPPY, look: 3 }),
    cat(160, 172, 0.82, { ...GINGER, ...GRIN, hat: helmet(GOLD) }),
    cat(256, 172, 0.8, {
      ...GREY,
      ...SUIT,
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
    }),
    // Diploma scrolls & skill badges overhead
    rect(134, 24, 52, 14, '#fff8de', 5),
    rect(156, 22, 8, 18, RED, 2),
  ),
  fantastic: stage(
    'lilac',
    0,
    // Whimsical fairy-tale giant red-spotted mushroom cottage with curved rainbow bridge and floating glowing stars!
    rainbow(204, 148, 86),
    // Giant whimsical fairy mushroom house on right
    rect(178, 96, 52, 54, '#fff6e0', 10),
    path('M146 102Q146 42 204 42Q262 42 262 102Z', CORAL),
    circle(178, 72, 9, PAPER),
    circle(224, 68, 11, PAPER),
    circle(204, 54, 7, PAPER),
    path('M194 150V126Q204 116 214 126V150Z', GOLD),
    star(134, 42, 0.9, GOLD),
    star(274, 46, 0.9, GOLD),
    cat(66, 172, 0.88, { ...GRIN, look: 3, right: [122, 112] }),
  ),
  assign: stage(
    'sand',
    0,
    // Organizer cat pointing arrows to two framed assignment cards: gardening for ginger cat & reading for white cat!
    cat(62, 172, 0.86, { ...SUIT, ...HAPPY, look: 3, right: [114, 108] }),
    arrow(120, 80, 166, 56, TEAL, 4),
    arrow(120, 114, 166, 132, RED, 4),
    // Assigned Task Card 1 (top)
    rect(176, 18, 122, 66, PAPER, 8),
    cat(214, 80, 0.46, { ...GINGER, ...HAPPY, look: 3, shadow: false }),
    flower(264, 78, 22, CORAL, 0.78),
    // Assigned Task Card 2 (bottom)
    rect(176, 96, 122, 66, PAPER, 8),
    cat(214, 158, 0.46, { ...WHITE, ...HAPPY, look: 3, shadow: false }),
    book(264, 148, 0.65, NAVY),
  ),
  historic: stage(
    'gold',
    0,
    // Ancient weathered stone castle tower standing behind a golden museum velvet rope while cat admires a plaque!
    castle(196, 148, 1.45, '#b8b2a6'),
    flag(196, 66, 28, RED),
    // Golden museum posts & velvet rope protecting the historic landmark
    rect(128, 122, 6, 30, GOLD, 2),
    rect(264, 122, 6, 30, GOLD, 2),
    curve('M131 130Q196 144 267 130', RED, 4),
    cat(62, 172, 0.88, { ...GRIN, hat: cap(TEAL), look: 3, right: [116, 116] }),
  ),
  insight: stage(
    'night',
    0,
    // Cat staring closely at a complex puzzle box as a blazing golden lightbulb beam reveals the exact hidden golden key inside!
    box(232, 152, 86, 68, SLATE),
    // Glowing golden X-ray beam from lightbulb showing hidden key inside box!
    circle(232, 118, 28, '#fff4cc'),
    key(220, 118, 0.9, 0),
    cat(82, 172, 0.88, { ...GRIN, look: 3, right: [148, 116] }),
    circle(82, 34, 14, '#f6d658'),
    rect(78, 47, 8, 5, SLATE, 2),
    dash('M82 12V18M56 26l6 4M108 26l-6 4', GOLD, 3.5),
  ),
  forever: stage(
    'rose',
    0,
    // Radiant golden infinity loop floating cleanly above two smiling cats holding paws beneath an everlasting heart!
    `<path d="M160 46C138 18 100 18 100 46C100 74 138 74 160 46C182 18 220 18 220 46C220 74 182 74 160 46Z" fill="none" stroke="${GOLD}" stroke-width="7.5"/>`,
    sun(44, 34, 12),
    circle(276, 34, 12, NAVY),
    circle(282, 31, 10, '#f0e4e0'),
    cat(118, 174, 0.72, { ...HAPPY, look: 3, right: [158, 138] }),
    cat(202, 174, 0.72, { ...GINGER, ...HAPPY, look: -3, left: [162, 138] }),
    heart(160, 108, 0.9, CORAL),
  ),
  exceed: stage(
    'mint',
    0,
    // Tall vertical gauge bar surging straight past the red dashed limit line and bursting out the top with golden stars!
    // Limit bar line across middle
    dotted('M124 88H288', RED, 4),
    // Normal grey bar below limit on left
    rect(144, 96, 34, 54, STONE, 5),
    // Surging bright green bar shooting WAY past the limit line on right!
    rect(206, 32, 38, 118, SAGE, 6),
    arrow(225, 62, 225, 16, RED, 5),
    star(194, 34, 0.8, GOLD),
    star(260, 38, 0.85, GOLD),
    cat(62, 172, 0.88, { ...GRIN, look: 3, right: [118, 108] }),
  ),
  reliable: stage(
    'blue',
    0,
    // Faithful smiling cat waiting right on time beneath a wall clock holding a warm umbrella in pouring rain for its friend!
    clock(54, 36, 19),
    tick(88, 36, 0.82, SAGE),
    cloud(262, 26, SLATE, 0.76),
    rain([
      [238, 48],
      [264, 52],
      [286, 48],
      [134, 48],
    ]),
    umbrellaUp(186, 76, 1.02, RED),
    cat(146, 172, 0.8, { ...GRIN, look: 3, right: [186, 120] }),
    cat(246, 172, 0.78, { ...GINGER, ...GRIN, look: -3, left: [204, 126] }),
    heart(198, 96, 0.85, CORAL),
  ),
  psychological: stage(
    'lilac',
    0,
    // Cat seated calmly in a cozy chair chatting with a gentle counselor cat holding a notepad as emotions swirl in a mind bubble!
    cat(76, 172, 0.84, { ...HAPPY, look: 3 }),
    thought(124, 48, 122, 56, 94, 86, PAPER),
    cloud(92, 52, SLATE, 0.4),
    sun(126, 46, 9),
    heart(160, 50, 0.8, CORAL),
    // Counselor cat wearing glasses listening warmly with notebook
    cat(246, 172, 0.86, {
      ...GREY,
      ...SUIT,
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
      left: [194, 124],
    }),
    page(190, 122, 28, 34, -8),
  ),
  participation: stage(
    'gold',
    0,
    // Three diverse joyful cats all painting one big colorful shared mural banner together side by side!
    rect(44, 26, 232, 74, PAPER, 8),
    sun(94, 54, 11),
    rainbow(160, 88, 42),
    flower(236, 90, 26, CORAL, 0.82),
    cat(72, 172, 0.78, { ...GRIN, look: 3, right: [104, 96] }),
    cat(160, 172, 0.78, { ...GINGER, ...GRIN, right: [188, 96] }),
    cat(248, 172, 0.78, { ...WHITE, ...GRIN, look: -3, left: [220, 96] }),
  ),
  possession: stage(
    'rose',
    0,
    // Proud smiling cat lovingly hugging its cherished red guitar beside its shelf holding a trophy and favorite books!
    // Personal treasure shelf on right
    rect(196, 86, 102, 10, WOOD, 3),
    trophy(226, 86, 0.68),
    closed(266, 86, 36, NAVY),
    closed(266, 76, 34, GOLD),
    cat(96, 172, 0.9, { ...GRIN, look: 3, right: [142, 118] }),
    guitar(144, 146, 0.72, 18),
    heart(136, 48, 1.05, CORAL),
  ),
  democratic: stage(
    'blue',
    0,
    // Three diverse everyday cats happily dropping white ballot slips together into a central blue ballot box!
    box(160, 152, 74, 54, NAVY),
    rect(136, 98, 48, 7, PAPER, 2),
    page(142, 68, 22, 26, -15),
    page(178, 68, 22, 26, 15),
    tick(160, 40, 1.05, SAGE),
    cat(56, 172, 0.78, { ...HAPPY, look: 3, right: [118, 92] }),
    cat(264, 172, 0.78, { ...GINGER, ...HAPPY, look: -3, left: [202, 92] }),
    cat(218, 172, 0.62, { ...WHITE, ...HAPPY, look: -3 }),
  ),
  constraint: stage(
    'grey',
    0,
    // Growing green tree squeezed inside two tall unyielding brick/stone walls that press against its branches limiting its growth!
    // Left and right tight stone walls constraining the tree
    rect(112, 38, 28, 114, SLATE, 3),
    rect(244, 38, 28, 114, SLATE, 3),
    // Potted tree squished tightly between the two walls
    rect(176, 134, 32, 18, '#c97a62', 3),
    rect(188, 98, 8, 36, BARK),
    oval(192, 82, 46, 26, SAGE),
    arrow(102, 82, 132, 82, RED, 4),
    arrow(282, 82, 252, 82, RED, 4),
    cat(56, 172, 0.86, { ...SAD, eyes: 'open', look: 3, right: [104, 118] }),
  ),
  undergo: stage(
    'storm',
    0,
    // Brave cat walking steadily through a tough stormy rain shower on left toward a bright golden sunlit clearing ahead on right!
    cloud(92, 34, DARK, 1.0),
    rain([
      [62, 56],
      [88, 62],
      [116, 56],
      [76, 86],
      [104, 88],
    ]),
    // Bright warm sun waiting ahead on the right
    sun(268, 38, 16),
    path('M214 152Q268 134 324 152V184H214Z', '#a5c2ab'),
    arrow(156, 118, 212, 118, GOLD, 5),
    cat(112, 172, 0.86, { eyes: 'open', mouth: 'flat', look: 3, kick: true }),
  ),
  damn: stage(
    'rose',
    0,
    // Stern cat judge wearing glasses banging a wooden gavel sharply down at a guilty sneaky grey cat beside a raided cookie jar!
    cat(86, 146, 0.82, {
      ...SUIT,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      hat: glasses(DARK),
      look: 3,
      right: [148, 114],
      shadow: false,
    }),
    table(108, 172, 134, 44, WOOD),
    // Wooden gavel slamming down with sharp burst lines!
    line('M138 118L162 104', BARK, 5),
    rect(152, 94, 20, 12, BARK, 3),
    dash('M162 84V72M146 88l-8 -8M178 88l8 -8', RED, 4),
    // Guilty sneaky grey cat looking sheepish beside raided jar
    cat(246, 172, 0.82, { ...GREY, ...SAD, eyes: 'open', look: -3 }),
    rect(192, 134, 22, 22, PAPER, 4),
  ),
  distinct: stage(
    'sky',
    0,
    // Three crisp separated cards displaying three unmistakably different elements: bright red flame, blue snow crystal, green leaf!
    rect(20, 34, 84, 112, PAPER, 10),
    fire(62, 122, 0.92),
    rect(118, 34, 84, 112, PAPER, 10),
    // Crisp blue snowflake crystal
    line('M160 60V116M136 74L184 102M184 74L136 102', '#5e95b8', 5),
    circle(160, 88, 7, '#5e95b8'),
    rect(216, 34, 84, 112, PAPER, 10),
    leaf(258, 122, 1.55, 0, SAGE),
  ),
}
