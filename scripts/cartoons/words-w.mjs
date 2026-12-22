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
  BROWN,
  GREY,
  coin,
  stack,
  text,
  cloud,
  heart,
  star,
  clock,
  tri,
  at,
  drops,
  fish,
  yarn,
  cross,
  arrow,
  thought,
  table,
  box,
  house,
  tree,
  flower,
  trophy,
  rays,
  sun,
  rain,
  mouse,
  helmet,
  glasses,
  policeHat,
  topHat,
  POLICE,
  SUIT,
  stage,
  dash,
  stars,
  bed,
  boat,
  candle,
  lamp,
  book,
  letter,
  page,
  key,
  lock,
  hammer,
  butterfly,
  mug,
  steamUp,
  bottle,
  milk,
  hill,
  leaf,
  balloon,
  shieldUp,
  bill,
  bolt,
  thermometer,
  cap,
  DOCTOR,
} from './art.mjs'
import {
  ring,
  curve,
  note,
  pine,
  pig,
  plane,
  umbrellaUp,
  straw,
  flask,
} from './extra.mjs'

const mountain = (x, y, w, h, c) => hill(x, y, w, h, c, PAPER)
export const WORDS_W = {
  library: stage(
    'sand',
    0,
    each(
      [20, 116, 212],
      (x, k) =>
        rect(x, 20, 90, 140, WOOD, 3) +
        each(
          [0, 1, 2],
          (r) =>
            rect(x + 6, 27 + r * 44, 78, 36, '#7a5230') +
            each([0, 1, 2, 3, 4, 5, 6], (i) =>
              rect(
                x + 9 + i * 10,
                35 + r * 44 + ((i * 3 + r) % 3) * 3,
                8,
                28 - ((i * 3 + r) % 3) * 3,
                [RED, TEAL, GOLD, MAUVE, SKY, SAGE, CORAL][(i + r + k) % 7],
                1,
              ),
            ),
        ),
    ),
    cat(160, 174, 0.84, {
      mouth: 'flat',
      look: 2,
      left: [130, 132],
      right: [156, 128],
      hat: glasses(),
    }),
    book(162, 146, 0.8, RED),
  ),
  lightning: stage(
    'storm',
    0,
    cloud(170, 36, '#3f4862', 2.4),
    bolt(170, 104, 3, '#f5cf6b'),
    tree(250, 168, 1.2),
    house(60, 166, 0.9, CREAM, '#5a6278'),
    rain([
      [40, 80],
      [90, 90],
      [280, 80],
      [300, 40],
    ]),
    cat(120, 176, 0.5, { brows: 'sad', mouth: 'open', look: 2 }),
  ),
  lip: stage(
    'rose',
    160,
    at(
      190,
      86,
      path(
        'M-76 0Q-40 -44 -18 -40Q-6 -38 0 -30Q6 -38 18 -40Q40 -44 76 0Q40 -8 0 -4Q-40 -8 -76 0Z',
        RED,
      ) +
        path('M-76 0Q-40 8 0 6Q40 8 76 0Q50 48 0 48Q-50 48 -76 0Z', '#d9675a') +
        curve('M-30 30Q-10 38 12 34', '#f0b0a4', 6),
    ),
    cat(56, 172, 0.8, { mouth: 'smile', look: 2 }),
    star(286, 40, 0.8, GOLD),
  ),
  liquid: stage(
    'mint',
    160,
    at(
      150,
      64,
      path('M-16 -46H16V-22L28 -4V44H-28V-4L-16 -22Z', '#ffffffaa') +
        path('M-28 0H28V44H-28Z', '#8fc0da'),
      1,
      108,
    ),
    curve('M206 82Q222 96 222 130', '#8fc0da', 12),
    path('M186 116H258L250 168H194Z', '#ffffffaa'),
    path('M190 138H254L250 168H194Z', '#8fc0da'),
    drops([
      [270, 110, 0.8],
      [178, 120, 0.7],
    ]),
    cat(68, 168, 0.96, { mouth: 'open', look: 2, right: [116, 84] }),
  ),
  listen: stage(
    'lilac',
    160,
    cat(130, 168, 1.1, { eyes: 'closed', mouth: 'smile', right: [176, 58] }),
    curve('M82 92Q74 24 130 22Q186 24 178 92', DARK, 7),
    rect(72, 76, 18, 34, RED, 8),
    rect(170, 76, 18, 34, RED, 8),
    note(220, 50, RED, 1.4),
    note(256, 80, TEAL, 1.2),
    note(236, 116, GOLD, 1.1),
    curve('M200 76q8 16 0 32', RED, 4),
  ),
  lock: stage(
    'grey',
    200,
    lock(212, 110, 2.8),
    cat(74, 168, 0.98, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      right: [168, 116],
    }),
    key(280, 160, 0.8, 0),
  ),
  lonely: stage(
    'blue',
    0,
    line('M70 150H150', WOOD, 8),
    cat(110, 160, 0.86, {
      brows: 'sad',
      mouth: 'sad',
      left: [96, 130],
      right: [124, 130],
    }),
    cat(236, 166, 0.5, { ...WHITE, eyes: 'happy', mouth: 'grin' }),
    cat(270, 168, 0.5, { ...GINGER, eyes: 'happy', mouth: 'grin' }),
    cat(302, 166, 0.5, { ...GREY, eyes: 'happy', mouth: 'grin' }),
    leaf(40, 172, 0.7, 60, '#c98a4b'),
    leaf(170, 174, 0.6, -40, '#c98a4b'),
    cloud(110, 26, '#aeb9cc', 1),
  ),
  love: stage(
    'rose',
    160,
    cat(110, 168, 1, {
      eyes: 'happy',
      mouth: 'smile',
      left: [92, 124],
      right: [148, 104],
    }),
    cat(212, 168, 1, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      left: [174, 104],
      right: [230, 124],
    }),
    heart(161, 92, 2, RED),
    heart(70, 34, 0.9),
    heart(252, 34, 0.9),
    heart(161, 30, 0.7),
  ),
  lucky: stage(
    'green',
    160,
    at(
      214,
      80,
      each([0, 90, 180, 270], (t) =>
        at(
          0,
          0,
          path(
            'M0 0Q-34 -14 -26 -38Q-14 -52 0 -36Q14 -52 26 -38Q34 -14 0 0Z',
            '#5f9a6c',
          ) + line('M0 -4V-28', '#8fbf95', 2.5),
          1,
          t + 0,
        ),
      ) + curve('M4 4Q20 50 10 84', '#5f9a6c', 6),
    ),
    cat(78, 168, 1, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [204, 144],
    }),
    star(150, 36, 0.8, GOLD),
    star(286, 40, 0.8, GOLD),
    star(284, 130, 0.6, GOLD),
  ),
  lunch: stage(
    'mint',
    160,
    cat(160, 150, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      left: [124, 116],
      right: [204, 104],
      shadow: false,
    }),
    rect(30, 138, 260, 50, WOOD, 5),
    at(
      160,
      136,
      path('M-48 0L-40 -8H40L48 0Z', '#c98a4b') +
        rect(-46, -14, 92, 7, SAGE, 3) +
        rect(-44, -19, 88, 6, '#f0bf5a', 2) +
        rect(-44, -25, 88, 7, RED, 2) +
        path('M-46 -26Q-44 -44 0 -44Q44 -44 46 -26Z', '#c98a4b'),
    ),
    at(
      250,
      138,
      path('M-13 -36H13L10 0H-10Z', '#f0a93a') + line('M2 -36L8 -52', RED, 3),
    ),
    at(66, 138, circle(0, -14, 14, RED) + leaf(0, -28, 0.4, 40)),
    clock(280, 40, 24),
  ),
  machine: stage(
    'grey',
    0,
    rect(60, 60, 200, 100, SLATE, 8),
    rect(80, 30, 40, 34, '#5a6278'),
    path('M70 14H130L118 34H82Z', '#5a6278'),
    rect(130, 76, 60, 40, '#2f3e5c', 4),
    line('M138 100L150 88L160 104L172 84L182 96', '#8fd6b0', 3.5),
    circle(214, 84, 8, RED),
    circle(238, 84, 8, GOLD),
    at(
      98,
      110,
      rays(0, 0, 14, GOLD, 8, 7, 5) +
        circle(0, 0, 16, GOLD) +
        circle(0, 0, 6, SLATE),
    ),
    at(
      226,
      126,
      rays(0, 0, 9, TEAL, 8, 5, 4) +
        circle(0, 0, 11, TEAL) +
        circle(0, 0, 4, SLATE),
    ),
    rect(-60, 150, 460, 14, DARK, 4),
    box(290, 150, 28, 22),
    cat(30, 176, 0.74, { mouth: 'grin', look: 2, right: [62, 110] }),
    box(100, 14, 24, 18),
  ),
  magazine: stage(
    'rose',
    200,
    at(
      214,
      92,
      rect(-50, -66, 100, 134, CORAL, 4) +
        rect(-42, -58, 84, 18, PAPER, 2) +
        move(
          'translate(-34 -32) scale(.68)',
          head(FURS.white, { eyes: 'happy', mouth: 'smile' }),
        ) +
        text(-40, 44, [50, 34], 11, PAPER, 5) +
        star(34, 42, 1, GOLD),
      1,
      8,
    ),
    cat(76, 168, 0.98, {
      eyes: 'open',
      mouth: 'smile',
      look: 2,
      right: [158, 112],
    }),
  ),
  magic: stage(
    'night',
    160,
    cat(130, 168, 1.04, {
      ...SUIT,
      eyes: 'happy',
      mouth: 'grin',
      right: [186, 74],
      left: [84, 122],
      hat: topHat,
    }),
    line('M184 78L208 50', DARK, 6),
    line('M203 56L208 50', PAPER, 6),
    rays(216, 40, 8, '#f5cf6b', 8, 4, 12),
    at(
      256,
      150,
      path('M-26 -30H26L20 14H-20Z', DARK) +
        oval(0, -30, 36, 7, DARK) +
        oval(-8, -56, 5, 18, PAPER) +
        oval(8, -56, 5, 18, PAPER) +
        circle(0, -34, 13, PAPER) +
        circle(-5, -36, 2, DARK) +
        circle(5, -36, 2, DARK) +
        path('M-26 -30H26L25 -18H-25Z', RED),
    ),
    stars([
      [40, 30],
      [70, 60],
      [290, 40],
    ]),
  ),
  mail: stage(
    'sky',
    160,
    at(
      224,
      166,
      rect(-6, -60, 12, 60, WOOD) +
        path('M-40 -60V-92Q-40 -114 -18 -114H30Q50 -114 50 -92V-60Z', RED) +
        path('M-40 -60V-92Q-40 -114 -18 -114Q4 -114 4 -92V-60Z', '#ae4d3e') +
        line('M34 -96V-132H50', GOLD, 5),
    ),
    letter(186, 90, 1.1, -10),
    cat(90, 168, 1, {
      mouth: 'smile',
      look: 2,
      right: [160, 98],
      left: [52, 122],
      shirt: '#48688c',
      sleeve: '#3a5575',
      hat: cap('#48688c'),
    }),
    letter(44, 128, 0.8, 10),
  ),
  marry: stage(
    'rose',
    160,
    cat(114, 168, 1.02, {
      ...SUIT,
      eyes: 'happy',
      mouth: 'smile',
      right: [160, 126],
      hat: topHat,
    }),
    cat(210, 168, 1, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      shirt: PAPER,
      sleeve: '#e6e2d8',
      trousers: PAPER,
      left: [164, 126],
      hat:
        path(
          'M12 50Q6 0 50 -4Q94 0 88 50Q104 90 100 130Q88 130 84 60Q76 20 50 14Q24 20 16 60Q12 60 12 50Z',
          '#ffffffcc',
        ) +
        flower(30, 10, 0, CORAL, 0.8) +
        flower(50, 4, 0, RED, 0.9) +
        flower(70, 10, 0, CORAL, 0.8),
    }),
    flower(162, 124, 0, RED, 1.4),
    curve('M20 170V60Q20 10 70 10H250Q300 10 300 60V170', SAGE, 9),
    each(
      [
        [20, 120],
        [22, 60],
        [50, 16],
        [110, 10],
        [160, 10],
        [210, 10],
        [270, 16],
        [298, 60],
        [300, 120],
      ],
      ([x, y], i) => flower(x, y, 0, i % 2 ? CORAL : PAPER, 1.4),
    ),
    heart(162, 56, 1.2, RED),
  ),
  meat: stage(
    'rose',
    200,
    at(
      212,
      96,
      path(
        'M-60 6Q-62 -44 -8 -50Q56 -54 66 -8Q70 36 26 44Q-52 52 -60 6Z',
        '#ae4d3e',
      ) +
        path(
          'M-48 4Q-50 -34 -6 -39Q46 -42 54 -7Q57 26 22 33Q-42 40 -48 4Z',
          '#d9675a',
        ) +
        ring(-14, -8, 9, PAPER, 6) +
        curve('M16 -24Q34 -12 30 8M-24 20Q0 26 14 14', '#f0b0a4', 5),
    ),
    cat(72, 168, 0.98, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [38, 106],
      right: [112, 106],
    }),
    drops([[96, 112, 0.7]]),
  ),
  medicine: stage(
    'mint',
    160,
    at(
      216,
      168,
      rect(-30, -84, 60, 84, '#c9803f', 9) +
        rect(-34, -100, 68, 20, PAPER, 5) +
        rect(-30, -62, 60, 38, PAPER) +
        line('M0 -56V-30M-13 -43H13', RED, 7),
    ),
    each(
      [
        [160, 160, 20],
        [276, 164, -20],
        [146, 172, 0],
      ],
      ([x, y, t]) =>
        at(
          x,
          y,
          rect(-13, -6, 26, 12, PAPER, 6) +
            path('M0 -6H7A6 6 0 0 1 7 6H0Z', RED),
          1,
          t,
        ),
    ),
    cat(76, 168, 0.98, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      right: [130, 108],
      front: path('M20 74Q50 90 80 74V86Q50 102 20 86Z', RED),
    }),
    at(
      134,
      104,
      oval(0, 0, 9, 5, STONE) +
        line('M8 1L26 6', STONE, 4) +
        oval(0, -1, 6, 3, RED),
    ),
    thermometer(40, 40, 0.8),
  ),
  mess: stage(
    'rose',
    0,
    cat(170, 168, 0.96, {
      eyes: 'open',
      mouth: 'smirk',
      left: [128, 130],
      right: [212, 130],
    }),
    path('M210 170L226 120L262 126L250 172Z', WOOD),
    at(60, 150, lamp(0, 0, 0.9, TEAL), 1, 74),
    each(
      [
        [110, 174, RED],
        [270, 176, GOLD],
      ],
      ([x, y, c]) => yarn(x, y - 8, 12, c),
    ),
    curve('M110 170Q150 130 180 160T270 168', RED, 3),
    page(40, 60, 24, 30, 30),
    page(280, 80, 24, 30, -40),
    page(120, 40, 20, 26, 70),
    at(
      96,
      112,
      path('M-18 0L-24 12L-16 16V38H16V16L24 12L18 0Z', CORAL),
      0.9,
      60,
    ),
    book(230, 60, 0.8, TEAL),
    at(200, 176, path('M0 0L-8 -16L4 -10L10 -20L14 0Z', SKY)),
    oval(140, 176, 22, 4, '#8a5636'),
    fish(300, 160, 0.7, STONE, 40),
  ),
  milk: stage(
    'sky',
    160,
    milk(222, 168, 2.8),
    cat(90, 168, 1.02, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      left: [106, 130],
      right: [120, 128],
      hat: path(
        'M34 70Q42 64 50 69Q58 64 66 70Q60 78 50 75Q40 78 34 70Z',
        PAPER,
      ),
    }),
    at(
      114,
      128,
      path('M-12 -18H12L9 14H-9Z', '#ffffffcc') +
        path('M-11 -8H11L9 14H-9Z', PAPER),
    ),
  ),
  mirror: stage(
    'lilac',
    0,
    at(
      226,
      88,
      oval(0, 0, 50, 70, GOLD) +
        oval(0, 0, 42, 62, '#cfe3ec') +
        move(
          'translate(-34 -30) scale(.68)',
          head(FURS.navy, { mouth: 'smile', look: -2 }),
        ) +
        line('M-26 -34L-14 -48', PAPER, 5),
    ),
    rect(218, 156, 16, 14, GOLD),
    cat(96, 170, 1, {
      mouth: 'smile',
      look: 2,
      right: [142, 100],
      left: [58, 124],
    }),
  ),
  money: stage(
    'gold',
    200,
    bill(180, 60, 1.2),
    bill(240, 44, 1.1),
    bill(250, 90, 1.2),
    stack(180, 170, 5),
    stack(214, 170, 8),
    stack(248, 170, 4),
    coin(282, 160, 12),
    cat(76, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      left: [38, 100],
      right: [116, 100],
    }),
  ),
  moon: stage(
    'night',
    0,
    circle(196, 74, 56, '#f5e6a8'),
    circle(176, 58, 11, '#e6d28a'),
    circle(214, 90, 15, '#e6d28a'),
    circle(216, 50, 7, '#e6d28a'),
    circle(180, 96, 6, '#e6d28a'),
    stars([
      [40, 30],
      [90, 60],
      [280, 30],
      [296, 110],
      [110, 24],
      [30, 100],
    ]),
    cat(70, 172, 0.86, { eyes: 'open', mouth: 'smile', look: 2 }),
    path('M-1000 176Q100 150 200 170T1320 160V400H-1000Z', '#5f6d9f'),
  ),
  mountain: stage(
    'sky',
    0,
    mountain(200, 150, 300, 146, '#7f8ba3'),
    mountain(70, 150, 200, 90, '#9aa6ba'),
    wide(146, 1200, SAGE),
    pine(30, 158, 0.8),
    pine(280, 160, 0.9),
    pine(250, 170, 0.8),
    cat(120, 174, 0.6, { mouth: 'open', look: 2 }),
    cloud(270, 50, PAPER, 0.8),
    sun(40, 30, 13),
  ),
  mouse: stage(
    'gold',
    200,
    mouse(200, 160, 3.4),
    at(
      270,
      170,
      path('M-20 0V-14L16 -26Q22 -18 20 0Z', '#f0bf5a') +
        circle(-4, -7, 3, '#d9a441'),
    ),
    cat(56, 172, 0.8, { eyes: 'sly', mouth: 'smirk', look: 2 }),
  ),
  mouth: stage(
    'rose',
    160,
    cat(110, 172, 1.2, { eyes: 'closed', mouth: 'flat' }),
    oval(110, 112, 22, 19, '#7a2f2f'),
    path('M94 124Q110 108 126 124Q118 132 110 132Q102 132 94 124Z', CORAL),
    tri(96, 98, 104, 98, 100, 108, PAPER),
    tri(116, 98, 124, 98, 120, 108, PAPER),
    arrow(220, 112, 146, 112, RED, 8),
    at(
      262,
      112,
      line('M-20 0H14', TEAL, 6) +
        rect(14, -8, 22, 10, TEAL, 3) +
        rect(16, -16, 18, 9, PAPER, 2),
    ),
  ),
  movie: stage(
    'night',
    0,
    rect(60, 14, 200, 96, PAPER, 3),
    rect(66, 20, 188, 84, '#8fc0da'),
    at(160, 104, path('M-94 0Q-40 -30 0 -10T94 -14V0Z', SAGE)),
    move(
      'translate(98 40) scale(.52)',
      head(FURS.white, { eyes: 'closed', mouth: 'smile' }),
    ),
    move(
      'translate(160 40) scale(.52)',
      head(FURS.ginger, { eyes: 'closed', mouth: 'smile' }),
    ),
    heart(156, 36, 0.8, RED),
    path('M160 170L60 110H260Z', '#ffffff18'),
    each(
      [
        [90, {}],
        [160, GREY],
        [230, BROWN],
      ],
      ([x]) => rect(x - 28, 138, 56, 60, RED, 10),
    ),
    each(
      [
        [90, NAVY],
        [160, '#8d94a8'],
        [230, '#7a5a48'],
      ],
      ([x, c]) =>
        circle(x, 134, 20, c) +
        tri(x - 19, 128, x - 4, 116, x - 17, 104, c) +
        tri(x + 19, 128, x + 4, 116, x + 17, 104, c),
    ),
    at(
      126,
      158,
      path('M-12 -16H12L8 14H-8Z', PAPER) +
        line('M-5 -15L-3 14M5 -15L3 14', RED, 3) +
        each(
          [
            [-8, -18],
            [0, -22],
            [8, -18],
          ],
          ([x, y]) => circle(x, y, 5.5, '#f5e0a8'),
        ),
    ),
  ),
  music: stage(
    'lilac',
    160,
    line('M40 50H290M40 66H290M40 82H290M40 98H290M40 114H290', '#b9add0', 3),
    note(120, 88, RED, 2),
    note(168, 66, TEAL, 2),
    note(214, 92, GOLD, 2),
    note(258, 62, NAVY, 2),
    cat(66, 172, 0.86, {
      eyes: 'closed',
      mouth: 'open',
      left: [30, 96],
      right: [102, 96],
    }),
  ),
  nail: stage(
    'sand',
    160,
    rect(120, 124, 170, 44, WOOD, 4),
    at(
      206,
      124,
      rect(-7, -84, 14, 84, SLATE) +
        rect(-20, -94, 40, 12, SLATE, 4) +
        line('M-3 -76V-12', '#a9b0c2', 3),
    ),
    cat(66, 168, 0.96, { mouth: 'open', look: 2, right: [120, 104] }),
    hammer(266, 60, 1.1, 40),
  ),
  neck: stage(
    'sky',
    0,
    at(
      210,
      176,
      path('M-30 0V-44H-14L0 -120L24 -116L18 -44H40V0Z', '#f0bf5a') +
        path('M-6 -118Q-4 -150 24 -150L46 -136Q48 -122 26 -116Z', '#f0bf5a') +
        line('M8 -150V-162M18 -150V-162', BARK, 4) +
        circle(20, -138, 2.6, DARK) +
        each(
          [
            [4, -100, 6],
            [14, -84, 6],
            [0, -66, 6],
            [12, -54, 5],
            [-14, -30, 7],
            [14, -26, 8],
            [28, -12, 6],
          ],
          ([x, y, r]) => circle(x, y, r, '#c9803f'),
        ),
    ),
    arrow(276, 100, 236, 90, RED, 7),
    cat(80, 170, 0.86, { mouth: 'open', look: 2 }),
    tree(300, 170, 0.8),
  ),
  newspaper: stage(
    'sand',
    160,
    cat(110, 168, 1.06, {
      mouth: 'open',
      look: 2,
      left: [90, 128],
      right: [156, 108],
      hat: glasses(),
    }),
    at(
      210,
      96,
      rect(-56, -58, 112, 118, PAPER, 2) +
        rect(-46, -48, 92, 14, DARK, 1) +
        rect(-46, -26, 42, 34, '#a9b0c2') +
        text(4, -24, [42, 36, 42, 30], 9, '#a9b0c2', 4) +
        text(-46, 18, [92, 84, 92, 60], 9, '#a9b0c2', 4),
      1,
      5,
    ),
  ),
  nose: stage(
    'gold',
    160,
    cat(150, 176, 1.3, { eyes: 'closed', mouth: 'smile' }),
    at(150, 84, path('M-11 -5Q0 -10 11 -5Q10 5 0 10Q-10 5 -11 -5Z', CORAL)),
    arrow(262, 77, 176, 77, RED, 8),
    flower(60, 150, 20, CORAL, 1.8),
  ),
  nurse: stage(
    'mint',
    160,
    bed(216, 172, 1.3, SKY),
    move(
      'translate(140 92) scale(.56)',
      head(FURS.ginger, { eyes: 'closed', brows: 'sad', mouth: 'flat' }),
    ),
    cat(80, 168, 1, {
      ...DOCTOR,
      fur: 'white',
      mouth: 'smile',
      look: 2,
      right: [150, 96],
    }),
    heart(240, 50, 1, RED),
  ),
  ocean: stage(
    'sky',
    0,
    wide(70, 1200, '#6fa6c4'),
    wide(100, 1200, '#5b93b3'),
    wide(134, 1200, '#4a7f9f'),
    at(
      210,
      92,
      path(
        'M-70 0Q-66 -40 -10 -40Q46 -38 58 -4L78 -24L92 -20L84 8Q66 22 40 20H-40Q-66 18 -70 0Z',
        '#5a6b8f',
      ) +
        path('M-66 6Q-40 18 30 20H-40Q-60 18 -66 6Z', PAPER) +
        circle(-46, -8, 3, PAPER) +
        curve('M-24 -44Q-26 -58 -38 -60M-24 -44Q-22 -58 -10 -60', '#dcebf2', 4),
    ),
    boat(60, 80, 0.7, RED),
    fish(60, 130, 0.9, CORAL),
    fish(100, 152, 0.7, GOLD),
    fish(250, 156, 0.9, CORAL, 180),
    line(
      'M130 120q10 -8 20 0t20 0M20 104q10 -8 20 0t20 0M270 110q10 -8 20 0t20 0',
      '#cfe3ec',
      3,
    ),
  ),
  oil: stage(
    'gold',
    0,
    wide(144, 60, '#c79a55'),
    at(
      200,
      146,
      line(
        'M-34 0L0 -112L34 0M-26 -28H26M-18 -56H18M-9 -84H9M-26 -28L18 -56M26 -28L-18 -56',
        SLATE,
        5,
      ),
    ),
    path(
      'M192 36Q170 -10 150 14Q160 10 176 40Q160 30 146 40Q170 36 194 54H206Q232 36 254 42Q240 28 224 40Q240 10 252 14Q230 -10 208 36Q206 -20 200 -20Q194 -20 192 36Z',
      DARK,
    ),
    drops(
      [
        [140, 60],
        [262, 60],
        [130, 90, 0.8],
        [274, 88, 0.8],
      ],
      DARK,
    ),
    at(
      70,
      166,
      rect(-20, -48, 40, 48, RED, 4) +
        line('M-20 -32H20M-20 -16H20', '#ae4d3e', 3) +
        drops([[0, -22, 0.8]], DARK),
    ),
    cat(276, 174, 0.62, { mouth: 'grin', look: -2, hat: helmet(GOLD) }),
  ),
  paint: stage(
    'lilac',
    160,
    rect(170, 20, 110, 110, PAPER, 2),
    line('M190 130L176 172M260 130L274 172', WOOD, 6),
    at(
      225,
      76,
      hill(0, 44, 96, 36, SAGE) +
        circle(26, -26, 12, '#f0bf5a') +
        house(-18, 40, 0.5),
    ),
    cat(90, 168, 1, {
      mouth: 'smile',
      look: 2,
      right: [170, 84],
      left: [54, 124],
      hat: path('M10 24Q10 -8 54 -10Q98 -6 88 20Q50 10 10 24Z', RED),
    }),
    line('M166 88L188 74', BARK, 4),
    circle(190, 73, 5, '#f0bf5a'),
    at(
      48,
      126,
      oval(0, 0, 24, 15, WOOD) +
        circle(-12, -4, 4, RED) +
        circle(-2, -8, 4, GOLD) +
        circle(10, -5, 4, TEAL),
    ),
  ),
  party: stage(
    'lilac',
    0,
    curve('M-60 10Q50 50 160 14T400 16', BARK, 2.5),
    each(
      [
        [-20, 20, RED],
        [20, 27, GOLD],
        [60, 28, TEAL],
        [100, 24, CORAL],
        [140, 17, GOLD],
        [190, 14, RED],
        [230, 18, TEAL],
        [270, 20, GOLD],
        [310, 18, CORAL],
      ],
      ([x, y, c]) => tri(x - 9, y, x + 9, y, x, y + 22, c),
    ),
    each(
      [
        [60, WHITE, RED],
        [260, GINGER, TEAL],
        [160, {}, GOLD],
      ],
      ([x, l, c]) =>
        cat(x, 172, 0.86, {
          ...l,
          eyes: 'happy',
          mouth: 'grin',
          left: [x - 40, 84],
          right: [x + 40, 84],
          hat: path('M32 16L50 -30L68 16Z', c) + circle(50, -31, 5, PAPER),
        }),
    ),
    balloon(112, 80, 0.9, CORAL),
    balloon(212, 78, 0.9, MAUVE),
    each(
      [
        [40, 60, RED],
        [140, 56, TEAL],
        [180, 50, CORAL],
        [290, 60, GOLD],
      ],
      ([x, y, c], i) => at(x, y, rect(-5, -3, 10, 6, c, 1), 1, i * 40),
    ),
  ),
  photograph: stage(
    'sand',
    160,
    at(
      206,
      92,
      rect(-60, -64, 120, 132, PAPER, 3) +
        rect(-50, -54, 100, 92, SKY) +
        hill(0, 38, 100, 30, SAGE) +
        move(
          'translate(-42 -28) scale(.5)',
          head(FURS.navy, { eyes: 'happy', mouth: 'grin' }),
        ) +
        move(
          'translate(-4 -28) scale(.5)',
          head(FURS.white, { eyes: 'happy', mouth: 'grin' }),
        ),
      1,
      6,
    ),
    cat(76, 168, 0.98, { mouth: 'smile', look: 2, right: [144, 116] }),
    at(
      280,
      160,
      rect(-20, -14, 40, 28, DARK, 5) +
        circle(0, 0, 9, STONE) +
        circle(0, 0, 6, '#2f3e5c'),
    ),
  ),
  piano: stage(
    'rose',
    0,
    at(
      230,
      170,
      rect(-56, -110, 112, 110, '#7a4a2a', 4) +
        rect(-70, -64, 28, 16, BARK, 2) +
        rect(-68, -70, 60, 9, PAPER) +
        line(
          'M-58 -70V-61M-48 -70V-61M-38 -70V-61M-28 -70V-61M-18 -70V-61',
          DARK,
          3,
        ) +
        page(-20, -88, 26, 28, 0) +
        line('M-64 -48V0', BARK, 6),
    ),
    rect(76, 130, 60, 10, RED, 4),
    line('M84 140V170M128 140V170', BARK, 5),
    cat(108, 142, 0.86, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      left: [160, 98],
      right: [168, 100],
      shadow: false,
    }),
    note(130, 30, RED, 1.2),
    note(170, 46, TEAL, 1.2),
    note(76, 40, GOLD, 1.1),
  ),
  pig: stage(
    'rose',
    0,
    wide(148, 60, '#a87c55'),
    pig(180, 164, 2.1),
    oval(60, 170, 36, 7, '#7a5230'),
    oval(270, 172, 30, 6, '#7a5230'),
    line('M-60 90H60M-60 116H60M36 74V148', WOOD, 6),
    sun(280, 32, 13),
  ),
  pilot: stage(
    'sky',
    0,
    cat(110, 172, 1.1, {
      mouth: 'grin',
      left: [66, 126],
      right: [154, 74],
      shirt: PAPER,
      sleeve: '#e6e2d8',
      trousers: '#48688c',
      hat:
        path('M14 26Q14 -2 50 -4Q86 -2 86 26Z', '#48688c') +
        rect(12, 18, 76, 9, DARK, 2) +
        star(50, 9, 0.6, GOLD) +
        glasses(DARK),
      front: rect(47, 78, 6, 22, DARK, 1),
    }),
    plane(236, 76, 1.1, -14),
    cloud(270, 130, PAPER, 0.8),
    cloud(200, 26, PAPER, 0.6),
  ),
  plane: stage(
    'sky',
    0,
    plane(170, 86, 2, -8),
    cloud(60, 40, PAPER, 0.9),
    cloud(270, 140, PAPER, 1),
    cloud(70, 140, PAPER, 0.8),
  ),
  plant: stage(
    'green',
    0,
    wide(140, 1200, '#8a603f'),
    each(
      [
        [150, 14],
        [196, 30],
        [250, 56],
      ],
      ([x, h]) =>
        line(`M${x} 142V${142 - h}`, SAGE, 5) +
        leaf(x, 144 - h, 0.5 + h / 80, 50) +
        leaf(x, 144 - h, 0.5 + h / 80, -50),
    ),
    cat(76, 168, 0.92, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [126, 112],
      hat: straw,
    }),
    at(
      142,
      108,
      path('M-14 -14H14V14H-14Z', TEAL) +
        line('M14 8L30 -6', TEAL, 5) +
        curve('M-14 -8Q-28 0 -14 10', TEAL, 4),
    ),
    drops([
      [176, 112, 0.6],
      [182, 122, 0.6],
    ]),
    sun(280, 34, 14),
  ),
  plate: stage(
    'gold',
    200,
    circle(214, 92, 62, PAPER),
    circle(214, 92, 44, '#ece6d8'),
    circle(214, 92, 40, PAPER),
    at(
      140,
      92,
      line(
        'M0 -14V54M-9 -44V-26Q-9 -14 0 -14Q9 -14 9 -26V-44M0 -44V-20',
        SLATE,
        5,
      ),
    ),
    at(
      292,
      92,
      path('M-4 -46Q10 -40 8 -2H-4Z', SLATE) + line('M0 -2V54', SLATE, 6),
    ),
    cat(66, 170, 0.9, { mouth: 'open', look: 2 }),
  ),
  play: stage(
    'green',
    0,
    cat(110, 168, 1, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      kick: true,
      left: [64, 92],
      right: [160, 100],
    }),
    yarn(196, 150, 24, RED),
    curve('M176 160Q140 176 150 140T170 104', RED, 4),
    cat(266, 172, 0.7, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      look: -2,
      left: [234, 118],
      right: [298, 110],
    }),
    butterfly(220, 50, 1, CORAL),
    sun(40, 34, 13),
  ),
  poison: stage(
    'green',
    200,
    flask(216, 166, 2.1, '#9fcf5a'),
    at(
      216,
      140,
      circle(0, -4, 14, PAPER) +
        circle(-5, -5, 3.6, DARK) +
        circle(5, -5, 3.6, DARK) +
        rect(-6, 6, 12, 7, PAPER, 1),
    ),
    curve('M206 40Q196 28 208 18T206 -4M228 38Q220 26 230 14', '#8fb84a', 5),
    cat(76, 168, 0.98, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [40, 104],
      right: [112, 104],
    }),
    cross(280, 60, 1.2),
  ),
  police: stage(
    'blue',
    0,
    wide(150, 60, '#a2a9b9'),
    at(
      220,
      158,
      rect(-66, -30, 132, 26, PAPER, 8) +
        path('M-40 -28L-24 -58H24L42 -28Z', '#48688c') +
        path('M-30 -32L-19 -52H-2V-32ZM4 -32V-52H20L32 -32Z', '#dcebf2') +
        rect(-66, -20, 132, 9, '#48688c') +
        rect(-14, -68, 13, 10, RED, 3) +
        rect(1, -68, 13, 10, '#3f7fc0', 3) +
        circle(-38, -4, 13, DARK) +
        circle(38, -4, 13, DARK),
    ),
    dash('M196 78l-12 -10M244 78l12 -10', RED),
    cat(90, 168, 1.04, {
      ...POLICE,
      mouth: 'flat',
      left: [48, 124],
      right: [136, 82],
      hat: policeHat,
    }),
  ),
  pollution: stage(
    'grey',
    0,
    wide(-1000, 1130, '#b9b3a8'),
    rect(150, 80, 130, 70, SLATE),
    rect(166, 30, 24, 56, RED),
    rect(214, 40, 24, 46, RED),
    each(
      [
        [178, 18, 16],
        [200, 4, 20],
        [226, 24, 16],
        [250, 8, 20],
        [286, 14, 22],
        [150, 6, 14],
      ],
      ([x, y, r]) => circle(x, y, r, '#5a5f6b'),
    ),
    each([160, 190, 220, 250], (x) => rect(x, 100, 16, 18, '#f5cf6b')),
    wide(150, 1200, '#6f8a6c'),
    curve('M280 140Q300 150 300 166', '#8a7a3f', 12),
    fish(220, 168, 0.9, STONE, 180),
    bottle(140, 176, 0.7),
    at(262, 172, rect(-7, -7, 14, 12, RED, 2)),
    cat(70, 156, 0.96, {
      brows: 'sad',
      eyes: 'cry',
      mouth: 'flat',
      shadow: false,
      hat: path('M24 66H76V84Q50 94 24 84Z', PAPER),
    }),
  ),
  pool: stage(
    'sky',
    0,
    rect(20, 90, 280, 80, PAPER, 14),
    rect(30, 98, 260, 66, '#6fb3d4', 10),
    line(
      'M60 120q10 -8 20 0t20 0M200 146q10 -8 20 0t20 0M70 150q10 -8 20 0t20 0',
      PAPER,
      3,
    ),
    cat(180, 146, 0.72, {
      eyes: 'happy',
      mouth: 'grin',
      left: [146, 104],
      right: [214, 104],
      shadow: false,
      hat: path('M10 44Q8 4 50 2Q92 4 90 44Q50 30 10 44Z', RED),
    }),
    rect(140, 124, 90, 30, '#6fb3d4'),
    curve(
      'M250 104V80Q250 70 260 70M274 104V80Q274 70 284 70M250 92H274',
      STONE,
      5,
    ),
    umbrellaUp(60, 60, 0.8, CORAL),
    sun(150, 28, 13),
  ),
  potato: stage(
    'sand',
    200,
    at(
      214,
      100,
      path(
        'M-60 6Q-62 -34 -20 -40Q36 -46 58 -14Q66 30 26 40Q-52 50 -60 6Z',
        '#c9a06a',
      ) +
        each(
          [
            [-30, -14],
            [4, -24],
            [30, 2],
            [-10, 16],
            [-38, 14],
            [20, 24],
          ],
          ([x, y]) => oval(x, y, 4, 2.4, '#9a7444'),
        ),
    ),
    at(
      262,
      156,
      rect(-16, -8, 32, 24, RED, 2) +
        each([-12, -5, 2, 9], (x, i) =>
          rect(x, -28 + (i % 2) * 5, 5, 26, '#f0bf5a', 1),
        ) +
        rect(-16, -6, 32, 22, RED, 2),
    ),
    cat(72, 168, 0.98, { mouth: 'open', look: 2, right: [152, 110] }),
    at(140, 170, oval(0, -9, 18, 12, '#c9a06a')),
  ),
  pour: stage(
    'gold',
    160,
    table(214, 174, 170, 36),
    at(
      180,
      64,
      path('M-26 -26H26L30 26H-30Z', RED) +
        path('M26 -18L52 -26L34 0Z', RED) +
        curve('M-28 -14Q-54 -4 -30 18', '#ae4d3e', 7) +
        rect(-20, -34, 40, 9, '#ae4d3e', 4),
      1,
      34,
    ),
    curve('M222 84Q232 100 230 126', '#8a5636', 6),
    mug(230, 138, 1.3, PAPER),
    cat(70, 168, 0.98, { mouth: 'smile', look: 2, right: [148, 58] }),
    steamUp(260, 90, PAPER),
  ),
  pray: stage(
    'gold',
    160,
    rays(160, 20, 30, '#f0bf5a', 14, 5, 20),
    cat(160, 168, 1.1, {
      eyes: 'closed',
      mouth: 'smile',
      left: [154, 122],
      right: [166, 122],
    }),
    circle(155, 118, 7, NAVY),
    circle(165, 118, 7, NAVY),
    candle(60, 172, 34),
    candle(262, 172, 34),
  ),
  pregnant: stage(
    'rose',
    160,
    cat(150, 168, 1.1, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      shirt: CORAL,
      sleeve: '#cc7467',
    }),
    circle(156, 134, 25, CORAL),
    heart(156, 132, 0.9, PAPER),
    line('M118 118Q120 142 140 140', '#cc7467', 9),
    circle(142, 140, 6, PAPER),
    thought(250, 48, 84, 62, 196, 66),
    move(
      'translate(230 28) scale(.4)',
      head(FURS.white, { eyes: 'closed', mouth: 'smile' }),
    ),
    heart(60, 60, 1),
  ),
  prison: stage(
    'grey',
    0,
    rect(60, 40, 200, 126, '#98a0b3', 2),
    rect(40, 20, 40, 146, SLATE, 2),
    rect(240, 20, 40, 146, SLATE, 2),
    path(
      'M36 20H84V8H72V14H66V8H54V14H48V8H36ZM236 20H284V8H272V14H266V8H254V14H248V8H236Z',
      SLATE,
    ),
    each(
      [98, 142, 186],
      (x) =>
        rect(x, 60, 34, 30, '#2f3548', 2) +
        line(`M${x + 8} 60V90M${x + 17} 60V90M${x + 26} 60V90`, STONE, 3),
    ),
    move(
      'translate(144 62) scale(.28)',
      head(FURS.ginger, { brows: 'sad', mouth: 'sad' }),
    ),
    line('M159 60V90M168 60V90M150 60V90', STONE, 2.4),
    rect(138, 112, 44, 54, DARK, 3),
    line('M148 112V166M160 112V166M172 112V166', SLATE, 4),
    curve(
      'M84 38q7 -12 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0',
      DARK,
      2.5,
    ),
    cat(212, 174, 0.56, { ...POLICE, mouth: 'flat', hat: policeHat }),
  ),
  prize: stage(
    'gold',
    200,
    trophy(212, 158, 3),
    star(212, 66, 1, PAPER),
    cat(72, 168, 0.98, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [36, 98],
      right: [112, 98],
    }),
    rays(212, 90, 72, '#e8b84f', 14, 4, 9),
  ),
  protect: stage(
    'blue',
    160,
    cat(90, 168, 0.98, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [150, 116],
    }),
    shieldUp(170, 106, 2),
    cat(36, 172, 0.5, { ...WHITE, brows: 'sad', mouth: 'open', look: 2 }),
    each(
      [
        [270, 60, 200],
        [280, 100, 180],
        [266, 140, 160],
      ],
      ([x, y, t]) =>
        at(
          x,
          y,
          line('M-30 0H20', BARK, 4) + tri(18, -8, 34, 0, 18, 8, SLATE),
          1,
          t,
        ),
    ),
    dash('M218 70l10 -6M222 100h12M218 130l10 6', RED),
  ),
}
