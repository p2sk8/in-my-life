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
  path,
  line,
  circle,
  oval,
  rect,
  move,
  each,
  wide,
  FURS,
  head,
  cat,
  WHITE,
  GINGER,
  BROWN,
  GREY,
  coin,
  stack,
  text,
  cloud,
  heart,
  star,
  at,
  drops,
  fish,
  cross,
  arrow,
  bubble,
  table,
  box,
  house,
  tree,
  sack,
  flower,
  rays,
  sun,
  rain,
  crown,
  helmet,
  glasses,
  topHat,
  SUIT,
  stage,
  dash,
  moon,
  stars,
  pane,
  candle,
  page,
  phone,
  bird,
  butterfly,
  mug,
  steamUp,
  plate,
  bottle,
  map,
  hill,
  cactus,
  leaf,
  bill,
  bolt,
} from './art.mjs'
import { dotted, ring, curve, note, hen, straw, building } from './extra.mjs'

export const WORDS_ZA = {
  left: stage(
    'mint',
    160,
    cat(190, 168, 1.04, {
      mouth: 'smile',
      look: -2,
      left: [120, 104],
      right: [228, 124],
    }),
    arrow(110, 60, 30, 60, RED, 14),
  ),
  leg: stage(
    'gold',
    200,
    at(
      206,
      176,
      path(
        'M-44 -170H20L14 -90L8 -14H50Q58 -14 58 0H-24Q-30 -60 -44 -100Z',
        '#f0b88a',
      ) +
        path('M-26 -44L10 -44L6 -14H50Q60 -14 60 2H-26Z', RED) +
        rect(-28, -50, 40, 10, PAPER, 4) +
        path('M-50 -180H26L21 -130H-46Z', '#48688c'),
    ),
    arrow(290, 70, 236, 84, RED, 7),
    cat(68, 168, 0.96, { mouth: 'open', look: 2 }),
  ),
  lift: stage(
    'blue',
    160,
    cat(150, 168, 1.02, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'flat',
      left: [108, 40],
      right: [192, 40],
    }),
    box(150, 36, 110, 34),
    arrow(262, 140, 262, 50, RED, 8),
    drops([
      [94, 80, 0.8],
      [206, 80, 0.8],
    ]),
  ),
  loud: stage(
    'rose',
    0,
    at(
      230,
      100,
      rect(-46, -70, 92, 142, DARK, 6) +
        circle(0, 26, 34, SLATE) +
        circle(0, 26, 14, DARK) +
        circle(0, -38, 18, SLATE) +
        circle(0, -38, 7, DARK),
    ),
    curve(
      'M170 50Q156 90 170 130M152 36Q132 90 152 144M134 24Q108 90 134 156',
      RED,
      6,
    ),
    cat(62, 172, 0.92, {
      eyes: 'cry',
      mouth: 'open',
      left: [26, 92],
      right: [98, 92],
    }),
  ),
  map: stage(
    'sand',
    200,
    map(208, 96, 2.3, 4),
    cat(64, 168, 0.96, {
      mouth: 'open',
      look: 2,
      right: [124, 116],
      hat: straw,
    }),
  ),
  market: stage(
    'sky',
    0,
    each(
      [
        [90, RED],
        [230, TEAL],
      ],
      ([x, c]) =>
        line(`M${x - 56} 60V166M${x + 56} 60V166`, BARK, 5) +
        each([0, 1, 2, 3, 4, 5], (i) =>
          path(
            `M${x - 64 + i * 21.3} 34H${x - 42 + i * 21.3}V58A10.6 10.6 0 0 1 ${x - 64 + i * 21.3} 58Z`,
            i % 2 ? PAPER : c,
          ),
        ) +
        rect(x - 60, 126, 120, 42, WOOD, 3),
    ),
    each(
      [
        [46, RED],
        [66, RED],
        [86, '#f0953f'],
        [106, '#f0953f'],
        [126, SAGE],
        [190, MAUVE],
        [210, MAUVE],
        [272, GOLD],
      ],
      ([x, c]) => circle(x, 118, 10, c),
    ),
    fish(240, 116, 0.8, CORAL),
    cat(160, 176, 0.8, { mouth: 'grin', look: 2, left: [130, 128] }),
    at(
      122,
      146,
      path('M-12 -12H12L10 14H-10Z', '#d9b27c') +
        curve('M-10 -12Q0 -30 10 -12', BARK, 3),
    ),
  ),
  mask: stage(
    'lilac',
    200,
    at(
      208,
      88,
      path(
        'M-76 -30Q-40 -44 0 -20Q40 -44 76 -30Q84 30 40 34Q14 34 0 10Q-14 34 -40 34Q-84 30 -76 -30Z',
        RED,
      ) +
        oval(-36, 2, 17, 11, '#e9e2ef') +
        oval(36, 2, 17, 11, '#e9e2ef') +
        leaf(-60, -28, 1.6, -24, GOLD) +
        leaf(-44, -32, 1.6, 0, TEAL) +
        leaf(60, -28, 1.6, 24, GOLD) +
        leaf(44, -32, 1.6, 0, TEAL) +
        star(0, -8, 0.8, GOLD),
    ),
    cat(66, 170, 0.94, { eyes: 'open', mouth: 'grin', look: 2 }),
  ),
  meal: stage(
    'gold',
    0,
    rect(-60, 140, 440, 50, WOOD),
    plate(160, 140, 150),
    at(130, 132, path('M-30 0Q-28 -26 0 -26Q28 -26 30 0Z', PAPER)),
    fish(184, 128, 1.4, CORAL),
    at(224, 134, circle(0, -4, 7, SAGE) + circle(8, -8, 7, SAGE)),
    at(
      56,
      140,
      line(
        'M0 0V-40M-7 -60V-46Q-7 -38 0 -38Q7 -38 7 -46V-60M0 -60V-42',
        SLATE,
        4,
      ),
    ),
    at(
      268,
      140,
      line('M0 0V-30', SLATE, 5) + path('M-4 -62Q8 -56 6 -28H-4Z', SLATE),
    ),
    move(
      'translate(108 2) scale(.96)',
      head(FURS.navy, { eyes: 'happy', mouth: 'grin' }),
    ),
    steamUp(130, 98, PAPER),
  ),
  measure: stage(
    'green',
    0,
    rect(196, 10, 34, 160, GOLD, 2),
    line(
      Array.from(
        { length: 13 },
        (_, i) => `M196 ${22 + i * 12}H${i % 2 ? 206 : 214}`,
      ).join(''),
      DARK,
      2.5,
    ),
    cat(150, 168, 0.96, { ...WHITE, mouth: 'smile' }),
    line('M108 42H196', RED, 4),
    cat(278, 170, 0.8, {
      mouth: 'open',
      look: -2,
      left: [234, 90],
      hat: glasses(),
    }),
    tree(40, 168, 1),
  ),
  meet: stage(
    'sky',
    0,
    cat(94, 168, 1, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [160, 122],
    }),
    cat(228, 168, 1, {
      ...GREY,
      eyes: 'happy',
      mouth: 'smile',
      look: -2,
      left: [162, 122],
    }),
    circle(158, 122, 8, NAVY),
    circle(166, 122, 7, '#8d94a8'),
    bubble(100, 22, 50, 24, 100, 36),
    heart(100, 22, 0.5),
    bubble(222, 22, 50, 24, 222, 36),
    heart(222, 22, 0.5),
  ),
  discuss: stage(
    'sand',
    0,
    rect(110, 10, 100, 40, PAPER, 3),
    line('M120 42L144 28L166 34L198 16', RED, 4),
    cat(60, 144, 0.7, { ...WHITE, mouth: 'smile', look: 2, shadow: false }),
    cat(124, 128, 0.62, { ...GINGER, mouth: 'open', shadow: false }),
    cat(196, 128, 0.62, { ...BROWN, mouth: 'smile', shadow: false }),
    cat(260, 144, 0.7, { ...GREY, mouth: 'smile', look: -2, shadow: false }),
    oval(160, 142, 136, 28, WOOD),
    oval(160, 137, 136, 28, '#c99a68'),
    page(110, 136, 24, 12, 0),
    page(210, 136, 24, 12, 0),
    mug(160, 144, 0.6, RED),
  ),
  mobile: stage(
    'mint',
    200,
    phone(208, 92, 2.6, 8),
    cat(68, 168, 0.98, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [160, 116],
    }),
    curve('M262 40q10 8 10 20M272 26q18 14 18 36', RED, 5),
  ),
  morning: stage(
    'gold',
    0,
    wide(-1000, 1120, '#f8dcb4'),
    circle(210, 118, 40, '#f0b45a'),
    rays(210, 118, 48, '#f0b45a', 16, 5, 14),
    wide(118, 1200, SAGE),
    path('M-1000 126Q100 100 240 122T1320 118V400H-1000Z', '#8fb58a'),
    house(270, 130, 0.7),
    hen(150, 136, 1.1, RED),
    note(120, 70, RED),
    cat(66, 172, 0.92, {
      eyes: 'closed',
      mouth: 'open',
      left: [26, 76],
      right: [106, 76],
    }),
  ),
  mother: stage(
    'rose',
    160,
    cat(150, 168, 1.12, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      shirt: CORAL,
      sleeve: '#cc7467',
      left: [138, 132],
      right: [178, 134],
    }),
    oval(158, 136, 34, 16, SKY),
    move(
      'translate(122 112) scale(.34)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    circle(180, 138, 8, PAPER),
    heart(230, 50, 1.2),
    heart(80, 50, 0.9),
  ),
  motor: stage(
    'sand',
    0,
    wide(150, 60, '#a2a9b9'),
    at(
      170,
      152,
      ring(-52, 0, 22, DARK, 9) +
        ring(56, 0, 22, DARK, 9) +
        path('M-60 -22L-30 -42H10L26 -26L44 -30L38 -4H-30Z', RED) +
        line('M56 0L38 -52H26', DARK, 6) +
        rect(-46, -48, 50, 10, DARK, 5) +
        circle(44, -40, 7, '#f5cf6b') +
        rect(-70, -2, 44, 8, SLATE, 4),
    ),
    cat(156, 122, 0.8, {
      mouth: 'grin',
      look: 2,
      right: [196, 98],
      left: [186, 100],
      shadow: false,
      hat: helmet(TEAL),
    }),
    each(
      [
        [84, 150, 7],
        [68, 144, 9],
        [48, 148, 7],
      ],
      ([x, y, r]) => circle(x, y, r, '#7d869c88'),
    ),
    dash('M20 90H60M10 112H50', PAPER),
  ),
  museum: stage(
    'sand',
    0,
    rect(30, 20, 70, 60, GOLD, 2),
    rect(37, 27, 56, 46, SKY),
    hill(65, 73, 56, 26, SAGE),
    rect(130, 14, 56, 70, GOLD, 2),
    rect(137, 21, 42, 56, PAPER),
    move('translate(140 34) scale(.36)', head(FURS.white, { mouth: 'smile' })),
    rect(224, 122, 60, 48, PAPER, 2),
    at(
      254,
      122,
      path(
        'M-14 0L-20 -24Q-22 -44 -10 -50V-60H10V-50Q22 -44 20 -24L14 0Z',
        '#c9803f',
      ) + line('M-19 -30H19M-19 -22H19', DARK, 3),
    ),
    line('M200 172V130M310 172V130M200 134Q256 160 310 134', RED, 4),
    cat(80, 172, 0.84, { mouth: 'open', look: 2 }),
    cat(150, 174, 0.66, { ...GINGER, mouth: 'open', look: 2, hat: glasses() }),
  ),
  narrow: stage(
    'sand',
    0,
    rect(-60, 0, 186, 170, '#d9836f'),
    rect(196, 0, 190, 170, '#d9836f'),
    line(
      'M-60 40H126M-60 80H126M-60 120H126M196 40H380M196 80H380M196 120H380',
      '#c06a58',
      4,
    ),
    cat(161, 168, 0.8, {
      brows: 'sad',
      eyes: 'closed',
      mouth: 'flat',
      left: [140, 126],
      right: [182, 126],
    }),
    arrow(90, 26, 124, 26, PAPER, 6),
    arrow(232, 26, 198, 26, PAPER, 6),
  ),
  net: stage(
    'green',
    0,
    at(
      210,
      84,
      `<g fill="none" stroke="${PAPER}" stroke-width="2.5"><path d="M-34 0Q-30 60 10 66Q34 40 34 0M-20 2Q-16 46 10 66M0 4Q4 40 10 66M18 2Q24 36 10 66M-32 18H33M-28 34H28M-16 50H22"/></g>` +
        `<ellipse rx="35" ry="11" fill="none" stroke="${BARK}" stroke-width="5"/>`,
    ),
    line('M178 90L126 122', BARK, 6),
    butterfly(214, 118, 0.9, CORAL),
    cat(86, 168, 1, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [134, 118],
      left: [120, 126],
    }),
    butterfly(280, 50, 0.9, GOLD),
    sun(40, 34, 13),
  ),
  night: stage(
    'night',
    0,
    wide(-1000, 1140, '#3b4672'),
    moon(250, 44, 22),
    stars([
      [30, 30],
      [70, 60],
      [120, 20],
      [180, 40],
      [290, 90],
      [160, 80],
      [40, 100],
    ]),
    wide(138, 1200, '#2f3548'),
    house(90, 146, 1.2, '#59618a', '#3b435a'),
    rect(70, 118, 12, 12, '#f5cf6b'),
    at(200, 146, tree(0, 0, 1.2, '#3f5a58')),
    cat(150, 176, 0.62, { eyes: 'closed', mouth: 'open' }),
  ),
  office: stage(
    'blue',
    0,
    pane(70, 50, 90, 60, SKY),
    building(50, 78, 20, 40, '#98a0b3'),
    rect(130, 122, 170, 9, WOOD, 2),
    line('M142 130V172M288 130V172', SLATE, 5),
    cat(210, 156, 0.86, {
      ...SUIT,
      mouth: 'smile',
      look: -2,
      left: [180, 118],
      shadow: false,
      hat: glasses(),
    }),
    rect(130, 122, 170, 9, WOOD, 2),
    at(156, 122, rect(-26, -40, 52, 34, DARK, 3) + rect(-6, -8, 12, 8, SLATE)),
    at(
      276,
      122,
      each([0, 1, 2, 3], (i) =>
        rect(-18, -8 * i - 8, 36, 7, i % 2 ? PAPER : '#e3e6ee', 1),
      ),
    ),
    at(
      40,
      172,
      path('M-14 -24H14L10 0H-10Z', '#c0794f') +
        leaf(0, -22, 1.5, -26) +
        leaf(0, -22, 1.5, 26) +
        leaf(0, -22, 1.7, 0),
    ),
    rect(238, 14, 60, 40, PAPER, 2),
    line('M246 46L262 34L276 38L290 22', RED, 3),
  ),
  old: stage(
    'sand',
    160,
    cat(130, 168, 1.06, {
      ...GREY,
      eyes: 'closed',
      mouth: 'smile',
      right: [182, 122],
      left: [86, 126],
      hat:
        glasses(GOLD) + line('M22 40Q30 34 38 38M62 38Q70 34 78 40', PAPER, 5),
      front: path('M34 72Q50 118 66 72Q50 80 34 72Z', PAPER),
    }),
    line('M184 172V120Q184 108 196 110', BARK, 6),
    at(
      262,
      166,
      rect(-24, -90, 48, 90, BARK, 4) +
        circle(0, -64, 17, PAPER) +
        line('M0 -64V-74M0 -64H8', DARK, 3) +
        line('M0 -40V-20', GOLD, 3) +
        circle(0, -16, 7, GOLD),
    ),
  ),
  open: stage(
    'gold',
    0,
    rect(150, 14, 110, 158, BARK, 3),
    rect(158, 22, 94, 150, '#f8e3a8'),
    path('M158 22L120 38V180L158 172Z', TEAL),
    circle(128, 108, 4, GOLD),
    sun(205, 60, 13),
    path('M158 130H252V172H158Z', SAGE),
    tree(226, 140, 0.6),
    cat(70, 170, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [122, 110],
    }),
  ),
  package: stage(
    'sand',
    200,
    box(212, 164, 116, 92),
    line('M212 72V164M154 118H270', RED, 6),
    curve(
      'M212 74Q190 48 184 66Q188 78 212 74Q236 48 242 66Q236 78 212 74',
      RED,
      5,
    ),
    rect(228, 128, 34, 24, PAPER, 2),
    text(232, 134, [24, 16], 8, SLATE, 3),
    cat(74, 168, 0.98, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [150, 116],
    }),
  ),
  pack: stage(
    'lilac',
    0,
    at(
      210,
      160,
      path('M-70 0V-44H70V0Z', RED) +
        path('M-70 -44L-60 -110H60L70 -44Z', '#ae4d3e') +
        path('M-60 -50L-52 -102H52L60 -50Z', '#d9a08f'),
    ),
    at(180, 118, path('M-22 -14H22V8H-22Z', SKY)),
    at(226, 116, path('M-20 -12H20V10H-20Z', GOLD)),
    at(252, 122, path('M-12 -10H12V6H-12Z', TEAL)),
    rect(140, 116, 140, 44, RED, 5),
    line('M160 116V160M260 116V160', '#ae4d3e', 6),
    cat(80, 168, 0.98, {
      mouth: 'smile',
      look: 2,
      left: [50, 122],
      right: [140, 82],
    }),
    at(
      148,
      76,
      path('M-16 -12L-24 -2L-16 2V20H16V2L24 -2L16 -12Q0 -4 -16 -12Z', CORAL),
    ),
  ),
  pain: stage(
    'rose',
    160,
    cat(150, 168, 1.1, {
      eyes: 'cry',
      brows: 'sad',
      mouth: 'open',
      left: [112, 78],
      right: [186, 78],
    }),
    rays(150, 34, 12, RED, 9, 6, 14),
    bolt(80, 60, 0.9, RED),
    bolt(224, 60, 0.9, RED),
    drops([
      [206, 110],
      [94, 110],
    ]),
  ),
  pair: stage(
    'mint',
    160,
    each([110, 210], (x) =>
      at(
        x,
        120,
        path('M-20 -70H20V6L44 22Q48 44 24 44H-6Q-20 42 -20 26Z', RED) +
          rect(-24, -78, 48, 18, PAPER, 5) +
          line('M-20 -36H20M-20 -22H20', PAPER, 6),
      ),
    ),
  ),
  parent: stage(
    'green',
    160,
    cat(90, 168, 1.06, {
      ...GREY,
      mouth: 'smile',
      look: 2,
      right: [146, 132],
      hat: glasses(),
    }),
    cat(230, 168, 1.02, {
      ...WHITE,
      mouth: 'smile',
      look: -2,
      left: [174, 132],
    }),
    cat(160, 172, 0.56, {
      eyes: 'happy',
      mouth: 'grin',
      left: [140, 132],
      right: [180, 132],
    }),
    arrow(90, 6, 90, 22, RED, 6),
    arrow(230, 8, 230, 26, RED, 6),
  ),
  passenger: stage(
    'sky',
    0,
    rect(-60, 0, 440, 172, '#dfe3ea'),
    each(
      [50, 160, 270],
      (x) => rect(x - 28, 22, 50, 66, SKY, 20) + cloud(x, 66, PAPER, 0.5),
    ),
    at(120, 172, rect(-34, -96, 56, 90, '#48688c', 12)),
    cat(126, 168, 0.92, { mouth: 'smile', look: 2, shadow: false }),
    rect(100, 146, 54, 9, DARK),
    rect(122, 143, 12, 14, GOLD, 2),
    at(230, 172, rect(-34, -96, 56, 90, '#48688c', 12)),
    cat(236, 168, 0.88, {
      ...GINGER,
      eyes: 'closed',
      mouth: 'smile',
      shadow: false,
    }),
    rect(212, 146, 50, 9, DARK),
    rect(232, 143, 12, 14, GOLD, 2),
  ),
  pay: stage(
    'gold',
    160,
    table(200, 176, 90, 50),
    at(
      204,
      126,
      rect(-26, -30, 52, 30, SLATE, 4) +
        rect(-20, -44, 40, 18, '#cfe0d8', 2) +
        each(
          [-14, -2, 10],
          (x) => rect(x, -22, 7, 5, PAPER) + rect(x, -13, 7, 5, PAPER),
        ),
    ),
    cat(80, 168, 1, { mouth: 'smile', look: 2, right: [150, 96] }),
    at(
      162,
      88,
      rect(-18, -11, 36, 22, TEAL, 3) + rect(-18, -6, 36, 5, DARK),
      1,
      -14,
    ),
    cat(284, 168, 0.84, { ...GINGER, eyes: 'happy', mouth: 'smile', look: -2 }),
    coin(160, 44, 9),
    coin(184, 34, 9),
  ),
  peace: stage(
    'sky',
    160,
    bird(200, 80, 2.8, PAPER, STONE),
    at(
      148,
      84,
      line('M0 0Q-16 14 -30 10', SAGE, 4) +
        leaf(-10, 6, 0.6, -40) +
        leaf(-20, 10, 0.6, 160) +
        leaf(-28, 10, 0.6, -90),
    ),
    cat(60, 174, 0.7, { eyes: 'closed', mouth: 'smile', right: [90, 130] }),
    cat(120, 174, 0.7, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      left: [90, 130],
    }),
    cat(262, 174, 0.7, { ...GINGER, eyes: 'closed', mouth: 'smile' }),
  ),
  pen: stage(
    'blue',
    200,
    at(
      214,
      84,
      rect(-12, -76, 24, 104, TEAL, 5) +
        path('M-12 28H12L0 58Z', GOLD) +
        line('M0 36V52', DARK, 2.5) +
        rect(8, -70, 7, 44, GOLD, 3) +
        rect(-12, -76, 24, 12, DARK, 4),
      1,
      28,
    ),
    curve('M150 150Q166 130 178 150T206 150T236 148', NAVY, 5),
    cat(66, 168, 0.96, { mouth: 'smile', look: 2, right: [130, 108] }),
  ),
  pile: stage(
    'sand',
    0,
    at(
      210,
      172,
      each(
        [
          [-60, 0],
          [-30, 0],
          [0, 0],
          [30, 0],
          [60, 0],
          [-44, -22],
          [-14, -22],
          [16, -22],
          [44, -22],
          [-28, -44],
          [2, -44],
          [28, -44],
          [-12, -66],
          [14, -66],
          [0, -88],
        ],
        ([x, y], i) =>
          at(
            x,
            y - 10,
            path(
              'M-20 -8L-12 -12H12L20 -8L14 10H-14Z',
              [RED, TEAL, GOLD, CORAL, MAUVE, SKY][i % 6],
            ),
            1,
            (i % 3) * 8 - 8,
          ),
      ),
    ),
    cat(70, 168, 0.98, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [36, 106],
      right: [104, 106],
    }),
  ),
  pipe: stage(
    'grey',
    0,
    line('M-60 60H190V120H400', TEAL, 28),
    rect(170, 40, 42, 40, TEAL, 5),
    rect(170, 100, 42, 40, TEAL, 5),
    rect(80, 42, 14, 36, '#3f746f', 3),
    rect(260, 102, 14, 36, '#3f746f', 3),
    drops([
      [128, 90],
      [128, 112, 0.8],
      [120, 134, 0.8],
    ]),
    oval(126, 172, 30, 6, '#8fc0da'),
    cat(50, 172, 0.72, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      right: [84, 120],
    }),
    at(
      94,
      112,
      line('M0 14V-16', SLATE, 6) +
        path('M-10 -30L-4 -20H4L10 -30L12 -16L0 -8L-12 -16Z', SLATE),
      1,
      20,
    ),
  ),
  plastic: stage(
    'sky',
    0,
    each(
      [
        [130, 160, SKY],
        [180, 164, TEAL],
        [230, 160, SKY],
        [280, 164, CORAL],
      ],
      ([x, y, c]) => bottle(x, y, 1.1, c),
    ),
    at(
      206,
      80,
      path(
        'M-30 -30Q-20 10 -34 44H34Q20 10 30 -30L18 -28V-6H-18V-28Z',
        '#ffffffaa',
      ),
    ),
    at(
      280,
      80,
      path('M-16 -20H16L12 22H-12Z', '#ffffffaa') +
        line('M4 -20L10 -40', RED, 4),
    ),
    cat(60, 170, 0.94, { mouth: 'flat', look: 2, right: [110, 128] }),
  ),
  pocket: stage(
    'rose',
    200,
    rect(130, 0, 200, 180, '#48688c'),
    path('M170 56H270V130L220 156L170 130Z', '#5a7fa8'),
    dotted('M178 64H262V126L220 146L178 126Z', '#f0bf5a', 3),
    rect(166, 50, 108, 12, '#5a7fa8', 3),
    move('translate(192 8) scale(.56)', head(FURS.white, { mouth: 'grin' })),
    rect(166, 50, 108, 12, '#5a7fa8', 3),
    cat(66, 170, 0.94, { mouth: 'open', look: 2 }),
  ),
  poor: stage(
    'grey',
    0,
    cat(150, 170, 0.98, {
      brows: 'sad',
      mouth: 'sad',
      left: [116, 128],
      right: [196, 126],
      shirt: '#a89a7c',
      sleeve: '#93866a',
      trousers: '#8a7d63',
      front:
        rect(38, 88, 14, 13, CORAL) + line('M36 92H54M42 86V104', DARK, 1.5),
    }),
    at(204, 126, path('M-16 0H16Q14 14 0 14Q-14 14 -16 0Z', WOOD)),
    coin(240, 168, 6),
    box(60, 172, 70, 40),
    rain([
      [40, 40],
      [90, 20],
      [260, 30],
      [290, 70],
    ]),
    path('M116 128L96 122L100 138Z', '#a89a7c'),
  ),
  pull: stage(
    'green',
    0,
    at(
      100,
      168,
      cat(0, 0, 1, {
        eyes: 'closed',
        brows: 'angry',
        mouth: 'flat',
        left: [44, -40],
        right: [56, -44],
      }),
      1,
      -18,
    ),
    line('M156 122H236', '#c79a55', 6),
    at(
      270,
      168,
      rect(-34, -60, 70, 44, RED, 4) +
        circle(-20, -8, 12, DARK) +
        circle(22, -8, 12, DARK) +
        rect(-24, -80, 26, 22, WOOD) +
        rect(4, -76, 24, 18, WOOD),
    ),
    arrow(210, 40, 130, 40, RED, 8),
    drops([[56, 40, 0.8]]),
  ),
  push: stage(
    'sand',
    0,
    at(
      110,
      168,
      cat(0, 0, 1, {
        eyes: 'closed',
        brows: 'angry',
        mouth: 'flat',
        left: [50, -52],
        right: [56, -36],
      }),
      1,
      16,
    ),
    box(230, 170, 100, 88),
    arrow(150, 34, 240, 34, RED, 8),
    drops([
      [92, 24, 0.8],
      [74, 40, 0.8],
    ]),
    line('M20 170H70M30 160H64', '#a98d66', 3),
  ),
  queen: stage(
    'lilac',
    160,
    cat(160, 168, 1.1, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      hat: crown + line('M22 46L14 40M78 46L86 40', DARK, 3),
      shirt: MAUVE,
      sleeve: '#7d6a94',
      trousers: MAUVE,
      left: [112, 126],
      right: [214, 108],
      front: each(
        [
          [34, 74],
          [42, 78],
          [50, 80],
          [58, 78],
          [66, 74],
        ],
        ([x, y]) => circle(x, y, 3.4, GOLD),
      ),
    }),
    path('M138 126H182L204 168H116Z', MAUVE),
    at(218, 98, line('M0 14V-20', GOLD, 5) + star(0, -28, 1, GOLD)),
    star(50, 50, 0.8, GOLD),
    star(270, 50, 0.8, GOLD),
  ),
  quiet: stage(
    'lilac',
    160,
    cat(110, 168, 1.06, { mouth: 'flat', look: 2, right: [120, 112] }),
    line('M116 114V102', NAVY, 7),
    at(
      230,
      168,
      oval(0, -14, 46, 20, '#d9925a') +
        curve('M44 -10Q60 6 20 6', '#d9925a', 8),
    ),
    move(
      'translate(172 118) scale(.5)',
      head(FURS.ginger, { eyes: 'closed', mouth: 'smile' }),
    ),
    each(
      [
        [240, 110, 4],
        [250, 94, 6],
        [264, 76, 8],
      ],
      ([x, y, r]) => circle(x, y, r, PAPER),
    ),
    note(270, 34, STONE),
    cross(270, 36, 1, RED),
  ),
  radio: stage(
    'gold',
    200,
    at(
      212,
      110,
      rect(-72, -34, 144, 82, RED, 10) +
        circle(-34, 8, 26, DARK) +
        circle(-34, 8, 18, SLATE) +
        rect(8, -22, 52, 18, PAPER, 3) +
        line('M14 -13H54', DARK, 2.5) +
        line('M36 -20V-6', RED, 3) +
        circle(18, 20, 9, GOLD) +
        circle(48, 20, 9, GOLD) +
        line('M50 -34L74 -86', SLATE, 5),
    ),
    note(150, 40, TEAL, 1.2),
    note(190, 30, RED, 1.2),
    cat(64, 168, 0.96, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      left: [30, 106],
      right: [104, 104],
    }),
  ),
  rescue: stage(
    'sky',
    0,
    wide(120, 1200, '#5b93b3'),
    path('M60 120H190L170 150H76Z', '#f0953f'),
    cat(110, 126, 0.8, {
      mouth: 'open',
      look: 2,
      right: [190, 110],
      shadow: false,
      front: path('M30 74H46V112H28ZM70 74H54V112H72Z', '#f0953f'),
    }),
    path('M60 120H190L170 150H76Z', '#f0953f'),
    cat(236, 156, 0.7, {
      ...WHITE,
      brows: 'sad',
      mouth: 'open',
      look: -2,
      left: [198, 110],
      right: [268, 100],
      shadow: false,
    }),
    wide(138, 1200, '#5b93b3'),
    line('M30 160q10 -8 20 0t20 0M250 162q10 -8 20 0t20 0', PAPER, 3),
  ),
  rest: stage(
    'green',
    0,
    tree(250, 170, 2),
    at(
      150,
      160,
      oval(20, -8, 62, 22, TEAL) +
        oval(74, -6, 30, 16, GOLD) +
        circle(100, -14, 10, NAVY) +
        circle(104, 0, 10, NAVY) +
        curve('M60 8Q90 22 40 14', NAVY, 9),
    ),
    move(
      'translate(64 92) scale(.84)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    bird(270, 40, 0.7, CORAL, RED),
    sun(50, 36, 15),
    flower(30, 174, 20, CORAL, 1.3),
    butterfly(170, 70, 0.9, GOLD),
  ),
  restaurant: stage(
    'night',
    160,
    table(230, 174, 120, 40),
    plate(230, 134, 60),
    fish(230, 128, 1, CORAL),
    candle(276, 134, 20),
    cat(110, 168, 1.04, {
      ...SUIT,
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [168, 84],
      left: [96, 122],
    }),
    oval(174, 78, 34, 6, STONE),
    path('M148 76A26 22 0 0 1 200 76Z', '#dfe3ea'),
    circle(174, 52, 4, GOLD),
    cat(296, 170, 0.76, {
      ...WHITE,
      mouth: 'open',
      look: -2,
      left: [272, 128],
    }),
    stars([
      [30, 30],
      [240, 24],
      [290, 40],
    ]),
  ),
  rice: stage(
    'gold',
    200,
    at(
      212,
      160,
      path('M-58 -60H58Q54 0 20 0H-20Q-54 0 -58 -60Z', RED) +
        path('M-54 -60Q-50 -104 0 -104Q50 -104 54 -60Z', PAPER) +
        each(
          [
            [-26, -78],
            [-8, -90],
            [14, -84],
            [30, -72],
            [2, -72],
            [-14, -68],
          ],
          ([x, y], i) => at(x, y, oval(0, 0, 4, 2, '#dfe3e6'), 1, i * 40),
        ) +
        star(0, -30, 1.4, PAPER),
    ),
    line('M250 30L212 84M264 36L222 86', BARK, 4),
    steamUp(180, 44, PAPER),
    cat(70, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [150, 116],
    }),
  ),
  rich: stage(
    'gold',
    160,
    cat(150, 168, 1.06, {
      ...SUIT,
      eyes: 'happy',
      mouth: 'smirk',
      hat: topHat,
      left: [104, 120],
      right: [198, 104],
    }),
    sack(60, 172, 1.6),
    sack(258, 172, 1.8),
    stack(216, 172, 5),
    bill(230, 50, 1, 0),
    bill(70, 60, 1),
    coin(270, 80, 10),
    coin(40, 30, 8),
    coin(204, 96, 9),
  ),
  ride: stage(
    'sand',
    0,
    at(
      180,
      170,
      line('M-34 -40L-38 0M-16 -38V0M22 -38V0M36 -40L42 0', '#a9b0c2', 9) +
        oval(0, -52, 48, 22, '#a9b0c2') +
        path(
          'M34 -58L52 -90Q62 -100 72 -90L90 -72Q86 -62 74 -66L58 -44Z',
          '#a9b0c2',
        ) +
        path('M52 -90L46 -118L60 -98ZM60 -94L62 -122L70 -96Z', '#a9b0c2') +
        circle(70, -82, 2.8, DARK) +
        line('M-46 -56Q-60 -44 -56 -24', '#7d869c', 5),
    ),
    cat(170, 118, 0.72, {
      eyes: 'happy',
      mouth: 'grin',
      kick: true,
      right: [212, 96],
      left: [130, 60],
      shadow: false,
      hat: straw,
    }),
    line('M212 96L262 100', BARK, 3),
    cactus(50, 160, 1),
    sun(280, 30, 13),
  ),
}
