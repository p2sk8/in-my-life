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
  heart,
  star,
  tri,
  at,
  drops,
  fish,
  arrow,
  table,
  tree,
  car,
  cake,
  flower,
  fire,
  rays,
  sun,
  mouse,
  helmet,
  glasses,
  chefHat,
  SUIT,
  stage,
  sea,
  dash,
  moon,
  stars,
  bed,
  pane,
  boat,
  lamp,
  suitcase,
  bird,
  steamUp,
  plate,
  bottle,
  milk,
  leaf,
  balloon,
  gift,
  bolt,
  germ,
  bandage,
  cap,
  DOCTOR,
} from './art.mjs'
import {
  ring,
  curve,
  note,
  pine,
  pan,
  plane,
  straw,
  sofa,
  bush,
} from './extra.mjs'

export const WORDS_ZC = {
  airport: stage(
    'sky',
    0,
    wide(140, 60, '#a2a9b9'),
    rect(30, 90, 170, 56, PAPER, 4),
    rect(40, 100, 150, 24, '#a9cbd8', 3),
    rect(130, 30, 22, 62, STONE),
    path('M118 32L124 8H158L164 32Z', '#6fa6c4'),
    rect(114, 28, 54, 8, SLATE, 3),
    plane(256, 60, 0.9, -20),
    plane(258, 146, 0.8, 0),
    cat(80, 174, 0.62, { mouth: 'grin', look: 2, right: [104, 128] }),
    suitcase(48, 176, 0.7, RED),
    line('M-60 164H20M120 172H180', PAPER, 3),
  ),
  luggage: stage(
    'sand',
    0,
    suitcase(190, 170, 1.7, RED),
    suitcase(262, 170, 1.4, TEAL),
    suitcase(196, 104, 1.1, GOLD),
    cat(84, 168, 1, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      right: [150, 120],
    }),
    drops([
      [50, 46, 0.8],
      [118, 44, 0.8],
    ]),
  ),
  passport: stage(
    'blue',
    200,
    at(
      212,
      90,
      rect(-44, -60, 88, 122, '#8a2f3f', 6) +
        ring(0, -8, 25, GOLD, 4) +
        star(0, -8, 1.6, GOLD) +
        rect(-26, 32, 52, 6, GOLD, 2) +
        rect(-16, 44, 32, 5, GOLD, 2),
      1,
      6,
    ),
    plane(280, 34, 0.5, -20),
    cat(70, 168, 0.98, { mouth: 'smile', look: 2, right: [164, 110] }),
  ),
  waiter: stage(
    'rose',
    160,
    cat(130, 168, 1.08, {
      ...SUIT,
      mouth: 'smile',
      eyes: 'happy',
      left: [86, 124],
      right: [194, 84],
    }),
    at(
      204,
      76,
      oval(0, 0, 44, 7, STONE) +
        path('M-30 -2A30 28 0 0 1 30 -2Z', '#dfe3ea') +
        circle(0, -32, 4, GOLD),
    ),
    rect(74, 120, 16, 34, PAPER, 2),
    path('M120 115L130 120L140 115V129L130 124L120 129Z', RED),
  ),
  chef: stage(
    'gold',
    160,
    cat(150, 172, 1.1, {
      eyes: 'happy',
      mouth: 'smile',
      hat: chefHat,
      shirt: PAPER,
      sleeve: '#e6e2d8',
      left: [98, 104],
      right: [204, 108],
      front:
        circle(44, 84, 2, DARK) +
        circle(56, 84, 2, DARK) +
        circle(44, 96, 2, DARK) +
        circle(56, 96, 2, DARK),
    }),
    at(96, 92, line('M0 14V-20', BARK, 5) + oval(0, -28, 9, 12, WOOD)),
    pan(222, 100, 1),
    fish(222, 92, 0.8, CORAL),
  ),
  elevator: stage(
    'sand',
    0,
    rect(110, 20, 110, 150, SLATE, 3),
    rect(118, 30, 94, 140, '#f5e0a8'),
    cat(165, 168, 0.86, { mouth: 'smile', shadow: false }),
    rect(118, 30, 14, 140, STONE),
    rect(198, 30, 14, 140, STONE),
    rect(238, 86, 22, 42, STONE, 5),
    tri(242, 104, 256, 104, 249, 93, RED),
    tri(242, 111, 256, 111, 249, 122, SLATE),
    arrow(290, 130, 290, 50, RED, 7),
    cat(50, 172, 0.7, { ...WHITE, mouth: 'open', look: 2 }),
  ),
  garage: stage(
    'sky',
    0,
    path('M60 74L165 24L270 74V170H60Z', '#ecd2b0'),
    path('M50 78L165 20L280 78L270 88L165 34L60 88Z', RED),
    rect(90, 84, 150, 86, '#5a6278'),
    rect(90, 84, 150, 12, PAPER),
    rect(90, 98, 150, 10, PAPER),
    car(165, 160, 1.5, TEAL),
    cat(40, 174, 0.62, { mouth: 'smile', look: 2 }),
    tree(300, 170, 0.8),
  ),
  dentist: stage(
    'mint',
    160,
    cat(84, 168, 1, {
      ...DOCTOR,
      fur: 'white',
      mouth: 'smile',
      look: 2,
      right: [150, 108],
    }),
    line('M150 110L176 104', SLATE, 4),
    circle(180, 103, 6, '#cfe3ec'),
    at(
      230,
      170,
      path('M-50 -10L-30 -50H50V-34H-14L-28 -4Z', TEAL) +
        line('M4 -34V0M-20 0H28', SLATE, 7),
    ),
    cat(212, 150, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: -2,
      shadow: false,
    }),
    at(
      276,
      50,
      path(
        'M-18 -18Q-8 -24 0 -19Q8 -24 18 -18Q24 -8 16 6Q14 23 8 23Q4 23 2 9Q0 5 -2 9Q-4 23 -8 23Q-14 23 -16 6Q-24 -8 -18 -18Z',
        PAPER,
      ),
    ),
  ),
  keyboard: stage(
    'blue',
    200,
    at(
      196,
      110,
      path('M-100 -30H100L112 40H-112Z', SLATE) +
        each([0, 1, 2], (r) =>
          each([0, 1, 2, 3, 4, 5, 6, 7, 8], (c) =>
            rect(-92 + c * 21 - r * 2, -22 + r * 15, 17, 11, PAPER, 2),
          ),
        ) +
        rect(-54, 24, 108, 10, PAPER, 2),
    ),
    cat(160, 86, 0.6, { mouth: 'open', look: 1, shadow: false }),
  ),
  supermarket: stage(
    'sky',
    0,
    each(
      [0, 1, 2],
      (r) =>
        rect(150, 30 + r * 46, 220, 7, SLATE) +
        each([0, 1, 2, 3, 4, 5, 6], (i) =>
          (i + r) % 2
            ? rect(
                156 + i * 24,
                8 + r * 46,
                16,
                22,
                [RED, TEAL, GOLD, CORAL][(i + r) % 4],
                2,
              )
            : at(
                164 + i * 24,
                30 + r * 46,
                bottle(0, 0, 0.34, [SAGE, MAUVE, SKY][(i + r) % 3]),
              ),
        ),
    ),
    cat(60, 172, 0.92, { mouth: 'smile', look: 2, right: [98, 118] }),
    at(
      140,
      168,
      path('M-34 -50H40L30 -16H-24Z', STONE) +
        line(
          'M-24 -50L-16 -16M-6 -50L-2 -16M14 -50L12 -16M28 -50L22 -16M-34 -34H34',
          SLATE,
          2,
        ) +
        line('M-34 -50L-44 -56M-24 -16L-26 -6H28', SLATE, 4) +
        circle(-22, 0, 6, DARK) +
        circle(24, 0, 6, DARK) +
        circle(-8, -56, 9, RED) +
        rect(6, -68, 16, 18, GOLD, 2),
    ),
  ),
  laptop: stage(
    'mint',
    200,
    at(
      208,
      140,
      path('M-58 -86H58V-6H-58Z', DARK) +
        rect(-51, -79, 102, 66, '#8fc0da', 2) +
        path('M-58 -6H58L76 14H-76Z', STONE) +
        rect(-46, -1, 92, 7, SLATE, 2) +
        heart(0, -48, 1.6, PAPER),
    ),
    cat(66, 168, 0.96, {
      mouth: 'smile',
      look: 2,
      right: [136, 128],
      hat: glasses(),
    }),
  ),
  birthday: stage(
    'rose',
    0,
    cake(210, 160, 1.7),
    cat(90, 168, 1, {
      eyes: 'closed',
      mouth: 'open',
      look: 2,
      hat: path('M30 18L50 -34L70 18Z', RED) + circle(50, -36, 6, GOLD),
    }),
    gift(284, 170, 0.8, TEAL),
    balloon(30, 70, 1, GOLD),
    balloon(280, 60, 1, CORAL),
    each(
      [
        [140, 30, TEAL],
        [160, 20, RED],
        [240, 24, MAUVE],
      ],
      ([x, y, c], i) => at(x, y, rect(-5, -3, 10, 6, c, 1), 1, i * 40),
    ),
  ),
  sandwich: stage(
    'blue',
    200,
    at(
      212,
      98,
      path('M-70 30L10 -50L70 30Z', '#d09a50') +
        path('M-60 27L10 -42L62 27Z', '#f4dcae') +
        path(
          'M-72 34Q-60 26 -48 34T-24 34T0 34T24 34T48 34T72 34V42H-72Z',
          SAGE,
        ) +
        rect(-70, 41, 140, 7, '#f0bf5a', 2) +
        rect(-70, 47, 140, 7, CORAL, 3) +
        rect(-72, 54, 144, 12, '#d09a50', 4),
    ),
    cat(66, 168, 0.98, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [32, 108],
      right: [100, 108],
    }),
  ),
  calendar: stage(
    'lilac',
    200,
    at(
      208,
      92,
      rect(-66, -56, 132, 124, PAPER, 6) +
        path('M-66 -26V-50Q-66 -56 -60 -56H60Q66 -56 66 -50V-26Z', RED) +
        line('M-34 -68V-46M34 -68V-46', DARK, 6) +
        each([0, 1, 2, 3], (r) =>
          each([0, 1, 2, 3, 4], (c) =>
            rect(-54 + c * 23, -16 + r * 20, 16, 13, '#e3e0ea', 2),
          ),
        ) +
        circle(0, 30, 13, RED) +
        heart(0, 29, 0.6, PAPER),
    ),
    cat(66, 168, 0.96, { mouth: 'smile', look: 2, right: [140, 108] }),
  ),
  battery: stage(
    'green',
    200,
    at(
      208,
      100,
      rect(-60, -34, 116, 68, DARK, 8) +
        rect(56, -14, 12, 28, DARK, 3) +
        each([0, 1, 2], (i) => rect(-52 + i * 26, -26, 22, 52, '#7fc48a', 3)) +
        bolt(-4, 0, 1.2, '#f5cf6b'),
    ),
    cat(66, 168, 0.96, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [142, 116],
    }),
  ),
  photographer: stage(
    'green',
    160,
    cat(100, 168, 1.04, {
      mouth: 'smile',
      look: 2,
      left: [90, 104],
      right: [146, 104],
      hat: cap(RED),
    }),
    at(
      140,
      88,
      rect(-26, -16, 48, 34, DARK, 5) +
        rect(-10, -23, 18, 10, DARK, 3) +
        rect(18, -9, 20, 20, SLATE, 3),
    ),
    rays(150, 58, 6, '#f5cf6b', 8, 4, 9),
    cat(250, 168, 0.8, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      look: -2,
      left: [218, 100],
      right: [282, 100],
    }),
  ),
  ink: stage(
    'rose',
    200,
    at(
      210,
      164,
      path(
        'M-34 -60H34Q48 -52 48 -30V-10Q48 0 38 0H-38Q-48 0 -48 -10V-30Q-48 -52 -34 -60Z',
        '#ffffffaa',
      ) +
        path('M-48 -34H48V-10Q48 0 38 0H-38Q-48 0 -48 -10Z', '#2f3f7a') +
        rect(-22, -78, 44, 18, BARK, 4),
    ),
    line('M224 84L264 26', PAPER, 5),
    leaf(236, 66, 2, 34, PAPER),
    oval(130, 168, 26, 7, '#2f3f7a'),
    circle(106, 158, 4, '#2f3f7a'),
    cat(66, 166, 0.94, {
      eyes: 'open',
      mouth: 'open',
      look: 2,
      left: [32, 104],
      right: [104, 124],
    }),
    circle(104, 124, 7, '#2f3f7a'),
  ),
  picnic: stage(
    'green',
    0,
    tree(280, 150, 1.6),
    path('M80 150H240L270 178H50Z', RED),
    line(
      'M110 150L90 178M150 150L144 178M190 150L200 178M66 164H256',
      PAPER,
      4,
    ),
    cat(90, 164, 0.82, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      shadow: false,
    }),
    cat(214, 164, 0.8, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      look: -2,
      shadow: false,
    }),
    at(
      154,
      162,
      path('M-24 -20H24L18 4H-18Z', WOOD) +
        curve('M-20 -20Q0 -52 20 -20', BARK, 4),
    ),
    circle(148, 138, 7, RED),
    circle(162, 138, 7, '#f0953f'),
    sun(40, 34, 14),
  ),
  sofa: stage(
    'rose',
    0,
    pane(272, 14, 60, 44, SKY),
    sofa(180, 168, 1.1),
    cat(180, 148, 0.86, { eyes: 'closed', mouth: 'smile', shadow: false }),
    lamp(40, 168, 1.4, GOLD),
  ),
  captain: stage(
    'sky',
    160,
    sea(140),
    cat(150, 172, 1.08, {
      mouth: 'smile',
      shirt: '#2b4a7a',
      sleeve: '#223c64',
      trousers: PAPER,
      left: [104, 124],
      right: [202, 96],
      hat:
        path('M12 24Q8 -10 50 -12Q92 -10 88 24Z', PAPER) +
        rect(12, 16, 76, 9, '#223c64', 2) +
        star(50, 4, 0.8, GOLD),
      front:
        circle(44, 86, 2.4, GOLD) +
        circle(56, 86, 2.4, GOLD) +
        circle(44, 98, 2.4, GOLD) +
        circle(56, 98, 2.4, GOLD),
    }),
    at(
      232,
      92,
      ring(0, 0, 34, BARK, 8) +
        line('M-46 0H46M0 -46V46M-32 -32L32 32M-32 32L32 -32', BARK, 5) +
        circle(0, 0, 8, GOLD),
    ),
    bird(50, 40, 0.7, PAPER, STONE),
  ),
  baseball: stage(
    'green',
    0,
    path('M-1000 150Q160 120 1320 150V400H-1000Z', '#c98a5b'),
    cat(100, 168, 1.02, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      left: [128, 100],
      right: [138, 94],
      shirt: PAPER,
      sleeve: RED,
      hat: cap(RED),
    }),
    line('M134 98L170 40', WOOD, 11),
    circle(230, 74, 13, PAPER),
    curve('M222 64Q230 74 224 84M238 64Q230 74 236 84', RED, 2.5),
    dash('M250 70H280M250 80H290', PAPER),
    path('M250 170L264 160L278 170L272 178H256Z', PAPER),
    sun(40, 34, 13),
  ),
  bathroom: stage(
    'blue',
    0,
    line(
      'M-60 40H400M-60 80H400M-60 120H400M-20 0V146M20 0V146M60 0V146M100 0V146M140 0V146M180 0V146M220 0V146M260 0V146M300 0V146M340 0V146',
      '#ffffff88',
      2,
    ),
    at(
      250,
      172,
      path('M-40 -44H20Q18 -10 -4 -6V0H-30V-10Q-42 -20 -40 -44Z', PAPER) +
        rect(14, -84, 24, 50, PAPER, 4) +
        rect(-44, -50, 62, 9, '#dfe6ea', 4),
    ),
    at(
      130,
      100,
      path('M-34 0H34Q30 24 0 24Q-30 24 -34 0Z', PAPER) +
        rect(-6, 22, 12, 50, PAPER) +
        curve('M0 0V-14Q0 -20 10 -18', STONE, 5),
    ),
    oval(130, 50, 24, 28, '#cfe9f2'),
    cat(50, 174, 0.8, { mouth: 'smile', look: 2 }),
    oval(170, 176, 40, 5, TEAL),
  ),
  salad: stage(
    'green',
    200,
    at(
      210,
      160,
      path('M-66 -50H66Q60 0 24 0H-24Q-60 0 -66 -50Z', PAPER) +
        each(
          [
            [-44, -54, 14],
            [-20, -62, 17],
            [8, -64, 17],
            [36, -56, 15],
          ],
          ([x, y, r], i) => circle(x, y, r, i % 2 ? '#6faa7c' : '#8fc08a'),
        ) +
        circle(-30, -58, 9, RED) +
        circle(22, -64, 9, RED) +
        circle(-2, -70, 8, '#c9e0a8') +
        circle(-2, -70, 5, '#e6f0cf') +
        circle(44, -58, 7, '#f0953f') +
        path('M-66 -50H66L64 -38H-64Z', '#e7e2d4'),
    ),
    cat(66, 168, 0.96, {
      mouth: 'grin',
      eyes: 'happy',
      look: 2,
      right: [142, 118],
    }),
  ),
  zoo: stage(
    'green',
    0,
    path('M60 170V60Q160 0 260 60V170H236V76Q160 34 84 76V170Z', BARK),
    rect(110, 26, 100, 26, GOLD, 6),
    star(130, 39, 0.8, PAPER),
    star(160, 39, 0.8, PAPER),
    star(190, 39, 0.8, PAPER),
    at(
      130,
      168,
      path('M-14 0V-22H-6L2 -66L14 -64L10 -22H18V0H12V-12H-8V0Z', '#f0bf5a') +
        path('M-2 -64Q0 -80 14 -78L28 -70Q26 -62 14 -62Z', '#f0bf5a') +
        circle(14, -72, 1.8, DARK),
    ),
    at(
      200,
      168,
      line('M-18 -14V0M16 -14V0', SLATE, 9) +
        oval(0, -24, 28, 16, SLATE) +
        circle(-26, -32, 12, SLATE) +
        path('M-34 -30Q-46 -20 -40 -4H-34Q-36 -18 -28 -24Z', SLATE) +
        circle(-28, -34, 1.8, DARK),
    ),
    cat(40, 174, 0.66, { mouth: 'open', look: 2 }),
    cat(286, 174, 0.6, { ...WHITE, mouth: 'open', look: -2 }),
  ),
  pizza: stage(
    'gold',
    200,
    at(
      212,
      92,
      circle(0, 0, 62, '#d9a05a') +
        circle(0, 0, 53, '#f5cf6b') +
        each(
          [
            [-24, -20],
            [18, -28],
            [28, 14],
            [-8, 26],
            [-34, 12],
            [2, -4],
          ],
          ([x, y]) => circle(x, y, 9, RED),
        ) +
        each(
          [
            [-6, -36],
            [36, -8],
            [14, 38],
            [-20, 4],
          ],
          ([x, y], i) => leaf(x, y, 0.4, i * 50),
        ) +
        line(
          'M0 0L-44 -44M0 0L44 -44M0 0V62M0 0H62M0 0H-62M0 0V-62',
          '#e0a93a',
          2.5,
        ),
    ),
    cat(64, 168, 0.96, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [142, 118],
    }),
  ),
  headache: stage(
    'rose',
    160,
    cat(150, 170, 1.1, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'sad',
      left: [116, 74],
      right: [184, 74],
      hat: bandage(50, 26, 0, 1),
    }),
    bolt(90, 46, 1, RED),
    bolt(210, 46, 1, RED),
    curve('M126 24q6 -10 12 0t12 0t12 0t12 0', RED, 4),
  ),
  costume: stage(
    'night',
    160,
    cat(110, 168, 1.04, {
      mouth: 'grin',
      shirt: '#f0953f',
      sleeve: '#d07a2c',
      hat:
        path('M20 24L50 -46L80 24Z', '#5a3f66') +
        oval(50, 24, 54, 8, '#5a3f66'),
    }),
    cat(220, 168, 1, {
      ...WHITE,
      mouth: 'smile',
      eyes: 'happy',
      shirt: '#f5cf6b',
      sleeve: '#f5cf6b',
      front: rect(32, 82, 36, 6, DARK) + rect(32, 94, 36, 6, DARK),
      hat:
        line('M34 10L26 -14M66 10L74 -14', DARK, 3) +
        circle(26, -16, 5, DARK) +
        circle(74, -16, 5, DARK),
    }),
    at(
      286,
      168,
      circle(0, -14, 18, '#f0793f') +
        tri(-10, -16, -2, -16, -6, -24, DARK) +
        tri(2, -16, 10, -16, 6, -24, DARK) +
        path('M-10 -8H10L4 -2H-4Z', DARK) +
        line('M0 -30V-38', SAGE, 4),
    ),
    stars([
      [40, 30],
      [160, 20],
      [280, 40],
    ]),
  ),
  firefighter: stage(
    'sand',
    160,
    cat(100, 168, 1.04, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [160, 112],
      left: [130, 128],
      shirt: '#ae4d3e',
      sleeve: '#8f3f33',
      trousers: DARK,
      hat: helmet(RED) + star(50, 8, 0.8, GOLD),
      front: rect(28, 94, 44, 6, GOLD),
    }),
    path('M156 106L182 98L184 110L160 120Z', GOLD),
    curve('M184 102Q220 80 246 104', '#8fc0da', 9),
    curve('M184 106Q214 96 240 120', '#8fc0da', 6),
    fire(264, 160, 1.2),
    curve('M160 118Q150 170 60 172H-60', RED, 7),
  ),
  sock: stage(
    'mint',
    200,
    at(
      200,
      100,
      path('M-26 -66H26V8L54 30Q60 58 30 60H-8Q-26 58 -26 38Z', CORAL) +
        rect(-30, -74, 60, 22, PAPER, 5) +
        line('M-26 -34H26M-26 -16H26', PAPER, 6) +
        path('M20 60Q50 60 55 34Q36 34 20 60Z', PAPER),
    ),
    cat(66, 168, 0.96, { mouth: 'smile', look: 2, right: [168, 96] }),
  ),
  cookie: stage(
    'sand',
    200,
    circle(212, 92, 52, '#c98a4b'),
    each(
      [
        [190, 70],
        [226, 62],
        [240, 96],
        [206, 104],
        [180, 104],
        [220, 126],
        [200, 86],
      ],
      ([x, y]) => circle(x, y, 6, '#5c3a22'),
    ),
    circle(262, 50, 15, '#e3d7c4'),
    circle(246, 40, 9, '#e3d7c4'),
    circle(268, 70, 9, '#e3d7c4'),
    milk(284, 170, 1),
    cat(66, 168, 0.96, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [158, 112],
    }),
    circle(150, 160, 2.4, '#c98a4b'),
    circle(140, 168, 3, '#c98a4b'),
  ),
  candy: stage(
    'rose',
    200,
    at(
      214,
      60,
      path('M-26 0L-54 -18V18ZM26 0L54 -18V18Z', '#d9786d') +
        circle(0, 0, 28, RED) +
        curve(
          'M-20 -16Q0 0 -18 18M0 -27Q16 0 0 27M18 -20Q30 0 18 20',
          PAPER,
          5,
        ),
      1,
      -16,
    ),
    at(
      170,
      120,
      line('M0 0V50', PAPER, 5) +
        circle(0, 0, 21, MAUVE) +
        curve('M0 0Q8 -8 10 2Q6 12 -4 10Q-14 2 -8 -8Q4 -18 14 -10', PAPER, 3.5),
    ),
    at(
      256,
      130,
      line('M0 0V40', PAPER, 5) + circle(0, 0, 17, TEAL) + star(0, 0, 1, PAPER),
    ),
    cat(66, 168, 0.96, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [32, 106],
      right: [104, 106],
    }),
  ),
  gardener: stage(
    'green',
    0,
    cat(110, 168, 1.04, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      hat: straw,
      shirt: '#48688c',
      sleeve: TEAL,
      trousers: '#48688c',
      right: [166, 104],
      left: [66, 124],
    }),
    at(
      180,
      100,
      line('M-8 6L22 -10M-8 -6L22 10', STONE, 6) +
        ring(-14, 8, 6, RED, 4) +
        ring(-14, -8, 6, RED, 4),
    ),
    at(250, 172, bush(0, 0, 2, SAGE)),
    flower(230, 120, 0, CORAL, 1.2),
    flower(262, 116, 0, RED, 1.2),
    flower(280, 140, 0, GOLD, 1.2),
    at(
      56,
      170,
      path('M-16 -26H16L11 0H-11Z', '#c0794f') + flower(0, -24, 20, CORAL, 1.3),
    ),
    sun(280, 32, 13),
  ),
  scarf: stage(
    'snow',
    160,
    cat(150, 168, 1.1, { eyes: 'happy', mouth: 'smile' }),
    rect(112, 100, 76, 17, RED, 8),
    path('M160 108H182L188 160H164Z', RED),
    line('M164 136H185M165 148H187', PAPER, 5),
    each(
      [
        [40, 40],
        [80, 90],
        [240, 30],
        [280, 80],
        [260, 130],
        [50, 130],
        [100, 20],
      ],
      ([x, y]) => circle(x, y, 3.6, PAPER),
    ),
  ),
  steak: stage(
    'rose',
    200,
    plate(212, 142, 170),
    at(
      208,
      118,
      path(
        'M-58 8Q-60 -26 -8 -28Q52 -30 58 0Q58 24 14 24Q-50 28 -58 8Z',
        '#8a4a35',
      ) +
        path(
          'M-46 6Q-46 -16 -6 -18Q40 -20 46 0Q44 14 12 14Q-40 16 -46 6Z',
          '#a55c43',
        ) +
        line('M-24 -12L-8 10M-2 -14L14 8M20 -14L34 4', '#6f3828', 4),
    ),
    circle(272, 130, 8, SAGE),
    circle(284, 124, 8, SAGE),
    steamUp(196, 66, PAPER),
    steamUp(222, 66, PAPER),
    cat(62, 170, 0.94, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [104, 112],
    }),
    at(
      106,
      100,
      line(
        'M0 14V-10M-6 -24V-14Q-6 -10 0 -10Q6 -10 6 -14V-24M0 -24V-12',
        SLATE,
        3,
      ),
    ),
  ),
  sticker: stage(
    'lilac',
    200,
    at(
      212,
      90,
      circle(0, 0, 54, PAPER) +
        circle(0, 0, 46, GOLD) +
        move(
          'translate(-34 -34) scale(.68)',
          head(FURS.navy, { eyes: 'happy', mouth: 'grin' }),
        ) +
        path('M54 6Q30 10 16 52Q46 46 54 6Z', '#dcd6e4'),
    ),
    star(140, 40, 1.2, RED),
    heart(288, 40, 1),
    cat(66, 170, 0.92, { mouth: 'smile', look: 2, right: [152, 118] }),
  ),
  barbecue: stage(
    'green',
    0,
    at(
      210,
      130,
      path('M-54 -10H54Q48 30 0 30Q-48 30 -54 -10Z', DARK) +
        line('M-24 26L-38 44M24 26L38 44M0 30V44', SLATE, 6) +
        rect(-60, -16, 120, 7, SLATE, 3),
    ),
    fish(180, 106, 0.8, CORAL),
    at(214, 108, rect(-14, -8, 28, 10, '#a55c43', 5)),
    at(246, 108, rect(-10, -8, 20, 10, RED, 5)),
    steamUp(190, 76, PAPER),
    steamUp(230, 76, PAPER),
    cat(90, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [150, 92],
      hat: chefHat,
      front: path('M34 88H66L70 114H30Z', RED),
    }),
    line('M148 94L172 78', SLATE, 5),
    sun(284, 34, 13),
  ),
  blanket: stage(
    'night',
    0,
    bed(150, 172, 1.9, RED),
    path('M96 118H238V160H96Z', RED),
    line(
      'M96 132H238M96 146H238M126 118V160M158 118V160M190 118V160M222 118V160',
      '#e07a6a',
      3,
    ),
    move(
      'translate(36 58) scale(.8)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    moon(270, 34, 14),
    stars([
      [40, 24],
      [130, 30],
      [220, 50],
    ]),
  ),
  elephant: stage(
    'green',
    0,
    at(
      190,
      168,
      line('M-52 -40V0M-24 -34V0M24 -34V0M50 -40V0', SLATE, 20) +
        oval(0, -72, 76, 44, SLATE) +
        circle(-76, -86, 36, SLATE) +
        path('M-100 -78Q-126 -50 -110 -8L-96 -12Q-106 -44 -84 -60Z', SLATE) +
        oval(-54, -88, 22, 28, '#98a0b3') +
        circle(-86, -94, 4, DARK) +
        path('M-92 -62Q-104 -52 -116 -58L-100 -70Z', PAPER) +
        curve('M74 -80Q88 -66 84 -44', SLATE, 5),
    ),
    mouse(40, 172, 0.7),
    sun(280, 32, 13),
    cat(290, 176, 0.5, { mouth: 'open', look: -2 }),
  ),
  whale: stage(
    'blue',
    0,
    wide(76, 1200, '#6fa6c4'),
    at(
      180,
      104,
      path(
        'M-110 4Q-104 -56 -20 -56Q60 -54 82 -10L112 -40L134 -34L122 4Q96 28 58 26H-64Q-104 22 -110 4Z',
        '#4f6690',
      ) +
        path('M-104 10Q-60 30 46 26H-64Q-94 24 -104 10Z', PAPER) +
        circle(-74, -14, 4, PAPER) +
        curve('M-40 -58Q-42 -80 -60 -82M-40 -58Q-38 -80 -20 -82', '#dcebf2', 6),
    ),
    wide(130, 1200, '#5b93b3'),
    line('M30 150q10 -8 20 0t20 0M200 156q10 -8 20 0t20 0', PAPER, 3),
    boat(290, 80, 0.5, RED),
    fish(80, 160, 0.7, CORAL),
  ),
  balloon: stage(
    'sky',
    0,
    balloon(200, 74, 2.6, RED),
    balloon(130, 60, 1.4, GOLD),
    balloon(274, 64, 1.4, TEAL),
    cat(70, 172, 0.92, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [112, 90],
    }),
  ),
  hamburger: stage(
    'gold',
    200,
    at(
      212,
      150,
      rect(-60, -16, 120, 20, '#d9985a', 9) +
        rect(-62, -30, 124, 14, '#6f4428', 6) +
        path('M-60 -38H60L30 -22L10 -36L-14 -24L-34 -36Z', '#f5cf6b') +
        rect(-60, -46, 120, 9, RED, 4) +
        path(
          'M-66 -46Q-54 -56 -42 -46T-18 -46T6 -46T30 -46T54 -46T66 -50V-54H-66Z',
          SAGE,
        ) +
        path('M-60 -54Q-58 -104 0 -104Q58 -104 60 -54Z', '#d9985a') +
        each(
          [
            [-26, -80],
            [-6, -90],
            [16, -84],
            [32, -72],
            [-12, -70],
          ],
          ([x, y], i) => at(x, y, oval(0, 0, 4, 2, CREAM), 1, i * 40),
        ),
    ),
    cat(64, 168, 0.96, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [30, 108],
      right: [100, 108],
    }),
  ),
  pillow: stage(
    'night',
    160,
    cat(110, 168, 1, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      right: [160, 116],
    }),
    at(
      206,
      96,
      path(
        'M-56 -36Q0 -24 56 -36Q66 0 56 36Q0 24 -56 36Q-66 0 -56 -36Z',
        PAPER,
      ) + curve('M-40 -20Q-20 -14 -8 -16M20 18Q34 18 42 20', '#dcd6e4', 4),
      1,
      -10,
    ),
    moon(270, 34, 13),
    stars([
      [40, 30],
      [90, 20],
      [290, 90],
    ]),
    leaf(150, 50, 0.8, 40, PAPER),
  ),
  popcorn: stage(
    'rose',
    200,
    at(
      210,
      168,
      path('M-44 -90H44L32 0H-32Z', PAPER) +
        path('M-30 -90H-14L-12 0H-22ZM14 -90H30L22 0H12Z', RED) +
        path('M-6 -90H6L4 0H-4Z', RED) +
        each(
          [
            [-36, -96],
            [-18, -104],
            [2, -100],
            [20, -106],
            [38, -96],
            [-8, -118],
            [12, -120],
            [-26, -114],
            [28, -116],
          ],
          ([x, y]) =>
            circle(x, y, 11, '#f7e6b0') + circle(x + 4, y - 3, 5, '#fff8dc'),
        ),
    ),
    circle(260, 40, 8, '#f7e6b0'),
    circle(154, 50, 8, '#f7e6b0'),
    cat(66, 168, 0.96, {
      eyes: 'happy',
      mouth: 'open',
      look: 2,
      right: [160, 104],
    }),
  ),
  helmet: stage(
    'blue',
    200,
    at(
      212,
      100,
      path(
        'M-66 30Q-70 -56 0 -58Q70 -56 66 10L20 14Q10 40 30 46H-40Q-62 46 -66 30Z',
        RED,
      ) +
        path('M10 -20H64Q70 -4 66 10L20 14Q8 0 10 -20Z', '#cfe3ec') +
        curve('M-44 -20Q-34 -42 -10 -44', '#e59a8f', 6),
    ),
    cat(66, 168, 0.96, {
      mouth: 'grin',
      look: 2,
      right: [146, 112],
      hat: helmet(TEAL),
    }),
  ),
  violin: stage(
    'rose',
    160,
    cat(130, 168, 1.06, {
      eyes: 'closed',
      mouth: 'smile',
      left: [112, 122],
      right: [210, 100],
    }),
    at(
      160,
      112,
      oval(-20, 0, 17, 15, '#b0653a') +
        oval(6, 0, 14, 12, '#b0653a') +
        rect(14, -3, 52, 6, DARK, 2) +
        circle(68, 0, 5, '#7a3f22') +
        line('M-30 0H50', PAPER, 1.4),
      1,
      -12,
    ),
    line('M128 78L196 140', BARK, 4),
    circle(194, 138, 7, NAVY),
    note(240, 50, RED, 1.3),
    note(70, 50, TEAL, 1.2),
    note(270, 90, GOLD, 1.2),
  ),
  necklace: stage(
    'rose',
    200,
    curve('M150 30Q150 130 212 130Q274 130 274 30', GOLD, 6),
    each(
      [
        [153, 56],
        [160, 84],
        [176, 110],
        [196, 126],
        [228, 126],
        [248, 110],
        [264, 84],
        [271, 56],
      ],
      ([x, y]) => circle(x, y, 7, PAPER),
    ),
    path('M198 134L212 126L226 134L212 160Z', '#7fc4d6'),
    cat(66, 168, 0.96, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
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
    star(280, 150, 0.8, GOLD),
  ),
  towel: stage(
    'mint',
    160,
    line('M190 40H300', SLATE, 6),
    path('M204 40H284V130H204Z', CORAL),
    line('M204 112H284M204 120H284', PAPER, 4),
    cat(100, 168, 1.02, {
      eyes: 'happy',
      mouth: 'smile',
      left: [58, 124],
      right: [142, 124],
      hat:
        path(
          'M4 40Q0 -10 50 -14Q100 -10 96 40Q80 18 50 18Q20 18 4 40Z',
          PAPER,
        ) + path('M50 -14Q78 -30 84 -4Q70 -10 50 -4Z', PAPER),
      shirt: PAPER,
      sleeve: NAVY,
      trousers: PAPER,
    }),
    drops([
      [48, 70, 0.8],
      [154, 70, 0.8],
    ]),
    circle(280, 160, 6, PAPER),
    circle(266, 166, 8, PAPER),
  ),
  carpenter: stage(
    'sand',
    0,
    table(210, 172, 180, 40),
    rect(140, 120, 130, 12, '#dcb98a', 2),
    cat(86, 168, 1.02, {
      mouth: 'flat',
      look: 2,
      right: [160, 100],
      left: [44, 124],
      hat: cap(GOLD),
      front: path('M34 84H66V114H34Z', BARK),
    }),
    at(
      180,
      112,
      path('M-20 -8L50 0V10L-20 10Z', STONE) +
        line(
          'M-18 11l5 5l5 -5l5 5l5 -5l5 5l5 -5l5 5l5 -5l5 5l5 -5l5 5l5 -5l5 5',
          STONE,
          2.5,
        ) +
        rect(-30, -12, 14, 26, BARK, 5),
    ),
    each(
      [
        [230, 140],
        [244, 148],
        [216, 146],
      ],
      ([x, y]) => circle(x, y, 3, '#dcb98a'),
    ),
    at(
      284,
      172,
      rect(-18, -70, 36, 6, WOOD) + line('M-14 -64V0M14 -64V0', WOOD, 6),
    ),
  ),
  glove: stage(
    'snow',
    200,
    at(
      210,
      166,
      path(
        'M-34 0V-44L-58 -74Q-60 -90 -44 -88L-30 -72V-116Q-30 -130 -18 -130Q-8 -130 -8 -118V-126Q-8 -138 4 -138Q16 -138 16 -126V-118Q18 -128 28 -126Q38 -124 38 -112V-44L34 0Z',
        RED,
      ) +
        rect(-40, -18, 80, 22, PAPER, 5) +
        line('M-8 -112V-80M16 -112V-80', '#ae4d3e', 4) +
        star(2, -56, 1.4, PAPER),
    ),
    cat(66, 168, 0.96, { eyes: 'happy', mouth: 'smile', look: 2 }),
    each(
      [
        [40, 30],
        [130, 40],
        [270, 30],
        [290, 90],
        [140, 100],
      ],
      ([x, y]) => circle(x, y, 3.6, PAPER),
    ),
  ),
  tomato: stage(
    'green',
    200,
    circle(212, 100, 52, RED),
    curve('M178 84Q184 66 200 62', '#e59a8f', 7),
    at(212, 52, star(0, 2, 2.2, '#5f9a6c') + line('M0 0V-14', '#5f9a6c', 6)),
    at(
      280,
      154,
      circle(0, 0, 18, '#d9675a') +
        circle(0, 0, 13, '#ef9a8c') +
        each([0, 90, 180, 270], (t) =>
          at(0, 0, oval(0, -7, 2, 3.4, '#f7e6b0'), 1, t),
        ),
    ),
    cat(66, 168, 0.96, { mouth: 'smile', look: 2, right: [156, 112] }),
  ),
  pharmacist: stage(
    'mint',
    0,
    each(
      [0, 1],
      (r) =>
        rect(150, 40 + r * 44, 220, 7, WOOD) +
        each(
          [0, 1, 2, 3, 4, 5],
          (i) =>
            rect(
              158 + i * 26,
              16 + r * 44,
              16,
              24,
              [RED, SKY, GOLD, SAGE][(i + r) % 4],
              3,
            ) + rect(160 + i * 26, 10 + r * 44, 12, 7, PAPER),
        ),
    ),
    cat(110, 160, 1.02, {
      ...DOCTOR,
      mouth: 'smile',
      look: 2,
      right: [170, 112],
      shadow: false,
    }),
    rect(-60, 136, 440, 50, PAPER),
    rect(-60, 130, 440, 10, TEAL),
    at(
      180,
      118,
      rect(-11, -14, 22, 26, '#c9803f', 4) +
        rect(-12, -20, 24, 8, PAPER, 2) +
        line('M0 -6V6M-6 0H6', PAPER, 3),
    ),
    at(
      50,
      46,
      rect(-20, -20, 40, 40, SAGE, 6) + line('M0 -12V12M-12 0H12', PAPER, 8),
    ),
  ),
  microscope: stage(
    'blue',
    200,
    at(
      216,
      168,
      rect(-46, -12, 92, 12, SLATE, 4) +
        curve('M30 -12Q56 -60 14 -96', SLATE, 11) +
        rect(-34, -44, 52, 8, DARK, 3) +
        at(
          -6,
          -84,
          rect(-11, -40, 22, 56, STONE, 4) +
            rect(-8, -56, 16, 18, DARK, 3) +
            rect(-7, 16, 14, 14, DARK, 2),
          1,
          -14,
        ) +
        circle(34, -50, 8, GOLD),
    ),
    cat(90, 168, 1, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      right: [168, 128],
      shirt: PAPER,
      sleeve: '#e6e2d8',
    }),
    at(
      140,
      40,
      circle(0, 0, 26, PAPER) + germ(-8, -4, 6, RED) + germ(9, 7, 5, TEAL),
    ),
  ),
  motorcycle: stage(
    'sand',
    0,
    wide(150, 60, '#a2a9b9'),
    at(
      170,
      146,
      ring(-70, 0, 28, DARK, 11) +
        ring(74, 0, 28, DARK, 11) +
        circle(-70, 0, 8, STONE) +
        circle(74, 0, 8, STONE) +
        path('M-78 -34L-40 -48H4L20 -64L50 -60L44 -34L10 -2H-34Z', RED) +
        line('M74 0L48 -66H32', SLATE, 7) +
        rect(-66, -56, 66, 12, DARK, 6) +
        circle(58, -52, 9, '#f5cf6b') +
        rect(-40, -10, 44, 18, SLATE, 4) +
        rect(-94, -4, 60, 8, STONE, 4),
    ),
    dash('M10 70H60M0 96H44', PAPER),
    sun(280, 30, 12),
  ),
  basket: stage(
    'green',
    200,
    at(
      210,
      164,
      path('M-62 -50H62L48 0H-48Z', WOOD) +
        line(
          'M-58 -34H58M-54 -18H54M-36 -50L-28 0M-12 -50L-9 0M12 -50L9 0M36 -50L28 0',
          BARK,
          3,
        ) +
        curve('M-54 -50Q0 -146 54 -50', BARK, 7) +
        circle(-30, -58, 13, RED) +
        circle(-4, -62, 14, '#8fb84a') +
        circle(24, -60, 13, '#f0953f') +
        rect(-66, -54, 132, 10, BARK, 4),
    ),
    cat(72, 168, 0.98, { mouth: 'smile', look: 2, right: [158, 108] }),
  ),
  comb: stage(
    'lilac',
    200,
    at(
      208,
      86,
      rect(-70, -24, 140, 22, TEAL, 8) +
        line(
          Array.from({ length: 13 }, (_, i) => `M${-62 + i * 10.3} -6V34`).join(
            '',
          ),
          TEAL,
          5,
        ),
      1,
      -8,
    ),
    cat(70, 168, 0.98, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [140, 104],
    }),
    star(280, 140, 0.8, GOLD),
  ),
  drum: stage(
    'gold',
    160,
    at(
      200,
      164,
      rect(-52, -64, 104, 64, RED) +
        oval(0, 0, 52, 14, '#ae4d3e') +
        rect(-52, -64, 104, 62, RED) +
        line('M-50 -56L-26 -4L0 -52L26 -4L50 -56', PAPER, 3.5) +
        oval(0, -64, 54, 15, PAPER) +
        `<ellipse cx="0" cy="-64" rx="54" ry="15" fill="none" stroke="${GOLD}" stroke-width="5"/>`,
    ),
    cat(90, 168, 1, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      left: [120, 84],
      right: [142, 72],
    }),
    line('M118 82L176 98M142 70L212 92', BARK, 5),
    dash('M190 76l-4 -12M214 74V60M238 78l6 -10', RED),
    note(270, 50, TEAL, 1.2),
  ),
  backpack: stage(
    'green',
    200,
    at(
      212,
      166,
      rect(-46, -104, 92, 104, RED, 22) +
        curve('M-14 -102Q0 -126 14 -102', '#ae4d3e', 6) +
        rect(-34, -46, 68, 36, '#ae4d3e', 8) +
        line('M-24 -36H24', GOLD, 3) +
        path(
          'M-46 -70Q0 -50 46 -70V-80Q46 -104 24 -104H-24Q-46 -104 -46 -80Z',
          '#d9786d',
        ) +
        rect(-7, -68, 14, 14, GOLD, 3),
    ),
    cat(72, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [162, 100],
      hat: cap(TEAL),
    }),
    pine(290, 150, 0.8),
  ),
}
