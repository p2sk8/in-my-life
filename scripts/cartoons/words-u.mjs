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
  coin,
  cloud,
  heart,
  star,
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
  fire,
  rays,
  sun,
  mouse,
  crown,
  helmet,
  glasses,
  chefHat,
  stage,
  sea,
  dash,
  moon,
  stars,
  bed,
  door,
  pane,
  boat,
  candle,
  lamp,
  page,
  bird,
  dog,
  mug,
  steamUp,
  bowl,
  plate,
  pot,
  milk,
  flag,
  hill,
  cactus,
  leaf,
  balloon,
  castle,
  DOCTOR,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  note,
  sheep,
  pig,
  hen,
  umbrellaUp,
  straw,
} from './extra.mjs'

export const WORDS_U = {
  baby: stage(
    'rose',
    160,
    cat(160, 172, 0.9, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      shirt: SKY,
      sleeve: '#86a8ba',
      trousers: PAPER,
      left: [130, 130],
      right: [190, 130],
      hat:
        path('M22 18Q50 -14 78 18Q64 10 50 12Q36 10 22 18Z', SKY) +
        circle(50, 0, 5, PAPER),
    }),
    oval(160, 119, 9, 6, CORAL),
    circle(160, 119, 3, RED),
    milk(236, 170, 1),
    at(80, 166, circle(0, -8, 12, GOLD) + rect(-3, -34, 6, 20, RED, 3)),
    heart(100, 40, 0.8),
    heart(222, 40, 0.8),
  ),
  beach: stage(
    'sky',
    0,
    wide(96, 60, '#6fa6c4'),
    wide(134, 80, '#ecd2a0'),
    sun(60, 36, 16),
    umbrellaUp(214, 100, 1.4),
    rect(170, 160, 96, 10, TEAL, 4),
    cat(120, 168, 0.8, {
      eyes: 'happy',
      mouth: 'grin',
      shirt: CORAL,
      sleeve: '#cc7467',
      hat: straw,
    }),
    circle(60, 160, 14, RED),
    path('M46 160A14 14 0 0 1 74 160Z', PAPER),
    line('M20 116q10 -8 20 0t20 0M270 118q10 -8 20 0t20 0', PAPER, 3),
    at(286, 166, star(0, 0, 1, CORAL)),
  ),
  bed: stage(
    'night',
    0,
    moon(270, 34, 14),
    stars([
      [40, 30],
      [120, 20],
      [210, 40],
    ]),
    bed(160, 172, 2, TEAL),
    move(
      'translate(46 38) scale(.8)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
  ),
  bell: stage(
    'gold',
    200,
    at(
      216,
      116,
      path(
        'M-50 20Q-36 6 -36 -30Q-34 -66 0 -68Q34 -66 36 -30Q36 6 50 20Z',
        GOLD,
      ) +
        rect(-54, 16, 108, 9, '#b98a38', 4) +
        circle(0, 34, 10, '#b98a38') +
        ring(0, -76, 8, '#b98a38', 5),
    ),
    cat(76, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [140, 124],
    }),
    line('M140 124L206 146', RED, 4),
    curve(
      'M150 60Q140 76 150 92M284 60Q294 76 284 92M136 50Q120 76 136 102M298 50Q314 76 298 102',
      RED,
      4,
    ),
  ),
  bike: stage(
    'green',
    0,
    wide(150, 60, '#ecd9b0'),
    at(
      156,
      146,
      cat(0, -6, 0.86, {
        eyes: 'happy',
        mouth: 'grin',
        look: 2,
        left: [28, -40],
        right: [46, -44],
        shadow: false,
        hat: helmet(RED),
      }) +
        ring(-44, 6, 24, DARK, 5) +
        ring(56, 6, 24, DARK, 5) +
        line('M-44 6L-8 -14L44 -34L56 6M-8 -14L10 8L44 -34M10 8H-44', RED, 6) +
        line('M44 -34L48 -48H36', DARK, 5),
    ),
    tree(30, 150, 1.1),
    dash('M76 90H98M66 104H92', PAPER),
    sun(282, 32, 13),
  ),
  bird: stage(
    'sky',
    0,
    line('M-60 140H400', BARK, 11),
    leaf(60, 136, 1, 30),
    leaf(270, 136, 1, -20),
    bird(170, 98, 2.8, CORAL, RED),
    line('M160 126V138M178 126V138', GOLD, 5),
    note(96, 60),
    note(72, 86),
    cloud(260, 34, PAPER, 0.8),
  ),
  boat: stage(
    'sky',
    0,
    sea(130),
    boat(180, 146, 2.1),
    cat(140, 122, 0.5, {
      eyes: 'happy',
      mouth: 'grin',
      right: [162, 82],
      shadow: false,
    }),
    path('M120 128H190V146H126Z', RED),
    sun(50, 38, 16),
    cloud(280, 40, PAPER, 0.7),
    wide(146, 1200, '#6f9fb8'),
    line('M40 160q10 -8 20 0t20 0M230 164q10 -8 20 0t20 0', PAPER, 3),
  ),
  bone: stage(
    'green',
    160,
    at(
      200,
      70,
      line('M-46 14L46 -14', PAPER, 19) +
        circle(-54, 6, 14, PAPER) +
        circle(-48, 26, 14, PAPER) +
        circle(54, -6, 14, PAPER) +
        circle(48, -26, 14, PAPER),
    ),
    dog(118, 172, 1.2),
    star(270, 40, 0.8, GOLD),
    star(130, 36, 0.8, GOLD),
  ),
  book: stage(
    'blue',
    160,
    at(
      200,
      150,
      path('M-70 -80Q-34 -96 0 -78V0Q-34 -18 -70 -4Z', PAPER) +
        path('M70 -80Q34 -96 0 -78V0Q34 -18 70 -4Z', '#ece6d8') +
        path(
          'M-78 -74V6Q-34 -10 0 8Q34 -10 78 6V-74L70 -76V-4Q34 -18 0 0Q-34 -18 -70 -4V-76Z',
          RED,
        ) +
        line(
          'M-58 -62Q-34 -70 -12 -60M-58 -46Q-34 -54 -12 -44M-58 -30Q-34 -38 -12 -28M58 -62Q34 -70 12 -60M58 -46Q34 -54 12 -44M58 -30Q34 -38 12 -28',
          '#b9c0cc',
          3,
        ),
    ),
    cat(66, 168, 0.94, {
      mouth: 'smile',
      look: 2,
      right: [118, 126],
      hat: glasses(),
    }),
  ),
  bottle: stage(
    'mint',
    200,
    at(
      216,
      166,
      path(
        'M-14 -136H14V-104Q36 -92 36 -66V-8Q36 0 28 0H-28Q-36 0 -36 -8V-66Q-36 -92 -14 -104Z',
        '#ffffff99',
      ) +
        path('M-36 -58H36V-8Q36 0 28 0H-28Q-36 0 -36 -8Z', '#8fc0da') +
        rect(-17, -146, 34, 14, RED, 4) +
        rect(-36, -50, 72, 26, PAPER) +
        drops([[0, -36]]) +
        line('M-24 -84V-66', PAPER, 5),
    ),
    cat(82, 168, 1, { mouth: 'open', look: 2, right: [172, 112] }),
  ),
  bowl: stage(
    'gold',
    200,
    bowl(214, 160, 130, RED, '#e0a368'),
    steamUp(190, 94, PAPER),
    steamUp(236, 94, PAPER),
    cat(76, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [134, 116],
    }),
    line('M250 66L212 112M264 70L222 112', BARK, 4),
  ),
  box: stage(
    'sand',
    160,
    cat(160, 134, 1, {
      mouth: 'grin',
      eyes: 'open',
      left: [126, 100],
      right: [194, 100],
      shadow: false,
    }),
    box(160, 172, 130, 66),
    path('M95 106L60 90L74 122L95 124ZM225 106L260 90L246 122L225 124Z', WOOD),
    star(60, 44, 0.8, GOLD),
    star(262, 44, 0.8, GOLD),
  ),
  bread: stage(
    'gold',
    200,
    table(214, 172, 190, 44),
    path('M150 128Q142 94 170 94H200Q228 94 220 128Z', '#c98a4b'),
    path('M156 126Q150 100 172 100H198Q220 100 214 126Z', '#f0cf9a'),
    path('M214 128Q210 100 234 98Q262 96 262 128Z', '#c98a4b'),
    path('M220 128Q218 104 236 103Q256 102 256 128Z', '#f0cf9a'),
    at(
      280,
      128,
      rect(-3, -44, 6, 30, STONE, 2) + rect(-4, -18, 8, 18, BARK, 2),
    ),
    cat(72, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [140, 112],
    }),
    steamUp(186, 80, PAPER),
  ),
  breakfast: stage(
    'gold',
    160,
    sun(44, 34, 15),
    table(170, 176, 260, 44),
    cat(170, 154, 0.96, {
      eyes: 'happy',
      mouth: 'grin',
      left: [130, 124],
      right: [220, 96],
      shadow: false,
    }),
    rect(40, 132, 260, 50, WOOD, 5),
    plate(170, 132, 90),
    at(158, 126, oval(0, 0, 18, 7, PAPER) + circle(0, -3, 6, '#f0bf5a')),
    at(188, 126, oval(0, 0, 14, 6, PAPER) + circle(0, -3, 5, '#f0bf5a')),
    mug(88, 130, 1.1, RED),
    steamUp(88, 100, PAPER),
    at(256, 130, path('M-12 -32H12L9 0H-9Z', '#f0a93a')),
    line('M220 96V72M214 72V84H226V72', SLATE, 3.5),
  ),
  bridge: stage(
    'sky',
    0,
    wide(140, 1200, '#6f9fb8'),
    rect(-80, 104, 480, 13, RED),
    rect(70, 30, 14, 130, RED),
    rect(236, 30, 14, 130, RED),
    curve('M-80 60Q0 110 77 34Q160 140 243 34Q320 110 400 60', RED, 5),
    line(
      'M100 62V104M120 78V104M140 86V104M160 88V104M180 86V104M200 78V104M220 62V104M50 62V104M30 74V104M270 62V104M290 74V104',
      RED,
      2.5,
    ),
    car(110, 102, 0.6, TEAL),
    cat(180, 106, 0.4, { mouth: 'grin', shadow: false }),
    line('M100 160q10 -8 20 0t20 0M180 170q10 -8 20 0t20 0', PAPER, 3),
    sun(160, 24, 10),
  ),
  bury: stage(
    'green',
    0,
    wide(120, 1200, '#8a603f'),
    path('M150 120Q170 170 210 170Q250 170 270 120Z', '#5c3f24'),
    box(210, 162, 44, 28),
    coin(200, 130, 6),
    coin(218, 132, 6),
    path('M270 122Q284 92 306 96Q326 100 334 122Z', '#7a5230'),
    cat(90, 122, 0.86, {
      mouth: 'smile',
      look: 2,
      right: [136, 74],
      left: [116, 92],
      shadow: false,
    }),
    line('M124 54L176 104', WOOD, 6),
    path('M168 100L188 98L190 118L176 116Z', SLATE),
    at(176, 90, oval(0, 0, 13, 7, '#7a5230')),
  ),
  bus: stage(
    'blue',
    0,
    wide(150, 60, '#a2a9b9'),
    rect(36, 36, 248, 116, RED, 14),
    rect(50, 52, 184, 44, '#dcebf2', 5),
    rect(244, 52, 30, 94, '#dcebf2', 4),
    each(
      [
        [62, 'navy'],
        [106, 'white'],
        [150, 'ginger'],
        [194, 'grey'],
      ],
      ([x, f]) =>
        move(
          `translate(${x - 4} 56) scale(.38)`,
          head(FURS[f], { eyes: 'happy', mouth: 'smile' }),
        ),
    ),
    rect(36, 110, 208, 8, PAPER),
    circle(84, 154, 15, DARK),
    circle(84, 154, 6, STONE),
    circle(214, 154, 15, DARK),
    circle(214, 154, 6, STONE),
    circle(278, 134, 5, '#f5cf6b'),
  ),
  cake: stage(
    'rose',
    160,
    at(
      200,
      160,
      rect(-60, -40, 120, 40, '#ecd2a0', 5) +
        path(
          'M-60 -40H60V-26Q50 -14 40 -26Q30 -14 20 -26Q10 -14 0 -26Q-10 -14 -20 -26Q-30 -14 -40 -26Q-50 -14 -60 -26Z',
          CORAL,
        ) +
        rect(-42, -70, 84, 32, '#ecd2a0', 5) +
        rect(-42, -74, 84, 12, PAPER, 5) +
        oval(0, 2, 74, 7, PAPER),
    ),
    each([174, 200, 226], (x) => candle(x, 88, 22)),
    cat(74, 168, 0.96, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [38, 108],
      right: [112, 108],
    }),
    each(
      [
        [120, 24, TEAL],
        [150, 40, GOLD],
        [260, 30, MAUVE],
        [290, 50, RED],
      ],
      ([x, y, c], i) => at(x, y, rect(-5, -3, 10, 6, c, 1), 1, i * 40),
    ),
  ),
  camera: stage(
    'mint',
    200,
    at(
      214,
      96,
      rect(-64, -40, 128, 84, DARK, 12) +
        rect(-26, -54, 52, 20, DARK, 5) +
        circle(0, 2, 32, STONE) +
        circle(0, 2, 25, '#2f3e5c') +
        circle(0, 2, 14, '#6fa6c4') +
        circle(-6, -5, 4, PAPER) +
        rect(-54, -30, 20, 9, RED, 2) +
        circle(48, -26, 6, '#f5cf6b'),
    ),
    rays(262, 40, 10, '#f0bf5a', 8, 5, 10),
    cat(74, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      left: [36, 100],
      right: [114, 110],
    }),
  ),
  carpet: stage(
    'rose',
    0,
    path('M70 116H250L310 180H10Z', RED),
    path('M86 122H234L286 172H34Z', GOLD),
    path('M96 126H224L268 166H52Z', RED),
    each(
      [
        [120, 146],
        [160, 146],
        [200, 146],
      ],
      ([x, y]) =>
        path(
          `M${x} ${y - 13}L${x + 16} ${y}L${x} ${y + 13}L${x - 16} ${y}Z`,
          GOLD,
        ),
    ),
    cat(160, 150, 0.84, { eyes: 'happy', mouth: 'smile', shadow: false }),
    pane(60, 78, 56, 50, SKY),
    lamp(272, 114, 1, TEAL),
  ),
  castle: stage(
    'sky',
    0,
    hill(160, 190, 420, 70, SAGE),
    castle(160, 150, 2.1),
    rect(44, 60, 26, 90, STONE),
    rect(250, 60, 26, 90, STONE),
    tri(36, 62, 78, 62, 57, 24, RED),
    tri(242, 62, 284, 62, 263, 24, RED),
    flag(160, 36, 30, RED),
    cat(230, 176, 0.5, { mouth: 'open', look: -2, hat: crown }),
    cloud(100, 26, PAPER, 0.7),
  ),
  celebrate: stage(
    'gold',
    160,
    cat(160, 168, 1, {
      eyes: 'happy',
      mouth: 'grin',
      left: [112, 72],
      right: [208, 72],
      hat: path('M30 20L50 -40L70 20Z', RED) + circle(50, -42, 6, GOLD),
    }),
    balloon(56, 80, 1.2, RED),
    balloon(268, 74, 1.2, TEAL),
    cat(60, 174, 0.62, { ...WHITE, eyes: 'happy', mouth: 'grin' }),
    cat(264, 174, 0.62, { ...GINGER, eyes: 'happy', mouth: 'grin' }),
    each(
      [
        [100, 26, TEAL],
        [130, 40, MAUVE],
        [220, 24, CORAL],
        [200, 44, SAGE],
        [20, 40, GOLD],
        [306, 40, GOLD],
      ],
      ([x, y, c], i) => at(x, y, rect(-5, -3, 10, 6, c, 1), 1, i * 40),
    ),
  ),
  chair: stage(
    'mint',
    200,
    at(
      220,
      168,
      line('M-34 0V-50M34 0V-50M-34 -50V-124M34 -124V-50', WOOD, 9) +
        rect(-42, -62, 84, 15, WOOD, 4) +
        line('M-34 -118H34M-34 -98H34M-34 -78H34', WOOD, 7) +
        rect(-36, -72, 72, 12, RED, 5),
    ),
    cat(84, 168, 1, { mouth: 'smile', look: 2, right: [174, 90] }),
  ),
  chase: stage(
    'green',
    0,
    mouse(270, 168, 1.1),
    at(
      110,
      164,
      cat(0, 0, 1, {
        eyes: 'sly',
        mouth: 'grin',
        look: 2,
        kick: true,
        left: [40, -70],
        right: [56, -52],
      }),
      1,
      14,
    ),
    dash('M20 90H46M14 106H42M24 122H48', PAPER),
    dash('M288 140H306M296 152H312', PAPER),
    dotted('M176 172H240', BARK),
    tree(200, 120, 0.7),
    sun(290, 30, 12),
  ),
  cheese: stage(
    'gold',
    200,
    at(
      216,
      160,
      path('M-70 0V-46L60 -86Q74 -66 70 -46V0Z', '#f0bf5a') +
        path('M-70 -46L60 -86Q74 -66 70 -46Z', '#f7d98a') +
        circle(-36, -20, 10, '#d9a441') +
        circle(10, -28, 8, '#d9a441') +
        circle(40, -14, 11, '#d9a441') +
        circle(-6, -8, 5, '#d9a441'),
    ),
    mouse(150, 172, 1),
    cat(66, 168, 0.96, {
      eyes: 'open',
      mouth: 'open',
      look: 2,
      left: [32, 110],
      right: [100, 110],
    }),
  ),
  chicken: stage(
    'green',
    0,
    hen(200, 164, 2.4),
    hen(104, 172, 0.7, '#f5cf6b'),
    hen(74, 174, 0.6, '#f5cf6b'),
    hen(134, 176, 0.6, '#f5cf6b'),
    at(276, 170, oval(0, -9, 9, 11, PAPER)),
    each(
      [
        [60, 178],
        [100, 178],
        [150, 180],
      ],
      ([x, y]) => circle(x, y, 2.4, GOLD),
    ),
    house(40, 140, 0.8),
    sun(110, 34, 14),
  ),
  chocolate: stage(
    'rose',
    200,
    at(
      214,
      96,
      rect(-50, -56, 100, 116, '#6f4428', 6) +
        each([-1, 0, 1], (a) =>
          each([-1, 0, 1], (b) =>
            rect(-15 + a * 31, -14 + b * 34 - 4, 28, 30, '#8a5636', 3),
          ),
        ) +
        path('M-54 20L-30 10L-6 22L20 10L54 22V66H-54Z', RED) +
        path(
          'M-54 20L-30 10L-6 22L20 10L54 22V30L20 18L-6 30L-30 18L-54 28Z',
          STONE,
        ),
      1,
      10,
    ),
    cat(76, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [150, 100],
    }),
    circle(98, 118, 4, '#8a5636'),
    heart(130, 36, 0.9),
  ),
  church: stage(
    'sky',
    0,
    rect(110, 84, 110, 82, PAPER),
    path('M100 86L165 42L230 86Z', RED),
    rect(144, 30, 42, 60, PAPER),
    path('M138 32L165 -4L192 32Z', RED),
    line('M165 -16V0M158 -10H172', GOLD, 3),
    path('M150 166V128Q165 108 180 128V166Z', BARK),
    each(
      [
        [126, 116],
        [204, 116],
      ],
      ([x, y]) =>
        path(
          `M${x - 8} ${y + 24}V${y}Q${x} ${y - 14} ${x + 8} ${y}V${y + 24}Z`,
          '#6fa6c4',
        ),
    ),
    circle(165, 56, 9, GOLD),
    tree(50, 164, 1.1),
    tree(280, 164, 1),
    cat(250, 176, 0.5, { mouth: 'smile', look: -2 }),
  ),
  climb: stage(
    'sky',
    0,
    tree(200, 170, 2.6),
    line('M200 170V90', BARK, 18),
    at(
      180,
      130,
      cat(0, 20, 0.8, {
        mouth: 'grin',
        look: 2,
        left: [6, -78],
        right: [26, -56],
        shadow: false,
        kick: true,
      }),
      1,
      6,
    ),
    bird(226, 50, 0.9, CORAL, RED),
    arrow(90, 140, 90, 50, RED, 6),
    cat(50, 176, 0.5, { ...WHITE, mouth: 'open', look: 2 }),
  ),
  clock: stage(
    'sand',
    200,
    circle(214, 88, 66, RED),
    circle(214, 88, 55, PAPER),
    line('M214 40V48M214 128V136M166 88H174M254 88H262', DARK, 4),
    line('M214 88V54M214 88L238 100', DARK, 6),
    circle(214, 88, 6, RED),
    circle(170, 30, 13, GOLD),
    circle(258, 30, 13, GOLD),
    line('M178 146L168 162M250 146L260 162', RED, 7),
    cat(74, 168, 0.98, { mouth: 'open', look: 2, right: [120, 110] }),
  ),
  coffee: stage(
    'gold',
    200,
    table(214, 174, 170, 38),
    mug(210, 134, 2.4, RED),
    steamUp(196, 66, PAPER),
    steamUp(224, 66, PAPER),
    each(
      [
        [150, 130],
        [160, 134],
        [266, 132],
        [276, 130],
      ],
      ([x, y]) => oval(x, y, 6, 4, BARK),
    ),
    cat(74, 168, 0.98, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      right: [150, 118],
    }),
  ),
  cook: stage(
    'rose',
    160,
    table(210, 174, 160, 40),
    rect(140, 124, 150, 12, SLATE, 3),
    pot(220, 124, 1.2),
    steamUp(208, 72, PAPER),
    steamUp(236, 72, PAPER),
    cat(100, 168, 1.04, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [196, 66],
      hat: chefHat,
      front: path('M34 88H66L70 114H30Z', PAPER),
    }),
    line('M194 62L212 88', WOOD, 5),
    at(156, 124, circle(0, -8, 8, RED) + leaf(0, -14, 0.3, 40)),
  ),
  crash: stage(
    'sand',
    0,
    wide(148, 60, '#a2a9b9'),
    at(84, 160, car(0, 0, 1.6, RED), 1, 8),
    at(236, 160, car(0, 0, 1.6, TEAL), 1, -8),
    rays(160, 124, 14, '#f0953f', 12, 7, 24),
    rays(160, 124, 6, '#f5cf6b', 10, 5, 14),
    each(
      [
        [130, 70],
        [186, 66],
        [160, 50],
      ],
      ([x, y], i) => at(x, y, rect(-6, -4, 12, 8, SLATE, 1), 1, i * 40),
    ),
    cat(40, 176, 0.4, { brows: 'sad', mouth: 'open', look: 2 }),
  ),
  cry: stage(
    'blue',
    160,
    cat(160, 170, 1.14, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      left: [118, 132],
      right: [202, 132],
    }),
    curve('M132 92Q124 110 122 146M188 92Q196 110 198 146', '#6fa6c4', 7),
    oval(112, 168, 30, 6, '#8fc0da'),
    oval(208, 168, 30, 6, '#8fc0da'),
    at(
      262,
      166,
      circle(0, -10, 9, CORAL) +
        path('M-9 -10A9 9 0 0 1 9 -10L0 14Z', '#d99a55'),
      1,
      110,
    ),
  ),
  curtain: stage(
    'gold',
    0,
    pane(160, 120, 120, 96, SKY),
    sun(182, 50, 11),
    line('M50 14H270', BARK, 7),
    path('M60 16H122Q132 90 92 158H60Z', RED),
    path('M260 16H198Q188 90 228 158H260Z', RED),
    line(
      'M78 20V150M98 20Q104 90 84 150M242 20V150M222 20Q216 90 236 150',
      '#ae4d3e',
      3,
    ),
    cat(160, 172, 0.72, {
      eyes: 'happy',
      mouth: 'smile',
      left: [116, 112],
      right: [204, 112],
    }),
  ),
  dance: stage(
    'lilac',
    0,
    at(
      100,
      166,
      cat(0, 0, 0.96, {
        eyes: 'happy',
        mouth: 'grin',
        kick: true,
        left: [-44, -86],
        right: [46, -46],
      }),
      1,
      -8,
    ),
    at(
      220,
      166,
      cat(0, 0, 0.94, {
        ...WHITE,
        eyes: 'happy',
        mouth: 'grin',
        left: [-48, -46],
        right: [44, -90],
      }),
      1,
      8,
    ),
    circle(160, 24, 16, STONE),
    line('M160 -20V8M146 20H174M148 28H172M154 10V38M166 10V38', PAPER, 2),
    note(40, 50, RED),
    note(282, 50, RED),
    note(130, 60, TEAL),
    note(196, 54, GOLD),
  ),
  desert: stage(
    'gold',
    0,
    wide(110, 1200, '#d9b27c'),
    path('M-1000 126Q60 84 180 126T400 110V400H-1000Z', '#e6c48f'),
    path('M-1000 160Q100 130 220 156T1320 150V400H-1000Z', '#d3a86c'),
    sun(250, 38, 20),
    cactus(70, 142, 1.3),
    cactus(280, 160, 0.9),
    at(
      170,
      156,
      line('M-18 -24L-20 0M-8 -24V0M14 -24V0M22 -24L24 0', '#b98a5a', 6) +
        path('M-30 -26Q-24 -56 -6 -40Q4 -60 20 -38Q30 -34 28 -22Z', '#b98a5a') +
        path(
          'M24 -30Q40 -30 40 -58Q46 -66 58 -58L56 -50H48Q48 -20 26 -20Z',
          '#b98a5a',
        ) +
        circle(48, -58, 2, DARK),
    ),
  ),
  dig: stage(
    'green',
    0,
    wide(136, 1200, '#8a603f'),
    path('M180 136Q190 176 226 176Q262 176 272 136Z', '#5c3f24'),
    at(
      130,
      146,
      cat(0, 0, 0.98, {
        brows: 'angry',
        mouth: 'flat',
        look: 2,
        left: [36, -26],
        right: [50, -60],
        shadow: false,
      }),
      1,
      10,
    ),
    line('M176 78L214 146', WOOD, 7),
    path('M204 144L224 136L234 158Q222 168 212 162Z', SLATE),
    each(
      [
        [240, 100, 7],
        [256, 84, 5],
        [262, 108, 6],
        [276, 96, 4],
      ],
      ([x, y, r]) => circle(x, y, r, '#7a5230'),
    ),
    path('M276 138Q290 112 312 114Q330 120 336 138Z', '#7a5230'),
    at(
      226,
      166,
      line('M-12 3L12 -3', PAPER, 5) +
        circle(-14, 0, 4, PAPER) +
        circle(-12, 6, 4, PAPER) +
        circle(14, 0, 4, PAPER) +
        circle(12, -6, 4, PAPER),
    ),
  ),
  dinner: stage(
    'night',
    160,
    pane(60, 70, 60, 54, '#59689a'),
    moon(60, 40, 9),
    table(160, 178, 270, 40),
    cat(100, 156, 0.86, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      shadow: false,
    }),
    cat(220, 156, 0.86, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      look: -2,
      shadow: false,
    }),
    rect(26, 138, 268, 50, RED, 6),
    candle(160, 138, 30),
    plate(92, 140, 60),
    fish(92, 134, 0.8, CORAL),
    plate(228, 140, 60),
    fish(228, 134, 0.8, CORAL),
    at(
      140,
      138,
      rect(-1.5, -12, 3, 12, PAPER) +
        path('M-7 -26H7Q6 -12 0 -12Q-6 -12 -7 -26Z', '#ffffffaa'),
    ),
    at(
      182,
      138,
      rect(-1.5, -12, 3, 12, PAPER) +
        path('M-7 -26H7Q6 -12 0 -12Q-6 -12 -7 -26Z', '#ffffffaa'),
    ),
  ),
  doctor: stage(
    'mint',
    160,
    cat(150, 168, 1.1, {
      ...DOCTOR,
      eyes: 'open',
      mouth: 'smile',
      left: [104, 122],
      right: [198, 108],
      front:
        line('M38 78Q36 104 50 104M62 78Q64 98 56 104', DARK, 3) +
        circle(52, 106, 5, SLATE),
    }),
    page(206, 92, 34, 44, 10),
    at(
      68,
      166,
      rect(-28, -40, 56, 40, RED, 6) +
        rect(-12, -48, 24, 10, '#ae4d3e', 3) +
        line('M0 -30V-10M-10 -20H10', PAPER, 7),
    ),
    heart(270, 60, 1.1, RED),
    line('M250 100H262L268 88L276 112L282 100H296', RED, 3.5),
  ),
  dog: stage(
    'green',
    160,
    dog(170, 170, 1.9),
    at(
      60,
      170,
      line('M-14 -6L14 -6', PAPER, 8) +
        circle(-17, -10, 6, PAPER) +
        circle(-17, -2, 6, PAPER) +
        circle(17, -10, 6, PAPER) +
        circle(17, -2, 6, PAPER),
    ),
    heart(236, 40, 1),
    sun(50, 38, 14),
  ),
  door: stage(
    'sand',
    0,
    door(200, 170, 100, 154, RED),
    rect(166, 34, 28, 46, '#ae4d3e', 3),
    rect(206, 34, 28, 46, '#ae4d3e', 3),
    rect(166, 92, 28, 60, '#ae4d3e', 3),
    rect(206, 92, 28, 60, '#ae4d3e', 3),
    circle(160, 100, 5, GOLD),
    cat(84, 168, 0.98, { mouth: 'open', look: 2, right: [146, 92] }),
    dash('M150 70l-8 -8M140 82h-12', RED),
    rect(150, 168, 100, 8, BARK, 2),
  ),
  dream: stage(
    'night',
    0,
    bed(150, 176, 1.4, TEAL),
    move(
      'translate(66 94) scale(.56)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    thought(214, 50, 170, 82, 130, 96),
    at(216, 56, fish(0, 0, 1.6, CORAL)),
    move(
      'translate(168 30) scale(.4)',
      head(FURS.navy, { eyes: 'happy', mouth: 'grin', hat: crown }),
    ),
    star(262, 32, 0.8, GOLD),
    star(248, 74, 0.6, GOLD),
    stars([
      [30, 24],
      [80, 50],
      [40, 80],
    ]),
  ),
  drink: stage(
    'mint',
    160,
    cat(150, 168, 1.12, { eyes: 'closed', mouth: 'flat', right: [190, 126] }),
    at(
      196,
      108,
      path('M-20 -24H20L14 32H-14Z', '#ffffffbb') +
        path('M-18 -8H18L14 32H-14Z', '#f0a93a'),
    ),
    curve('M190 98V74Q188 66 176 78L158 104', RED, 5),
    drops([
      [250, 60],
      [270, 84, 0.8],
      [60, 70],
    ]),
  ),
  drive: stage(
    'sky',
    0,
    path('M160 90L-120 200H440Z', '#a2a9b9'),
    line('M160 96V104M160 114V126M160 138V156', PAPER, 5),
    hill(50, 92, 160, 40, SAGE),
    hill(270, 92, 160, 50, '#a9bfa8'),
    at(
      160,
      172,
      rect(-66, -44, 132, 40, RED, 12) +
        path('M-50 -44L-34 -84H34L50 -44Z', RED) +
        path('M-40 -46L-28 -78H28L40 -46Z', '#dcebf2') +
        move(
          'translate(-19 -78) scale(.38)',
          head(FURS.navy, { eyes: 'open', mouth: 'grin' }),
        ) +
        circle(-50, -26, 8, '#f5cf6b') +
        circle(50, -26, 8, '#f5cf6b') +
        rect(-22, -28, 44, 10, DARK, 3) +
        rect(-60, -8, 22, 16, DARK, 4) +
        rect(38, -8, 22, 16, DARK, 4),
    ),
    sun(160, 34, 13),
  ),
  egg: stage(
    'gold',
    200,
    path('M150 170Q160 140 220 140Q282 140 290 170Z', BARK),
    line('M150 162Q220 178 288 162', '#7a5230', 4),
    at(190, 140, oval(0, -16, 20, 26, PAPER)),
    at(244, 140, oval(0, -16, 20, 26, '#ecd2b0')),
    at(217, 134, oval(0, -20, 23, 30, PAPER) + oval(-8, -32, 4, 7, '#ffffff')),
    path('M160 148Q220 166 280 148L286 166H154Z', '#7a5230'),
    hen(80, 164, 1.6),
  ),
  farm: stage(
    'sky',
    0,
    rect(176, 76, 100, 86, RED),
    path('M166 80L186 44H266L286 80Z', '#ae4d3e'),
    rect(204, 112, 44, 50, PAPER),
    line('M204 112L248 162M248 112L204 162', RED, 4),
    rect(216, 86, 20, 16, PAPER),
    pig(80, 168, 0.8),
    hen(142, 172, 0.8),
    sheep(126, 126, 0.6),
    sun(60, 34, 15),
    at(
      306,
      162,
      rect(-14, -92, 28, 92, STONE) +
        path('M-14 -92A14 14 0 0 1 14 -92Z', SLATE),
    ),
  ),
  farmer: stage(
    'gold',
    160,
    wide(150, 60, '#a87c55'),
    cat(140, 168, 1.08, {
      mouth: 'smile',
      shirt: RED,
      sleeve: '#ae4d3e',
      trousers: '#48688c',
      left: [98, 128],
      right: [194, 118],
      hat: straw,
      front:
        rect(36, 92, 28, 24, '#48688c', 3) +
        line('M38 94V80M62 94V80', '#48688c', 5),
    }),
    line('M194 172V56', WOOD, 6),
    line('M182 56V36M194 56V32M206 56V36M182 56H206', SLATE, 4.5),
    pig(268, 172, 0.7),
    at(
      48,
      168,
      path('M-20 -24H20L15 0H-15Z', WOOD) +
        circle(-8, -28, 8, '#e0793f') +
        circle(8, -28, 8, SAGE) +
        circle(0, -34, 7, RED),
    ),
    sun(270, 36, 14),
  ),
  fence: stage(
    'sky',
    0,
    line('M-60 104H400M-60 142H400', PAPER, 11),
    each([-50, -14, 22, 58, 94, 130, 166, 202, 238, 274, 310, 346], (x) =>
      path(`M${x} 172V84L${x + 11} 70L${x + 22} 84V172Z`, PAPER),
    ),
    move('translate(118 14) scale(.8)', head(FURS.navy, { mouth: 'grin' })),
    each([-50, -14, 22, 58, 94, 130, 166, 202, 238, 274, 310, 346], (x) =>
      path(`M${x} 172V84L${x + 11} 70L${x + 22} 84V172Z`, PAPER),
    ),
    flower(50, 176, 22, CORAL, 1.4),
    flower(260, 176, 26, GOLD, 1.4),
    sun(270, 34, 14),
  ),
  festival: stage(
    'night',
    0,
    curve('M-60 30Q60 70 160 34T400 30', BARK, 3),
    each(
      [
        [20, 48, RED],
        [70, 54, GOLD],
        [120, 48, TEAL],
        [200, 34, CORAL],
        [250, 42, GOLD],
        [300, 44, RED],
      ],
      ([x, y, c]) =>
        rect(x - 12, y, 24, 28, c, 11) +
        rect(x - 7, y - 3, 14, 5, DARK) +
        rect(x - 7, y + 26, 14, 5, DARK),
    ),
    rays(160, 40, 10, '#f5cf6b', 12, 4, 16),
    rays(236, 20, 6, CORAL, 10, 3, 10),
    each(
      [
        [56, WHITE],
        [130, {}],
        [200, GINGER],
        [270, BROWN],
      ],
      ([x, l]) =>
        cat(x, 172, 0.76, {
          ...l,
          eyes: 'happy',
          mouth: 'grin',
          left: [x - 34, 92],
          right: [x + 34, 92],
        }),
    ),
  ),
  fight: stage(
    'rose',
    160,
    cat(96, 168, 1.02, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      left: [80, 110],
      right: [150, 98],
    }),
    cat(228, 168, 1.02, {
      ...GINGER,
      brows: 'angry',
      mouth: 'open',
      look: -2,
      left: [174, 110],
      right: [244, 112],
    }),
    circle(152, 98, 12, NAVY),
    circle(172, 110, 12, '#d9925a'),
    rays(162, 60, 10, '#f0953f', 10, 5, 14),
    cloud(162, 164, '#ffffffaa', 0.9),
  ),
  fire: stage(
    'night',
    0,
    fire(170, 156, 2.4),
    line('M116 168L224 148M116 148L224 168', BARK, 12),
    circle(170, 110, 90, '#f5cf6b22'),
    cat(56, 172, 0.8, {
      mouth: 'smile',
      look: 2,
      left: [84, 128],
      right: [92, 122],
    }),
    stars([
      [40, 30],
      [100, 20],
      [270, 30],
      [290, 80],
    ]),
  ),
  fish: stage(
    'blue',
    0,
    wide(-1000, 2320, '#8fc0da'),
    wide(152, 60, '#ecd2a0'),
    fish(170, 80, 4, CORAL),
    fish(60, 50, 1, GOLD),
    fish(280, 130, 1, PAPER),
    each(
      [
        [70, 90, 6],
        [60, 74, 4],
        [80, 64, 5],
      ],
      ([x, y, r]) => circle(x, y, r, '#dcebf2'),
    ),
    curve('M30 156q8 -14 0 -28t0 -28M290 156q-8 -12 0 -24t0 -20', SAGE, 6),
    star(120, 164, 0.9, RED),
  ),
}
