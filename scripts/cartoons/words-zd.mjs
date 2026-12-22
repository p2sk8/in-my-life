import {
  PAPER,
  CORAL,
  RED,
  TEAL,
  GOLD,
  SAGE,
  MAUVE,
  SKY,
  BARK,
  STONE,
  SLATE,
  DARK,
  path,
  line,
  circle,
  oval,
  rect,
  each,
  wide,
  cat,
  WHITE,
  GREY,
  cloud,
  heart,
  star,
  tri,
  at,
  fish,
  tree,
  sack,
  flower,
  sun,
  helmet,
  chefHat,
  stage,
  moon,
  stars,
  dog,
  bee,
  steamUp,
  plate,
  bottle,
  hill,
  cactus,
  leaf,
  castle,
  rock,
} from './art.mjs'
import {
  ring,
  curve,
  note,
  palm,
  pine,
  sheep,
  horse,
  pig,
  hen,
  straw,
  building,
} from './extra.mjs'

export const WORDS_ZD = {
  shark: stage(
    'blue',
    0,
    wide(60, 1200, '#5b93b3'),
    at(
      180,
      110,
      path(
        'M-100 6Q-60 -40 0 -36L18 -70L36 -30Q70 -20 92 -4L122 -34L116 4L124 34L90 14Q40 40 -40 34L-64 22L-44 18Z',
        '#7d8fa8',
      ) +
        path('M-90 12L-44 18Q20 30 80 14Q40 40 -40 34L-64 22Z', PAPER) +
        path('M-84 10L-76 20L-68 12L-60 22L-52 14L-44 20', PAPER) +
        circle(-52, -8, 4.5, DARK) +
        line('M-18 -8V10M-8 -10V10M2 -10V10', '#5f7088', 3) +
        path('M10 20L-6 48L34 24Z', '#6b7d97'),
    ),
    fish(40, 130, 0.7, CORAL, 180),
    circle(60, 80, 4, SKY),
    circle(70, 70, 3, SKY),
  ),
  dinosaur: stage(
    'green',
    0,
    path('M200 90L260 40L320 90V150H200Z', '#a98d66'),
    tri(246, 52, 274, 52, 260, 40, RED),
    at(
      150,
      168,
      path(
        'M-20 0V-30Q-50 -30 -96 -4Q-70 -66 -14 -76Q0 -84 0 -110Q-4 -136 24 -138H48Q64 -134 62 -118L30 -110Q34 -70 34 -44Q34 -26 22 -22V0H4V-20H-2V0Z',
        SAGE,
      ) +
        circle(26, -126, 3.6, DARK) +
        curve('M40 -114H60', '#5f8a6c', 2.5) +
        line('M30 -70L48 -66M30 -62L46 -56', SAGE, 6) +
        each(
          [
            [-60, -40],
            [-40, -58],
            [-18, -74],
            [-4, -96],
            [2, -120],
          ],
          ([x, y]) =>
            tri(x - 8, y + 6, x + 4, y - 6, x - 10, y - 10, '#d9836f'),
        ),
    ),
    cat(280, 174, 0.62, { mouth: 'open', look: -2 }),
    palm(30, 170, 0.8),
  ),
  crayon: stage(
    'gold',
    200,
    each(
      [
        [180, RED, -10],
        [216, TEAL, 6],
        [252, GOLD, 18],
      ],
      ([x, c, t]) =>
        at(
          x,
          100,
          rect(-14, -40, 28, 100, c, 3) +
            path('M-10 -40L-5 -62H5L10 -40Z', c) +
            rect(-14, -28, 28, 6, '#00000022') +
            rect(-14, 44, 28, 6, '#00000022'),
          1,
          t,
        ),
    ),
    cat(76, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [166, 118],
    }),
    curve('M20 40q10 -20 20 0t20 0t20 0', RED, 5),
  ),
  kite: stage(
    'sky',
    0,
    at(
      210,
      60,
      path('M0 -46L34 0L0 50L-34 0Z', RED) +
        path('M0 -46L34 0H0Z', GOLD) +
        path('M0 50L-34 0H0Z', GOLD) +
        curve('M0 50Q20 70 0 86T10 116', SLATE, 2.5) +
        tri(-8, 74, 8, 70, 6, 82, TEAL) +
        tri(2, 96, 18, 92, 14, 104, CORAL),
      1,
      24,
    ),
    line('M112 92L206 62', PAPER, 2),
    cat(76, 170, 0.96, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [112, 92],
    }),
    cloud(60, 30, PAPER, 0.7),
    cloud(290, 110, PAPER, 0.7),
  ),
  doll: stage(
    'rose',
    160,
    cat(90, 168, 1, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [168, 116],
    }),
    at(
      212,
      168,
      path('M-30 -8L-14 -66H14L30 -8Z', MAUVE) +
        line('M-8 -8V0M8 -8V0', '#f2cfa8', 8) +
        line('M-14 -58L-34 -40M14 -58L34 -40', '#f2cfa8', 7) +
        circle(0, -90, 28, '#a5542f') +
        circle(0, -86, 22, '#f2cfa8') +
        path(
          'M-22 -90Q-10 -112 22 -92Q18 -116 0 -116Q-22 -114 -22 -90Z',
          '#a5542f',
        ) +
        circle(-26, -76, 9, '#a5542f') +
        circle(26, -76, 9, '#a5542f') +
        circle(-8, -86, 3, DARK) +
        circle(8, -86, 3, DARK) +
        curve('M-5 -76q5 5 10 0', RED, 2.4) +
        circle(-14, -78, 3.4, CORAL) +
        circle(14, -78, 3.4, CORAL),
    ),
  ),
  bark: stage(
    'green',
    0,
    dog(190, 168, 1.8, {}),
    curve('M112 74q-10 14 0 28M98 66q-16 22 0 44M84 58q-22 30 0 60', RED, 5),
    cat(40, 172, 0.8, { eyes: 'open', mouth: 'open', brows: 'sad', look: 2 }),
    tree(300, 150, 0.9),
  ),
  banana: stage(
    'gold',
    200,
    at(
      212,
      100,
      path(
        'M-60 -30Q-40 50 50 36L58 20Q-6 30 -36 -44L-46 -56L-56 -50Z',
        '#f5cf6b',
      ) +
        path('M-60 -30Q-40 50 50 36L54 28Q-26 44 -54 -36Z', '#e0a93a') +
        path('M50 36L58 20L68 24L62 38Z', BARK) +
        path('M-56 -50L-46 -56L-44 -46L-56 -40Z', BARK),
    ),
    cat(66, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [160, 104],
    }),
  ),
  lemon: stage(
    'mint',
    200,
    at(
      196,
      86,
      path(
        'M-58 0Q-44 -38 0 -38Q44 -38 54 -8L66 0L54 8Q44 38 0 38Q-44 38 -58 0Z',
        '#f5d94f',
      ) + curve('M-36 -12Q-22 -26 0 -26', '#fbeea0', 6),
      1,
      -14,
    ),
    leaf(142, 78, 1, -70),
    at(
      262,
      140,
      circle(0, 0, 28, '#f5d94f') +
        circle(0, 0, 23, PAPER) +
        each([0, 60, 120, 180, 240, 300], (t) =>
          at(0, 0, path('M0 -3L-9 -17Q0 -22 9 -17Z', '#f9e680'), 1, t),
        ),
    ),
    cat(66, 168, 0.98, { eyes: 'cry', mouth: 'flat', look: 2 }),
  ),
  lizard: stage(
    'sand',
    0,
    wide(140, 60, '#d9b98a'),
    rock(190, 168, 2.4),
    at(
      180,
      96,
      path(
        'M-70 0Q-84 -20 -60 -26Q-40 -30 -28 -14Q10 -22 40 -8Q80 8 110 -20Q96 26 50 18Q0 12 -30 8Q-56 14 -70 0Z',
        SAGE,
      ) +
        line('M-20 6L-34 26M-6 8L-4 30M34 12L26 32M46 12L60 30', SAGE, 7) +
        circle(-58, -14, 4, DARK) +
        each(
          [
            [-10, -4],
            [10, -6],
            [30, 2],
            [50, 6],
          ],
          ([x, y]) => circle(x, y, 4, '#5f8a6c'),
        ) +
        curve('M-76 -4L-92 0L-98 -5M-92 0L-98 5', RED, 2.5),
    ),
    cactus(280, 160, 1),
    sun(40, 34, 14),
    cat(50, 174, 0.7, { mouth: 'open', look: 2 }),
  ),
  dancer: stage(
    'rose',
    160,
    cat(160, 160, 1.02, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      left: [104, 56],
      right: [216, 56],
      front: path('M4 104Q50 78 96 104Q50 122 4 104Z', CORAL),
      shirt: CORAL,
      sleeve: '#f4efe4',
    }),
    note(60, 60, RED, 1.2),
    note(260, 50, TEAL, 1.2),
    curve('M90 150Q70 160 60 150M230 150Q250 160 260 150', PAPER, 4),
    star(80, 110, 0.7, GOLD),
    star(250, 110, 0.7, GOLD),
  ),
  puppy: stage(
    'green',
    160,
    at(190, 168, dog(0, 0, 1.1, {})),
    at(268, 160, circle(0, 0, 11, RED)),
    cat(80, 168, 1, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [140, 124],
    }),
    heart(150, 50, 1.1),
  ),
  pants: stage(
    'sand',
    200,
    at(
      212,
      98,
      path('M-40 -64H40L52 66H14L0 -16L-14 66H-52Z', '#4f6690') +
        rect(-41, -66, 82, 13, '#3d5075', 2) +
        circle(0, -59, 4, GOLD) +
        line('M0 -52V-20', '#3d5075', 3) +
        curve('M-38 -40Q-22 -38 -20 -52M38 -40Q22 -38 20 -52', '#3d5075', 3),
    ),
    cat(66, 168, 0.98, { mouth: 'open', look: 2, right: [158, 108] }),
  ),
  coconut: stage(
    'sky',
    0,
    wide(140, 60, '#ecd9b0'),
    palm(60, 160, 1.5),
    at(
      200,
      116,
      circle(0, 0, 44, '#7a4a2a') +
        circle(-12, -14, 5, '#4f2f1a') +
        circle(8, -18, 5, '#4f2f1a') +
        circle(0, -2, 5, '#4f2f1a') +
        line('M-34 10L-24 20M20 16L32 8M-6 24L4 32', '#96633e', 3),
    ),
    at(
      272,
      148,
      path('M-30 0A30 28 0 0 0 30 0Z', '#7a4a2a') +
        oval(0, 0, 30, 9, '#7a4a2a') +
        oval(0, 0, 25, 6.5, PAPER),
    ),
    cat(130, 174, 0.62, { eyes: 'happy', mouth: 'grin', look: 2 }),
  ),
  needle: stage(
    'lilac',
    200,
    at(
      206,
      92,
      line('M-60 50L56 -46', SLATE, 7) +
        line('M44 -36L52 -43', '#ddd8e8', 3) +
        curve('M48 -40Q90 -60 80 -10T20 50Q-10 70 -30 90', RED, 4),
    ),
    cat(70, 168, 0.98, {
      eyes: 'open',
      mouth: 'open',
      look: 2,
      right: [140, 142],
    }),
  ),
  camel: stage(
    'sand',
    0,
    path('M-1000 140Q80 100 200 136T1320 120V400H-1000Z', '#e0c08a'),
    at(
      180,
      166,
      line('M-34 -40V0M-20 -40V0M26 -40V0M40 -40V0', '#c08a4e', 9) +
        path(
          'M-46 -50Q-40 -70 -30 -72Q-20 -104 -4 -74Q8 -74 12 -78Q24 -104 38 -72Q52 -64 50 -42Q40 -28 0 -30Q-40 -28 -46 -50Z',
          '#d9a05a',
        ) +
        path(
          'M-40 -44Q-66 -44 -68 -74L-66 -98L-90 -94Q-96 -108 -74 -112Q-54 -114 -54 -94Q-56 -66 -36 -62Z',
          '#d9a05a',
        ) +
        circle(-72, -102, 2.8, DARK) +
        line('M50 -54Q62 -44 58 -26', '#c08a4e', 4),
    ),
    cactus(284, 160, 1),
    sun(260, 34, 16),
    cat(50, 174, 0.62, { mouth: 'open', look: 2, hat: straw }),
  ),
  lamb: stage(
    'green',
    0,
    sheep(190, 140, 1.5),
    heart(240, 50, 0.9),
    cat(70, 168, 0.96, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [128, 116],
    }),
    flower(280, 170, 26, CORAL, 1.3),
    flower(20, 174, 18, GOLD, 1.1),
    sun(286, 30, 13),
  ),
  donkey: stage(
    'sand',
    0,
    at(170, 168, horse(0, 0, 1.3, SLATE)),
    sack(180, 90, 0.7),
    cat(44, 174, 0.7, {
      mouth: 'open',
      brows: 'angry',
      look: 2,
      right: [80, 120],
      hat: straw,
    }),
    sun(290, 30, 13),
  ),
  olive: stage(
    'green',
    200,
    curve('M130 40Q200 60 270 40', BARK, 6),
    leaf(150, 44, 1.2, -140),
    leaf(190, 52, 1.2, 150),
    leaf(236, 50, 1.2, -150),
    leaf(262, 42, 1.2, 120),
    each(
      [
        [176, 92, '#7a8f3f'],
        [214, 100, '#8fa34a'],
        [250, 90, '#4a3a55'],
      ],
      ([x, y, c]) =>
        line(`M${x} ${y - 24}V52`, BARK, 2.5) +
        oval(x, y, 15, 20, c) +
        circle(x - 5, y - 8, 3.4, '#ffffff88'),
    ),
    bottle(284, 172, 0.9, '#c9b54a'),
    cat(66, 168, 0.96, { mouth: 'smile', look: 2 }),
  ),
  lion: stage(
    'gold',
    0,
    wide(136, 60, '#d9b56a'),
    at(
      190,
      168,
      line('M-30 -30V0M-14 -30V0M34 -30V0M50 -30V0', '#d99a45', 13) +
        oval(10, -44, 54, 26, '#e8ab52') +
        curve('M62 -50Q92 -60 84 -90', '#d99a45', 6) +
        circle(84, -94, 9, '#8a4f28') +
        circle(-40, -78, 46, '#8a4f28') +
        circle(-40, -76, 30, '#e8ab52') +
        circle(-62, -104, 9, '#e8ab52') +
        circle(-18, -104, 9, '#e8ab52') +
        circle(-51, -82, 4, DARK) +
        circle(-29, -82, 4, DARK) +
        path('M-46 -70H-34L-40 -63Z', DARK) +
        curve(
          'M-40 -63V-58M-50 -58Q-45 -52 -40 -58Q-35 -52 -30 -58',
          DARK,
          2.5,
        ),
    ),
    cat(50, 174, 0.7, { brows: 'sad', mouth: 'open', look: 2 }),
    sun(284, 34, 14),
  ),
  trumpet: stage(
    'gold',
    160,
    cat(90, 168, 1.02, {
      eyes: 'closed',
      mouth: 'open',
      look: 2,
      right: [160, 108],
      left: [122, 130],
    }),
    at(
      170,
      98,
      rect(-60, -5, 100, 9, GOLD, 4) +
        path('M34 -5Q62 -8 78 -30V32Q62 8 34 5Z', GOLD) +
        `<rect x="-24" y="2" width="50" height="22" rx="10" fill="none" stroke="#b98a38" stroke-width="6"/>` +
        rect(-14, -18, 7, 20, STONE, 3) +
        rect(-2, -18, 7, 20, STONE, 3) +
        rect(10, -18, 7, 20, STONE, 3),
    ),
    note(270, 50, RED, 1.2),
    note(290, 110, TEAL, 1.1),
  ),
  ox: stage(
    'green',
    0,
    at(
      180,
      168,
      line('M-40 -34V0M-24 -34V0M36 -34V0M52 -34V0', '#6f4428', 13) +
        path(
          'M-56 -50Q-54 -92 -10 -92H40Q68 -88 66 -50Q60 -26 0 -28Q-50 -26 -56 -50Z',
          '#8a5a36',
        ) +
        curve('M66 -74Q82 -60 78 -34', '#6f4428', 5) +
        oval(-66, -76, 26, 24, '#8a5a36') +
        oval(-74, -62, 17, 12, '#d9b08a') +
        circle(-80, -62, 2.4, DARK) +
        circle(-68, -62, 2.4, DARK) +
        circle(-74, -82, 3.6, DARK) +
        curve('M-52 -96Q-46 -118 -66 -120M-82 -94Q-98 -100 -96 -118', PAPER, 7),
    ),
    cat(290, 174, 0.66, { mouth: 'smile', look: -2, hat: straw }),
    tree(40, 150, 1),
    sun(250, 26, 12),
  ),
  grape: stage(
    'lilac',
    200,
    at(
      212,
      100,
      each(
        [
          [-36, -26],
          [-12, -28],
          [12, -28],
          [36, -26],
          [-24, -6],
          [0, -6],
          [24, -6],
          [-12, 16],
          [12, 16],
          [0, 36],
        ],
        ([x, y]) =>
          circle(x, y, 14.5, '#7d5a96') + circle(x - 4, y - 5, 3.4, '#b79ac9'),
      ) +
        line('M0 -40V-62', BARK, 6) +
        leaf(4, -44, 1.6, 60),
    ),
    cat(70, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [166, 112],
    }),
  ),
  harp: stage(
    'gold',
    160,
    at(
      216,
      168,
      path('M-40 0H40L36 -12H-30Z', BARK) +
        curve(
          'M-30 -8Q-50 -70 -36 -128Q-10 -150 6 -124Q20 -106 48 -122',
          GOLD,
          10,
        ) +
        line('M48 -122L26 -10', GOLD, 9) +
        line(
          'M-26 -126V-12M-14 -128V-12M-2 -122V-12M10 -110V-12M22 -104V-12',
          PAPER,
          2,
        ),
    ),
    cat(110, 168, 1, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      right: [192, 100],
    }),
    note(50, 60, TEAL, 1.2),
    note(280, 40, RED, 1.1),
  ),
  perfume: stage(
    'rose',
    200,
    at(
      212,
      160,
      rect(-34, -64, 68, 64, '#e9b6c2', 12) +
        rect(-34, -34, 68, 34, '#d98ba0', 12) +
        rect(-12, -80, 24, 17, GOLD, 3) +
        rect(-16, -96, 32, 16, GOLD, 5) +
        heart(0, -36, 1.2, PAPER),
    ),
    each(
      [
        [166, 62],
        [152, 48],
        [148, 72],
        [134, 58],
      ],
      ([x, y]) => circle(x, y, 4, PAPER),
    ),
    line('M184 70L176 66', GOLD, 5),
    cat(76, 168, 0.98, { ...WHITE, eyes: 'closed', mouth: 'smile', look: 2 }),
    flower(284, 168, 30, CORAL, 1.4),
  ),
  bride: stage(
    'rose',
    160,
    cat(160, 168, 1.1, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      shirt: PAPER,
      sleeve: '#f4efe4',
      trousers: PAPER,
      left: [146, 124],
      right: [174, 124],
      hat:
        path(
          'M6 34Q-24 80 -22 130H0L14 40ZM94 34Q124 80 122 130H100L86 40Z',
          '#ffffffcc',
        ) +
        path('M12 24Q50 -14 88 24Q50 8 12 24Z', PAPER) +
        circle(34, 10, 4, CORAL) +
        circle(50, 5, 5, RED) +
        circle(66, 10, 4, CORAL),
    }),
    path('M124 124Q160 104 196 124L214 170H106Z', PAPER),
    at(
      160,
      128,
      circle(-9, 0, 8, RED) +
        circle(9, 0, 8, CORAL) +
        circle(0, -8, 8, GOLD) +
        path('M-8 6H8L3 22H-3Z', SAGE),
    ),
    heart(60, 60, 1.1),
    heart(262, 60, 1.1),
  ),
  frog: stage(
    'green',
    0,
    wide(124, 1200, '#7fb2c9'),
    oval(190, 150, 76, 14, '#6faa7c'),
    at(
      190,
      146,
      path(
        'M-50 0Q-60 -30 -30 -34Q-30 -64 0 -64Q30 -64 30 -34Q60 -30 50 0Z',
        '#8fc05a',
      ) +
        oval(0, -14, 24, 16, '#d6e8a8') +
        circle(-18, -66, 12, '#8fc05a') +
        circle(18, -66, 12, '#8fc05a') +
        circle(-18, -68, 7, PAPER) +
        circle(18, -68, 7, PAPER) +
        circle(-18, -68, 3.6, DARK) +
        circle(18, -68, 3.6, DARK) +
        curve('M-18 -44Q0 -32 18 -44', '#4f7a38', 3.5),
    ),
    cat(50, 130, 0.72, { mouth: 'open', look: 2, shadow: false }),
    bee(270, 50, 0.8),
    flower(270, 150, 0, CORAL, 1.3),
  ),
  dragon: stage(
    'storm',
    0,
    castle(270, 160, 0.9),
    at(
      150,
      168,
      path(
        'M-10 0V-22Q-60 -16 -84 -40Q-40 -36 -26 -66Q-20 -92 6 -96Q2 -124 30 -126L58 -112Q56 -98 32 -98Q36 -40 30 -22V0H16V-18H6V0Z',
        '#6f9f5a',
      ) +
        path(
          'M-14 -74Q-60 -130 -80 -100L-66 -92L-62 -76L-48 -78L-36 -62Z',
          RED,
        ) +
        circle(30, -114, 3.4, DARK) +
        tri(12, -122, 22, -126, 8, -138, GOLD) +
        oval(22, -50, 9, 24, '#c9d99a'),
    ),
    path('M210 58Q236 40 262 56Q250 62 262 72Q236 76 210 62Z', '#f0953f'),
    path('M210 60Q226 52 240 60Q226 66 210 62Z', '#f5cf6b'),
    cat(40, 174, 0.56, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      hat: helmet(STONE),
    }),
  ),
  rooster: stage(
    'gold',
    0,
    path('M60 170L160 90L260 170Z', '#b0653a'),
    hen(160, 104, 1.5, '#c9713f'),
    curve('M196 60Q230 40 224 80M200 66Q240 60 226 96', TEAL, 8),
    sun(270, 60, 22),
    note(80, 40, RED, 1.2),
    note(56, 70, RED, 1),
    cat(40, 176, 0.56, { eyes: 'closed', mouth: 'open' }),
  ),
  beard: stage(
    'sand',
    160,
    cat(160, 168, 1.12, { ...GREY, eyes: 'happy', mouth: 'smile' }),
    path(
      'M118 98Q124 104 140 102Q160 92 180 102Q196 104 202 98Q206 136 160 158Q114 136 118 98Z',
      PAPER,
    ),
    curve('M150 108q10 6 20 0', CORAL, 3),
    curve(
      'M136 120Q142 134 150 140M184 120Q178 134 170 140M160 124V146',
      '#dcd6c6',
      3,
    ),
  ),
  mud: stage(
    'green',
    0,
    path(
      'M60 160Q80 136 160 142Q260 136 280 160Q260 178 160 176Q70 178 60 160Z',
      '#7a5233',
    ),
    pig(196, 160, 1.4),
    cat(90, 164, 0.84, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      left: [56, 110],
      shadow: false,
    }),
    circle(74, 88, 6, '#7a5233'),
    circle(104, 120, 6, '#7a5233'),
    circle(100, 74, 4, '#7a5233'),
    each(
      [
        [140, 120],
        [152, 104],
        [250, 110],
        [264, 124],
      ],
      ([x, y]) => circle(x, y, 5, '#7a5233'),
    ),
    sun(280, 32, 12),
  ),
  wolf: stage(
    'night',
    0,
    hill(180, 180, 300, 70, '#4a5a8a'),
    moon(230, 50, 24),
    at(
      180,
      118,
      path(
        'M-30 0V-26Q-32 -46 -10 -52L4 -72L14 -84L18 -74L44 -92L30 -66Q36 -40 34 0H22V-22H-14V0Z',
        '#5a6278',
      ) +
        path('M-30 -20Q-58 -20 -60 -2Q-44 -6 -28 -6Z', '#5a6278') +
        circle(20, -72, 2, PAPER),
    ),
    pine(40, 160, 1.4),
    pine(290, 170, 1.2),
    stars([
      [90, 30],
      [130, 60],
      [280, 24],
    ]),
  ),
  sandal: stage(
    'sand',
    0,
    wide(120, 1200, '#ecd9b0'),
    at(
      200,
      116,
      path(
        'M-76 16Q-80 0 -56 2Q0 10 50 -2Q80 -4 78 16Q70 30 -40 30Q-74 32 -76 16Z',
        BARK,
      ) +
        path('M10 6Q20 -36 52 -4L42 2Q26 -14 22 8Z', RED) +
        path('M-60 4Q-54 -40 -30 -36L-20 6L-30 6L-38 -24Q-48 -20 -50 4Z', RED),
    ),
    cat(60, 174, 0.8, { eyes: 'happy', mouth: 'smile', look: 2 }),
    sun(40, 34, 14),
    star(270, 160, 1, CORAL),
  ),
  butter: stage(
    'gold',
    200,
    plate(212, 146, 170),
    path('M150 98L170 80H276L258 98Z', '#fbe9a0'),
    rect(150, 98, 108, 40, '#f5d565', 2),
    path('M258 98L276 80V120L258 138Z', '#dcb545'),
    path('M150 98L170 80H188L168 98V138H150Z', '#fff2bd'),
    at(284, 60, path('M-30 -4Q0 -14 30 -4V4H-30Z', STONE), 1, -60),
    cat(62, 168, 0.96, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [142, 118],
    }),
  ),
  pasta: stage(
    'rose',
    200,
    plate(212, 150, 170),
    at(
      212,
      128,
      path('M-56 14Q-50 -30 0 -32Q50 -30 56 14Z', '#f0cf7a') +
        curve(
          'M-44 8Q-30 -20 -10 0T30 -4M-30 -10Q-10 -30 14 -14T46 6M-20 12Q0 -10 20 10',
          '#d9ad4a',
          3.5,
        ) +
        path('M-24 -26Q0 -48 26 -26Q10 -12 -4 -18Q-14 -12 -24 -26Z', RED) +
        leaf(4, -36, 0.7, 50),
    ),
    steamUp(200, 66, PAPER),
    steamUp(228, 66, PAPER),
    cat(62, 168, 0.96, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [106, 110],
    }),
    at(
      108,
      98,
      line(
        'M0 14V-10M-6 -24V-14Q-6 -10 0 -10Q6 -10 6 -14V-24M0 -24V-12',
        SLATE,
        3,
      ),
    ),
  ),
  pie: stage(
    'gold',
    200,
    at(
      212,
      130,
      path('M-70 -4H70L54 26H-54Z', STONE) +
        path('M-74 -4Q-60 -44 0 -46Q60 -44 74 -4Z', '#d9984a') +
        each([-60, -40, -20, 0, 20, 40, 60], (x) =>
          circle(x, -4, 11, '#e8b26a'),
        ) +
        line('M-24 -28L-14 -18M0 -34V-20M24 -28L14 -18', '#a5652a', 4),
    ),
    steamUp(196, 60, PAPER),
    steamUp(226, 60, PAPER),
    cat(64, 168, 0.96, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      hat: chefHat,
    }),
  ),
  crane: stage(
    'sky',
    0,
    rect(170, 30, 16, 142, GOLD),
    line(
      'M170 44L186 60L170 76L186 92L170 108L186 124L170 140L186 156',
      '#b98a38',
      3,
    ),
    rect(90, 28, 210, 12, GOLD),
    line('M178 8L100 30M178 8L280 30', SLATE, 3),
    rect(186, 40, 24, 24, TEAL, 3),
    rect(284, 38, 20, 22, SLATE, 2),
    line('M112 40V96', SLATE, 3),
    rect(88, 96, 48, 12, RED, 2),
    rect(150, 166, 60, 10, SLATE),
    building(280, 172, 60, 80, '#d9836f'),
    cat(40, 174, 0.66, { mouth: 'open', look: 2, hat: helmet(GOLD) }),
  ),
}
