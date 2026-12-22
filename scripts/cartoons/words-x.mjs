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
  text,
  cloud,
  heart,
  star,
  clock,
  tri,
  at,
  drops,
  fish,
  arrow,
  thought,
  table,
  box,
  house,
  tree,
  car,
  flower,
  trophy,
  fire,
  rays,
  sun,
  rain,
  mouse,
  glasses,
  SUIT,
  stage,
  sea,
  dash,
  moon,
  stars,
  bed,
  pane,
  boat,
  book,
  page,
  suitcase,
  bird,
  dog,
  butterfly,
  mug,
  steamUp,
  plate,
  bottle,
  map,
  flag,
  bricks,
  hill,
  leaf,
  balloon,
  mic,
  medal,
  bolt,
  germ,
  rock,
  bandage,
  cap,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  note,
  palm,
  pine,
  sheep,
  plane,
  train,
  straw,
  flask,
} from './extra.mjs'

export const WORDS_X = {
  race: stage(
    'green',
    0,
    wide(120, 1200, '#c9805f'),
    line('M-60 140H400M-60 162H400', PAPER, 3),
    at(
      210,
      150,
      cat(0, 0, 0.8, {
        mouth: 'grin',
        look: 2,
        kick: true,
        left: [-34, -56],
        right: [36, -36],
        shirt: RED,
        sleeve: '#ae4d3e',
      }),
      1,
      12,
    ),
    at(
      130,
      160,
      cat(0, 0, 0.8, {
        ...WHITE,
        brows: 'angry',
        mouth: 'open',
        look: 2,
        kick: true,
        left: [-34, -56],
        right: [36, -36],
      }),
      1,
      12,
    ),
    at(
      56,
      170,
      cat(0, 0, 0.8, {
        ...GINGER,
        brows: 'sad',
        mouth: 'open',
        look: 2,
        kick: true,
        left: [-34, -56],
        right: [36, -36],
      }),
      1,
      12,
    ),
    rect(280, 20, 6, 150, SLATE),
    each([0, 1, 2, 3], (r) =>
      each([0, 1, 2, 3], (c) =>
        rect(286 + c * 10, 22 + r * 10, 10, 10, (r + c) % 2 ? PAPER : DARK),
      ),
    ),
    sun(40, 28, 12),
  ),
  rain: stage(
    'storm',
    160,
    cloud(170, 34, '#7d89a6', 2.3),
    rain([
      [60, 80],
      [90, 110],
      [70, 140],
      [250, 80],
      [280, 110],
      [260, 140],
      [230, 104],
      [110, 84],
      [300, 80],
      [40, 110],
    ]),
    cat(160, 170, 0.94, {
      brows: 'sad',
      mouth: 'flat',
      left: [118, 96],
      right: [202, 96],
    }),
    oval(160, 174, 60, 5, '#8fc0da'),
    drops([
      [150, 76, 0.7],
      [174, 72, 0.7],
    ]),
  ),
  ring: stage(
    'rose',
    200,
    at(
      212,
      104,
      ring(0, 14, 42, GOLD, 12) +
        path('M-22 -44L-34 -60L-20 -76H20L34 -60L22 -44L0 -26Z', '#7fc4d6') +
        path('M-34 -60H34L0 -26Z', '#a9dbe6') +
        line('M-20 -76L-10 -60L0 -76L10 -60L20 -76', PAPER, 2),
    ),
    cat(74, 168, 0.98, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [38, 104],
      right: [112, 104],
    }),
    star(270, 36, 0.8, GOLD),
    star(150, 44, 0.7, GOLD),
  ),
  river: stage(
    'green',
    0,
    hill(70, 80, 240, 70, '#8d9ab0', PAPER),
    hill(250, 80, 240, 56, '#9aa6ba', PAPER),
    wide(78, 1200, '#9dbb8f'),
    path(
      'M150 78H170Q220 100 150 124Q90 146 130 200H300Q210 146 250 118Q270 90 186 78Z',
      '#6fa6c4',
    ),
    line(
      'M170 96q10 -6 18 0M190 120q10 -6 20 0t20 0M160 156q10 -6 20 0t20 0',
      PAPER,
      3,
    ),
    pine(40, 130, 0.9),
    pine(290, 120, 0.9),
    pine(20, 160, 1.1),
    cat(80, 172, 0.7, { mouth: 'smile', look: 2 }),
    fish(200, 140, 0.7, CORAL, -30),
  ),
  road: stage(
    'sky',
    0,
    wide(96, 1200, '#9dbb8f'),
    path(
      'M150 96H164Q220 110 170 128Q100 150 160 200H330Q200 150 240 126Q264 100 170 96Z',
      '#7d869c',
    ),
    line('M170 102Q230 112 190 130Q140 156 240 200', PAPER, 3).replace(
      'fill',
      'stroke-dasharray="9 9" fill',
    ),
    hill(60, 96, 180, 50, SAGE),
    hill(270, 96, 160, 40, '#a9bfa8'),
    cat(100, 172, 0.74, { mouth: 'smile', look: 2 }),
    car(196, 128, 0.44, RED),
    tree(280, 140, 0.8),
    sun(160, 34, 13),
  ),
  rock: stage(
    'sand',
    200,
    rock(210, 168, 3.2),
    cat(66, 168, 0.96, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      right: [128, 118],
      left: [116, 132],
    }),
    drops([
      [96, 46, 0.8],
      [28, 50, 0.8],
    ]),
    rock(290, 174, 0.6),
  ),
  roof: stage(
    'sky',
    0,
    rect(90, 100, 170, 70, PAPER),
    path('M70 104L175 34L280 104Z', RED),
    line('M106 92H244M126 78H224M146 64H204', '#ae4d3e', 3),
    rect(150, 124, 40, 46, WOOD),
    pane(118, 138, 34, 30, '#a9cbd8'),
    pane(230, 138, 34, 30, '#a9cbd8'),
    cat(130, 72, 0.52, { eyes: 'happy', mouth: 'smile', shadow: false }),
    arrow(270, 30, 222, 62, GOLD, 7),
    sun(36, 34, 13),
    cat(40, 174, 0.56, { ...WHITE, mouth: 'open', look: 2 }),
  ),
  rope: stage(
    'sand',
    160,
    cat(90, 168, 1, {
      mouth: 'smile',
      look: 2,
      right: [150, 92],
      left: [54, 128],
    }),
    curve(
      'M150 92Q200 20 250 60Q280 100 230 112Q180 116 190 80Q204 54 236 78',
      '#c79a55',
      9,
    ),
    curve('M150 92Q140 130 160 168', '#c79a55', 9),
    at(
      230,
      168,
      oval(0, -4, 40, 10, '#c79a55') +
        oval(0, -11, 38, 9, '#b98a44') +
        oval(0, -18, 36, 9, '#c79a55') +
        oval(0, -20, 18, 4, BARK),
    ),
  ),
  rose: stage(
    'rose',
    200,
    line('M210 176V90', SAGE, 7),
    leaf(210, 150, 1.2, 60),
    leaf(210, 130, 1.1, -60),
    at(
      210,
      70,
      circle(0, 0, 40, RED) +
        path(
          'M-34 -18Q-10 -44 24 -30Q36 -10 26 12Q0 34 -26 14Q-40 0 -34 -18Z',
          '#ae4d3e',
        ) +
        path('M-20 -12Q-4 -28 16 -18Q22 -4 12 8Q-6 16 -18 4Z', RED) +
        path('M-8 -8Q2 -14 8 -6Q6 4 -4 2Z', '#ae4d3e'),
    ),
    cat(76, 168, 0.98, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      right: [150, 118],
    }),
    heart(150, 40, 0.9),
  ),
  run: stage(
    'green',
    0,
    path('M-60 140H400V170H-60Z', '#ecd9b0'),
    at(
      170,
      164,
      cat(0, 0, 1.1, {
        eyes: 'happy',
        mouth: 'grin',
        kick: true,
        left: [-52, -74],
        right: [52, -48],
        shirt: RED,
        sleeve: '#ae4d3e',
        hat: rect(12, 24, 76, 9, PAPER, 3),
      }),
      1,
      12,
    ),
    dash('M50 90H90M40 114H80M56 138H92', PAPER),
    cloud(78, 164, PAPER, 0.4),
    tree(290, 140, 1),
    sun(40, 32, 13),
  ),
  sad: stage(
    'blue',
    160,
    cloud(160, 26, '#7d89a6', 1.4),
    rain([
      [130, 54],
      [160, 60],
      [190, 54],
    ]),
    cat(160, 172, 1, { eyes: 'open', brows: 'sad', mouth: 'sad', tears: true }),
    at(
      248,
      170,
      line('M0 0Q6 -30 -4 -44', SAGE, 5) + flower(-14, -36, 0, STONE, 1.6),
    ),
  ),
  sail: stage(
    'sky',
    0,
    sea(128),
    boat(170, 142, 2.2, TEAL, PAPER),
    cat(130, 118, 0.5, { mouth: 'grin', shadow: false }),
    path('M106 124H176V142H112Z', TEAL),
    curve('M20 40q30 -14 60 0t50 -8M10 66q24 -10 50 0', PAPER, 5),
    wide(142, 1200, '#6f9fb8'),
    line('M40 158q10 -8 20 0t20 0M230 160q10 -8 20 0t20 0', PAPER, 3),
    bird(280, 40, 0.8, PAPER, STONE),
  ),
  salt: stage(
    'mint',
    160,
    at(
      200,
      66,
      path('M-20 -34H20L26 26H-26Z', '#ffffffdd') +
        path('M-22 -4H22L26 26H-26Z', '#eef1f4') +
        path('M-22 -34Q0 -56 22 -34Z', SLATE) +
        circle(-8, -40, 2, DARK) +
        circle(0, -43, 2, DARK) +
        circle(8, -40, 2, DARK),
      1,
      140,
    ),
    each(
      [
        [170, 96],
        [180, 108],
        [166, 112],
        [176, 124],
        [162, 130],
        [186, 120],
        [172, 138],
      ],
      ([x, y]) => rect(x, y, 4, 4, PAPER, 1),
    ),
    plate(176, 164, 120),
    fish(176, 154, 1.6, CORAL),
    cat(68, 168, 0.96, { mouth: 'smile', look: 2, right: [176, 56] }),
  ),
  sand: stage(
    'sky',
    0,
    wide(100, 40, '#6fa6c4'),
    wide(126, 1200, '#ecd2a0'),
    at(
      210,
      160,
      rect(-40, -50, 80, 50, '#d9b27c') +
        rect(-52, -76, 26, 76, '#d9b27c') +
        rect(26, -76, 26, 76, '#d9b27c') +
        path(
          'M-54 -76V-88H-46V-82H-42V-88H-36V-82H-32V-88H-24V-76ZM24 -76V-88H32V-82H36V-88H42V-82H46V-88H54V-76Z',
          '#d9b27c',
        ) +
        path('M-12 0V-22Q0 -36 12 -22V0Z', '#a8834f') +
        line('M0 -50V-84', BARK, 3) +
        path('M0 -84L24 -76L0 -68Z', RED),
    ),
    cat(96, 170, 0.86, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [140, 130],
    }),
    at(
      290,
      170,
      path('M-14 -24H14L10 0H-10Z', RED) +
        curve('M-14 -24Q0 -44 14 -24', PAPER, 3),
    ),
    sun(40, 32, 14),
  ),
  scientist: stage(
    'mint',
    160,
    cat(110, 168, 1.06, {
      eyes: 'open',
      mouth: 'grin',
      shirt: PAPER,
      sleeve: '#e6e2d8',
      left: [66, 104],
      right: [160, 100],
      hat:
        path(
          'M16 30Q8 4 26 10Q30 -10 44 4Q56 -12 64 4Q82 -8 78 12Q96 10 84 32Q50 14 16 30Z',
          STONE,
        ) + glasses(),
    }),
    flask(60, 104, 0.9, RED),
    flask(168, 100, 1, '#8fd6b0'),
    table(244, 174, 110, 40),
    flask(224, 134, 1, SKY),
    flask(270, 134, 0.8, GOLD),
    each(
      [
        [168, 36, 5],
        [178, 26, 4],
        [162, 22, 3],
        [224, 70, 5],
        [232, 58, 4],
      ],
      ([x, y, r]) => circle(x, y, r, PAPER),
    ),
  ),
  scream: stage(
    'night',
    160,
    cat(160, 172, 1.2, {
      brows: 'sad',
      mouth: 'flat',
      left: [110, 100],
      right: [210, 100],
    }),
    oval(160, 108, 15, 19, '#7a2f2f'),
    oval(160, 118, 9, 6, CORAL),
    dash(
      'M80 60L50 44M74 90H40M240 60L270 44M246 90H280M84 124L56 138M236 124L264 138',
      PAPER,
      6,
    ),
  ),
  seed: stage(
    'green',
    0,
    wide(120, 1200, '#8a603f'),
    at(
      200,
      152,
      path(
        'M-14 0Q-12 -20 0 -24Q12 -20 14 0Q8 12 0 12Q-8 12 -14 0Z',
        '#d9b27c',
      ) +
        line('M0 -24Q4 -44 0 -60', SAGE, 5) +
        leaf(0, -56, 0.8, 50) +
        leaf(0, -56, 0.8, -50) +
        line('M0 12Q-4 24 -12 30M0 12Q4 24 12 32', '#c9a878', 3),
    ),
    cat(90, 120, 0.8, {
      mouth: 'smile',
      look: 2,
      right: [130, 70],
      shadow: false,
    }),
    path('M124 62H152V88H124Z', PAPER),
    at(138, 76, path('M-5 0Q0 -12 5 0Q0 8 -5 0Z', '#c9a06a')),
    each(
      [
        [154, 100],
        [162, 112],
        [270, 140],
        [290, 150],
      ],
      ([x, y]) => at(x, y, path('M-4 0Q0 -9 4 0Q0 7 -4 0Z', '#d9b27c')),
    ),
    sun(280, 30, 13),
  ),
  shadow: stage(
    'gold',
    0,
    sun(40, 36, 20),
    path(
      'M150 170L216 168L300 40L290 22L272 42L250 44L240 26L226 56Z',
      '#c4ab75',
    ),
    cat(130, 168, 1, { mouth: 'open', look: 2, shadow: false }),
    arrow(286, 130, 250, 104, RED, 7),
  ),
  sheep: stage(
    'green',
    0,
    hill(240, 150, 400, 50, '#a9c79a'),
    sheep(190, 132, 2.3),
    sheep(290, 104, 0.6),
    sheep(56, 150, 0.9),
    flower(100, 176, 16, CORAL, 1.1),
    flower(286, 176, 18, GOLD, 1.2),
    sun(50, 34, 14),
  ),
  ship: stage(
    'sky',
    0,
    sea(130),
    at(
      170,
      132,
      path('M-110 -30H116L90 22H-86Z', DARK) +
        rect(-108, -34, 226, 9, RED) +
        rect(-70, -62, 140, 28, PAPER, 2) +
        rect(-50, -86, 100, 26, PAPER, 2) +
        rect(-30, -116, 18, 32, RED) +
        rect(4, -116, 18, 32, RED) +
        rect(-30, -116, 18, 8, DARK) +
        rect(4, -116, 18, 8, DARK) +
        each([-58, -38, -18, 2, 22, 42], (x) =>
          circle(x + 6, -48, 5, '#6fa6c4'),
        ) +
        each([-38, -14, 10, 34], (x) => rect(x - 4, -80, 14, 11, '#6fa6c4', 2)),
    ),
    circle(150, 6, 10, '#ffffffaa'),
    circle(184, 4, 10, '#ffffffaa'),
    wide(144, 1200, '#6f9fb8'),
    line('M30 160q10 -8 20 0t20 0M220 164q10 -8 20 0t20 0', PAPER, 3),
    bird(40, 50, 0.7, PAPER, STONE),
  ),
  shirt: stage(
    'mint',
    200,
    path(
      'M176 34L200 26Q214 42 228 26L252 34L290 72L268 92L252 80V160H176V80L160 92L138 72Z',
      RED,
    ),
    line('M214 44V158', '#ae4d3e', 3),
    each([64, 88, 112, 136], (y) => circle(214, y, 3.4, PAPER)),
    path('M200 26Q214 42 228 26L234 40L214 52L194 40Z', '#d9786d'),
    cat(70, 168, 0.98, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [140, 96],
    }),
  ),
  shoe: stage(
    'gold',
    200,
    at(
      212,
      118,
      path('M-66 -46Q-40 -30 -22 -50L20 -14Q62 -10 70 14V26H-66Z', RED) +
        rect(-68, 22, 140, 13, PAPER, 5) +
        line('M-20 -38L-6 -44M-6 -28L8 -34M8 -16L22 -22', PAPER, 5) +
        path('M44 -2Q66 2 70 22H44Z', PAPER),
    ),
    cat(68, 168, 0.96, { mouth: 'open', look: 2, right: [138, 110] }),
  ),
  shop: stage(
    'sky',
    0,
    rect(90, 60, 180, 106, PAPER),
    each([0, 1, 2, 3, 4, 5], (i) =>
      path(
        `M${84 + i * 32} 40H${116 + i * 32}V66A16 16 0 0 1 ${84 + i * 32} 66Z`,
        i % 2 ? PAPER : RED,
      ),
    ),
    rect(104, 92, 78, 46, '#cfe3ec', 3),
    rect(204, 92, 46, 74, TEAL, 3),
    circle(212, 130, 3, GOLD),
    at(124, 138, circle(0, -10, 10, RED)),
    at(146, 138, circle(0, -9, 9, '#f0953f')),
    at(168, 138, path('M-9 0V-20H9V0Z', GOLD)),
    cat(54, 172, 0.76, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [88, 128],
    }),
    at(
      94,
      150,
      path('M-12 -14H12L14 16H-14Z', CORAL) +
        curve('M-6 -14Q0 -28 6 -14', '#ae4d3e', 3),
    ),
    at(292, 172, flower(0, 0, 24, CORAL, 1.4)),
    rect(140, 14, 78, 20, GOLD, 4),
    star(179, 24, 0.7, PAPER),
  ),
  shout: stage(
    'gold',
    160,
    cat(100, 168, 1.08, {
      eyes: 'closed',
      brows: 'angry',
      mouth: 'flat',
      left: [60, 118],
      right: [140, 100],
    }),
    at(
      178,
      92,
      path('M-34 -10L30 -40V40L-34 10Z', RED) +
        rect(28, -44, 9, 88, PAPER, 4) +
        rect(-44, -11, 12, 22, DARK, 3),
    ),
    dash('M230 60L262 40M234 92H274M230 124L262 144', RED, 7),
  ),
  shower: stage(
    'mint',
    0,
    line('M250 180V30Q250 14 230 14H190', STONE, 6),
    path('M170 14H210L222 34H158Z', SLATE),
    each(
      [
        [150, 60],
        [226, 60],
        [142, 84],
        [236, 90],
        [146, 112],
        [232, 122],
      ],
      ([x, y]) => drops([[x, y, 0.8]]),
    ),
    cat(188, 170, 0.94, {
      eyes: 'happy',
      mouth: 'open',
      left: [152, 72],
      right: [224, 72],
      shirt: NAVY,
      sleeve: NAVY,
      trousers: NAVY,
    }),
    each(
      [
        [150, 164, 16],
        [174, 170, 14],
        [200, 168, 16],
        [224, 166, 15],
        [178, 60, 10],
        [192, 54, 12],
        [206, 62, 9],
      ],
      ([x, y, r]) => circle(x, y, r, PAPER),
    ),
    at(
      80,
      166,
      path(
        'M-26 -14Q-10 -6 0 -18Q24 -22 30 -10Q26 4 0 4Q-20 4 -26 -14Z',
        '#f0bf5a',
      ) +
        circle(6, -30, 14, '#f0bf5a') +
        path('M18 -32L32 -28L18 -24Z', '#f0953f') +
        circle(10, -33, 2.4, DARK),
    ),
    note(120, 60, RED),
  ),
  sick: stage(
    'green',
    160,
    bed(170, 172, 2, SAGE),
    move(
      'translate(52 42) scale(.8)',
      head(FURS.navy, { eyes: 'closed', brows: 'sad', mouth: 'sad' }),
    ),
    at(120, 84, line('M0 0L30 -14', PAPER, 5) + line('M22 -10L30 -14', RED, 5)),
    at(86, 42, path('M-26 0Q-30 -14 -14 -16H14Q30 -14 26 0Z', SKY)),
    table(284, 172, 50, 30),
    mug(284, 142, 0.7, RED),
    steamUp(284, 118, PAPER),
    germ(180, 40, 8, RED),
    germ(210, 60, 6, RED),
  ),
  silver: stage(
    'grey',
    200,
    at(
      214,
      90,
      circle(0, 0, 48, '#a9b0c2') +
        circle(0, 0, 38, STONE) +
        star(0, 0, 2.2, PAPER) +
        path('M-18 -46L-34 -90H-10L0 -56L10 -90H34L18 -46Z', RED),
    ),
    rays(214, 90, 58, PAPER, 12, 4, 8),
    cat(74, 168, 0.98, { mouth: 'smile', look: 2, right: [160, 118] }),
    at(
      280,
      160,
      path('M-20 0L-14 -20H14L20 0Z', '#a9b0c2') +
        path('M-14 -20H14L10 -16H-10Z', PAPER),
    ),
  ),
  sing: stage(
    'lilac',
    160,
    cat(150, 168, 1.1, {
      eyes: 'closed',
      mouth: 'open',
      left: [100, 88],
      right: [188, 116],
    }),
    mic(188, 112, 1, -24),
    note(230, 50, RED, 1.4),
    note(262, 84, TEAL, 1.3),
    note(74, 60, GOLD, 1.3),
    note(50, 96, RED, 1.1),
    star(290, 40, 0.6, GOLD),
  ),
  sink: stage(
    'blue',
    0,
    wide(70, 1200, '#6fa6c4'),
    at(
      190,
      74,
      path('M-80 -10H84L64 34H-60Z', RED) +
        rect(-40, -36, 80, 26, PAPER, 2) +
        rect(-24, -62, 16, 28, GOLD) +
        rect(8, -62, 16, 28, GOLD) +
        each([-28, -8, 12], (x) => circle(x + 8, -23, 5, '#6fa6c4')),
      1,
      32,
    ),
    path('M-1000 70H1320V400H-1000Z', '#6fa6c477'),
    arrow(290, 86, 290, 140, RED, 7),
    each(
      [
        [120, 90, 5],
        [112, 80, 4],
        [140, 120, 6],
        [150, 140, 4],
      ],
      ([x, y, r]) => circle(x, y, r, '#dcebf2'),
    ),
    cat(56, 88, 0.6, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [32, 30],
      right: [80, 30],
      shadow: false,
    }),
    oval(56, 84, 34, 9, RED),
    oval(56, 82, 20, 5, PAPER),
    rock(60, 178, 1),
    curve('M250 182q8 -14 0 -26', SAGE, 5),
  ),
  sky: stage(
    'sky',
    0,
    wide(-1000, 1160, '#8fc4e0'),
    cloud(80, 50, PAPER, 1.1),
    cloud(240, 34, PAPER, 0.9),
    cloud(280, 100, PAPER, 0.8),
    sun(160, 46, 20),
    bird(120, 96, 0.7, PAPER, STONE),
    bird(200, 88, 0.6, PAPER, STONE),
    cat(160, 176, 0.6, {
      mouth: 'open',
      eyes: 'happy',
      left: [130, 100],
      right: [190, 100],
    }),
    balloon(50, 120, 0.8, RED),
  ),
  sleep: stage(
    'night',
    0,
    at(
      160,
      150,
      oval(0, 10, 90, 20, RED) +
        oval(0, 4, 78, 15, '#ae4d3e') +
        oval(14, -14, 58, 27, NAVY) +
        curve('M66 -6Q84 14 40 14H0', NAVY, 11),
    ),
    move(
      'translate(80 78) scale(.86)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    moon(270, 34, 15),
    stars([
      [40, 30],
      [100, 20],
      [220, 50],
      [290, 90],
      [30, 90],
    ]),
    each(
      [
        [190, 80, 5],
        [206, 62, 7],
        [226, 42, 9],
      ],
      ([x, y, r]) => circle(x, y, r, '#ffffffaa'),
    ),
  ),
  slide: stage(
    'green',
    0,
    line(
      'M70 172V60M100 172V60M70 84H100M70 108H100M70 132H100M70 154H100',
      RED,
      5,
    ),
    path(
      'M100 56Q170 70 200 130Q214 160 270 160V172Q200 176 184 140Q160 86 100 72Z',
      GOLD,
    ),
    at(
      170,
      108,
      cat(0, 6, 0.7, {
        eyes: 'happy',
        mouth: 'grin',
        left: [-32, -70],
        right: [32, -70],
        kick: true,
        shadow: false,
      }),
      1,
      22,
    ),
    cat(290, 174, 0.56, { ...WHITE, eyes: 'happy', mouth: 'grin', look: -2 }),
    dash('M130 50l-8 -10M150 60l-4 -12', RED),
    sun(250, 34, 13),
  ),
  smell: stage(
    'rose',
    160,
    flower(220, 174, 80, CORAL, 3.4),
    cat(100, 168, 1.06, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      left: [78, 126],
      right: [122, 126],
    }),
    curve(
      'M184 74Q170 64 160 76T138 84M184 92Q172 86 162 94T142 98',
      '#d98aa0',
      4,
    ),
    leaf(220, 150, 1, 60),
    butterfly(280, 50, 0.9, GOLD),
  ),
  smile: stage(
    'gold',
    160,
    cat(160, 176, 1.24, { eyes: 'happy', mouth: 'smile' }),
    sun(50, 40, 15),
    flower(270, 172, 30, CORAL, 1.8),
    flower(40, 172, 24, RED, 1.5),
    dash('M90 50l-12 -8M230 50l12 -8', RED),
  ),
  snow: stage(
    'snow',
    0,
    hill(70, 150, 240, 60, PAPER),
    hill(260, 150, 240, 40, '#eef3f8'),
    pine(40, 150, 1.1),
    pine(290, 146, 1),
    at(
      212,
      168,
      circle(0, -20, 28, PAPER) +
        circle(0, -62, 21, PAPER) +
        circle(-7, -66, 2.6, DARK) +
        circle(7, -66, 2.6, DARK) +
        path('M0 -60L-18 -56L0 -54Z', '#f0953f') +
        rect(-17, -48, 34, 8, RED, 4) +
        rect(-15, -84, 30, 6, DARK) +
        rect(-10, -100, 20, 18, DARK) +
        line('M-26 -28L-46 -46M26 -28L46 -46', BARK, 4) +
        circle(0, -26, 2.6, DARK) +
        circle(0, -14, 2.6, DARK),
    ),
    cat(116, 172, 0.88, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      front: rect(24, 74, 52, 10, RED, 5),
    }),
    each(
      [
        [30, 30],
        [80, 50],
        [130, 24],
        [180, 40],
        [250, 30],
        [290, 60],
        [60, 90],
        [270, 100],
        [160, 70],
      ],
      ([x, y]) => circle(x, y, 3.6, PAPER),
    ),
  ),
  soldier: stage(
    'green',
    160,
    cat(150, 168, 1.1, {
      mouth: 'flat',
      shirt: '#6f7a4c',
      sleeve: '#59633c',
      trousers: '#59633c',
      left: [108, 126],
      right: [190, 66],
      hat:
        path('M6 34Q4 -8 50 -8Q96 -8 94 34Z', '#6f7a4c') +
        rect(4, 28, 92, 7, '#59633c', 3),
      front: rect(30, 94, 40, 6, BARK) + rect(45, 92, 10, 10, GOLD, 2),
    }),
    flag(250, 168, 130, RED),
    rock(56, 172, 1),
    dash('M206 50l8 -8', RED),
  ),
  space: stage(
    'night',
    0,
    wide(-1000, 2320, '#2f3a63'),
    stars([
      [30, 30],
      [70, 80],
      [120, 24],
      [210, 40],
      [290, 30],
      [300, 110],
      [40, 140],
      [180, 150],
      [250, 160],
    ]),
    circle(262, 70, 30, '#e8a37c'),
    line('M214 76Q262 90 310 64', CREAM, 5),
    circle(40, 60, 14, '#8fc0da'),
    at(
      140,
      164,
      circle(0, -82, 56, '#8fb6d6') +
        cat(0, 0, 0.9, {
          mouth: 'grin',
          left: [-44, -70],
          right: [46, -74],
          shirt: PAPER,
          sleeve: '#dfe3ea',
          trousers: PAPER,
          shadow: false,
        }) +
        ring(0, -82, 56, PAPER, 6),
      1,
      -10,
    ),
    curve('M178 130Q220 130 240 186', PAPER, 3),
  ),
  spring: stage(
    'green',
    0,
    tree(236, 170, 2, '#eeb0b8'),
    each(
      [
        [200, 60],
        [220, 90],
        [256, 50],
        [270, 90],
        [236, 70],
        [210, 110],
      ],
      ([x, y]) => flower(x, y, 0, PAPER, 0.8),
    ),
    cat(110, 170, 0.9, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [148, 104],
    }),
    butterfly(160, 80, 1, CORAL),
    each(
      [
        [30, CORAL],
        [56, GOLD],
        [160, RED],
        [290, CORAL],
      ],
      ([x, c]) => flower(x, 176, 22, c, 1.4),
    ),
    sun(40, 34, 15),
    bird(120, 34, 0.7, SKY, '#6f9fb8'),
  ),
  star: stage(
    'night',
    0,
    star(200, 76, 5.4, '#f5cf6b'),
    stars([
      [40, 30],
      [90, 60],
      [120, 20],
      [290, 30],
      [280, 120],
      [130, 110],
    ]),
    cat(70, 172, 0.88, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [118, 100],
    }),
    star(274, 40, 0.8, '#f5cf6b'),
    star(110, 44, 0.7, '#f5cf6b'),
  ),
  steal: stage(
    'night',
    0,
    cat(230, 168, 0.96, { ...WHITE, eyes: 'closed', mouth: 'smile', look: 2 }),
    at(
      196,
      144,
      path('M-14 -14H14L18 14H-18Z', CORAL) +
        curve('M-8 -14Q0 -30 8 -14', '#ae4d3e', 3.5),
    ),
    cat(110, 168, 1, {
      ...GREY,
      eyes: 'sly',
      mouth: 'smirk',
      look: 2,
      right: [186, 140],
      left: [72, 124],
      shirt: DARK,
      sleeve: '#2e3244',
      trousers: DARK,
      hat:
        path('M8 46Q50 34 92 46V68Q72 76 50 66Q28 76 8 68Z', DARK) +
        oval(31, 57, 9, 7, PAPER) +
        oval(69, 57, 9, 7, PAPER) +
        circle(34, 57, 4, DARK) +
        circle(72, 57, 4, DARK),
    }),
    moon(40, 36, 14),
    stars([
      [100, 20],
      [280, 30],
      [160, 40],
    ]),
  ),
  storm: stage(
    'storm',
    0,
    cloud(110, 34, '#4a5472', 2),
    cloud(236, 30, '#3f4862', 2),
    bolt(190, 90, 1.5, '#f5cf6b'),
    rain([
      [40, 80],
      [70, 110],
      [110, 80],
      [130, 120],
      [240, 84],
      [270, 110],
      [300, 80],
      [30, 130],
    ]),
    sea(150),
    at(236, 150, boat(0, 0, 0.9, RED), 1, -18),
    at(
      86,
      170,
      cat(0, 0, 0.74, {
        brows: 'sad',
        mouth: 'open',
        look: 2,
        left: [-34, -80],
        right: [34, -80],
        shadow: false,
      }),
      1,
      -6,
    ),
    wide(166, 60, '#5b83a3'),
  ),
  student: stage(
    'blue',
    160,
    rect(150, 20, 150, 84, '#3f6b5f', 4),
    line('M170 44H236M170 60H220M170 76H246', '#cfe0d8', 3.5),
    rect(60, 134, 150, 10, WOOD, 3),
    line('M72 144V174M198 144V174', BARK, 6),
    cat(130, 156, 0.9, {
      mouth: 'smile',
      look: 2,
      left: [104, 128],
      right: [174, 78],
      shadow: false,
    }),
    rect(60, 134, 150, 10, WOOD, 3),
    rect(72, 144, 6, 30, BARK),
    rect(194, 144, 6, 30, BARK),
    book(110, 134, 0.8, RED),
    at(
      50,
      172,
      rect(-18, -38, 36, 38, RED, 9) + rect(-12, -18, 24, 14, '#ae4d3e', 3),
    ),
  ),
  sugar: stage(
    'rose',
    200,
    at(
      214,
      160,
      path('M-44 -70H44L34 0H-34Z', SKY) +
        path('M-40 -72Q-20 -104 0 -96Q24 -106 40 -72Z', PAPER) +
        each(
          [
            [-14, -84],
            [4, -88],
            [18, -80],
            [-4, -78],
          ],
          ([x, y]) => rect(x, y, 4, 4, '#e3e6ee'),
        ),
    ),
    each(
      [
        [130, 164],
        [146, 170],
        [284, 168],
      ],
      ([x, y]) => rect(x, y - 8, 12, 12, PAPER, 2),
    ),
    cat(72, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [150, 96],
    }),
    at(
      160,
      88,
      oval(0, 0, 11, 6, STONE) +
        line('M-10 2L-26 8', STONE, 4) +
        oval(0, -3, 8, 5, PAPER),
    ),
    heart(130, 36, 0.8),
  ),
  summer: stage(
    'sky',
    0,
    wide(120, 40, '#6fb3c4'),
    wide(144, 1200, '#ecd2a0'),
    sun(246, 44, 26),
    palm(40, 170, 1.5),
    cat(160, 172, 0.94, {
      eyes: 'happy',
      mouth: 'grin',
      left: [124, 124],
      right: [206, 104],
      shirt: CORAL,
      sleeve: '#cc7467',
      hat: glasses(RED),
    }),
    at(
      208,
      82,
      path('M-14 14A14 14 0 1 1 14 14Z', CORAL) +
        path('M-12 14H12L0 42Z', '#d9a55a'),
    ),
    at(
      270,
      164,
      path('M-30 0A30 30 0 0 1 30 0Z', RED) +
        path('M-34 0A34 34 0 0 1 -30 -1A30 30 0 0 1 -30 0H34V5H-34Z', SAGE) +
        each(
          [
            [-14, -8],
            [0, -14],
            [14, -8],
          ],
          ([x, y]) => oval(x, y, 2, 3, DARK),
        ),
    ),
  ),
  sun: stage(
    'sky',
    0,
    sun(200, 76, 44),
    cat(70, 172, 0.92, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [112, 90],
      hat: glasses(DARK),
    }),
    cloud(290, 130, PAPER, 0.6),
    flower(150, 176, 22, CORAL, 1.4),
    flower(260, 176, 26, GOLD, 1.4),
  ),
  swim: stage(
    'blue',
    0,
    wide(84, 1200, '#6fb3d4'),
    at(
      170,
      104,
      cat(0, 46, 1, {
        eyes: 'happy',
        mouth: 'grin',
        look: 2,
        left: [-66, -10],
        right: [66, -34],
        shadow: false,
        hat: path('M10 44Q8 4 50 2Q92 4 90 44Q50 30 10 44Z', RED),
      }),
      1,
      8,
    ),
    wide(120, 1200, '#6fb3d4'),
    line(
      'M40 140q10 -8 20 0t20 0M130 154q10 -8 20 0t20 0M240 136q10 -8 20 0t20 0',
      PAPER,
      4,
    ),
    drops([
      [110, 80],
      [250, 70],
      [100, 100, 0.8],
    ]),
    sun(40, 30, 13),
  ),
  table: stage(
    'sand',
    200,
    table(204, 172, 190, 72),
    at(170, 100, bottle(0, 0, 0.8, SAGE)),
    flower(210, 100, 28, CORAL, 1.8),
    at(210, 100, path('M-9 -16H9L6 0H-6Z', SKY)),
    mug(256, 100, 0.8, RED),
    cat(66, 168, 0.94, { mouth: 'smile', look: 2, right: [122, 100] }),
  ),
  tail: stage(
    'green',
    160,
    at(200, 168, cat(0, 0, 1.1, { eyes: 'open', mouth: 'open', look: -2 })),
    curve('M170 146Q110 160 100 110T60 50', NAVY, 17),
    arrow(120, 40, 82, 60, RED, 7),
    butterfly(48, 36, 0.8, CORAL),
  ),
  teacher: stage(
    'sand',
    160,
    rect(130, 14, 180, 106, '#3f6b5f', 4),
    rect(130, 118, 180, 7, WOOD),
    at(
      210,
      68,
      star(-40, 0, 1.4, '#f5e0a8') +
        star(-8, 0, 1.4, '#f5e0a8') +
        line('M14 0H30M22 -8V8', PAPER, 4) +
        star(52, 0, 1.4, '#f5e0a8'),
    ),
    cat(84, 168, 1.02, {
      mouth: 'open',
      look: 2,
      right: [146, 78],
      left: [46, 124],
      shirt: MAUVE,
      sleeve: '#7d6a94',
      hat: glasses(),
    }),
    line('M144 80L164 70', BARK, 4),
    cat(200, 176, 0.5, { ...WHITE, mouth: 'smile', look: -2 }),
    cat(250, 176, 0.5, {
      ...GINGER,
      mouth: 'smile',
      look: -2,
      right: [272, 116],
    }),
  ),
  tear: stage(
    'rose',
    160,
    cat(90, 168, 1, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      left: [130, 88],
      right: [220, 84],
    }),
    path('M130 50L172 42L164 60L176 76L162 92L172 110L160 128L128 122Z', PAPER),
    path('M216 46L186 42L178 60L190 76L176 92L186 110L174 128L212 126Z', PAPER),
    text(136, 64, [22, 20], 12, STONE, 3),
    text(196, 64, [16, 16], 12, STONE, 3),
    circle(132, 90, 7, NAVY),
    circle(216, 88, 7, NAVY),
    at(250, 150, rect(-6, -4, 12, 8, PAPER), 1, 30),
    at(270, 170, rect(-6, -4, 12, 8, PAPER), 1, -20),
    dash('M174 30V16M160 32l-6 -10M188 32l6 -10', RED),
  ),
  telephone: stage(
    'gold',
    200,
    at(
      214,
      120,
      path('M-52 34L-40 -20H40L52 34Z', RED) +
        circle(0, 8, 22, PAPER) +
        each([0, 45, 90, 135, 180, 225, 270, 315], (t) =>
          circle(
            Math.cos((t * Math.PI) / 180) * 14,
            8 + Math.sin((t * Math.PI) / 180) * 14,
            3.4,
            DARK,
          ),
        ) +
        path(
          'M-64 -30Q-62 -56 0 -56Q62 -56 64 -30V-18H36V-30Q0 -38 -36 -30V-18H-64Z',
          '#ae4d3e',
        ),
    ),
    dash('M150 40l-12 -10M214 40V22M278 40l12 -10', RED),
    cat(70, 168, 0.96, { mouth: 'open', look: 2, right: [150, 96] }),
  ),
  television: stage(
    'night',
    0,
    at(
      206,
      86,
      rect(-74, -52, 148, 100, DARK, 8) +
        rect(-66, -44, 132, 84, '#8fc0da', 4) +
        hill(0, 40, 132, 40, SAGE) +
        move(
          'translate(-26 -24) scale(.52)',
          head(FURS.ginger, { mouth: 'grin' }),
        ) +
        line('M-20 -52L-40 -78M20 -52L40 -78', SLATE, 4),
    ),
    rect(120, 140, 172, 12, WOOD, 3),
    line('M136 152V172M276 152V172', BARK, 6),
    cat(64, 172, 0.9, {
      eyes: 'open',
      mouth: 'smile',
      look: 2,
      right: [96, 128],
    }),
    rect(92, 116, 8, 20, DARK, 3),
  ),
  tent: stage(
    'night',
    0,
    pine(20, 150, 1.4),
    pine(300, 146, 1.4),
    at(
      190,
      166,
      tri(-86, 0, 86, 0, 0, -104, '#f0953f') +
        tri(-30, 0, 30, 0, 0, -80, '#7a3f1f') +
        move(
          'translate(-23 -52) scale(.46)',
          head(FURS.navy, { eyes: 'happy', mouth: 'smile' }),
        ),
    ),
    fire(76, 170, 0.8),
    line('M58 170L94 164M58 164L94 170', BARK, 6),
    moon(80, 34, 14),
    stars([
      [40, 60],
      [130, 24],
      [240, 30],
      [280, 60],
    ]),
  ),
  throat: stage(
    'rose',
    160,
    cat(110, 172, 1.14, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      left: [98, 118],
      right: [124, 118],
    }),
    circle(110, 112, 13, '#c95c4b66'),
    arrow(210, 108, 144, 108, RED, 8),
    at(
      258,
      164,
      rect(-18, -60, 36, 60, '#c9803f', 7) +
        rect(-20, -72, 40, 14, PAPER, 4) +
        rect(-18, -44, 36, 24, PAPER),
    ),
    dash('M150 80l12 -8M70 80l-12 -8', RED),
  ),
  throw: stage(
    'green',
    0,
    cat(90, 168, 1.02, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [140, 74],
      left: [42, 118],
      hat: cap(RED),
    }),
    circle(256, 60, 15, PAPER),
    curve('M247 50Q256 60 249 72M265 50Q256 60 263 72', RED, 2.5),
    dotted('M150 72Q196 40 236 54', PAPER, 4),
    dash('M150 60l12 -8M154 78h14', RED),
    sun(40, 34, 13),
  ),
  tongue: stage(
    'gold',
    160,
    cat(150, 176, 1.3, { eyes: 'happy', mouth: 'open' }),
    path('M138 88H162V112Q162 124 150 124Q138 124 138 112Z', '#e58a7c'),
    line('M150 90V112', '#c9675a', 3),
    at(
      248,
      130,
      path('M-26 0A26 26 0 1 1 26 0Z', CORAL) +
        path('M-22 0H22L0 50Z', '#d9a55a'),
    ),
  ),
  tooth: stage(
    'mint',
    200,
    at(
      214,
      90,
      path(
        'M-44 -44Q-20 -58 0 -46Q20 -58 44 -44Q60 -20 40 14Q36 56 22 58Q10 58 6 22Q0 12 -6 22Q-10 58 -22 58Q-36 56 -40 14Q-60 -20 -44 -44Z',
        PAPER,
      ) + curve('M-34 -24Q-32 -38 -18 -38', '#dfe6ea', 6),
    ),
    at(
      170,
      150,
      line('M-40 0H30', TEAL, 9) +
        rect(24, -20, 36, 15, SKY, 3) +
        rect(22, -7, 40, 10, TEAL, 4),
    ),
    cat(64, 168, 0.94, { mouth: 'grin', look: 2 }),
    star(276, 30, 0.8, GOLD),
    star(150, 40, 0.7, GOLD),
  ),
  tourist: stage(
    'sky',
    0,
    at(250, 166, line('M-28 0L0 -130L28 0M-20 -36H20M-10 -82H10', SLATE, 6)),
    cat(120, 170, 1, {
      eyes: 'happy',
      mouth: 'grin',
      left: [78, 122],
      right: [168, 92],
      hat: straw,
      shirt: CORAL,
      sleeve: '#cc7467',
      front:
        line('M34 74L50 96L66 74', DARK, 3) +
        rect(38, 94, 24, 16, DARK, 3) +
        circle(50, 102, 5, STONE),
    }),
    map(176, 92, 0.9, 8),
    at(66, 172, suitcase(0, 0, 0.8, TEAL)),
    cloud(60, 34, PAPER, 0.8),
    sun(180, 28, 12),
  ),
  toy: stage(
    'rose',
    0,
    at(
      230,
      168,
      circle(0, -26, 30, '#c98a4b') +
        circle(0, -72, 25, '#c98a4b') +
        circle(-20, -92, 9, '#c98a4b') +
        circle(20, -92, 9, '#c98a4b') +
        oval(0, -64, 11, 9, '#ecd2b0') +
        circle(-9, -76, 3, DARK) +
        circle(9, -76, 3, DARK) +
        oval(0, -67, 4, 3, DARK) +
        oval(0, -22, 16, 18, '#ecd2b0') +
        circle(-30, -38, 10, '#c98a4b') +
        circle(30, -38, 10, '#c98a4b') +
        circle(-18, -4, 11, '#c98a4b') +
        circle(18, -4, 11, '#c98a4b'),
    ),
    train(150, 162, 0.6, TEAL),
    cat(60, 170, 0.92, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [96, 122],
    }),
    at(290, 172, rect(-12, -24, 24, 24, RED, 3)),
    at(278, 148, rect(-10, -20, 20, 20, GOLD, 3)),
  ),
  train: stage(
    'green',
    0,
    wide(150, 60, '#b9a68a'),
    line('M-60 158H400', SLATE, 5),
    line(
      Array.from({ length: 24 }, (_, i) => `M${-60 + i * 20} 158V168`).join(''),
      BARK,
      5,
    ),
    train(110, 142, 1.3, RED),
    at(
      210,
      142,
      rect(-48, -62, 96, 56, TEAL, 5) +
        each([-34, -6, 22], (x) => rect(x, -52, 20, 20, '#dcebf2', 2)) +
        circle(-26, 0, 11, DARK) +
        circle(26, 0, 11, DARK),
    ),
    rect(150, 128, 18, 6, DARK),
    at(
      310,
      142,
      rect(-42, -62, 84, 56, GOLD, 5) +
        rect(-28, -52, 20, 20, '#dcebf2', 2) +
        circle(-22, 0, 11, DARK),
    ),
    each(
      [
        [60, 30, 10],
        [76, 18, 13],
        [100, 10, 15],
      ],
      ([x, y, r]) => circle(x, y, r, PAPER),
    ),
  ),
  trap: stage(
    'green',
    0,
    at(
      210,
      164,
      rect(-60, -10, 120, 12, WOOD, 3) +
        path('M-30 -10V-20L-4 -30Q2 -24 0 -10Z', '#f0bf5a') +
        curve('M40 -10Q40 -60 10 -66', SLATE, 5) +
        ring(40, -14, 6, SLATE, 4),
    ),
    mouse(110, 164, 1.2),
    drops([[126, 128, 0.6]]),
    thought(110, 70, 80, 50, 110, 118),
    at(110, 74, path('M-18 8V-4L14 -16Q20 -8 18 8Z', '#f0bf5a')),
    cat(284, 168, 0.8, { eyes: 'sly', mouth: 'smirk', look: -2 }),
  ),
  travel: stage(
    'sky',
    0,
    circle(190, 96, 56, '#6fa6c4'),
    path(
      'M150 70Q170 50 190 60Q200 74 180 84Q176 100 160 100Q146 90 150 70ZM204 90Q230 80 240 100Q230 130 212 134Q200 118 204 90ZM176 124Q190 118 190 134Q180 146 172 138Z',
      SAGE,
    ),
    plane(230, 40, 0.7, -16),
    dotted('M110 130Q120 40 196 40', RED),
    cat(64, 170, 0.92, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      left: [30, 126],
      right: [100, 90],
    }),
    suitcase(24, 172, 0.7, RED),
    boat(270, 160, 0.6, RED),
  ),
  tree: stage(
    'green',
    0,
    tree(200, 170, 2.9),
    cat(66, 172, 0.86, { mouth: 'open', look: 2 }),
    bird(240, 60, 0.7, RED, GOLD),
    circle(170, 70, 7, RED),
    circle(210, 40, 7, RED),
    circle(200, 90, 7, RED),
    sun(40, 32, 13),
  ),
  truck: stage(
    'sand',
    0,
    wide(150, 60, '#a2a9b9'),
    at(
      160,
      156,
      rect(-110, -100, 146, 92, TEAL, 5) +
        path('M42 -8V-70H74L100 -40V-8Z', RED) +
        path('M52 -40V-62H71L88 -40Z', '#dcebf2') +
        rect(-112, -12, 214, 9, DARK) +
        each(
          [-80, -48, 72],
          (x) => circle(x, 0, 15, DARK) + circle(x, 0, 6, STONE),
        ) +
        star(-38, -56, 2, PAPER),
    ),
    dash('M24 60H40M16 84H38', PAPER),
  ),
  wake: stage(
    'gold',
    0,
    bed(150, 172, 1.8, TEAL),
    cat(100, 126, 0.86, {
      eyes: 'happy',
      mouth: 'open',
      left: [60, 34],
      right: [140, 34],
      shadow: false,
    }),
    rect(104, 122, 128, 32, TEAL, 10),
    clock(276, 100, 24),
    circle(260, 76, 6, RED),
    circle(292, 76, 6, RED),
    dash('M250 66l-8 -8M302 66l8 -8M276 66V54', RED),
    pane(214, 44, 60, 50, SKY),
    sun(214, 44, 10),
  ),
  walk: stage(
    'green',
    0,
    path('M-60 146H400V172H-60Z', '#ecd9b0'),
    cat(130, 168, 1, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [174, 122],
    }),
    dog(246, 168, 1.1, {}),
    curve('M174 122Q200 146 220 134', RED, 3),
    tree(40, 146, 1.1),
    sun(280, 32, 13),
    at(80, 172, oval(-8, 0, 5, 3, '#c9a878')),
    oval(52, 170, 5, 3, '#c9a878'),
  ),
  wall: stage(
    'sand',
    0,
    bricks(96, 172, 13, 10, '#d9836f'),
    cat(56, 172, 0.9, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      right: [100, 108],
    }),
    move(
      'translate(180 0) scale(.5)',
      head(FURS.white, { eyes: 'happy', mouth: 'grin' }),
    ),
  ),
  wash: stage(
    'mint',
    160,
    at(196, 168, path('M-74 -44H74Q70 -4 40 0H-40Q-70 -4 -74 -44Z', SKY)),
    cat(196, 150, 0.8, {
      ...GINGER,
      eyes: 'closed',
      mouth: 'smile',
      left: [160, 124],
      right: [232, 124],
      shadow: false,
    }),
    path('M122 124H270Q266 164 236 168H156Q126 164 122 124Z', SKY),
    each(
      [
        [140, 122, 13],
        [164, 118, 15],
        [190, 122, 13],
        [216, 118, 15],
        [246, 122, 13],
        [190, 40, 9],
        [204, 46, 11],
        [260, 70, 7],
        [276, 50, 5],
      ],
      ([x, y, r]) => circle(x, y, r, PAPER),
    ),
    cat(74, 168, 0.94, { mouth: 'smile', look: 2, right: [160, 80] }),
    rect(152, 70, 22, 13, '#f0bf5a', 5),
  ),
  water: stage(
    'sky',
    160,
    at(
      200,
      86,
      path(
        'M0 -72Q48 -8 44 22Q38 60 0 60Q-38 60 -44 22Q-48 -8 0 -72Z',
        '#6fa6c4',
      ) + curve('M-24 22Q-22 42 -4 44', '#cfe6f0', 7),
    ),
    cat(70, 168, 0.96, { mouth: 'open', look: 2, right: [140, 110] }),
    drops([
      [140, 40, 0.9],
      [270, 50, 0.9],
      [284, 110, 0.8],
    ]),
    oval(200, 170, 60, 6, '#8fc0da'),
  ),
  wheel: stage(
    'sand',
    200,
    ring(214, 96, 58, BARK, 13),
    each([0, 30, 60, 90, 120, 150], (t) =>
      at(214, 96, line('M-54 0H54', WOOD, 6), 1, t),
    ),
    circle(214, 96, 14, BARK),
    circle(214, 96, 5, GOLD),
    curve('M150 36Q170 14 200 14', RED, 5),
    tri(198, 6, 214, 14, 198, 22, RED),
    cat(70, 168, 0.96, { mouth: 'open', look: 2, right: [152, 110] }),
  ),
  whisper: stage(
    'lilac',
    160,
    cat(120, 168, 1, {
      eyes: 'closed',
      mouth: 'open',
      look: 2,
      right: [162, 96],
    }),
    cat(220, 168, 1, { ...WHITE, eyes: 'open', mouth: 'open', look: -2 }),
    path('M154 78Q170 84 168 104Q158 110 150 104Z', NAVY),
    cat(290, 176, 0.4, { ...GREY, mouth: 'flat', look: -2 }),
    dotted('M150 60Q168 48 180 66', RED, 3.5),
  ),
  wind: stage(
    'sky',
    0,
    curve(
      'M-60 60H110Q140 60 136 40Q124 24 110 40M-60 86H210Q246 86 240 60Q226 40 208 58M-60 112H150Q180 112 176 134Q164 150 150 136',
      PAPER,
      7,
    ),
    at(
      264,
      170,
      line('M0 0Q4 -50 24 -80', BARK, 9) +
        circle(40, -88, 24, SAGE) +
        circle(62, -80, 17, SAGE) +
        circle(54, -100, 16, SAGE),
    ),
    at(
      80,
      168,
      cat(0, 0, 0.9, {
        eyes: 'closed',
        brows: 'sad',
        mouth: 'open',
        left: [36, -40],
        right: [44, -50],
      }),
      1,
      -10,
    ),
    at(196, 24, straw, 0.5, 30),
    leaf(230, 120, 0.8, 70, '#c98a4b'),
    leaf(180, 160, 0.7, 100, '#c98a4b'),
  ),
  window: stage(
    'gold',
    0,
    rect(120, 20, 150, 120, PAPER, 3),
    rect(128, 28, 64, 50, '#a9cbd8'),
    rect(198, 28, 64, 50, '#a9cbd8'),
    rect(128, 84, 64, 48, '#a9cbd8'),
    rect(198, 84, 64, 48, '#a9cbd8'),
    circle(230, 52, 11, '#f0bf5a'),
    at(160, 132, tree(0, 0, 0.6)),
    rect(112, 138, 166, 9, WOOD, 2),
    flower(256, 138, 20, CORAL, 1.3),
    cat(60, 172, 0.92, { mouth: 'smile', look: 2, right: [118, 112] }),
  ),
  wine: stage(
    'rose',
    200,
    at(
      180,
      164,
      path(
        'M-13 -130H13V-92Q32 -80 32 -58V0H-32V-58Q-32 -80 -13 -92Z',
        '#4f6b52',
      ) +
        rect(-15, -138, 30, 18, RED, 3) +
        rect(-32, -50, 64, 34, CREAM) +
        star(0, -33, 1, RED),
    ),
    at(
      256,
      164,
      path(
        'M-28 -96H28Q30 -44 4 -38V-6H22V0H-22V-6H-4V-38Q-30 -44 -28 -96Z',
        '#ffffffbb',
      ) + path('M-27 -72H27Q22 -44 0 -44Q-22 -44 -27 -72Z', '#8a2f45'),
    ),
    cat(66, 168, 0.96, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [140, 112],
    }),
    each(
      [
        [290, 160],
        [302, 160],
        [296, 170],
        [308, 170],
        [302, 178],
      ],
      ([x, y]) => circle(x, y, 6, MAUVE),
    ),
  ),
  wing: stage(
    'sky',
    0,
    cat(160, 160, 1, { eyes: 'open', mouth: 'grin', shadow: false }),
    path(
      'M134 100Q80 20 20 44Q30 60 24 74Q40 80 38 94Q56 98 60 112Q90 128 136 122Z',
      PAPER,
    ),
    path(
      'M186 100Q240 20 300 44Q290 60 296 74Q280 80 282 94Q264 98 260 112Q230 128 184 122Z',
      PAPER,
    ),
    line(
      'M50 66L120 104M56 88L122 112M270 66L200 104M264 88L198 112',
      '#dfe3ea',
      3,
    ),
    cat(160, 160, 1, { eyes: 'open', mouth: 'grin', shadow: false }),
    cloud(50, 150, PAPER, 0.8),
    cloud(276, 150, PAPER, 0.8),
  ),
  winner: stage(
    'gold',
    160,
    rect(120, 128, 80, 60, GOLD, 3),
    rect(40, 146, 80, 60, STONE, 3),
    rect(200, 154, 80, 60, '#c9803f', 3),
    star(160, 150, 1.4, PAPER),
    cat(160, 130, 0.86, {
      eyes: 'happy',
      mouth: 'grin',
      left: [120, 40],
      right: [200, 40],
      front: medal(50, 106, 0.9),
      shadow: false,
    }),
    cat(80, 148, 0.66, { ...WHITE, mouth: 'smile', look: 2, shadow: false }),
    cat(240, 156, 0.66, { ...GINGER, mouth: 'smile', look: -2, shadow: false }),
    trophy(204, 46, 0.7),
    each(
      [
        [60, 30, RED],
        [100, 20, TEAL],
        [250, 24, MAUVE],
        [280, 50, CORAL],
        [30, 60, GOLD],
      ],
      ([x, y, c], i) => at(x, y, rect(-5, -3, 10, 6, c, 1), 1, i * 40),
    ),
  ),
  winter: stage(
    'snow',
    0,
    house(230, 156, 1.4, '#c98a6b', PAPER),
    pine(60, 150, 1.2, '#7aa088'),
    pine(300, 160, 1.1, '#7aa088'),
    path('M-1000 156Q100 140 220 158T1320 150V400H-1000Z', PAPER),
    cat(130, 172, 0.94, {
      eyes: 'closed',
      mouth: 'smile',
      left: [116, 132],
      right: [144, 132],
      shirt: RED,
      sleeve: '#ae4d3e',
      hat:
        path('M16 30Q18 -6 50 -8Q82 -6 84 30Z', TEAL) +
        rect(12, 24, 76, 11, PAPER, 5) +
        circle(50, -10, 8, PAPER),
      front: rect(22, 72, 56, 11, GOLD, 5),
    }),
    each(
      [
        [30, 40],
        [80, 20],
        [130, 14],
        [180, 50],
        [270, 30],
        [300, 70],
        [40, 90],
        [200, 20],
      ],
      ([x, y]) => circle(x, y, 3.6, PAPER),
    ),
  ),
  wood: stage(
    'green',
    0,
    at(
      210,
      170,
      each(
        [
          [-40, -16],
          [0, -16],
          [40, -16],
          [-20, -50],
          [20, -50],
          [0, -84],
        ],
        ([x, y]) =>
          circle(x, y, 19, BARK) +
          circle(x, y, 14, '#dcb98a') +
          ring(x, y, 8, '#b98d5e', 2) +
          ring(x, y, 3, '#b98d5e', 2),
      ),
    ),
    cat(80, 168, 0.98, {
      mouth: 'smile',
      look: 2,
      right: [126, 80],
      left: [44, 126],
    }),
    line('M126 110L130 40', WOOD, 6),
    path('M130 38Q160 30 158 60L132 58Z', SLATE),
    pine(300, 150, 1.2),
  ),
  wound: stage(
    'rose',
    160,
    cat(150, 168, 1.1, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      right: [232, 104],
      left: [196, 124],
    }),
    rect(196, 98, 26, 18, PAPER, 4),
    line('M202 107H216M209 101V113', RED, 4),
    drops([[230, 128, 0.8]], RED),
    bandage(170, 50, 30, 0.8),
    dash('M240 84l8 -10M248 100h12', RED),
  ),
  wrap: stage(
    'mint',
    160,
    box(214, 164, 90, 70),
    path('M160 160L176 90H252L276 160Z', RED),
    each(
      [
        [190, 110],
        [220, 104],
        [246, 118],
        [200, 136],
        [234, 140],
      ],
      ([x, y]) => star(x, y, 0.7, GOLD),
    ),
    path('M160 160L190 168H250L276 160L262 176H176Z', '#ae4d3e'),
    at(
      290,
      70,
      rect(-10, -40, 20, 80, RED, 9) + oval(0, -38, 10, 5, PAPER),
      1,
      20,
    ),
    cat(80, 168, 1, {
      mouth: 'smile',
      look: 2,
      left: [110, 128],
      right: [174, 100],
    }),
    curve('M196 90Q210 60 224 88Q240 60 250 88', GOLD, 5),
  ),
  write: stage(
    'sand',
    160,
    table(200, 176, 200, 40),
    page(210, 126, 76, 40, 0),
    cat(100, 168, 1.02, {
      mouth: 'flat',
      look: 2,
      right: [196, 104],
      left: [62, 126],
    }),
    line('M194 112L216 72', GOLD, 6),
    line('M192 116L194 112', DARK, 5),
    at(
      280,
      136,
      rect(-10, -20, 20, 20, DARK, 4) + line('M0 -20L10 -48', BARK, 4),
    ),
  ),
}
