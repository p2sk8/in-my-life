import {
  NAVY,
  CREAM,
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
  GREY,
  question,
  cloud,
  heart,
  star,
  clock,
  tri,
  at,
  drops,
  yarn,
  cross,
  arrow,
  table,
  box,
  house,
  tree,
  car,
  cake,
  trophy,
  fire,
  rays,
  sun,
  rain,
  crown,
  helmet,
  glasses,
  policeHat,
  chefHat,
  POLICE,
  SUIT,
  stage,
  dash,
  moon,
  stars,
  bed,
  pane,
  lamp,
  book,
  closed,
  letter,
  page,
  screen,
  hammer,
  bird,
  dog,
  mug,
  steamUp,
  pot,
  flag,
  stairs,
  hill,
  leaf,
  balloon,
  sword,
  shieldUp,
  bolt,
  rock,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  pine,
  sheep,
  hen,
  straw,
  building,
} from './extra.mjs'

export const WORDS_ZB = {
  rise: stage(
    'sky',
    0,
    balloon(130, 70, 1.8, RED),
    balloon(190, 50, 1.8, GOLD),
    balloon(166, 86, 1.8, TEAL),
    cat(160, 172, 0.5, {
      eyes: 'happy',
      mouth: 'grin',
      left: [150, 116],
      right: [170, 116],
      shadow: false,
    }),
    arrow(260, 140, 260, 40, RED, 8),
    cloud(50, 60, PAPER, 0.8),
    cat(60, 176, 0.5, { ...WHITE, mouth: 'open', look: 2 }),
  ),
  roll: stage(
    'green',
    0,
    path('M-1000 60H20L320 176H1320V400H-1000Z', '#8fae8a'),
    at(170, 86, circle(0, 0, 32, RED) + star(0, 0, 2, PAPER), 1, 30),
    curve('M196 44Q224 50 230 80', PAPER, 6),
    tri(221, 74, 241, 76, 228, 91, PAPER),
    cat(10, 62, 0.44, { mouth: 'open', look: 2, shadow: false }),
    dash('M112 40L92 32M106 58L84 50', PAPER),
    cat(290, 176, 0.56, {
      ...WHITE,
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: -2,
      left: [268, 120],
      right: [312, 120],
    }),
  ),
  room: stage(
    'rose',
    0,
    rect(-60, 150, 440, 40, WOOD),
    pane(160, 60, 74, 64, SKY),
    bed(250, 162, 1, TEAL),
    rect(26, 60, 56, 102, WOOD, 3),
    line('M54 60V162', BARK, 3),
    circle(48, 110, 2.6, GOLD),
    circle(60, 110, 2.6, GOLD),
    oval(150, 170, 56, 8, RED),
    cat(140, 168, 0.76, { eyes: 'happy', mouth: 'smile' }),
    rect(240, 30, 40, 34, GOLD, 2),
    heart(260, 47, 0.8),
  ),
  round: stage(
    'gold',
    0,
    circle(70, 110, 34, RED),
    circle(150, 60, 26, '#f0953f'),
    circle(230, 110, 40, '#6fa6c4'),
    path('M210 94Q224 76 240 82Q250 94 236 102Q230 116 218 112Z', SAGE),
    circle(290, 50, 22, PAPER),
    circle(290, 50, 15, STONE),
    circle(150, 150, 24, GOLD),
    star(150, 150, 1.2, PAPER),
    curve('M50 94Q56 84 66 84', '#e39a8f', 5),
  ),
  safe: stage(
    'green',
    160,
    shieldUp(160, 92, 3),
    cat(160, 150, 0.84, { eyes: 'closed', mouth: 'smile', shadow: false }),
    each(
      [
        [40, 60],
        [50, 120],
        [280, 50],
        [276, 120],
      ],
      ([x, y], i) => at(x, y, bolt(0, 0, 0.9, RED), 1, i < 2 ? -60 : 60),
    ),
  ),
  school: stage(
    'sky',
    0,
    rect(70, 70, 190, 96, '#d9836f'),
    path('M60 74L165 26L270 74Z', '#ae4d3e'),
    rect(148, 14, 34, 34, PAPER),
    path('M142 16L165 -4L188 16Z', RED),
    circle(165, 32, 9, GOLD),
    rect(146, 118, 38, 48, WOOD, 2),
    line('M165 118V166', BARK, 2.5),
    each([88, 118, 196, 226], (x) => rect(x, 92, 22, 24, '#dcebf2', 2)),
    at(40, 174, cat(0, 0, 0.6, { mouth: 'grin', look: 2 })),
    cat(290, 176, 0.56, { ...WHITE, mouth: 'smile', look: -2 }),
    flag(252, 70, 50, RED),
  ),
  score: stage(
    'green',
    160,
    rect(80, 16, 160, 70, DARK, 6),
    rect(90, 26, 62, 50, '#2f3a63', 3),
    rect(168, 26, 62, 50, '#2f3a63', 3),
    line('M112 36H130V66H112ZM112 51H130', '#f5cf6b', 5),
    line('M194 36H204V66', '#f5cf6b', 5),
    circle(160, 44, 2.6, PAPER),
    circle(160, 58, 2.6, PAPER),
    cat(70, 172, 0.8, {
      eyes: 'happy',
      mouth: 'grin',
      left: [34, 88],
      right: [106, 100],
    }),
    cat(256, 172, 0.8, { ...GINGER, brows: 'sad', mouth: 'sad' }),
    at(
      160,
      160,
      circle(0, -6, 14, PAPER) + path('M0 -13L7 -8L4 0H-4L-7 -8Z', DARK),
    ),
  ),
  screen: stage(
    'night',
    200,
    screen(210, 150, 2.1, SKY),
    cat(70, 168, 0.96, {
      eyes: 'open',
      mouth: 'smile',
      look: 2,
      right: [128, 122],
    }),
  ),
  search: stage(
    'sand',
    160,
    at(
      196,
      92,
      circle(0, 0, 40, '#dcebf2') +
        ring(0, 0, 40, DARK, 9) +
        line('M30 30L66 66', BARK, 13),
    ),
    move(
      'translate(168 64) scale(.56)',
      head(FURS.navy, { eyes: 'open', mouth: 'open' }),
    ),
    each(
      [
        [40, 174],
        [70, 164],
        [100, 174],
        [130, 164],
      ],
      ([x, y]) =>
        circle(x, y, 5, '#a98d66') +
        circle(x - 6, y - 6, 2, '#a98d66') +
        circle(x, y - 8, 2, '#a98d66') +
        circle(x + 6, y - 6, 2, '#a98d66'),
    ),
    question(60, 60, SLATE),
    question(290, 50, SLATE),
  ),
  seat: stage(
    'sky',
    0,
    at(
      210,
      168,
      rect(-40, -120, 56, 96, RED, 16) +
        rect(-40, -46, 92, 28, RED, 10) +
        rect(-30, -106, 34, 30, '#d9786d', 8) +
        line('M-24 -18V0M36 -18V0', SLATE, 8) +
        rect(-10, -70, 66, 10, '#ae4d3e', 5),
    ),
    arrow(250, 50, 234, 106, GOLD, 8),
    cat(90, 168, 1, { mouth: 'smile', look: 2, right: [162, 100] }),
  ),
  send: stage(
    'sky',
    160,
    letter(210, 60, 1.4, -14),
    path('M180 50Q150 24 130 40Q144 46 140 56Q156 64 176 62Z', PAPER),
    path('M242 50Q268 18 290 30Q278 38 284 50Q268 62 246 60Z', PAPER),
    cat(80, 168, 1, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [134, 92],
    }),
    dotted('M140 90Q160 100 176 82', RED),
    cloud(270, 120, PAPER, 0.7),
  ),
  serve: stage(
    'rose',
    160,
    cat(120, 168, 1.06, {
      ...SUIT,
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [196, 84],
      left: [96, 126],
    }),
    oval(208, 78, 50, 8, STONE),
    at(
      190,
      74,
      path('M-14 -30H14L10 0H-10Z', '#f0a93a') + line('M4 -30L10 -44', RED, 3),
    ),
    cake(230, 74, 0.6),
    at(94, 130, rect(-12, 0, 20, 26, PAPER, 2)),
    table(270, 176, 70, 40),
  ),
  shake: stage(
    'gold',
    160,
    cat(150, 168, 1.06, {
      eyes: 'closed',
      mouth: 'open',
      left: [116, 124],
      right: [206, 60],
    }),
    at(
      216,
      50,
      path('M-12 -18H12L16 26H-16Z', SKY) + rect(-14, -28, 28, 12, SLATE, 3),
      1,
      20,
    ),
    curve(
      'M184 40q-8 10 0 20M250 40q8 10 0 20M174 32q-14 18 0 36M262 32q14 18 0 36',
      RED,
      4,
    ),
  ),
  shape: stage(
    'mint',
    0,
    circle(70, 70, 32, RED),
    rect(130, 38, 62, 62, TEAL, 3),
    tri(220, 100, 290, 100, 255, 36, GOLD),
    star(80, 142, 2.6, MAUVE),
    heart(255, 140, 2, CORAL),
    cat(160, 176, 0.62, {
      eyes: 'happy',
      mouth: 'grin',
      left: [130, 118],
      right: [190, 118],
    }),
  ),
  sharp: stage(
    'rose',
    200,
    at(
      212,
      90,
      path('M-20 60L-14 -10L0 -70L14 -10L20 60Z', '#a9b0c2') +
        path('M0 -70L14 -10L20 60H0Z', '#8d95a8') +
        rect(-30, 58, 60, 10, GOLD, 3) +
        rect(-9, 66, 18, 22, BARK, 3),
    ),
    rays(212, 18, 6, GOLD, 7, 4, 9),
    cat(76, 168, 0.98, {
      eyes: 'cry',
      mouth: 'open',
      look: 2,
      right: [140, 108],
    }),
    drops([[146, 124, 0.7]], RED),
    dash('M130 96l-6 -10M142 90V78', RED),
  ),
  sign: stage(
    'green',
    160,
    at(
      200,
      170,
      line('M0 0V-120', BARK, 9) +
        path('M-60 -124H40L62 -104L40 -84H-60Z', WOOD) +
        path('M60 -78H-40L-62 -58L-40 -38H60Z', '#c99a68') +
        arrow(-40, -104, 24, -104, PAPER, 6) +
        arrow(40, -58, -24, -58, PAPER, 6),
    ),
    cat(76, 168, 0.96, {
      mouth: 'open',
      look: 2,
      left: [62, 124],
      right: [96, 118],
    }),
    question(120, 40, SLATE),
  ),
  sister: stage(
    'rose',
    160,
    cat(110, 168, 1.06, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      shirt: CORAL,
      sleeve: '#cc7467',
      hat:
        path('M20 14L4 4V28ZM20 14L38 4V26Z', RED) +
        circle(21, 15, 5, '#ae4d3e'),
      right: [156, 126],
    }),
    cat(206, 168, 0.86, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      shirt: TEAL,
      sleeve: '#3f746f',
      hat:
        path('M20 14L4 4V28ZM20 14L38 4V26Z', TEAL) +
        circle(21, 15, 5, '#3f746f'),
      left: [164, 126],
    }),
    heart(160, 34, 1.1),
  ),
  sit: stage(
    'mint',
    160,
    at(
      170,
      168,
      line('M-34 0V-40M34 0V-40M-34 -40V-110', WOOD, 8) +
        rect(-40, -48, 80, 12, WOOD, 4),
    ),
    cat(174, 136, 1, {
      eyes: 'happy',
      mouth: 'smile',
      kick: true,
      shadow: false,
    }),
    line('M136 168V60', WOOD, 8),
    arrow(60, 50, 60, 120, RED, 8),
  ),
  size: stage(
    'sand',
    0,
    cat(60, 170, 0.5, { mouth: 'smile' }),
    cat(140, 170, 0.84, { ...GINGER, mouth: 'smile' }),
    cat(246, 172, 1.22, { ...GREY, mouth: 'smile' }),
    arrow(40, 70, 170, 26, RED, 6),
  ),
  ski: stage(
    'snow',
    0,
    path('M-1000 70H-20L330 176H1320V400H-1000Z', PAPER),
    pine(280, 140, 1.1),
    pine(24, 80, 0.6),
    at(
      160,
      122,
      cat(0, 0, 0.8, {
        eyes: 'happy',
        mouth: 'grin',
        look: 2,
        left: [-36, -34],
        right: [44, -40],
        shadow: false,
        hat:
          path('M16 30Q18 -6 50 -8Q82 -6 84 30Z', RED) +
          rect(12, 24, 76, 10, PAPER, 5),
      }) +
        curve('M-60 2H58Q70 2 74 -8', RED, 7) +
        line('M44 -40L30 6M-36 -34L-54 6', SLATE, 4),
      1,
      17,
    ),
    each(
      [
        [40, 30],
        [100, 20],
        [240, 30],
        [290, 60],
      ],
      ([x, y]) => circle(x, y, 3.6, PAPER),
    ),
    dash('M40 124l26 8M20 144l40 12', '#a9bfd6'),
  ),
  slip: stage(
    'mint',
    160,
    at(
      170,
      140,
      cat(0, 0, 1, {
        eyes: 'open',
        mouth: 'open',
        left: [-52, -74],
        right: [50, -90],
        kick: true,
        shadow: false,
      }),
      1,
      -38,
    ),
    path(
      'M200 170Q196 156 210 156L222 150L230 158Q250 160 246 170Q236 164 226 170Q214 164 200 170Z',
      '#f5cf6b',
    ),
    dash('M110 60l-12 -8M240 60l12 -8M176 20V6', RED),
  ),
  slow: stage(
    'green',
    0,
    at(
      190,
      164,
      path('M-70 0H60Q84 0 84 -20V-34H70V-22Q66 -12 50 -12H-40Z', '#e8c58a') +
        circle(0, -40, 40, '#b0703c') +
        curve(
          'M0 -40Q-4 -54 12 -52Q28 -44 18 -24Q0 -10 -20 -26Q-32 -54 -6 -68',
          '#7a4a2a',
          5,
        ) +
        line('M72 -34L66 -54M80 -34L86 -54', '#e8c58a', 4) +
        circle(66, -56, 4, DARK) +
        circle(86, -56, 4, DARK) +
        curve('M74 -16q5 3 8 -1', DARK, 2),
    ),
    cat(66, 170, 0.9, { eyes: 'closed', mouth: 'open', look: 2 }),
    clock(280, 40, 24),
  ),
  smart: stage(
    'blue',
    160,
    cat(130, 168, 1.06, {
      mouth: 'smile',
      look: 2,
      right: [174, 70],
      left: [88, 124],
      hat:
        glasses() +
        path('M50 -20L104 0L50 20L-4 0Z', DARK) +
        line('M96 2V26', GOLD, 4),
    }),
    at(240, 60, circle(0, -8, 26, '#f7dd8a') + rect(-10, 16, 20, 14, SLATE, 3)),
    rays(240, 54, 34, '#e8b84f', 9, 4, 9),
    at(
      260,
      168,
      closed(0, 0, 60, RED) +
        closed(0, -13, 52, TEAL) +
        closed(0, -26, 56, GOLD),
    ),
  ),
  soft: stage(
    'lilac',
    160,
    at(
      170,
      150,
      path(
        'M-84 -10Q-96 -44 -70 -46Q0 -30 70 -46Q96 -44 84 -10Q96 26 70 26Q0 12 -70 26Q-96 26 -84 -10Z',
        PAPER,
      ) + curve('M-60 -30Q-40 -24 -30 -26M40 8Q56 8 64 12', '#dfe3ea', 4),
    ),
    move(
      'translate(120 44) scale(1)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    circle(126, 132, 9, NAVY),
    circle(216, 132, 9, NAVY),
    leaf(60, 60, 1, 30, PAPER),
    leaf(270, 40, 1, -30, PAPER),
    heart(256, 90, 0.7),
  ),
  soil: stage(
    'green',
    0,
    wide(96, 1200, '#8a603f'),
    wide(150, 60, '#6f4c33'),
    at(
      170,
      98,
      line('M0 0V-40', SAGE, 6) +
        leaf(0, -34, 1.2, 50) +
        leaf(0, -34, 1.2, -50) +
        line('M0 0Q-20 14 -26 40M0 0Q0 20 2 46M0 0Q20 14 30 38', '#d9b27c', 4),
    ),
    curve('M230 130q12 -12 24 0t24 0', CORAL, 8),
    rock(60, 140, 0.5),
    rock(120, 160, 0.4),
    at(270, 98, cat(0, 0, 0.5, { mouth: 'smile', look: -2, shadow: false })),
  ),
  spin: stage(
    'lilac',
    160,
    at(
      200,
      112,
      path('M-44 -20Q0 -36 44 -20Q36 20 0 50Q-36 20 -44 -20Z', RED) +
        path('M-42 -10Q0 6 42 -10L38 4Q0 20 -38 4Z', GOLD) +
        rect(-5, -52, 10, 28, BARK, 3),
    ),
    curve('M140 90Q130 130 180 140M260 90Q272 130 222 144', PAPER, 6),
    oval(200, 168, 30, 5, '#b9add0'),
    cat(66, 168, 0.96, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [32, 108],
      right: [102, 108],
    }),
  ),
  split: stage(
    'sand',
    160,
    path('M168 172L160 70Q150 60 170 58L184 90L178 172Z', WOOD),
    path('M196 172L190 90L206 56Q222 62 216 72L222 172Z', WOOD),
    path(
      'M168 172L160 70L172 74L178 172ZM222 172L216 72L206 74L200 172Z',
      '#dcb98a',
    ),
    cat(80, 168, 0.98, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [140, 60],
      left: [116, 78],
    }),
    line('M136 70L190 34', BARK, 6),
    path('M182 22L206 40L196 66Q182 60 176 40Z', SLATE),
    dash('M150 40l-8 -8M230 50l10 -8', RED),
  ),
  spread: stage(
    'gold',
    160,
    at(
      212,
      120,
      path('M-50 30V-24Q-60 -50 -30 -50H30Q60 -50 50 -24V30Z', '#c98a4b') +
        path('M-42 22V-22Q-50 -42 -26 -42H26Q50 -42 42 -22V22Z', '#f0cf9a') +
        path(
          'M-36 14Q-44 -30 -20 -34Q10 -40 20 -20Q10 0 14 10Q-10 22 -36 14Z',
          RED,
        ),
    ),
    cat(76, 168, 0.98, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [150, 72],
    }),
    line('M146 66L176 88', BARK, 7),
    path('M172 82L222 106Q216 116 200 112L168 90Z', STONE),
    at(
      286,
      168,
      path('M-16 -36H16V0H-16Z', RED) + rect(-18, -46, 36, 11, PAPER, 3),
    ),
  ),
  square: stage(
    'blue',
    200,
    rect(154, 32, 108, 108, RED, 2),
    rect(170, 48, 76, 76, '#d9786d', 1),
    cat(70, 168, 0.96, { mouth: 'smile', look: 2, right: [144, 104] }),
    line('M154 154H262M282 32V140', SLATE, 4),
    line('M154 148V160M262 148V160M276 32H288M276 140H288', SLATE, 4),
  ),
  stair: stage(
    'sand',
    0,
    stairs(100, 172, 6, 34, 22, WOOD),
    cat(196, 104, 0.74, { mouth: 'grin', look: 2, kick: true, shadow: false }),
    cat(50, 172, 0.7, { ...WHITE, mouth: 'open', look: 2 }),
    arrow(130, 84, 176, 40, RED, 6),
  ),
  stamp: stage(
    'rose',
    200,
    at(
      212,
      90,
      rect(-46, -56, 92, 112, PAPER, 2) +
        each(
          [-46, -28, -10, 8, 26, 44],
          (y) => circle(-46, y, 5, '#e6d0ca') + circle(46, y, 5, '#e6d0ca'),
        ) +
        each(
          [-30, -10, 10, 30],
          (x) => circle(x, -56, 5, '#e6d0ca') + circle(x, 56, 5, '#e6d0ca'),
        ) +
        rect(-34, -44, 68, 88, TEAL) +
        move(
          'translate(-28 -26) scale(.56)',
          head(FURS.white, { mouth: 'smile', hat: crown }),
        ),
      1,
      6,
    ),
    letter(270, 156, 0.9, -8),
    cat(68, 168, 0.96, { mouth: 'open', look: 2, right: [150, 116] }),
  ),
  steel: stage(
    'grey',
    0,
    rect(60, 40, 220, 26, SLATE),
    rect(60, 34, 220, 8, '#a9b0c2'),
    rect(60, 64, 220, 8, '#a9b0c2'),
    line('M170 -10V34M100 34L170 0L240 34', DARK, 4),
    at(
      240,
      168,
      each(
        [
          [-40, 0],
          [0, 0],
          [40, 0],
          [-20, -20],
          [20, -20],
        ],
        ([x, y]) =>
          rect(x - 18, y - 18, 36, 5, '#a9b0c2') +
          rect(x - 5, y - 18, 10, 18, SLATE) +
          rect(x - 18, y - 5, 36, 5, '#a9b0c2'),
      ),
    ),
    cat(90, 170, 0.94, {
      mouth: 'open',
      look: 2,
      right: [140, 84],
      hat: helmet(GOLD),
    }),
  ),
  stick: stage(
    'green',
    0,
    dog(210, 168, 1.6, {}),
    at(168, 116, line('M-40 -4L34 6M10 2L22 -12', BARK, 9)),
    cat(66, 168, 0.96, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [118, 112],
    }),
    tree(290, 140, 0.8),
    sun(40, 30, 12),
  ),
  stop: stage(
    'sky',
    160,
    at(
      206,
      80,
      path('M-24 -58H24L58 -24V24L24 58H-24L-58 24V-24Z', RED) +
        path(
          'M-8 34Q-24 28 -28 8L-20 6L-14 12V-22Q-10 -28 -6 -22V-32Q-2 -38 2 -32V-28Q6 -34 10 -28V-22Q14 -28 18 -22V14Q18 30 8 34Z',
          PAPER,
        ),
    ),
    line('M206 138V176', SLATE, 8),
    cat(80, 168, 0.98, {
      ...POLICE,
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [130, 84],
      hat: policeHat,
    }),
  ),
  street: stage(
    'sky',
    0,
    building(30, 140, 70, 110, '#d9836f'),
    building(106, 140, 66, 86, GOLD),
    building(182, 140, 70, 120, TEAL),
    building(262, 140, 76, 96, '#c9808c'),
    building(-46, 140, 70, 90, TEAL),
    building(350, 140, 80, 120, '#d9836f'),
    wide(138, 10, STONE),
    wide(146, 60, '#7d869c'),
    line('M-60 166H400', PAPER, 4).replace(
      'fill',
      'stroke-dasharray="16 14" fill',
    ),
    car(220, 164, 0.8, RED),
    line('M150 146V86H170', SLATE, 4),
    circle(172, 90, 6, '#f5cf6b'),
    cat(86, 150, 0.56, { mouth: 'smile', look: 2, shadow: false }),
  ),
  string: stage(
    'lilac',
    160,
    yarn(236, 140, 28, RED),
    curve('M220 160Q170 176 150 140T120 118', RED, 4),
    cat(90, 168, 1, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [128, 110],
      left: [60, 90],
    }),
    curve('M128 110Q90 60 60 90Q30 130 20 80', RED, 4),
  ),
  strong: stage(
    'gold',
    160,
    cat(160, 168, 1.06, {
      eyes: 'happy',
      mouth: 'grin',
      shirt: RED,
      sleeve: NAVY,
      left: [112, 44],
      right: [208, 44],
    }),
    line('M70 36H250', SLATE, 7),
    rect(56, 8, 16, 56, DARK, 4),
    rect(42, 16, 13, 40, DARK, 4),
    rect(248, 8, 16, 56, DARK, 4),
    rect(265, 16, 13, 40, DARK, 4),
    circle(112, 40, 8, NAVY),
    circle(208, 40, 8, NAVY),
  ),
  study: stage(
    'night',
    160,
    table(180, 176, 220, 48),
    cat(170, 152, 0.94, {
      mouth: 'flat',
      look: 2,
      left: [136, 120],
      right: [204, 120],
      shadow: false,
      hat: glasses(),
    }),
    rect(70, 128, 220, 11, WOOD, 4),
    book(170, 132, 1.3, RED),
    lamp(262, 128, 1.1, GOLD),
    at(
      98,
      128,
      closed(0, 0, 40, TEAL) +
        closed(0, -12, 36, CORAL) +
        closed(0, -24, 40, GOLD),
    ),
    moon(50, 34, 13),
    stars([
      [90, 24],
      [240, 20],
      [20, 80],
    ]),
  ),
  surprise: stage(
    'gold',
    0,
    box(160, 172, 90, 56),
    path('M112 116L84 96L96 128ZM208 116L236 96L224 128Z', WOOD),
    cat(160, 128, 0.7, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      left: [126, 50],
      right: [194, 50],
      shadow: false,
    }),
    rect(115, 116, 90, 56, WOOD, 2),
    cat(50, 172, 0.86, {
      eyes: 'open',
      mouth: 'open',
      look: 2,
      left: [14, 90],
      right: [86, 90],
    }),
    each(
      [
        [100, 30, RED],
        [130, 16, TEAL],
        [190, 16, CORAL],
        [220, 34, MAUVE],
        [240, 60, GOLD],
        [84, 60, SAGE],
      ],
      ([x, y, c], i) => at(x, y, rect(-5, -3, 10, 6, c, 1), 1, i * 40),
    ),
    dash('M30 40l-6 -10M50 34V20M70 40l6 -10', RED),
    cat(280, 174, 0.7, { ...GINGER, eyes: 'happy', mouth: 'grin', look: -2 }),
  ),
  surround: stage(
    'storm',
    160,
    cat(160, 140, 0.8, { brows: 'sad', mouth: 'open', shadow: false }),
    each(
      [
        [60, 90],
        [260, 90],
        [40, 170],
        [280, 170],
      ],
      ([x, y]) =>
        cat(x, y, 0.6, {
          ...POLICE,
          brows: 'angry',
          mouth: 'flat',
          look: x < 160 ? 2 : -2,
          hat: policeHat,
          shadow: false,
        }),
    ),
    each(
      [
        [100, 176],
        [220, 176],
      ],
      ([x, y]) =>
        cat(x, y, 0.5, {
          ...POLICE,
          brows: 'angry',
          mouth: 'flat',
          look: x < 160 ? 2 : -2,
          hat: policeHat,
          shadow: false,
        }),
    ),
  ),
  tall: stage(
    'sky',
    0,
    at(
      210,
      174,
      path(
        'M-34 0V-50H-16L-4 -130L22 -128L18 -50H36V0H22V-26H-20V0Z',
        '#f0bf5a',
      ) +
        path('M-10 -128Q-8 -164 24 -164L50 -148Q52 -130 26 -124Z', '#f0bf5a') +
        line('M8 -162V-174M20 -162V-174', BARK, 4) +
        circle(22, -148, 2.8, DARK) +
        each(
          [
            [4, -112, 6],
            [10, -92, 6],
            [0, -74, 6],
            [12, -60, 5],
            [-18, -38, 7],
            [6, -38, 8],
            [24, -36, 6],
          ],
          ([x, y, r]) => circle(x, y, r, '#c9803f'),
        ),
    ),
    cat(90, 172, 0.6, { mouth: 'open', look: 2 }),
    arrow(290, 160, 290, 14, RED, 7),
    tree(40, 170, 0.8),
  ),
  taste: stage(
    'gold',
    160,
    cat(110, 168, 1.06, {
      eyes: 'closed',
      mouth: 'smile',
      hat: chefHat,
      right: [150, 108],
    }),
    at(
      142,
      106,
      oval(0, 0, 11, 6, STONE) +
        oval(0, -2, 8, 4, RED) +
        line('M10 2L30 14', STONE, 5),
    ),
    pot(236, 160, 1.7),
    steamUp(222, 86, PAPER),
    steamUp(252, 86, PAPER),
    star(170, 50, 0.7, GOLD),
    star(56, 60, 0.7, GOLD),
  ),
  taxi: stage(
    'blue',
    0,
    building(60, 150, 70, 100, '#98a0b3'),
    building(270, 150, 80, 120, '#a9b0c2'),
    wide(150, 60, '#a2a9b9'),
    at(170, 160, car(0, 0, 2.3, GOLD)),
    rect(150, 68, 40, 15, PAPER, 3),
    each(
      Array.from({ length: 8 }, (_, i) => i),
      (i) => rect(118 + i * 13, 130, 7, 7, DARK),
    ),
    cat(50, 174, 0.72, { mouth: 'open', look: 2, right: [84, 86] }),
  ),
  tea: stage(
    'green',
    200,
    table(212, 174, 180, 38),
    at(
      196,
      134,
      path('M-36 -8Q-40 -48 0 -50Q40 -48 36 -8Q30 2 0 2Q-30 2 -36 -8Z', TEAL) +
        path('M34 -20L60 -44L52 -10L34 -6Z', TEAL) +
        curve('M-34 -34Q-60 -30 -50 -8Q-44 0 -34 -4', TEAL, 7) +
        circle(0, -54, 6, GOLD) +
        star(0, -22, 1, PAPER),
    ),
    mug(272, 136, 0.9, PAPER),
    steamUp(272, 106, PAPER),
    cat(68, 168, 0.96, { eyes: 'closed', mouth: 'smile', look: 2 }),
    leaf(150, 40, 0.8, 40),
    leaf(180, 30, 0.8, -20),
  ),
  team: stage(
    'green',
    160,
    each(
      [
        [64, {}],
        [128, WHITE],
        [192, GINGER],
        [256, GREY],
      ],
      ([x, l]) =>
        cat(x, 168, 0.86, {
          ...l,
          eyes: 'happy',
          mouth: 'grin',
          shirt: RED,
          sleeve: '#ae4d3e',
          left: [x - 32, 122],
          right: [x + 32, 122],
          front: star(50, 98, 0.9, PAPER),
        }),
    ),
    trophy(160, 54, 0.9),
  ),
  tennis: stage(
    'green',
    0,
    wide(136, 60, '#c9805f'),
    line('M-60 156H400', PAPER, 4),
    rect(270, 90, 6, 66, SLATE),
    `<g stroke="${PAPER}" stroke-width="2.5" fill="none"><path d="M276 96H400M276 108H400M276 120H400M276 132H400M290 92V150M304 92V150M318 92V150"/></g>`,
    cat(90, 170, 1, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [142, 92],
      left: [48, 118],
      shirt: PAPER,
      sleeve: '#e6e2d8',
      hat: rect(12, 24, 76, 9, RED, 3),
    }),
    line('M142 94L166 66', BARK, 7),
    at(
      182,
      46,
      `<ellipse rx="19" ry="25" fill="#ffffff66" stroke="${RED}" stroke-width="5"/>` +
        line(
          'M-8 -20V20M0 -22V22M8 -20V20M-16 -8H16M-17 2H17M-14 12H14',
          PAPER,
          1.6,
        ),
      1,
      36,
    ),
    circle(236, 50, 9, '#c9d94f'),
    dash('M210 54H222M208 44H220', PAPER),
  ),
  thick: stage(
    'sand',
    0,
    closed(210, 168, 150, RED),
    rect(135, 84, 150, 84, RED, 4),
    rect(145, 92, 140, 68, PAPER),
    line(
      'M145 102H285M145 112H285M145 122H285M145 132H285M145 142H285M145 152H285',
      '#dcd6c6',
      2.5,
    ),
    arrow(116, 126, 116, 88, SLATE, 6),
    arrow(116, 126, 116, 166, SLATE, 6),
    cat(54, 172, 0.86, { eyes: 'open', mouth: 'open', look: 2 }),
  ),
  thin: stage(
    'mint',
    160,
    at(
      210,
      172,
      oval(0, 0, 24, 4, '#00000018') +
        line('M-6 0V-20M6 0V-20', GOLD, 5) +
        rect(-9, -60, 18, 42, TEAL, 6) +
        line('M-8 -54L-20 -24M8 -54L20 -24', TEAL, 4),
    ),
    move(
      'translate(196 34) scale(.28 .8)',
      head(FURS.navy, { mouth: 'smile' }),
    ),
    cat(90, 172, 1, { ...GINGER, mouth: 'open', look: 2 }),
    arrow(150, 130, 184, 130, RED, 5),
    arrow(270, 130, 236, 130, RED, 5),
  ),
  tool: stage(
    'sand',
    0,
    rect(60, 14, 220, 112, WOOD, 4),
    hammer(100, 90, 1, 0),
    at(
      150,
      90,
      line('M0 24V-20', SLATE, 8) +
        path('M-14 -44L-6 -28H6L14 -44L16 -22L0 -10L-16 -22Z', SLATE),
    ),
    at(196, 74, rect(-6, -36, 12, 34, RED, 4) + line('M0 -4V34', SLATE, 5)),
    at(
      244,
      74,
      path('M-26 -20H20L26 -6L-26 4Z', SLATE) + rect(12, -26, 18, 26, BARK, 5),
    ),
    cat(160, 178, 0.6, {
      mouth: 'grin',
      hat: helmet(GOLD),
      left: [128, 128],
      right: [192, 128],
    }),
  ),
  tower: stage(
    'sky',
    0,
    rect(180, 30, 56, 140, STONE),
    path('M172 34V14H184V24H196V14H220V24H232V14H244V34Z', STONE),
    rect(200, 56, 16, 26, '#5a6278', 8),
    rect(200, 100, 16, 26, '#5a6278', 8),
    rect(196, 142, 24, 28, BARK, 3),
    line('M184 60H194M224 84H234M186 110H196M222 130H232', '#a9b0c2', 3),
    cat(80, 174, 0.6, { mouth: 'open', look: 2 }),
    cloud(130, 50, PAPER, 0.9),
    cloud(280, 76, PAPER, 0.8),
    bird(270, 30, 0.6, PAPER, STONE),
  ),
  town: stage(
    'green',
    0,
    hill(160, 100, 520, 46, '#a9c79a'),
    house(50, 120, 0.8),
    house(130, 116, 0.7, '#f0cf9a', TEAL),
    house(210, 118, 0.8, PAPER, '#c98a4b'),
    house(280, 122, 0.7, '#e6b8b0', RED),
    path(
      'M-60 150Q100 130 220 150T400 146V166Q220 166 160 160T-60 170Z',
      '#ecd9b0',
    ),
    tree(20, 144, 0.6),
    tree(170, 134, 0.5),
    tree(300, 146, 0.6),
    cat(160, 174, 0.5, { mouth: 'smile' }),
    rect(166, 40, 16, 50, PAPER),
    path('M160 42L174 22L188 42Z', RED),
    sun(270, 28, 11),
  ),
  traffic: stage(
    'grey',
    0,
    wide(96, 1200, '#8d95a8'),
    line('M-60 136H400', PAPER, 4).replace(
      'fill',
      'stroke-dasharray="16 14" fill',
    ),
    each(
      [
        [40, 126, RED],
        [120, 126, TEAL],
        [200, 126, GOLD],
        [280, 126, MAUVE],
        [0, 170, SKY],
        [80, 170, GOLD],
        [160, 170, RED],
        [240, 170, SAGE],
        [320, 170, TEAL],
      ],
      ([x, y, c]) => car(x, y, 0.92, c),
    ),
    at(
      280,
      80,
      rect(-13, -66, 26, 62, DARK, 6) +
        circle(0, -54, 7, RED) +
        circle(0, -35, 7, '#6a7084') +
        circle(0, -16, 7, '#6a7084') +
        line('M0 -4V20', DARK, 5),
    ),
    dash('M60 80l-6 -10M130 80V66M190 80l6 -10', RED),
  ),
  vegetable: stage(
    'green',
    160,
    at(
      90,
      150,
      path('M0 30L-18 -30Q0 -44 18 -30Z', '#f0953f') +
        leaf(0, -34, 1, 0) +
        leaf(-4, -34, 0.9, -30) +
        leaf(4, -34, 0.9, 30),
    ),
    at(
      150,
      120,
      circle(-14, -10, 14, '#5f9a6c') +
        circle(14, -10, 14, '#5f9a6c') +
        circle(0, -20, 16, '#6faa7c') +
        path('M-8 0H8L6 26H-6Z', '#a9c79a'),
    ),
    at(212, 140, circle(0, 0, 24, RED) + star(0, -22, 1.1, SAGE)),
    at(
      270,
      130,
      path(
        'M-14 -40Q4 -44 8 -26Q26 10 12 32Q-4 46 -18 30Q-28 8 -14 -40Z',
        '#6a4a7a',
      ) + star(-4, -40, 1, SAGE),
    ),
    cat(150, 178, 0.3, { mouth: 'open', shadow: false }),
    at(
      212,
      60,
      path('M-20 14Q-24 -16 0 -18Q24 -16 20 14Q0 24 -20 14Z', '#ecd9b0') +
        line('M0 -18V-32', SAGE, 5),
    ),
  ),
  village: stage(
    'green',
    0,
    hill(60, 110, 260, 70, '#a9c79a'),
    hill(260, 110, 300, 56, SAGE),
    wide(108, 1200, '#9dbb8f'),
    house(70, 140, 0.9, CREAM, '#c98a4b'),
    house(170, 130, 0.8, CREAM, '#c98a4b'),
    house(256, 144, 0.9, CREAM, '#c98a4b'),
    sheep(130, 166, 0.5),
    hen(210, 170, 0.6),
    at(40, 172, cat(0, 0, 0.5, { eyes: 'happy', mouth: 'smile', hat: straw })),
    tree(306, 140, 0.8),
    pine(20, 120, 0.8),
    sun(160, 30, 13),
  ),
  vote: stage(
    'blue',
    160,
    box(210, 170, 96, 74),
    rect(180, 92, 60, 8, DARK, 3),
    page(210, 76, 30, 38, 0),
    cross(210, 82, 0.6, RED),
    cat(90, 168, 1, { mouth: 'smile', look: 2, right: [190, 66] }),
    star(210, 136, 1.4, PAPER),
    flag(290, 168, 90, RED),
  ),
  wait: stage(
    'sand',
    0,
    line('M80 150H220M94 150V174M206 150V174', WOOD, 8),
    cat(150, 156, 0.92, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      left: [134, 124],
      right: [166, 124],
      shadow: false,
    }),
    clock(260, 50, 30),
    at(
      50,
      172,
      line('M0 0V-110', SLATE, 5) +
        rect(-16, -130, 32, 28, TEAL, 5) +
        rect(-9, -124, 18, 11, PAPER, 2) +
        circle(-6, -109, 2.4, PAPER) +
        circle(6, -109, 2.4, PAPER),
    ),
    each(
      [
        [196, 60, 4],
        [210, 60, 4],
        [182, 60, 4],
      ],
      ([x, y, r]) => circle(x, y, r, SLATE),
    ),
  ),
  warm: stage(
    'rose',
    0,
    rect(190, 50, 120, 122, '#c06a58', 3),
    rect(180, 42, 140, 13, BARK, 3),
    path('M212 172V110Q212 86 250 86Q288 86 288 110V172Z', DARK),
    fire(250, 170, 1.2),
    cat(96, 170, 1, { eyes: 'closed', mouth: 'smile', look: 2 }),
    path('M56 122Q96 142 136 122L146 166H48Z', GOLD),
    line('M56 140H138M52 154H142', '#b98a38', 4),
    circle(140, 136, 7, NAVY),
    mug(156, 138, 0.8, RED),
    steamUp(156, 114, PAPER),
  ),
  weapon: stage(
    'grey',
    160,
    sword(110, 60, 1.6, 0),
    at(
      200,
      90,
      line('M0 60V-50', BARK, 7) +
        path(
          'M2 -52Q40 -56 38 -8Q20 -20 2 -16ZM-2 -52Q-40 -56 -38 -8Q-20 -20 -2 -16Z',
          SLATE,
        ),
    ),
    line('M40 170V50', BARK, 6),
    tri(30, 54, 50, 54, 40, 22, SLATE),
    curve('M274 50Q310 104 274 158', BARK, 6),
    line('M274 50V158', PAPER, 2),
    shieldUp(156, 134, 0.8),
  ),
  weather: stage(
    'sky',
    0,
    rect(-1000, -1000, 1080, 1148, '#cfe3ec'),
    sun(40, 60, 18),
    rect(80, -1000, 80, 1148, '#b3bfd0'),
    cloud(120, 50, '#7d89a6', 0.9),
    rain([
      [100, 80],
      [120, 90],
      [140, 80],
    ]),
    rect(160, -1000, 80, 1148, '#8d9ac0'),
    cloud(200, 46, '#4a5472', 0.9),
    bolt(200, 84, 0.9, '#f5cf6b'),
    rect(240, -1000, 1080, 1148, '#dfe7f1'),
    cloud(280, 46, '#aeb9cc', 0.9),
    each(
      [
        [262, 78],
        [280, 90],
        [298, 78],
        [272, 104],
        [292, 106],
      ],
      ([x, y]) => circle(x, y, 4, PAPER),
    ),
    each(
      [
        [40, { hat: glasses(DARK), eyes: 'happy' }],
        [120, { brows: 'sad' }],
        [200, { eyes: 'cry' }],
        [
          280,
          { hat: path('M16 30Q18 -6 50 -8Q82 -6 84 30Z', RED), eyes: 'closed' },
        ],
      ],
      ([x, l]) => cat(x, 174, 0.52, { mouth: 'open', ...l }),
    ),
  ),
  web: stage(
    'grey',
    200,
    at(
      206,
      86,
      line(
        'M0 0V-90M0 0L70 -60M0 0L90 10M0 0L60 70M0 0V84M0 0L-64 64M0 0L-90 6M0 0L-64 -60',
        PAPER,
        3,
      ) +
        each([24, 46, 68], (r) =>
          curve(
            Array.from(
              { length: 9 },
              (_, i) =>
                `${i ? 'L' : 'M'}${(Math.cos((i * Math.PI) / 4 + 0.05) * r).toFixed(1)} ${(Math.sin((i * Math.PI) / 4 + 0.05) * r).toFixed(1)}`,
            ).join(''),
            PAPER,
            3,
          ),
        ) +
        circle(0, 0, 13, DARK) +
        circle(0, -14, 8, DARK) +
        line(
          'M-10 -4L-26 -14M-12 4L-28 6M-8 10L-20 22M10 -4L26 -14M12 4L28 6M8 10L20 22',
          DARK,
          3,
        ) +
        circle(-3, -16, 2, PAPER) +
        circle(3, -16, 2, PAPER),
    ),
    cat(56, 172, 0.84, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [24, 116],
      right: [90, 116],
    }),
  ),
  wet: stage(
    'blue',
    160,
    cat(150, 168, 1.06, {
      brows: 'sad',
      mouth: 'sad',
      left: [104, 126],
      right: [196, 126],
    }),
    drops([
      [104, 60],
      [198, 60],
      [92, 96, 0.8],
      [210, 96, 0.8],
      [130, 146, 0.8],
      [172, 148, 0.8],
      [90, 140, 0.8],
      [212, 140, 0.8],
      [150, 40, 0.7],
    ]),
    oval(150, 172, 90, 8, '#8fc0da'),
    cloud(150, 14, '#7d89a6', 1.4),
  ),
}
