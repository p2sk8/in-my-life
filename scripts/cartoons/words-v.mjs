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
  cloud,
  heart,
  star,
  clock,
  tri,
  at,
  drops,
  fish,
  yarn,
  arrow,
  thought,
  table,
  house,
  tree,
  car,
  flower,
  rays,
  sun,
  rain,
  crown,
  glasses,
  chefHat,
  SUIT,
  stage,
  sea,
  dash,
  moon,
  stars,
  pane,
  boat,
  lamp,
  page,
  ladder,
  lock,
  hammer,
  suitcase,
  bird,
  butterfly,
  bee,
  steamUp,
  plate,
  pot,
  flag,
  bricks,
  hill,
  leaf,
  gift,
  thermometer,
  rock,
  cap,
  cape,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  note,
  palm,
  pine,
  pan,
  horse,
  guitar,
  straw,
  bush,
  building,
} from './extra.mjs'

export const WORDS_V = {
  float: stage(
    'sky',
    0,
    wide(96, 1200, '#6fa6c4'),
    at(
      170,
      100,
      oval(0, 8, 62, 18, RED) +
        path(
          'M-62 8Q-50 -6 -30 -8L-26 24Q-52 22 -62 8ZM62 8Q50 -6 30 -8L26 24Q52 22 62 8Z',
          PAPER,
        ) +
        oval(0, 3, 34, 8, '#4f7f98'),
    ),
    cat(170, 110, 0.86, {
      eyes: 'closed',
      mouth: 'smile',
      left: [128, 92],
      right: [212, 92],
      shadow: false,
      hat: glasses(DARK),
    }),
    path(
      'M108 108Q120 126 170 128Q220 126 232 108Q220 116 170 118Q120 116 108 108Z',
      RED,
    ),
    wide(128, 1200, '#6fa6c4'),
    line(
      'M40 130q10 -8 20 0t20 0M240 140q10 -8 20 0t20 0M130 156q10 -8 20 0t20 0',
      PAPER,
      3,
    ),
    sun(50, 40, 16),
  ),
  flood: stage(
    'storm',
    0,
    rain([
      [30, 30],
      [80, 20],
      [140, 40],
      [230, 24],
      [290, 40],
      [260, 60],
    ]),
    house(100, 156, 1.6, CREAM, RED),
    cat(100, 64, 0.5, {
      brows: 'sad',
      mouth: 'open',
      left: [76, 24],
      right: [124, 24],
      shadow: false,
    }),
    tree(280, 160, 1.2),
    wide(124, 1200, '#6f8fae'),
    car(210, 136, 0.9, GOLD),
    wide(132, 1200, '#6f8fae'),
    line(
      'M20 146q10 -8 20 0t20 0M150 156q10 -8 20 0t20 0M250 148q10 -8 20 0t20 0',
      PAPER,
      3,
    ),
  ),
  flower: stage(
    'green',
    0,
    flower(196, 176, 110, CORAL, 5),
    leaf(196, 150, 1.4, 60),
    leaf(196, 150, 1.4, -60),
    cat(70, 168, 0.94, { eyes: 'closed', mouth: 'smile', look: 2 }),
    bee(280, 50, 1.1),
    sun(40, 34, 13),
    flower(260, 176, 24, GOLD, 1.4),
    flower(290, 178, 18, RED, 1.2),
  ),
  food: stage(
    'gold',
    0,
    rect(20, 124, 280, 60, WOOD, 5),
    rect(14, 118, 292, 11, BARK, 4),
    plate(80, 118, 70),
    fish(80, 110, 1, CORAL),
    at(
      152,
      118,
      path('M-30 0Q-32 -30 -10 -30H14Q36 -30 32 0Z', '#c98a4b') +
        line('M-12 -26L-6 -14M4 -26L10 -14', '#a86f38', 3),
    ),
    at(208, 118, circle(0, -14, 14, RED) + leaf(0, -28, 0.4, 40)),
    at(236, 118, circle(0, -13, 13, '#f0953f')),
    at(
      272,
      118,
      path('M-20 0V-18L16 -32Q22 -22 20 0Z', '#f0bf5a') +
        circle(-4, -9, 4, '#d9a441') +
        circle(10, -14, 4, '#d9a441'),
    ),
    move(
      'translate(118 4) scale(.84)',
      head(FURS.navy, { eyes: 'open', mouth: 'grin' }),
    ),
  ),
  foot: stage(
    'mint',
    0,
    at(
      196,
      100,
      path(
        'M-40 -70H16Q14 -20 40 0Q80 14 74 40Q70 52 40 52H-30Q-56 50 -50 20Z',
        NAVY,
      ) +
        oval(10, 34, 26, 12, CORAL) +
        circle(48, 22, 8, CORAL) +
        circle(58, 36, 8, CORAL) +
        circle(34, 14, 7, CORAL),
    ),
    rect(152, 14, 64, 30, GOLD, 4),
    arrow(276, 60, 250, 100, RED, 7),
    cat(66, 170, 0.8, { mouth: 'open', look: 2 }),
  ),
  football: stage(
    'green',
    0,
    rect(196, 44, 6, 100, PAPER),
    rect(302, 44, 6, 100, PAPER),
    rect(196, 44, 112, 6, PAPER),
    line(
      'M212 50V140M228 50V140M244 50V140M260 50V140M276 50V140M290 50V140M200 66H304M200 84H304M200 102H304M200 120H304',
      '#ffffff88',
      2,
    ),
    cat(84, 168, 1, {
      mouth: 'grin',
      kick: true,
      left: [40, 96],
      right: [128, 92],
      shirt: RED,
      sleeve: '#ae4d3e',
      trousers: PAPER,
    }),
    at(
      172,
      124,
      circle(0, 0, 17, PAPER) +
        path('M0 -8L8 -2L5 7H-5L-8 -2Z', DARK) +
        line(
          'M0 -8V-16M8 -2L15 -6M5 7L10 14M-5 7L-10 14M-8 -2L-15 -6',
          DARK,
          2.5,
        ),
    ),
    dash('M130 140H146M134 126H148', PAPER),
  ),
  forest: stage(
    'green',
    0,
    wide(-1000, 1130, '#cfe0cf'),
    wide(130, 1200, '#8fae8a'),
    each(
      [
        [-20, 134, 1.7],
        [30, 130, 1.4],
        [70, 138, 1.8],
        [130, 130, 1.4],
        [190, 134, 1.7],
        [240, 130, 1.4],
        [290, 138, 1.9],
        [336, 134, 1.6],
      ],
      ([x, y, s], i) => pine(x, y, s, i % 2 ? '#5f8a6c' : '#7aa088'),
    ),
    each(
      [
        [-6, 176, 2],
        [306, 178, 2.1],
      ],
      ([x, y, s]) => pine(x, y, s, '#4a7359'),
    ),
    path('M130 200Q150 160 140 130H156Q180 160 200 200Z', '#ecd9b0'),
    cat(160, 172, 0.7, { mouth: 'open', look: 2 }),
  ),
  friend: stage(
    'rose',
    160,
    cat(116, 168, 1.04, {
      eyes: 'happy',
      mouth: 'grin',
      left: [66, 84],
      right: [160, 118],
    }),
    cat(210, 168, 1.04, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      left: [164, 118],
      right: [262, 84],
    }),
    heart(162, 34, 1.4),
    star(40, 50, 0.8, GOLD),
    star(284, 50, 0.8, GOLD),
  ),
  frighten: stage(
    'night',
    0,
    cat(236, 168, 1.06, {
      ...GINGER,
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      left: [194, 80],
      right: [280, 80],
      look: -2,
    }),
    at(
      90,
      168,
      path(
        'M-46 0V-90Q-46 -136 0 -136Q46 -136 46 -90V0L31 -12L15 0L0 -12L-15 0L-31 -12Z',
        PAPER,
      ) +
        path('M-36 -120L-34 -150L-14 -132ZM36 -120L34 -150L14 -132Z', PAPER) +
        circle(-16, -90, 9, DARK) +
        circle(16, -90, 9, DARK) +
        circle(-14, -92, 3, PAPER) +
        circle(18, -92, 3, PAPER) +
        line('M46 -70L70 -94M-46 -70L-66 -92', PAPER, 13),
    ),
    curve('M40 170Q14 166 18 146', NAVY, 9),
    dash('M200 30l-8 -10M236 20V6M272 30l8 -10', RED),
    moon(160, 30, 11),
  ),
  fruit: stage(
    'mint',
    160,
    table(160, 176, 250, 36),
    at(160, 138, path('M-70 -30H70Q64 4 30 4H-30Q-64 4 -70 -30Z', TEAL)),
    at(108, 100, circle(0, -8, 20, RED) + leaf(4, -28, 0.6, 40)),
    at(148, 92, circle(0, -8, 21, '#f0953f') + circle(0, -26, 2.4, SAGE)),
    at(200, 100, path('M-34 -6Q-6 12 30 -26L36 -20Q16 26 -30 8Z', '#f5cf6b')),
    each(
      [
        [182, 70],
        [196, 66],
        [210, 70],
        [188, 82],
        [204, 82],
        [196, 94],
      ],
      ([x, y]) => circle(x, y, 8.5, MAUVE),
    ),
    path('M90 108H230Q224 142 190 142H130Q96 142 90 108Z', TEAL),
    cat(40, 172, 0.72, { eyes: 'open', mouth: 'grin', look: 2 }),
    leaf(196, 58, 0.5, 20),
  ),
  funny: stage(
    'gold',
    0,
    cat(230, 168, 1, {
      ...WHITE,
      mouth: 'grin',
      eyes: 'open',
      shirt: GOLD,
      sleeve: '#b98a38',
      trousers: TEAL,
      left: [186, 88],
      right: [276, 88],
      hat:
        circle(6, 24, 15, RED) +
        circle(94, 24, 15, RED) +
        circle(22, 8, 13, RED) +
        circle(78, 8, 13, RED),
    }),
    circle(230, 97, 7, RED),
    cat(90, 168, 1, {
      eyes: 'happy',
      mouth: 'grin',
      left: [74, 122],
      right: [106, 122],
    }),
    drops([
      [46, 80, 0.8],
      [134, 80, 0.8],
    ]),
    dash('M52 40l-10 -8M128 40l10 -8', RED),
  ),
  garden: stage(
    'green',
    0,
    rect(-60, 90, 440, 46, '#d8b48a'),
    line(
      Array.from({ length: 24 }, (_, i) => `M${-60 + i * 20} 90V136`).join(''),
      '#b98d5e',
      2.5,
    ),
    each(
      [
        [30, CORAL],
        [70, GOLD],
        [220, RED],
        [256, MAUVE],
        [292, CORAL],
      ],
      ([x, c], i) => flower(x, 176, 34 + (i % 2) * 10, c, 1.8),
    ),
    cat(146, 170, 0.92, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [186, 120],
      hat: straw,
    }),
    at(
      200,
      122,
      path('M-14 -14H14V14H-14Z', TEAL) +
        line('M14 8L32 -8', TEAL, 5) +
        curve('M-14 -8Q-28 0 -14 10', TEAL, 4),
    ),
    drops([
      [236, 124, 0.7],
      [244, 134, 0.7],
    ]),
    sun(270, 36, 15),
    butterfly(60, 60, 0.9, CORAL),
  ),
  giant: stage(
    'sky',
    0,
    cat(210, 230, 1.9, { mouth: 'open', brows: 'sad', shadow: false }),
    wide(158, 60, SAGE),
    house(60, 168, 0.7),
    tree(110, 168, 0.7),
    house(290, 170, 0.6),
    cat(140, 176, 0.24, { ...WHITE, mouth: 'open', shadow: false }),
    cat(160, 178, 0.24, { ...GINGER, mouth: 'open', shadow: false }),
    cloud(70, 40, PAPER, 0.8),
    dash('M136 130l-6 -8M160 132V122', RED),
  ),
  gift: stage(
    'rose',
    160,
    gift(208, 168, 2.1, TEAL),
    cat(80, 168, 1, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [150, 118],
    }),
    heart(130, 40, 1),
    star(270, 50, 0.8, GOLD),
    star(160, 60, 0.6, GOLD),
  ),
  glass: stage(
    'mint',
    200,
    table(214, 174, 170, 34),
    at(
      214,
      138,
      path('M-34 -100H34L26 0H-26Z', '#ffffffaa') +
        path('M-31 -62H31L26 0H-26Z', '#8fc0dacc') +
        line('M-22 -88L-18 -30', PAPER, 5) +
        rect(-16, -58, 18, 18, '#dcebf2', 3) +
        rect(6, -50, 16, 16, '#dcebf2', 3),
    ),
    cat(74, 168, 0.98, { mouth: 'smile', look: 2, right: [176, 100] }),
  ),
  gold: stage(
    'gold',
    200,
    at(
      214,
      168,
      each(
        [
          [-52, 0],
          [0, 0],
          [52, 0],
          [-26, -32],
          [26, -32],
          [0, -64],
        ],
        ([x, y]) =>
          path(
            `M${x - 26} ${y}L${x - 18} ${y - 28}H${x + 18}L${x + 26} ${y}Z`,
            '#e0a93a',
          ) +
          path(
            `M${x - 18} ${y - 28}H${x + 18}L${x + 14} ${y - 22}H${x - 14}Z`,
            '#f5d98a',
          ),
      ),
    ),
    rays(214, 76, 34, '#e8b84f', 9, 4, 11),
    cat(74, 168, 0.98, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [38, 104],
      right: [114, 104],
    }),
  ),
  golf: stage(
    'green',
    0,
    path('M-1000 130Q60 96 200 130T1320 120V400H-1000Z', '#9dbb8f'),
    oval(250, 150, 60, 14, '#b9d3a8'),
    oval(256, 150, 9, 3, DARK),
    flag(256, 150, 76, RED),
    at(
      96,
      166,
      cat(0, 0, 0.98, {
        mouth: 'flat',
        look: 2,
        left: [30, -44],
        right: [40, -52],
        hat: cap(PAPER),
      }),
      1,
      4,
    ),
    line('M136 118L160 164L172 164', SLATE, 5),
    circle(182, 164, 5, PAPER),
    dotted('M190 158Q216 100 246 140', PAPER, 3),
    sun(40, 34, 13),
  ),
  grandmother: stage(
    'rose',
    160,
    at(150, 0, path('M-62 172V70Q-62 44 -36 44H36Q62 44 62 70V172Z', TEAL)),
    curve('M76 176Q150 190 224 176', BARK, 7),
    cat(150, 166, 1.02, {
      ...GREY,
      eyes: 'closed',
      mouth: 'smile',
      shirt: MAUVE,
      sleeve: '#7d6a94',
      left: [128, 126],
      right: [172, 126],
      shadow: false,
      hat:
        circle(50, -4, 17, PAPER) +
        path('M16 30Q30 6 50 8Q70 6 84 30Q66 18 50 20Q34 18 16 30Z', PAPER) +
        glasses(GOLD),
    }),
    line('M124 132L176 112M124 112L176 132', GOLD, 4),
    rect(134, 126, 32, 24, RED, 3),
    yarn(250, 164, 13, RED),
    curve('M166 146Q200 176 238 170', RED, 2.5),
    cat(286, 174, 0.5, { mouth: 'smile', look: -2 }),
  ),
  grass: stage(
    'green',
    0,
    wide(120, 1200, '#8fb58a'),
    cat(160, 160, 1, { eyes: 'happy', mouth: 'smile' }),
    each(
      Array.from({ length: 34 }, (_, i) => -60 + i * 13),
      (x) =>
        path(
          `M${x} 190Q${x - 4} ${150 - ((x * 7) % 14)} ${x - 6} ${128 - ((x * 5) % 16)}Q${x + 6} 150 ${x + 9} 190Z`,
          x % 2 ? '#5f9a6c' : '#74ab7c',
        ),
    ),
    butterfly(256, 60, 1, CORAL),
    sun(46, 36, 14),
  ),
  greet: stage(
    'sky',
    0,
    cat(96, 168, 1, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [150, 74],
    }),
    cat(228, 168, 0.98, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'grin',
      look: -2,
      left: [176, 74],
    }),
    dash('M148 56l-4 -10M158 60l6 -8M178 56l4 -10M168 60l-6 -8', RED),
    cloud(60, 30, PAPER, 0.6),
  ),
  guitar: stage(
    'rose',
    160,
    cat(150, 168, 1.06, {
      eyes: 'closed',
      mouth: 'open',
      left: [112, 126],
      right: [210, 104],
    }),
    guitar(140, 138, 0.96, 60),
    circle(208, 100, 6, NAVY),
    circle(134, 134, 6, NAVY),
    note(250, 60, RED, 1.3),
    note(70, 60, TEAL, 1.2),
    note(274, 100, GOLD, 1.1),
  ),
  gun: stage(
    'sand',
    0,
    at(
      206,
      86,
      path('M-60 -20H50V8H-10Q-10 24 -28 22L-36 56H-64L-52 8H-60Z', SLATE) +
        ring(-14, 14, 11, SLATE, 5) +
        rect(-56, -14, 100, 6, '#5a6278'),
    ),
    circle(206, 90, 78, '#c95c4b22'),
    ring(206, 90, 78, RED, 11),
    line('M151 35L261 145', RED, 11),
    cat(66, 170, 0.9, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      left: [36, 112],
      right: [96, 112],
    }),
  ),
  hair: stage(
    'lilac',
    160,
    cat(150, 168, 1.08, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'smile',
      right: [204, 74],
      hat: path(
        'M6 60Q-8 6 34 2Q50 -10 66 2Q108 6 94 60Q104 100 96 130Q80 128 84 90Q86 44 60 26Q30 34 16 60Q14 100 6 130Q-6 100 6 60Z',
        '#7a4a2a',
      ),
    }),
    at(
      212,
      62,
      rect(-20, -8, 40, 8, TEAL, 3) +
        line('M-16 0V11M-9 0V11M-2 0V11M5 0V11M12 0V11', TEAL, 3),
      1,
      -60,
    ),
    star(270, 50, 0.7, GOLD),
    star(50, 60, 0.7, GOLD),
  ),
  hammer: stage(
    'sand',
    160,
    hammer(200, 70, 2, 30),
    rect(150, 144, 130, 26, WOOD, 3),
    line('M240 144V118M232 118H248', SLATE, 5),
    cat(78, 168, 1, { mouth: 'flat', look: 2, right: [196, 74] }),
    dash('M222 108l-10 -8M258 108l10 -8', RED),
  ),
  hang: stage(
    'sky',
    0,
    line('M40 40H290', BARK, 6),
    line('M46 40V176M284 40V176', BARK, 7),
    at(96, 42, path('M-24 0L-30 16L-20 20V52H20V20L30 16L24 0Z', CORAL)),
    at(238, 42, path('M-14 0H14V40L26 50Q22 58 8 56L-14 46Z', GOLD)),
    cat(168, 158, 0.86, {
      eyes: 'happy',
      mouth: 'grin',
      left: [140, 42],
      right: [196, 42],
      shadow: false,
    }),
    rect(136, 34, 6, 14, RED, 1),
    dash('M126 150l-8 6M210 150l8 6', PAPER),
  ),
  harbor: stage(
    'sky',
    0,
    sea(116),
    rect(-60, 130, 130, 60, WOOD),
    line('M10 130V190M50 130V190', BARK, 7),
    boat(150, 136, 1.1, RED),
    boat(220, 126, 0.8, TEAL),
    at(
      290,
      120,
      path('M-14 0L-9 -70H9L14 0Z', PAPER) +
        path('M-12.500 -20L-11 -40H11L12.500 -20Z', RED) +
        rect(-10, -84, 20, 14, '#f5cf6b') +
        path('M-13 -84L0 -98L13 -84Z', RED),
    ),
    rock(290, 126, 1.2),
    cat(34, 130, 0.7, {
      mouth: 'smile',
      look: 2,
      right: [64, 72],
      shadow: false,
    }),
    bird(180, 36, 0.7, PAPER, STONE),
    sun(100, 34, 12),
    line('M120 156q10 -8 20 0t20 0M230 160q10 -8 20 0t20 0', PAPER, 3),
  ),
  hat: stage(
    'gold',
    160,
    cat(160, 172, 1.02, {
      eyes: 'happy',
      mouth: 'smile',
      left: [112, 78],
      right: [208, 78],
    }),
    at(
      160,
      62,
      path('M-34 0Q-36 -50 0 -50Q36 -50 34 0Z', RED) +
        oval(0, 0, 68, 11, RED) +
        rect(-34, -16, 68, 11, PAPER) +
        flower(26, -10, 0, GOLD, 1.3),
    ),
  ),
  heart: stage(
    'rose',
    160,
    heart(204, 86, 5, RED),
    cat(70, 168, 0.96, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [130, 104],
    }),
    curve('M168 74Q166 54 184 52', '#f0b0a4', 6),
    dash('M284 50l10 -6M290 80h12M130 48l-10 -6', RED),
  ),
  heavy: stage(
    'sand',
    160,
    cat(110, 168, 1, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [150, 146],
      right: [158, 134],
    }),
    at(
      220,
      170,
      path('M-50 0L-36 -74H36L50 0Z', SLATE) +
        ring(0, -86, 13, SLATE, 8) +
        rect(-20, -46, 14, 30, PAPER, 2) +
        rect(2, -46, 18, 30, PAPER, 9) +
        rect(8, -38, 6, 14, SLATE, 3),
    ),
    drops([
      [60, 50],
      [152, 44],
      [68, 76, 0.8],
    ]),
    arrow(290, 80, 290, 130, RED, 7),
  ),
  hero: stage(
    'sky',
    0,
    wide(150, 60, '#a2a9b9'),
    building(50, 156, 70, 90),
    building(280, 156, 70, 110, '#98a0b3'),
    cape(160, 100, 1),
    cat(160, 130, 1.04, {
      eyes: 'open',
      mouth: 'grin',
      left: [120, 96],
      right: [214, 22],
      shadow: false,
      front: star(50, 104, 1, GOLD),
      shirt: SKY,
      sleeve: '#6f9fb8',
      trousers: RED,
      hat:
        path('M12 48Q50 38 88 48V64Q70 70 50 62Q30 70 12 64Z', RED) +
        oval(31, 56, 8, 5.5, PAPER) +
        oval(69, 56, 8, 5.5, PAPER) +
        circle(33, 56, 3.4, DARK) +
        circle(71, 56, 3.4, DARK),
    }),
    dash('M130 150V166M160 154V172M190 150V166', PAPER),
  ),
  highway: stage(
    'green',
    0,
    path('M60 200L140 70H180L260 200Z', '#8d95a8'),
    path('M-120 200L120 74H132L30 200Z', '#8d95a8'),
    path('M440 200L200 74H188L290 200Z', '#8d95a8'),
    line('M160 78V88M160 98V112M160 126V146M160 160V184', PAPER, 4),
    car(80, 160, 0.8, TEAL),
    car(206, 150, 0.7, RED),
    car(150, 112, 0.36, GOLD),
    rect(70, 18, 180, 34, '#4f8a6c', 5),
    arrow(100, 44, 100, 26, PAPER, 4),
    arrow(210, 44, 226, 28, PAPER, 4),
    line('M80 52V90M240 52V90', SLATE, 4),
  ),
  horse: stage(
    'green',
    0,
    horse(170, 170, 1.7),
    cat(150, 86, 0.6, {
      eyes: 'happy',
      mouth: 'grin',
      shadow: false,
      right: [204, 62],
      kick: true,
      hat:
        path('M18 24Q24 -6 50 -2Q76 -6 82 24Z', BARK) +
        oval(50, 25, 56, 7, BARK),
    }),
    line('M204 62L262 44', '#4a2f22', 3),
    sun(40, 34, 14),
  ),
  hospital: stage(
    'sky',
    0,
    rect(80, 40, 170, 126, PAPER, 4),
    rect(80, 34, 170, 10, SLATE, 2),
    rect(140, 14, 50, 44, RED, 6),
    line('M165 22V50M151 36H179', PAPER, 9),
    each([98, 218], (x) =>
      each([66, 96, 126], (y) => rect(x - 4, y, 24, 18, '#a9cbd8', 2)),
    ),
    rect(146, 116, 38, 50, '#8fc0da', 2),
    line('M165 116V166', PAPER, 3),
    at(
      280,
      168,
      rect(-30, -32, 56, 28, PAPER, 4) +
        rect(-30, -20, 56, 5, RED) +
        circle(-16, -2, 7, DARK) +
        circle(14, -2, 7, DARK) +
        rect(-6, -38, 10, 6, RED, 2),
    ),
    cat(44, 174, 0.62, {
      mouth: 'flat',
      look: 2,
      hat: rect(10, 26, 80, 11, PAPER, 5),
    }),
  ),
  hot: stage(
    'gold',
    0,
    wide(-1000, 2300, '#f8d9a0'),
    wide(140, 60, '#e6b56a'),
    sun(160, 30, 34),
    cat(160, 170, 1, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      left: [118, 130],
      right: [214, 96],
    }),
    oval(160, 126, 5, 9, CORAL),
    drops([
      [110, 60],
      [106, 90, 0.8],
      [212, 50, 0.8],
    ]),
    at(
      228,
      84,
      path('M0 14L-22 -16Q0 -32 22 -16Z', RED) +
        line('M0 14L-12 -20M0 14V-24M0 14L12 -20', '#ae4d3e', 2.5) +
        line('M0 12V24', BARK, 4),
    ),
    thermometer(280, 120, 1.1),
    steamUp(40, 130, '#e8955a'),
    steamUp(76, 140, '#e8955a'),
  ),
  hotel: stage(
    'night',
    0,
    building(170, 166, 150, 146, '#c9808c', '#f5e0a8'),
    rect(146, 128, 48, 38, '#f5e0a8', 2),
    line('M170 128V166', BARK, 3),
    path('M132 128H208L198 112H142Z', RED),
    each([146, 158, 170, 182, 194], (x) => star(x, 12, 0.5, GOLD)),
    cat(60, 172, 0.8, { eyes: 'closed', mouth: 'open', look: 2 }),
    suitcase(100, 174, 0.8, TEAL),
    moon(280, 36, 14),
    stars([
      [30, 30],
      [264, 90],
      [300, 70],
    ]),
  ),
  hug: stage(
    'rose',
    160,
    cat(136, 168, 1.06, { eyes: 'closed', mouth: 'smile', left: [150, 128] }),
    cat(186, 168, 1.04, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      right: [170, 128],
    }),
    line('M156 114Q180 118 208 122', TEAL, 12),
    circle(212, 122, 8, NAVY),
    heart(160, 24, 1.2),
    heart(80, 60, 0.8),
    heart(246, 60, 0.8),
  ),
  hunger: stage(
    'sand',
    160,
    cat(150, 168, 1.08, {
      brows: 'sad',
      mouth: 'open',
      left: [134, 130],
      right: [166, 130],
    }),
    curve('M116 128q-8 8 0 16M184 128q8 8 0 16', RED, 4),
    drops([[168, 116, 0.6]]),
    thought(258, 44, 100, 58, 200, 60),
    fish(258, 44, 1.1, CORAL),
    plate(60, 168, 70),
    dash('M100 100l-8 -4', RED),
  ),
  hunt: stage(
    'green',
    0,
    wide(-1000, 1130, '#d5e2cf'),
    pine(20, 140, 1.6),
    pine(290, 136, 1.7),
    bush(110, 170, 1.8, '#6f9a7c'),
    move(
      'translate(72 50) scale(.8)',
      head(FURS.navy, {
        eyes: 'sly',
        mouth: 'flat',
        look: 2,
        hat:
          path('M24 14Q30 -10 50 -8Q70 -10 76 14Z', SAGE) +
          oval(50, 15, 40, 6, SAGE),
      }),
    ),
    bush(110, 172, 1.8, '#6f9a7c'),
    curve('M158 104Q186 130 158 156', BARK, 5),
    line('M158 104V156', PAPER, 2),
    line('M146 130H190', BARK, 3),
    tri(188, 124, 200, 130, 188, 136, SLATE),
    at(
      244,
      170,
      oval(0, -26, 26, 15, '#c98a4b') +
        line('M-16 -18V0M-6 -16V0M10 -16V0M18 -18V0', '#c98a4b', 6) +
        path('M-20 -30L-34 -60L-18 -58L-8 -34Z', '#c98a4b') +
        oval(-32, -62, 13, 8, '#c98a4b') +
        line(
          'M-26 -68L-22 -88M-24 -78L-14 -86M-34 -68L-40 -86M-37 -78L-46 -82',
          BARK,
          3.5,
        ) +
        circle(-34, -64, 1.8, DARK),
    ),
  ),
  hurry: stage(
    'sand',
    0,
    at(
      140,
      166,
      cat(0, 0, 1.02, {
        ...SUIT,
        brows: 'sad',
        mouth: 'open',
        look: 2,
        kick: true,
        left: [-46, -76],
        right: [48, -44],
      }),
      1,
      14,
    ),
    suitcase(200, 148, 0.7, BARK),
    clock(270, 54, 32),
    dash('M24 70H60M14 92H50M28 114H60M10 136H46', PAPER),
    drops([
      [116, 20],
      [96, 34, 0.8],
    ]),
    page(70, 40, 18, 24, -20),
  ),
  hurricane: stage(
    'storm',
    0,
    at(
      196,
      80,
      each([0, 60, 120, 180, 240, 300], (t) =>
        at(0, 0, curve('M14 0Q50 -10 60 -54', '#dfe5ec', 13), 1, t),
      ) +
        circle(0, 0, 34, '#dfe5ec') +
        circle(0, 0, 13, '#5f6b8a'),
    ),
    curve('M40 176Q50 130 90 110', BARK, 7),
    leaf(90, 110, 1.4, 60),
    leaf(90, 110, 1.4, 100),
    leaf(90, 110, 1.3, 20),
    rain([
      [30, 30],
      [70, 50],
      [290, 30],
      [300, 90],
      [280, 140],
    ]),
    at(250, 160, house(0, 0, 0.8, CREAM, RED), 1, 10),
    cat(130, 176, 0.5, { brows: 'sad', mouth: 'open' }),
    wide(166, 60, '#6f8fae'),
  ),
  ice: stage(
    'snow',
    200,
    at(
      214,
      110,
      path('M-54 -34L0 -58L54 -34V34L0 58L-54 34Z', '#a9d3e6') +
        path('M-54 -34L0 -58L54 -34L0 -10Z', '#dff0f7') +
        path('M0 -10L54 -34V34L0 58Z', '#8fc0da') +
        line('M-40 -14V20M-26 -8V8', PAPER, 5),
    ),
    cat(76, 168, 0.98, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [44, 118],
      right: [150, 122],
    }),
    oval(214, 172, 56, 6, '#8fc0da'),
    drops([
      [176, 160, 0.7],
      [250, 158, 0.7],
    ]),
    line('M120 40l12 12M132 40l-12 12M126 36V56M116 46H136', PAPER, 3),
    line('M280 60l10 10M290 60l-10 10M285 57V73M277 65H293', PAPER, 3),
  ),
  island: stage(
    'sky',
    0,
    wide(100, 1200, '#6fb3c4'),
    oval(170, 140, 100, 24, '#ecd2a0'),
    oval(170, 134, 70, 18, SAGE),
    palm(196, 134, 1.4),
    cat(130, 140, 0.66, {
      mouth: 'open',
      look: 2,
      left: [106, 80],
      shadow: false,
    }),
    line(
      'M20 130q10 -8 20 0t20 0M270 150q10 -8 20 0t20 0M100 172q10 -8 20 0t20 0',
      PAPER,
      3,
    ),
    sun(50, 38, 16),
    fish(290, 120, 0.8, CORAL, -20),
  ),
  jail: stage(
    'grey',
    0,
    bricks(60, 176, 11, 9, '#b9bfcc'),
    rect(90, 24, 140, 146, DARK, 4),
    cat(160, 166, 0.94, {
      brows: 'sad',
      mouth: 'sad',
      left: [134, 112],
      right: [186, 112],
      shirt: '#f0953f',
      sleeve: '#d07a2c',
      trousers: '#f0953f',
      shadow: false,
    }),
    line(
      'M106 24V170M133 24V170M160 24V170M187 24V170M214 24V170M90 46H230',
      SLATE,
      7,
    ),
    circle(133, 114, 7, NAVY),
    circle(187, 114, 7, NAVY),
    lock(236, 110, 0.9),
  ),
  jump: stage(
    'green',
    0,
    wide(152, 60, '#8fb58a'),
    cat(160, 128, 1, {
      eyes: 'happy',
      mouth: 'grin',
      left: [110, 38],
      right: [210, 38],
      kick: true,
      shadow: false,
    }),
    oval(160, 170, 36, 6, '#6f9a7c'),
    dash('M136 142V158M160 146V162M184 142V158', PAPER),
    arrow(260, 140, 260, 50, RED, 7),
    cat(50, 172, 0.5, { ...WHITE, mouth: 'open', look: 2 }),
  ),
  jungle: stage(
    'green',
    0,
    wide(-1000, 1140, '#a9c9a4'),
    wide(140, 60, '#5f8a6c'),
    curve('M30 -10Q50 60 26 180M290 -10Q270 70 296 180', '#6f4c2c', 15),
    curve('M30 10Q90 60 150 12Q210 60 290 10', '#4a7359', 5),
    each(
      [
        [60, 20, 100],
        [250, 24, -100],
        [20, 60, 60],
        [300, 60, -60],
        [110, 30, 160],
        [210, 34, 190],
      ],
      ([x, y, t]) => leaf(x, y, 2, t, '#4a7359'),
    ),
    at(
      230,
      118,
      circle(0, 0, 22, '#d9925a') +
        circle(-17, -16, 8, '#d9925a') +
        circle(17, -16, 8, '#d9925a') +
        oval(0, 8, 10, 7, PAPER) +
        circle(-8, -3, 3, DARK) +
        circle(8, -3, 3, DARK) +
        tri(-4, 4, 4, 4, 0, 9, DARK) +
        line('M-20 0H-12M20 0H12M-4 -20V-14M4 -20V-14', DARK, 3),
    ),
    each(
      [
        [190, 170, -30],
        [220, 172, 0],
        [250, 170, 30],
        [274, 170, 50],
      ],
      ([x, y, t]) => leaf(x, y, 2.4, t, '#4a7359'),
    ),
    cat(110, 172, 0.8, { brows: 'sad', mouth: 'open', look: 2 }),
    bird(170, 60, 0.9, RED, GOLD),
    each(
      [
        [40, 176, -30],
        [60, 178, 10],
      ],
      ([x, y, t]) => leaf(x, y, 1.8, t, '#4a7359'),
    ),
  ),
  key: stage(
    'gold',
    200,
    at(
      216,
      90,
      ring(-40, 0, 24, '#c99a3a', 13) +
        rect(-16, -7, 86, 14, '#c99a3a', 3) +
        rect(38, 4, 10, 22, '#c99a3a', 2) +
        rect(56, 4, 10, 16, '#c99a3a', 2),
      1,
      -14,
    ),
    cat(72, 168, 0.98, { mouth: 'grin', look: 2, right: [150, 120] }),
    lock(262, 158, 1.1),
    star(140, 40, 0.7, GOLD),
    star(280, 50, 0.7, GOLD),
  ),
  kick: stage(
    'green',
    0,
    at(
      110,
      168,
      cat(0, 0, 1.06, {
        brows: 'angry',
        mouth: 'open',
        look: 2,
        kick: true,
        left: [-50, -70],
        right: [50, -70],
      }),
      1,
      -8,
    ),
    circle(224, 110, 20, RED),
    line('M210 98Q224 110 214 126M236 94Q226 108 240 122', PAPER, 3),
    rays(190, 130, 6, '#f0953f', 7, 4, 10),
    dash('M252 96L284 80M254 112H290M252 126L280 138', PAPER),
  ),
  king: stage(
    'lilac',
    160,
    cat(160, 168, 1.12, {
      mouth: 'smile',
      hat: crown,
      shirt: RED,
      sleeve: '#ae4d3e',
      left: [106, 124],
      right: [216, 118],
      front:
        rect(40, 80, 20, 40, PAPER, 2) +
        circle(46, 90, 2, DARK) +
        circle(54, 100, 2, DARK) +
        circle(46, 110, 2, DARK),
    }),
    line('M216 172V62', GOLD, 6),
    circle(216, 56, 10, RED),
    star(216, 38, 0.8, GOLD),
    rect(20, 30, 40, 80, RED),
    path('M20 110H60L40 128Z', RED),
    star(40, 66, 1, GOLD),
    rect(264, 30, 40, 80, RED),
    path('M264 110H304L284 128Z', RED),
    star(284, 66, 1, GOLD),
  ),
  kiss: stage(
    'rose',
    160,
    at(112, 168, cat(0, 0, 1, { eyes: 'closed', mouth: 'flat' }), 1, 6),
    at(
      206,
      168,
      cat(0, 0, 1, { ...WHITE, eyes: 'open', mouth: 'smile', look: -2 }),
      1,
      0,
    ),
    heart(160, 74, 0.9, RED),
    heart(150, 40, 1.2),
    heart(190, 22, 0.8),
    heart(126, 20, 0.6),
  ),
  kitchen: stage(
    'gold',
    0,
    rect(-60, 116, 440, 50, TEAL),
    rect(-60, 108, 440, 10, WOOD),
    rect(210, 100, 80, 66, PAPER, 3),
    rect(220, 124, 60, 34, DARK, 3),
    pot(250, 98, 0.9),
    steamUp(250, 66, PAPER),
    rect(30, 26, 66, 40, WOOD, 3),
    rect(104, 26, 66, 40, WOOD, 3),
    line('M63 26V66M137 26V66', BARK, 2.5),
    line('M180 30H300', SLATE, 4),
    pan(200, 46, 0.5),
    at(240, 30, line('M0 0V20', SLATE, 3) + oval(0, 26, 6, 8, SLATE)),
    at(270, 30, line('M0 0V24M-5 24V34M0 24V34M5 24V34M-5 24H5', SLATE, 2.6)),
    cat(120, 172, 0.98, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [190, 96],
      hat: chefHat,
    }),
    line('M20 118V166', '#3f746f', 2),
    circle(50, 140, 3, PAPER),
  ),
  knife: stage(
    'sand',
    200,
    at(
      214,
      78,
      path('M-76 -4Q-60 -24 -20 -24H14V10H-60Q-74 8 -76 -4Z', STONE) +
        rect(12, -26, 62, 24, BARK, 8) +
        circle(30, -14, 3, STONE) +
        circle(54, -14, 3, STONE),
    ),
    rect(140, 144, 150, 14, WOOD, 4),
    at(170, 144, circle(0, -12, 13, RED)),
    each([206, 222, 238], (x) => oval(x, 134, 4, 11, '#e07a6a')),
    cat(70, 168, 0.96, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      left: [38, 112],
      right: [102, 112],
    }),
  ),
  ladder: stage(
    'sky',
    0,
    ladder(200, 170, 150, 12),
    cat(196, 122, 0.8, {
      mouth: 'grin',
      look: 2,
      left: [178, 70],
      right: [224, 60],
      shadow: false,
    }),
    rect(244, 20, 120, 150, '#d9a58c'),
    pane(296, 70, 50, 44, '#a9cbd8'),
    cat(60, 172, 0.7, { ...WHITE, mouth: 'open', look: 2 }),
  ),
  lake: stage(
    'sky',
    0,
    hill(70, 110, 220, 90, '#8d9ab0', PAPER),
    hill(250, 110, 240, 76, '#9aa6ba', PAPER),
    wide(106, 1200, SAGE),
    oval(180, 142, 130, 28, '#6fa6c4'),
    line('M110 140q10 -6 20 0t20 0M210 150q10 -6 20 0t20 0', PAPER, 3),
    boat(210, 146, 0.8, RED),
    pine(20, 140, 0.9),
    pine(300, 120, 0.7),
    cat(56, 174, 0.7, { mouth: 'smile', look: 2 }),
  ),
  lamp: stage(
    'night',
    160,
    path('M160 66L70 180H290L230 66Z', '#f5cf6b44'),
    lamp(196, 164, 2.6, GOLD),
    cat(80, 168, 0.96, { mouth: 'smile', look: 2, right: [120, 126] }),
  ),
  laugh: stage(
    'gold',
    160,
    at(
      150,
      168,
      cat(0, 0, 1.12, {
        eyes: 'happy',
        mouth: 'grin',
        left: [-18, -44],
        right: [20, -44],
      }),
      1,
      -5,
    ),
    drops([
      [90, 78],
      [204, 78],
    ]),
    dash('M86 36l-12 -8M150 12V2M216 36l12 -8', RED),
    curve(
      'M240 70q8 8 0 16M256 62q14 16 0 32M66 70q-8 8 0 16M50 62q-14 16 0 32',
      RED,
      4,
    ),
  ),
  launch: stage(
    'sky',
    0,
    at(
      196,
      90,
      path('M0 -80Q26 -50 22 14H-22Q-26 -50 0 -80Z', PAPER) +
        path('M0 -80Q14 -64 19 -44H-19Q-14 -64 0 -80Z', RED) +
        circle(0, -22, 10, '#6fa6c4') +
        path('M-22 -10L-40 20H-22ZM22 -10L40 20H22Z', RED) +
        path('M-16 16H16L0 62Z', '#f0953f') +
        path('M-8 16H8L0 42Z', '#f5cf6b'),
    ),
    cloud(150, 164, PAPER, 1),
    cloud(246, 164, PAPER, 1),
    cloud(196, 172, PAPER, 1.1),
    arrow(276, 110, 276, 40, RED, 6),
    cat(56, 172, 0.84, {
      mouth: 'grin',
      look: 2,
      left: [22, 96],
      right: [92, 96],
    }),
  ),
  leaf: stage(
    'green',
    200,
    leaf(180, 150, 5, 32),
    cat(66, 168, 0.96, { mouth: 'open', look: 2, right: [160, 146] }),
    at(
      236,
      60,
      oval(0, 0, 9, 6, RED) +
        line('M0 -6V6', DARK, 2) +
        circle(-9, 0, 4, DARK) +
        circle(3, -2, 1.6, DARK) +
        circle(4, 3, 1.6, DARK),
    ),
  ),
}
