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
  shade,
  FURS,
  head,
  cat,
  WHITE,
  GINGER,
  BROWN,
  GREY,
  coin,
  text,
  cloud,
  heart,
  star,
  tri,
  at,
  drops,
  fish,
  yarn,
  cross,
  arrow,
  box,
  house,
  tree,
  car,
  sack,
  cake,
  flower,
  trophy,
  fire,
  rays,
  sun,
  rain,
  mouse,
  crown,
  helmet,
  glasses,
  policeHat,
  SUIT,
  stage,
  dash,
  moon,
  stars,
  door,
  pane,
  candle,
  page,
  key,
  suitcase,
  bird,
  bee,
  bottle,
  flag,
  bricks,
  hill,
  cactus,
  leaf,
  mic,
  medal,
  gift,
  sword,
  shieldUp,
  bolt,
  tornado,
  germ,
  syringe,
  rock,
  ghost,
  DOCTOR,
} from './art.mjs'

const dotted = (d, color, w = 4) =>
  line(d, color, w).replace('fill', 'stroke-dasharray="2 9" fill')
const ring = (x, y, r, color, w) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`
const curve = (d, color, w = 5) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
const note = (x, y, color = NAVY) =>
  at(x, y, oval(-4, 8, 6, 4.5, color) + line('M1 7V-10Q8 -8 9 0', color, 3))
const straw =
  path('M20 24Q24 -2 50 -2Q76 -2 80 24Z', '#e6c680') +
  oval(50, 25, 48, 7, '#e6c680')
const robberMask =
  path('M8 46Q50 34 92 46V68Q72 76 50 66Q28 76 8 68Z', DARK) +
  oval(31, 57, 9, 7, PAPER) +
  oval(69, 57, 9, 7, PAPER) +
  circle(33, 57, 4, DARK) +
  circle(71, 57, 4, DARK)
const palm = (x, y, s = 1) =>
  at(
    x,
    y,
    line('M0 0Q8 -40 0 -74', BARK, 8) +
      leaf(0, -70, 1.4, 80) +
      leaf(0, -70, 1.4, -80) +
      leaf(0, -70, 1.4, 34) +
      leaf(0, -70, 1.4, -34),
    s,
  )
export const WORDS_T = {
  sunrise: stage(
    'gold',
    0,
    wide(-1000, 1080, '#f8d9bd'),
    wide(80, 1200, '#6f9fb8'),
    circle(160, 80, 40, '#f0a35a'),
    rays(160, 80, 48, '#f0a35a', 18, 5, 13),
    wide(96, 1200, '#6f9fb8'),
    arrow(160, 90, 160, 50, PAPER, 6),
    line('M130 112H190M140 126H180M150 140H170', '#f8d9bd', 4),
    cat(60, 176, 0.72, {
      eyes: 'closed',
      mouth: 'open',
      look: 2,
      left: [28, 88],
      right: [92, 88],
    }),
    bird(260, 40, 0.8, PAPER, STONE),
    bird(236, 60, 0.6, PAPER, STONE),
  ),
  sunset: stage(
    'rose',
    0,
    wide(-1000, 1050, '#8c6f9c'),
    wide(50, 30, '#c9808c'),
    wide(78, 24, '#e8a37c'),
    circle(170, 92, 32, '#f0793f'),
    wide(100, 1200, '#4a5480'),
    line('M140 114H200M150 128H190M158 142H182', '#e8a37c', 4),
    palm(284, 176, 1.3),
    cat(80, 174, 0.66, { mouth: 'smile', look: 2 }),
    cat(122, 174, 0.6, { ...WHITE, mouth: 'smile', look: 1 }),
    stars([
      [40, 20],
      [240, 16],
      [90, 30],
    ]),
  ),
  tailor: stage(
    'lilac',
    160,
    at(
      230,
      168,
      line('M0 0V-40', BARK, 6) +
        line('M-20 0H20', BARK, 6) +
        path('M-34 -110Q0 -124 34 -110L28 -40H-28Z', SLATE) +
        path('M-10 -114L0 -92L10 -114Z', PAPER) +
        path('M-3 -98H3L5 -60L0 -54L-5 -60Z', RED) +
        circle(0, -124, 7, BARK),
    ),
    cat(84, 168, 1, {
      mouth: 'smile',
      look: 2,
      right: [190, 90],
      left: [54, 130],
      hat: glasses(),
      front: line('M36 80Q34 100 38 116M64 80Q66 100 62 116', GOLD, 5),
    }),
    line('M188 88L202 96', STONE, 4),
    dotted('M206 70V120', PAPER, 2.5),
    at(
      44,
      128,
      line('M-6 -6L12 10M-6 10L12 -6', STONE, 4) +
        ring(-10, -8, 5, RED, 3) +
        ring(-10, 12, 5, RED, 3),
    ),
  ),
  telescope: stage(
    'night',
    0,
    stars([
      [40, 24],
      [90, 40],
      [200, 20],
      [240, 60],
      [290, 90],
      [160, 40],
    ]),
    circle(270, 40, 18, '#f5cf6b'),
    `<ellipse cx="270" cy="40" rx="30" ry="7" fill="none" stroke="${CREAM}" stroke-width="3"/>`,
    at(
      166,
      104,
      rect(-40, -11, 50, 22, SLATE, 4) +
        rect(8, -15, 48, 30, TEAL, 4) +
        rect(52, -18, 9, 36, GOLD, 2) +
        rect(-48, -7, 10, 14, DARK, 2),
      1,
      -30,
    ),
    line('M166 112L140 172M166 112L196 172M166 112V172', BARK, 5),
    cat(84, 170, 0.96, {
      eyes: 'open',
      mouth: 'open',
      look: 2,
      right: [120, 128],
    }),
  ),
  tempt: stage(
    'rose',
    0,
    at(262, 120, line('M-90 -84H0V60', BARK, 5)),
    line('M172 36V60', DARK, 2.5),
    cake(172, 90, 1),
    cat(90, 168, 1, {
      eyes: 'open',
      mouth: 'open',
      look: 2,
      left: [66, 134],
      right: [116, 134],
    }),
    drops([[104, 116, 0.8]]),
    cat(270, 172, 0.74, {
      fur: 'ginger',
      shirt: RED,
      sleeve: '#ae4d3e',
      trousers: RED,
      eyes: 'sly',
      mouth: 'smirk',
      look: -2,
      left: [260, 120],
      hat: path(
        'M24 14Q16 -8 30 -12Q28 2 36 10ZM76 14Q84 -8 70 -12Q72 2 64 10Z',
        RED,
      ),
    }),
    heart(140, 40, 0.7),
    heart(210, 30, 0.6),
  ),
  tenant: stage(
    'sky',
    0,
    rect(140, 14, 130, 158, '#d9a58c', 3),
    each(
      [
        [156, 28],
        [196, 28],
        [236, 28],
        [156, 72],
        [196, 72],
        [236, 72],
      ],
      ([x, y], i) => rect(x - 4, y, 28, 32, i === 1 ? '#f5e0a8' : '#a9cbd8', 2),
    ),
    door(205, 172, 36, 54, TEAL),
    cat(206, 62, 0.34, { mouth: 'smile', shadow: false }),
    rect(192, 60, 28, 5, '#c08a70'),
    cat(70, 168, 0.94, {
      mouth: 'smile',
      look: 2,
      right: [112, 122],
      left: [34, 130],
    }),
    key(118, 112, 0.8, 40),
    suitcase(30, 172, 0.7, RED),
  ),
  terrify: stage(
    'night',
    0,
    ghost(230, 150, 2),
    dash('M178 50l-10 -8M286 50l10 -8', PAPER),
    cat(90, 168, 1.02, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      left: [44, 88],
      right: [138, 88],
      hat: line('M28 6L24 -14M42 0L42 -20M58 0L58 -20M72 6L76 -14', NAVY, 6),
    }),
    drops([
      [36, 60],
      [146, 60],
    ]),
  ),
  testify: stage(
    'sand',
    0,
    rect(90, 116, 140, 60, WOOD, 3),
    rect(80, 108, 160, 12, BARK, 2),
    cat(150, 122, 0.94, {
      ...SUIT,
      mouth: 'open',
      left: [112, 94],
      right: [204, 40],
      shadow: false,
    }),
    rect(90, 116, 140, 60, WOOD, 3),
    rect(80, 108, 160, 12, BARK, 2),
    rect(94, 100, 36, 8, RED, 2),
    cat(284, 170, 0.8, {
      ...GREY,
      shirt: DARK,
      sleeve: '#2e3244',
      trousers: DARK,
      mouth: 'flat',
      look: -2,
    }),
    mic(196, 92, 0.8, -20),
    at(
      36,
      90,
      line(
        'M0 -34V36M-14 36H14M-24 -26H24M-24 -26L-32 0M-24 -26L-16 0M24 -26L16 0M24 -26L32 0',
        BARK,
        3.5,
      ) +
        path(
          'M-34 0H-14Q-16 10 -24 10Q-32 10 -34 0ZM14 0H34Q32 10 24 10Q16 10 14 0Z',
          GOLD,
        ),
    ),
  ),
  thief: stage(
    'night',
    0,
    pane(210, 84, 96, 76, '#f5cf6b'),
    cat(150, 168, 1.04, {
      ...GREY,
      eyes: 'sly',
      mouth: 'smirk',
      look: -2,
      kick: true,
      right: [202, 92],
      left: [104, 126],
      shirt: PAPER,
      sleeve: DARK,
      trousers: DARK,
      front: each([88, 98, 108], (y) =>
        line(`M33 ${y}Q50 ${y + 4} 67 ${y}`, DARK, 5),
      ),
      hat: robberMask + path('M20 26Q22 2 50 2Q78 2 80 26Z', DARK),
    }),
    sack(212, 124, 1.5),
    at(96, 118, rect(-14, -10, 28, 22, STONE, 3)),
    stars([
      [40, 30],
      [90, 50],
      [290, 120],
    ]),
    moon(40, 60, 13),
  ),
  thorn: stage(
    'green',
    160,
    line('M200 180Q216 120 204 60', SAGE, 9),
    path(
      'M206 150L228 142L208 136ZM210 116L188 106L210 102ZM208 86L230 78L206 72Z',
      '#5f8a6c',
    ),
    at(
      204,
      50,
      circle(0, 0, 26, RED) +
        path('M-16 -6Q0 -22 16 -6Q10 10 0 12Q-10 10 -16 -6Z', '#ae4d3e') +
        path('M-7 -2Q0 -10 7 -2Q2 6 -7 -2Z', RED),
    ),
    leaf(212, 126, 1.2, 60),
    cat(90, 168, 1, { eyes: 'cry', mouth: 'open', right: [176, 108] }),
    drops([[172, 124, 0.7]], RED),
    dash('M166 94l-6 -10M180 88V76', RED),
  ),
  throne: stage(
    'lilac',
    160,
    path('M100 14L118 34L140 10L160 34L180 10L202 34L220 14V120H100Z', GOLD),
    rect(112, 40, 96, 90, RED, 4),
    rect(88, 92, 28, 72, GOLD, 5),
    rect(204, 92, 28, 72, GOLD, 5),
    rect(108, 112, 104, 30, '#ae4d3e', 6),
    rect(108, 138, 104, 26, GOLD),
    circle(102, 90, 9, RED),
    circle(218, 90, 9, RED),
    star(160, 26, 0.9, RED),
    path('M116 164H204L230 190H90Z', RED),
    cat(44, 172, 0.7, { mouth: 'open', look: 2, hat: crown }),
    cat(280, 172, 0.6, { ...WHITE, mouth: 'smile', look: -2 }),
  ),
  thunder: stage(
    'storm',
    0,
    wide(-1000, 1150, '#5f6b8a'),
    cloud(160, 44, '#3f4862', 2.6),
    path('M176 72L140 122H160L136 168L190 106H168L194 72Z', '#f5cf6b'),
    curve(
      'M80 74Q66 90 80 106M62 66Q40 90 62 114M240 74Q254 90 240 106M258 66Q280 90 258 114',
      PAPER,
      5,
    ),
    cat(56, 174, 0.62, {
      eyes: 'cry',
      mouth: 'open',
      left: [36, 116],
      right: [76, 116],
    }),
    cat(268, 174, 0.56, {
      ...WHITE,
      eyes: 'cry',
      mouth: 'open',
      left: [250, 122],
      right: [286, 122],
    }),
  ),
  tide: stage(
    'sand',
    0,
    wide(-1000, 1070, '#dfe9ef'),
    rect(-1000, 70, 1160, 80, '#6f9fb8'),
    rect(160, 116, 1160, 34, '#6f9fb8'),
    wide(150, 60, '#ecd2a0'),
    line('M160 10V190', PAPER, 6),
    moon(80, 34, 15),
    moon(240, 34, 15),
    rect(108, 40, 9, 122, BARK),
    rect(268, 40, 9, 122, BARK),
    line(
      'M104 64H121M104 90H121M104 116H121M264 64H281M264 90H281M264 116H281',
      RED,
      3,
    ),
    arrow(60, 130, 60, 86, PAPER, 6),
    arrow(216, 80, 216, 112, '#4f7f98', 6),
    star(230, 166, 0.8, RED),
  ),
  tidy: stage(
    'mint',
    160,
    cat(96, 168, 1, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [148, 122],
    }),
    line('M150 60V150', WOOD, 6),
    path('M132 146H168L176 172H124Z', GOLD),
    line('M138 152L134 170M150 152V170M162 152L166 170', '#b98a38', 2.5),
    rect(210, 90, 84, 78, WOOD, 4),
    rect(216, 96, 72, 30, '#7a5230'),
    rect(216, 132, 72, 30, '#7a5230'),
    each([0, 1, 2, 3, 4], (i) =>
      rect(220 + i * 10, 102, 8, 24, [RED, TEAL, GOLD, MAUVE, SKY][i], 1),
    ),
    yarn(234, 150, 10, RED),
    box(268, 162, 28, 20),
    star(210, 50, 1.1, GOLD),
    star(260, 60, 0.8, GOLD),
  ),
  tighten: stage(
    'blue',
    160,
    at(
      214,
      92,
      path('M-30 -17L0 -34L30 -17V17L0 34L-30 17Z', SLATE) +
        circle(0, 0, 12, '#5a6278'),
    ),
    at(196, 100, line('M-90 26L-28 6', RED, 12)),
    path('M170 90L196 66L206 74L184 96L194 120L182 124L164 106Z', RED),
    cat(74, 168, 1, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [112, 124],
    }),
    curve('M174 40Q214 14 250 42', GOLD, 6),
    tri(242, 48, 260, 34, 262, 56, GOLD),
  ),
  tilt: stage(
    'sand',
    0,
    at(
      212,
      100,
      rect(-60, -46, 120, 88, GOLD, 4) +
        rect(-50, -36, 100, 68, SKY) +
        hill(0, 32, 80, 40) +
        circle(26, -20, 8, '#f5cf6b'),
      1,
      16,
    ),
    at(
      82,
      168,
      cat(0, 0, 1, { mouth: 'flat', look: 2, right: [40, -60] }),
      1,
      12,
    ),
    curve('M282 44Q300 70 288 96', RED, 5),
    tri(278, 94, 298, 98, 284, 112, RED),
  ),
  tiny: stage(
    'gold',
    0,
    cat(240, 190, 1.7, { ...GINGER, mouth: 'open', look: -2, brows: 'sad' }),
    cat(96, 170, 0.2, { mouth: 'grin', shadow: false }),
    mouse(60, 170, 0.8),
    dash('M80 134l-6 -8M96 130V120M112 134l6 -8', RED),
  ),
  tiptoe: stage(
    'night',
    0,
    cat(130, 156, 1, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      left: [86, 106],
      right: [176, 100],
      shadow: false,
    }),
    path(
      'M106 154Q112 172 128 172V166L122 152ZM136 154Q142 172 158 172V166L150 152Z',
      NAVY,
    ),
    shade(134, 174, 34),
    oval(248, 156, 48, 16, WOOD),
    oval(214, 150, 20, 15, WOOD),
    oval(222, 144, 7, 12, BARK),
    line('M204 150q4 4 8 0', DARK, 2.5),
    circle(197, 153, 3, DARK),
    curve('M290 152Q306 146 300 136', WOOD, 7),
    each(
      [
        [206, 124, 4],
        [218, 110, 6],
        [234, 92, 8],
      ],
      ([x, y, r]) => circle(x, y, r, PAPER),
    ),
    moon(40, 40, 14),
  ),
  toil: stage(
    'gold',
    0,
    wide(140, 60, '#a87c55'),
    sun(270, 36, 20),
    at(
      140,
      166,
      cat(0, 0, 1, {
        brows: 'sad',
        mouth: 'open',
        look: 2,
        left: [28, -40],
        right: [44, -56],
        hat: straw,
      }),
      1,
      12,
    ),
    line('M160 142L226 90', BARK, 6),
    at(230, 88, path('M-22 -12Q4 -20 26 10Q0 0 -16 6Z', SLATE), 1, 30),
    drops([
      [90, 40],
      [74, 66],
      [100, 74, 0.8],
    ]),
    rock(240, 172, 0.7),
    rock(284, 174, 0.9),
    rock(60, 174, 0.7),
  ),
  tomb: stage(
    'storm',
    0,
    path('M70 166V70L160 26L250 70V166Z', '#a9afbd'),
    path('M56 74L160 18L264 74V84H56Z', SLATE),
    path('M130 166V104Q160 76 190 104V166Z', '#3b435a'),
    line('M160 36V60M150 44H170', PAPER, 4),
    rect(82, 92, 14, 74, STONE),
    rect(224, 92, 14, 74, STONE),
    candle(114, 168, 20),
    candle(206, 168, 20),
    flower(92, 172, 0, RED, 1.3),
    flower(228, 172, 0, CORAL, 1.3),
    cat(292, 172, 0.6, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'flat',
      look: -2,
    }),
    line('M30 170V90M30 120L14 102M30 110L44 94', '#5a6278', 5),
  ),
  torch: stage(
    'night',
    160,
    circle(200, 60, 62, '#f5cf6b33'),
    circle(200, 60, 40, '#f5cf6b44'),
    cat(130, 168, 1.02, { mouth: 'open', look: 2, right: [190, 110] }),
    path('M192 76H210L206 142H196Z', BARK),
    rect(188, 70, 26, 12, GOLD, 2),
    fire(201, 72, 1),
    each(
      [
        [280, 120],
        [40, 60],
        [270, 40],
      ],
      ([x, y]) => star(x, y, 0.4, '#f5cf6b'),
    ),
  ),
  torrent: stage(
    'storm',
    0,
    hill(40, 190, 260, 170, '#8f9a7c'),
    hill(290, 190, 260, 170, '#7d8a6c'),
    path(
      'M130 -10H210Q190 40 220 80T230 190H90Q130 130 112 80T130 -10Z',
      '#6fa6c4',
    ),
    line('M150 0Q140 50 150 90T130 180M178 0Q176 50 190 90T190 180', PAPER, 4),
    rock(130, 130, 0.6),
    rock(210, 150, 0.6),
    each(
      [
        [112, 124],
        [148, 122],
        [196, 142],
        [230, 146],
      ],
      ([x, y]) => circle(x, y, 7, PAPER),
    ),
    rain([
      [30, 30],
      [70, 50],
      [250, 30],
      [290, 50],
    ]),
    cat(280, 100, 0.5, {
      brows: 'sad',
      mouth: 'open',
      look: -2,
      shadow: false,
    }),
    at(160, 70, line('M-22 6L22 -4', BARK, 9)),
  ),
  toss: stage(
    'green',
    0,
    cat(80, 168, 1, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [128, 88],
      left: [42, 126],
    }),
    cat(262, 170, 0.86, {
      ...WHITE,
      mouth: 'open',
      look: -2,
      left: [222, 88],
      right: [294, 100],
    }),
    dotted('M136 78Q170 24 204 50', RED),
    circle(210, 56, 12, RED),
    line('M200 50Q210 58 206 68', PAPER, 2.5),
  ),
  tow: stage(
    'sand',
    0,
    wide(140, 60, '#a2a9b9'),
    at(
      244,
      158,
      path('M-56 -10V-34H-6V-62H26L44 -34H50V-10Z', GOLD) +
        path('M0 -56H22L34 -36H0Z', '#dcebf2') +
        line('M-40 -34L-70 -74', DARK, 7) +
        circle(-34, -8, 13, DARK) +
        circle(28, -8, 13, DARK),
    ),
    line('M174 84V122L150 134', DARK, 3),
    at(100, 158, car(0, 0, 1.4, RED), 1, -8),
    arrow(200, 44, 270, 44, RED, 6),
    cat(30, 172, 0.56, { brows: 'sad', mouth: 'sad', look: 2 }),
  ),
  toxic: stage(
    'green',
    160,
    at(
      222,
      168,
      rect(-36, -86, 72, 86, GOLD, 6) +
        line('M-36 -58H36M-36 -28H36', '#b98a38', 4) +
        circle(0, -48, 17, DARK) +
        rect(-9, -38, 18, 10, DARK, 2) +
        circle(-6, -50, 4.4, GOLD) +
        circle(6, -50, 4.4, GOLD),
    ),
    path(
      'M190 82Q180 96 186 120Q176 150 160 172H290Q264 160 262 120Q262 96 250 82Z',
      '#9fcf5a55',
    ),
    oval(222, 172, 74, 8, '#9fcf5a'),
    curve(
      'M206 70Q198 58 206 48T206 26M232 66Q224 54 232 44T232 20',
      '#8fb84a',
      5,
    ),
    cat(78, 168, 0.98, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      hat:
        path('M26 66H74V84Q50 94 26 84Z', SLATE) +
        circle(30, 80, 8, DARK) +
        circle(70, 80, 8, DARK),
      left: [44, 114],
      right: [114, 114],
    }),
  ),
  trample: stage(
    'green',
    0,
    at(
      200,
      150,
      line('M-42 -40V6M-22 -36V20M24 -38V6M44 -42V20', SLATE, 15) +
        oval(0, -62, 66, 36, SLATE) +
        circle(-66, -76, 28, SLATE) +
        path('M-84 -66Q-108 -40 -96 -10L-86 -14Q-92 -40 -74 -56Z', SLATE) +
        oval(-50, -78, 17, 21, '#98a0b3') +
        circle(-74, -82, 3.4, DARK) +
        line('M-84 -90L-74 -88', DARK, 3),
    ),
    each(
      [
        [160, 172],
        [186, 176],
        [232, 172],
        [258, 176],
      ],
      ([x, y]) => flower(x, y, 0, CORAL, 1.2),
    ),
    each(
      [
        [40, 172],
        [66, 174],
        [290, 172],
      ],
      ([x, y]) => flower(x, y, 28, RED, 1.4),
    ),
    cat(60, 140, 0.5, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [38, 98],
      right: [82, 98],
      shadow: false,
    }),
    dash('M140 160l-10 -6M280 156l10 -6', BARK),
  ),
  transparent: stage(
    'mint',
    200,
    at(
      214,
      168,
      path('M-50 -110H50V-16Q50 0 34 0H-34Q-50 0 -50 -16Z', '#ffffff88') +
        rect(-54, -116, 108, 10, PAPER, 5) +
        line('M-38 -96V-30', PAPER, 5),
    ),
    cat(214, 162, 0.6, { ...WHITE, mouth: 'smile', shadow: false, look: -2 }),
    rect(164, 58, 100, 110, '#cfe9f255', 14),
    cat(80, 168, 0.98, { mouth: 'open', look: 2, right: [146, 116] }),
    dash('M282 70l10 -6M284 90h12', PAPER),
  ),
  trash: stage(
    'grey',
    0,
    at(
      210,
      168,
      path('M-44 -84H44L36 0H-36Z', SLATE) +
        line('M-20 -76L-16 -8M0 -76V-8M20 -76L16 -8', '#a2a9b9', 4),
    ),
    path('M160 86Q170 60 196 66Q210 46 230 62Q256 58 262 86Z', '#8f7a5c'),
    fish(190, 64, 0.8, STONE),
    bottle(232, 66, 0.7),
    path('M206 60Q196 40 210 34Q216 48 216 60Z', '#f0c94f'),
    page(280, 160, 24, 20, 20),
    at(146, 168, path('M-12 0Q-16 -14 0 -16Q16 -12 12 0Z', PAPER)),
    cat(76, 168, 0.98, {
      eyes: 'cry',
      mouth: 'sad',
      left: [96, 118],
      right: [112, 118],
    }),
    bee(270, 40, 0.7),
    bee(160, 50, 0.6),
  ),
  treasure: stage(
    'sand',
    0,
    at(
      214,
      166,
      rect(-52, -44, 104, 44, WOOD, 4) +
        path('M-52 -44L-44 -92Q0 -110 60 -92L52 -44Z', '#7a5230') +
        rect(-6, -44, 12, 20, GOLD, 2) +
        line('M-52 -22H52', GOLD, 5),
    ),
    oval(214, 122, 48, 12, '#e0a93a'),
    each(
      [
        [180, 116],
        [198, 110],
        [218, 114],
        [238, 110],
        [250, 118],
        [208, 120],
      ],
      ([x, y]) => coin(x, y, 9),
    ),
    path('M222 104L230 94H242L250 104L236 118Z', '#7fc4d6'),
    circle(186, 102, 6, RED),
    rays(214, 100, 60, '#e8b84f', 12, 4, 10),
    cat(80, 168, 0.98, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [40, 104],
      right: [122, 104],
    }),
    each(
      [
        [140, 172],
        [286, 170],
        [160, 174],
      ],
      ([x, y]) => coin(x, y, 7),
    ),
  ),
  tremble: stage(
    'storm',
    160,
    cat(160, 170, 1.06, {
      brows: 'sad',
      mouth: 'flat',
      eyes: 'cry',
      left: [138, 132],
      right: [182, 132],
    }),
    curve(
      'M96 60q-8 10 0 20t0 20t0 20M84 66q-8 10 0 20t0 20M224 60q8 10 0 20t0 20t0 20M236 66q8 10 0 20t0 20',
      PAPER,
      4,
    ),
    bolt(280, 50, 0.9, '#f5cf6b'),
    drops([
      [118, 40],
      [202, 40],
    ]),
  ),
  tribe: stage(
    'gold',
    0,
    tri(8, 160, 90, 160, 49, 60, '#d9a55a'),
    tri(230, 160, 312, 160, 271, 60, '#d9a55a'),
    tri(36, 160, 62, 160, 49, 116, BARK),
    tri(258, 160, 284, 160, 271, 116, BARK),
    fire(160, 172, 0.6),
    each(
      [
        [104, 164, GINGER],
        [216, 164, BROWN],
        [136, 146, {}],
        [184, 146, WHITE],
      ],
      ([x, y, l], i) =>
        cat(x, y, 0.66, {
          ...l,
          mouth: 'smile',
          shirt: '#b0703c',
          sleeve: '#94601f',
          hat:
            rect(12, 24, 76, 9, [RED, TEAL, GOLD, RED][i], 3) +
            leaf(50, 26, 1, 0, [GOLD, RED, RED, TEAL][i]) +
            leaf(38, 26, 0.8, -20, PAPER),
        }),
    ),
    fire(160, 176, 0.6),
    sun(160, 26, 13),
  ),
  trim: stage(
    'green',
    0,
    at(220, 168, path('M-60 0V-70H60V0Z', '#6f9a7c')),
    path('M160 98Q170 80 184 98Q196 78 210 98Z', '#6f9a7c'),
    line('M212 96H282', '#5f8a6c', 5),
    cat(80, 168, 1, {
      mouth: 'flat',
      look: 2,
      right: [150, 100],
      left: [128, 122],
    }),
    line('M150 100L212 84M136 110L214 98', STONE, 6),
    line('M150 100L132 106M148 112L132 118', RED, 7),
    each(
      [
        [224, 70],
        [244, 60],
        [236, 82],
        [262, 74],
      ],
      ([x, y], i) => leaf(x, y, 0.5, i * 60),
    ),
    sun(40, 34, 13),
  ),
  tropical: stage(
    'sky',
    0,
    wide(110, 60, '#4fb0bd'),
    wide(146, 60, '#ecd2a0'),
    palm(60, 164, 1.6),
    palm(276, 166, 1.3),
    sun(170, 36, 20),
    cat(156, 172, 0.84, {
      mouth: 'grin',
      eyes: 'happy',
      shirt: CORAL,
      sleeve: '#cc7467',
      left: [122, 134],
      right: [196, 122],
      hat: glasses(RED),
    }),
    at(
      204,
      118,
      circle(0, 0, 13, '#7a5230') +
        oval(0, -8, 11, 5, PAPER) +
        line('M2 -8L10 -24', RED, 3),
    ),
    bird(226, 70, 0.8, RED, '#ae4d3e'),
    at(110, 172, path('M-14 0A14 14 0 0 1 14 0Z', '#f0b0a4')),
  ),
  tug: stage(
    'sand',
    0,
    line('M70 118H250', '#c79a55', 7),
    at(
      66,
      168,
      cat(0, 0, 0.94, {
        brows: 'angry',
        mouth: 'flat',
        look: 2,
        left: [30, -46],
        right: [46, -50],
      }),
      1,
      -14,
    ),
    at(
      254,
      168,
      cat(0, 0, 0.94, {
        ...GINGER,
        brows: 'angry',
        mouth: 'flat',
        look: -2,
        left: [-46, -50],
        right: [-30, -46],
      }),
      1,
      14,
    ),
    path('M154 120H166V140L160 134L154 140Z', RED),
    line('M160 160V178', RED, 4),
    drops([
      [90, 40, 0.8],
      [230, 40, 0.8],
    ]),
  ),
  tumble: stage(
    'green',
    0,
    path('M-1000 40H40L330 190H-1000Z', '#8fae8a'),
    each(
      [
        [84, 50, 40],
        [160, 88, 150],
        [236, 128, 265],
      ],
      ([x, y, t]) =>
        at(
          x,
          y,
          cat(0, 24, 0.62, {
            eyes: 'closed',
            mouth: 'open',
            left: [-26, -20],
            right: [26, -20],
            shadow: false,
          }),
          1,
          t,
        ),
    ),
    curve('M104 26Q136 30 146 52M184 64Q212 68 222 92', RED, 4),
    dash('M60 20l-8 -8', RED),
    sun(280, 30, 13),
  ),
  tunnel: stage(
    'green',
    0,
    path('M20 160Q40 20 160 14Q290 20 310 160Z', '#8f9a7c'),
    path('M90 166V110Q90 52 160 52Q230 52 230 110V166Z', STONE),
    path('M102 166V112Q102 64 160 64Q218 64 218 112V166Z', '#2f3548'),
    path('M130 166L148 110H172L190 166Z', '#7d869c'),
    circle(160, 104, 13, '#f5e6a8'),
    wide(164, 40, '#a2a9b9'),
    line('M160 118V126M160 136V150', PAPER, 3),
    at(
      160,
      172,
      rect(-30, -34, 60, 26, RED, 8) +
        rect(-22, -50, 44, 20, RED, 7) +
        rect(-17, -46, 34, 13, '#dcebf2', 3) +
        circle(-20, -20, 5, '#f5cf6b') +
        circle(20, -20, 5, '#f5cf6b') +
        rect(-26, -10, 12, 12, DARK, 2) +
        rect(14, -10, 12, 12, DARK, 2),
    ),
    cat(288, 176, 0.5, { mouth: 'open', look: -2 }),
    tree(20, 162, 0.8),
  ),
  twilight: stage(
    'night',
    0,
    wide(-1000, 1060, '#5f6796'),
    wide(60, 44, '#9a84ab'),
    wide(104, 46, '#d9a3a0'),
    path('M-1000 140Q60 110 160 134T1320 130V400H-1000Z', '#3b435a'),
    stars([
      [40, 24],
      [120, 16],
      [200, 34],
      [290, 20],
    ]),
    moon(250, 46, 13),
    house(80, 136, 0.8, '#59618a', '#2f3548'),
    rect(68, 106, 9, 9, '#f5cf6b'),
    line('M230 140V96M230 112L218 100', '#2f3548', 5),
    circle(230, 88, 18, '#2f3548'),
    cat(160, 172, 0.7, { mouth: 'smile', look: 2 }),
  ),
  umbrella: stage(
    'storm',
    160,
    rain([
      [40, 30],
      [80, 50],
      [270, 30],
      [296, 70],
      [30, 100],
      [60, 130],
      [262, 120],
      [290, 140],
    ]),
    path(
      'M80 74Q92 14 160 12Q228 14 240 74Q226 62 212 74Q200 62 186 74Q174 62 160 74Q146 62 134 74Q120 62 108 74Q94 62 80 74Z',
      RED,
    ),
    path(
      'M134 74Q136 30 160 12Q184 30 186 74Q174 62 160 74Q146 62 134 74Z',
      '#ae4d3e',
    ),
    line('M160 12V4', DARK, 4),
    cat(150, 172, 0.84, { eyes: 'happy', mouth: 'smile', right: [190, 132] }),
    line('M190 66V138Q190 148 200 146', DARK, 4),
    circle(190, 132, 5.6, NAVY),
  ),
  unemployed: stage(
    'grey',
    0,
    line('M80 146H190M92 146V172M178 146V172M80 118H190', WOOD, 7),
    cat(134, 150, 0.8, {
      ...SUIT,
      brows: 'sad',
      mouth: 'sad',
      left: [120, 122],
      right: [160, 126],
      shadow: false,
    }),
    rect(150, 104, 50, 40, PAPER, 2),
    text(156, 110, [38, 24], 9, SLATE, 3),
    rect(156, 128, 18, 10, STONE, 1),
    at(
      264,
      168,
      rect(-40, -130, 80, 130, '#98a0b3', 2) +
        each(
          [-116, -90, -64],
          (y) =>
            rect(-28, y, 20, 16, '#dcebf2') + rect(8, y, 20, 16, '#dcebf2'),
        ) +
        rect(-12, -32, 24, 32, DARK),
    ),
    cross(264, 152, 0.8),
    box(48, 172, 40, 26),
  ),
  unfold: stage(
    'mint',
    0,
    at(60, 110, rect(-20, -14, 40, 28, PAPER, 2)),
    at(
      144,
      108,
      path('M-30 -20L0 -14L30 -20V20L0 26L-30 20Z', PAPER) +
        path('M0 -14L30 -20V20L0 26Z', '#e7e2d4'),
    ),
    at(
      246,
      92,
      path('M-58 -44L-20 -36L20 -44L58 -36V46L20 38L-20 46L-58 38Z', PAPER) +
        path('M-20 -36L20 -44V38L-20 46Z', '#e7e2d4') +
        dotted('M-46 -20Q-20 10 6 -10T46 20', RED, 3.5) +
        cross(46, 20, 0.5),
    ),
    arrow(86, 110, 106, 110, TEAL, 5),
    cat(150, 178, 0.4, { mouth: 'smile', look: 2 }),
  ),
  unload: stage(
    'sky',
    0,
    wide(148, 60, '#a2a9b9'),
    at(
      230,
      160,
      rect(-40, -100, 130, 90, TEAL, 4) +
        rect(-34, -94, 50, 78, '#3b435a') +
        circle(-14, -4, 13, DARK) +
        circle(60, -4, 13, DARK),
    ),
    box(220, 142, 40, 30),
    box(226, 112, 32, 24),
    cat(130, 168, 0.96, {
      mouth: 'flat',
      look: -2,
      left: [80, 124],
      right: [102, 124],
    }),
    box(88, 126, 44, 34),
    box(40, 172, 46, 34),
    box(36, 138, 34, 24),
    arrow(176, 50, 110, 50, RED, 6),
  ),
  untie: stage(
    'rose',
    160,
    gift(224, 168, 1.7, SKY),
    curve('M224 110Q200 96 176 116T140 112', RED, 6),
    curve('M224 110Q250 90 268 104T290 130', RED, 6),
    cat(84, 168, 1, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [142, 112],
    }),
    dash('M200 80l-8 -10M224 76V64M248 80l8 -10', GOLD),
  ),
  unveil: stage(
    'lilac',
    0,
    rect(188, 134, 84, 36, STONE, 2),
    cat(230, 136, 0.72, {
      ...GREY,
      mouth: 'flat',
      shirt: GOLD,
      sleeve: '#b98a38',
      trousers: GOLD,
      shadow: false,
    }),
    path(
      'M186 46Q160 60 150 100Q142 140 156 172Q180 150 176 110Q190 80 214 34Q200 30 186 46Z',
      RED,
    ),
    cat(96, 168, 0.96, {
      ...SUIT,
      eyes: 'happy',
      mouth: 'grin',
      right: [152, 96],
    }),
    rays(230, 90, 58, GOLD, 12, 4, 9),
    cat(300, 178, 0.46, { ...WHITE, mouth: 'open', look: -2 }),
    cat(26, 178, 0.46, { ...GINGER, mouth: 'open', look: 2 }),
  ),
  uproot: stage(
    'green',
    0,
    wide(134, 1200, '#8a603f'),
    oval(200, 140, 44, 9, '#5c3f24'),
    at(
      204,
      100,
      tree(0, 0, 1) +
        line(
          'M0 0Q-18 8 -26 26M0 0Q-4 16 -6 30M0 0Q10 14 14 30M0 0Q18 6 30 20',
          BARK,
          5,
        ),
      1,
      16,
    ),
    at(
      100,
      168,
      cat(0, 0, 0.98, {
        brows: 'angry',
        mouth: 'open',
        look: 2,
        left: [70, -62],
        right: [80, -78],
      }),
      1,
      -8,
    ),
    each(
      [
        [180, 128],
        [226, 130],
        [240, 120],
        [170, 118],
      ],
      ([x, y]) => circle(x, y, 4, '#6f4c33'),
    ),
    arrow(270, 110, 270, 50, RED, 6),
  ),
  vacant: stage(
    'sand',
    0,
    each(
      [
        [70, GINGER],
        [130, {}],
        [250, WHITE],
      ],
      ([x, l]) =>
        at(
          x,
          160,
          rect(-24, -70, 48, 56, RED, 8) +
            rect(-26, -30, 52, 16, '#ae4d3e', 5) +
            line('M-20 -14V8M20 -14V8', SLATE, 6),
        ) + cat(x, 146, 0.6, { ...l, mouth: 'smile', shadow: false }),
    ),
    at(
      190,
      160,
      rect(-24, -70, 48, 56, RED, 8) +
        rect(-26, -30, 52, 16, '#ae4d3e', 5) +
        line('M-20 -14V8M20 -14V8', SLATE, 6),
    ),
    arrow(190, 24, 190, 74, TEAL, 7),
  ),
  vaccine: stage(
    'mint',
    160,
    at(
      226,
      168,
      rect(-20, -56, 40, 56, '#ffffffbb', 6) +
        rect(-20, -34, 40, 34, '#8fc0da', 5) +
        rect(-14, -70, 28, 16, SLATE, 3) +
        rect(-20, -44, 40, 20, PAPER) +
        line('M0 -42V-26M-8 -34H8', RED, 4),
    ),
    syringe(168, 108, 1.4, 40),
    cat(76, 168, 0.98, {
      ...DOCTOR,
      mouth: 'smile',
      look: 2,
      right: [140, 126],
    }),
    shieldUp(270, 60, 0.9),
    germ(226, 34, 9, RED),
    cross(226, 34, 0.7, DARK),
  ),
  veil: stage(
    'rose',
    160,
    cat(160, 168, 1.06, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      shirt: PAPER,
      sleeve: '#e6e2d8',
      trousers: PAPER,
      left: [146, 138],
      right: [174, 138],
    }),
    path(
      'M112 60Q120 14 160 14Q200 14 208 60Q226 110 222 170Q196 176 192 130Q206 90 196 56Q160 40 124 56Q114 90 128 130Q124 176 98 170Q94 110 112 60Z',
      '#ffffffcc',
    ),
    each(
      [
        [130, 36],
        [146, 26],
        [160, 22],
        [174, 26],
        [190, 36],
      ],
      ([x, y]) => flower(x, y, 0, CORAL, 0.9),
    ),
    flower(160, 142, 0, RED, 1.6),
    heart(56, 60, 1),
    heart(268, 60, 1),
  ),
  verdict: stage(
    'sand',
    0,
    rect(60, 124, 200, 60, WOOD, 3),
    cat(150, 130, 1, {
      ...GREY,
      shirt: DARK,
      sleeve: '#2e3244',
      brows: 'angry',
      mouth: 'open',
      right: [214, 70],
      shadow: false,
      hat: path(
        'M4 60Q-6 10 50 6Q106 10 96 60Q100 90 88 92Q92 40 50 30Q8 40 12 92Q0 90 4 60Z',
        PAPER,
      ),
    }),
    rect(50, 118, 220, 12, BARK, 2),
    rect(60, 130, 200, 60, WOOD, 3),
    at(
      222,
      66,
      rect(-20, -10, 40, 20, BARK, 4) + line('M0 10V34', BARK, 6),
      1,
      30,
    ),
    rect(212, 110, 40, 9, BARK, 2),
    dash('M210 96l-8 -8M250 98l10 -8', RED),
    at(
      160,
      156,
      line('M0 -14V14M-10 14H10M-18 -10H18', PAPER, 3) +
        path('M-26 0H-10L-18 -10ZM10 0H26L18 -10Z', GOLD),
    ),
  ),
  vertical: stage(
    'blue',
    0,
    line('M200 16V160', RED, 10),
    arrow(200, 60, 200, 14, RED, 8),
    arrow(200, 120, 200, 166, RED, 8),
    dotted('M140 160H290', STONE, 5),
    cat(84, 170, 0.94, {
      mouth: 'open',
      look: 2,
      right: [84, 30],
      left: [46, 126],
    }),
  ),
  victorious: stage(
    'gold',
    160,
    each(
      [
        [36, 0],
        [284, 1],
      ],
      ([x]) =>
        cat(x, 176, 0.5, {
          ...WHITE,
          eyes: 'happy',
          mouth: 'grin',
          left: [x - 20, 112],
          right: [x + 20, 112],
        }),
    ),
    cat(160, 168, 1.04, {
      eyes: 'happy',
      mouth: 'grin',
      left: [108, 60],
      right: [212, 60],
      shirt: RED,
      sleeve: '#ae4d3e',
      front: medal(50, 106, 0.9),
    }),
    trophy(216, 62, 1.1),
    circle(106, 56, 9, NAVY),
    line('M100 50V36M110 50L114 36', NAVY, 6),
    rays(216, 40, 30, '#e8b84f', 9, 4, 8),
    each(
      [
        [60, 30, RED],
        [90, 20, TEAL],
        [270, 30, MAUVE],
        [40, 70, CORAL],
        [290, 80, TEAL],
      ],
      ([x, y, c], i) => at(x, y, rect(-5, -3, 10, 6, c, 1), 1, i * 50),
    ),
  ),
  vineyard: stage(
    'gold',
    0,
    hill(60, 100, 260, 50, '#a9bf8a'),
    hill(260, 100, 260, 60, SAGE),
    wide(98, 1200, '#b98f5f'),
    house(270, 98, 0.8),
    each(
      [112, 142, 172],
      (y, r) =>
        line(`M-60 ${y - 14}H400`, BARK, 2.5) +
        each(
          Array.from({ length: 12 }, (_, i) => -40 + i * 38 + r * 10),
          (x) =>
            line(`M${x} ${y}V${y - 22}`, BARK, 4) +
            circle(x, y - 20, 11, '#6f9a5c') +
            each(
              [
                [-4, -10],
                [2, -10],
                [-1, -5],
              ],
              ([a, b]) => circle(x + a, y + b, 3.4, MAUVE),
            ),
        ),
    ),
    cat(80, 178, 0.84, {
      mouth: 'smile',
      look: 2,
      right: [120, 120],
      hat: straw,
    }),
    sun(40, 30, 13),
  ),
  viper: stage(
    'sand',
    0,
    curve(
      'M60 160Q110 130 150 156T240 150Q280 130 240 104Q210 92 214 70',
      '#7d8a4c',
      20,
    ),
    line('M64 158Q110 134 150 156T236 150', DARK, 5).replace(
      'fill',
      'stroke-dasharray="4 14" fill',
    ),
    path('M190 74Q186 36 218 34Q250 38 246 72Q230 84 190 74Z', '#7d8a4c'),
    path('M190 60L176 62L190 68Z', RED),
    circle(206, 54, 5, '#f5cf6b'),
    line('M206 50V58', DARK, 2.4),
    line('M198 48L214 46', DARK, 3),
    path('M194 72L197 86L202 74ZM206 76L209 90L214 77Z', PAPER),
    line('M188 70L170 78M170 78l-8 -3M170 78l-4 7', RED, 3),
    cat(44, 128, 0.62, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [18, 82],
      right: [70, 82],
      shadow: false,
    }),
    rock(44, 172, 1.3),
  ),
  virus: stage(
    'rose',
    160,
    at(
      200,
      86,
      rays(0, 0, 44, RED, 12, 7, 13) +
        each(
          Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6),
          (a) => circle(Math.cos(a) * 62, Math.sin(a) * 62, 6, CORAL),
        ) +
        circle(0, 0, 44, RED) +
        circle(-14, -12, 7, '#ae4d3e') +
        circle(20, 14, 9, '#ae4d3e') +
        circle(-6, 20, 5, '#ae4d3e') +
        line('M-18 -8L-6 -2M18 -8L6 -2', DARK, 4) +
        line('M-10 16Q0 8 10 16', DARK, 4),
    ),
    cat(64, 170, 0.9, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      hat: path('M24 66H76V84Q50 94 24 84Z', PAPER),
    }),
  ),
  vomit: stage(
    'green',
    160,
    at(
      110,
      168,
      cat(0, 0, 1.04, {
        eyes: 'cry',
        brows: 'sad',
        mouth: 'open',
        left: [-14, -36],
        right: [20, -34],
      }),
      1,
      14,
    ),
    path('M146 112Q190 116 200 150H216Q210 96 150 100Z', '#a8bb70'),
    at(
      212,
      170,
      path('M-28 -30H28L22 0H-22Z', SLATE) + oval(0, -30, 28, 6, '#a8bb70'),
    ),
    curve('M60 50Q48 38 58 28Q72 22 78 34Q78 46 68 44', '#8a9a55', 4),
    drops([[80, 60, 0.8]]),
  ),
  vow: stage(
    'rose',
    160,
    cat(96, 168, 0.98, { ...SUIT, mouth: 'smile', look: 2, right: [156, 122] }),
    cat(226, 168, 0.96, {
      ...WHITE,
      shirt: PAPER,
      sleeve: '#e6e2d8',
      trousers: PAPER,
      mouth: 'smile',
      look: -2,
      left: [164, 122],
      hat: path(
        'M12 50Q6 4 50 0Q94 4 88 50Q104 90 100 130Q88 130 84 60Q76 20 50 18Q24 20 16 60Q12 60 12 50Z',
        '#ffffffcc',
      ),
    }),
    circle(158, 122, 7, NAVY),
    circle(166, 122, 7, CREAM),
    ring(150, 40, 12, GOLD, 4),
    ring(168, 40, 12, GOLD, 4),
    heart(160, 74, 1, RED),
    flower(40, 172, 24, CORAL, 1.4),
    flower(286, 172, 24, CORAL, 1.4),
  ),
  wail: stage(
    'blue',
    160,
    cat(150, 168, 1.12, {
      eyes: 'cry',
      mouth: 'open',
      brows: 'sad',
      left: [106, 122],
      right: [194, 122],
    }),
    curve('M108 88Q80 90 70 130M192 88Q220 90 230 130', '#6fa6c4', 6),
    oval(66, 164, 34, 6, '#8fc0da'),
    oval(240, 164, 34, 6, '#8fc0da'),
    dash(
      'M100 36l-12 -10M150 18V4M200 36l12 -10M80 60l-14 -4M220 60l14 -4',
      RED,
      5,
    ),
  ),
  warrior: stage(
    'sand',
    160,
    cat(150, 168, 1.08, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      shirt: SLATE,
      sleeve: '#5a6278',
      trousers: BARK,
      left: [102, 122],
      right: [206, 96],
      hat: helmet(GOLD) + path('M44 -8Q50 -40 78 -30Q66 -22 58 -2Z', RED),
    }),
    sword(208, 100, 1.3, 14),
    shieldUp(100, 132, 1.2),
    wide(168, 40, '#c9a878'),
    cloud(280, 150, '#d9c6a4', 0.8),
    flag(290, 90, 70, RED),
  ),
  wasteland: stage(
    'sand',
    0,
    wide(110, 1200, '#b39d7c'),
    line(
      'M20 140L60 132L84 148L130 134L170 150M210 130L250 146L300 134M84 148L70 178M250 146L264 176',
      '#8f7a5c',
      3,
    ),
    line('M60 124V70M60 100L38 80M60 88L82 68', '#6f5c42', 7),
    at(
      250,
      126,
      path('M-24 0V-60L-14 -52L-4 -66L8 -50L20 -58L24 0Z', '#8d95a8') +
        rect(-10, -34, 10, 14, '#5a6278'),
    ),
    at(
      150,
      170,
      oval(0, -10, 14, 12, PAPER) +
        circle(-5, -11, 3.4, DARK) +
        circle(5, -11, 3.4, DARK) +
        rect(-6, -2, 12, 5, PAPER, 1),
    ),
    cat(200, 168, 0.56, { brows: 'sad', mouth: 'flat' }),
    dash('M100 40H150M180 26H230', PAPER, 3),
  ),
  watchman: stage(
    'night',
    0,
    stars([
      [30, 24],
      [90, 40],
      [280, 30],
    ]),
    at(
      220,
      170,
      rect(-40, -130, 80, 130, SLATE, 3) +
        path('M-50 -130L0 -164L50 -130Z', '#5a6278') +
        rect(-26, -110, 52, 40, '#f5cf6b', 2),
    ),
    cat(120, 168, 1, {
      mouth: 'flat',
      look: -2,
      left: [76, 118],
      hat: policeHat,
    }),
    rect(58, 110, 20, 11, DARK, 2),
    path('M58 112L-60 70V180L58 120Z', '#f5e6a855'),
    key(150, 146, 0.6, 180),
    moon(150, 30, 12),
  ),
  weave: stage(
    'sand',
    0,
    line('M150 24H290M150 160H290M154 18V170M286 18V170', WOOD, 8),
    line(
      Array.from({ length: 11 }, (_, i) => `M${166 + i * 11} 28V156`).join(''),
      PAPER,
      2.5,
    ),
    each(
      [
        [96, RED],
        [108, GOLD],
        [120, TEAL],
        [132, RED],
        [144, GOLD],
      ],
      ([y, c]) => rect(162, y, 116, 11, c),
    ),
    each(
      Array.from({ length: 11 }, (_, i) => i),
      (i) => rect(165 + i * 11, 96 + (i % 2) * 12, 5, 11, '#ffffff66'),
    ),
    cat(76, 168, 0.98, { mouth: 'smile', look: 2, right: [166, 86] }),
    at(180, 86, path('M-18 0Q0 -9 18 0Q0 9 -18 0Z', BARK)),
    yarn(116, 164, 11, TEAL),
    yarn(30, 164, 12, RED),
  ),
  weed: stage(
    'green',
    0,
    wide(136, 1200, '#8a603f'),
    each([200, 246, 292], (x) => flower(x, 142, 40, CORAL, 1.8)),
    each(
      [
        [180, 142],
        [224, 144],
        [270, 142],
      ],
      ([x, y]) =>
        line(
          `M${x} ${y}q-12 -14 -14 -26M${x} ${y}V${y - 34}M${x} ${y}q12 -14 14 -24`,
          '#7d8a4c',
          4,
        ),
    ),
    cat(90, 166, 0.98, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [142, 92],
      hat: straw,
    }),
    line(
      'M146 96q-10 -16 -14 -26M146 96V60M146 96q10 -14 16 -24',
      '#7d8a4c',
      4.5,
    ),
    line('M146 98q-8 10 -10 20M146 98v24M146 98q8 10 10 18', '#c9a878', 3),
  ),
  weep: stage(
    'blue',
    160,
    cat(160, 170, 1.08, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'sad',
      left: [122, 116],
      right: [186, 134],
    }),
    path('M112 108L132 104L136 124L116 128Z', PAPER),
    curve('M134 92Q130 104 132 120M186 92Q190 110 188 128', '#6fa6c4', 5),
    drops([
      [196, 140],
      [204, 156, 0.8],
      [118, 144, 0.8],
    ]),
    oval(200, 172, 30, 5, '#8fc0da'),
    heart(258, 60, 1.5, STONE),
    line('M258 48L252 60L264 66L257 78', PAPER, 3),
  ),
  weigh: stage(
    'mint',
    160,
    at(
      200,
      168,
      rect(-46, -20, 92, 20, RED, 5) + rect(-38, -30, 76, 10, STONE, 4),
    ),
    at(200, 138, cat(0, 0, 0.74, { ...WHITE, mouth: 'open', shadow: false })),
    rect(182, 152, 36, 12, PAPER, 3),
    line('M190 158H196M202 158H210', DARK, 3),
    cat(76, 170, 0.96, {
      ...DOCTOR,
      mouth: 'smile',
      look: 2,
      right: [128, 124],
    }),
    page(134, 116, 24, 32, 8),
    arrow(280, 60, 280, 120, SLATE, 6),
  ),
  wheelchair: stage(
    'blue',
    160,
    cat(160, 138, 1, {
      mouth: 'grin',
      eyes: 'happy',
      left: [122, 122],
      right: [206, 72],
      shadow: false,
      kick: true,
    }),
    rect(112, 124, 84, 11, RED, 4),
    rect(108, 78, 11, 56, RED, 4),
    ring(138, 142, 30, DARK, 7),
    line(
      'M138 114V170M110 142H166M118 122L158 162M158 122L118 162',
      SLATE,
      2.5,
    ),
    circle(138, 142, 5, SLATE),
    circle(206, 164, 9, DARK),
    line('M192 130L206 158H224', RED, 7),
    heart(260, 50, 1),
  ),
  whip: stage(
    'gold',
    0,
    wide(148, 60, '#c79a55'),
    cat(90, 168, 1, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [140, 80],
      hat:
        path('M18 24Q24 -6 50 -2Q76 -6 82 24Z', BARK) +
        path('M-10 22Q50 40 110 22Q90 30 50 30Q10 30 -10 22Z', BARK) +
        oval(50, 25, 56, 7, BARK),
    }),
    line('M140 82L156 62', BARK, 7),
    curve('M156 62Q190 0 220 60T290 100', '#7a5230', 5),
    rays(292, 102, 8, RED, 8, 4, 9),
    cactus(250, 164, 0.7),
  ),
  whirlwind: stage(
    'grey',
    0,
    tornado(196, 168, 1.8),
    each(
      [
        [120, 60, 0],
        [270, 80, 40],
        [130, 120, 80],
        [262, 134, 20],
        [150, 24, 60],
      ],
      ([x, y, t]) => leaf(x, y, 0.8, t, '#c98a4b'),
    ),
    page(280, 40, 24, 30, 24),
    at(
      110,
      90,
      path('M-22 6Q0 -20 22 6Z', RED) + rect(-28, 4, 56, 5, '#ae4d3e', 2),
      1,
      -20,
    ),
    cat(50, 172, 0.72, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [22, 118],
      right: [78, 118],
    }),
  ),
  whistle: stage(
    'green',
    160,
    cat(110, 168, 1.06, { eyes: 'closed', mouth: 'flat', right: [160, 104] }),
    at(
      172,
      100,
      path('M-20 -10H10A17 17 0 1 1 -2 14L-20 4Z', RED) +
        circle(10, 6, 6, PAPER),
      1,
    ),
    curve(
      'M212 84Q220 98 212 112M226 74Q240 98 226 122M242 64Q262 98 242 132',
      RED,
      5,
    ),
    note(200, 50),
    note(150, 34),
  ),
  widow: stage(
    'grey',
    160,
    cat(110, 170, 1, {
      ...WHITE,
      eyes: 'closed',
      brows: 'sad',
      mouth: 'sad',
      tears: true,
      shirt: DARK,
      sleeve: '#2e3244',
      trousers: DARK,
      left: [94, 134],
      right: [128, 134],
      hat:
        path('M14 26Q22 -2 50 -2Q78 -2 86 26Z', DARK) +
        oval(50, 26, 48, 7, DARK) +
        path('M8 28H92V56Q50 66 8 56Z', '#3e425566'),
    }),
    at(
      230,
      96,
      rect(-34, -44, 68, 86, GOLD, 4) +
        rect(-26, -36, 52, 70, PAPER) +
        move(
          'translate(-19 -16) scale(.38)',
          head(FURS.grey, { mouth: 'smile' }),
        ) +
        line('M10 42L34 12', DARK, 8),
    ),
    rect(186, 140, 90, 8, WOOD, 2),
    candle(202, 140, 18),
    flower(262, 138, 0, RED, 1.3),
    rect(192, 148, 8, 26, WOOD),
    rect(262, 148, 8, 26, WOOD),
  ),
  wiggle: stage(
    'green',
    0,
    wide(150, 60, '#8a603f'),
    curve('M120 150Q140 116 160 146T200 140T240 144T280 124', CORAL, 18),
    circle(284, 116, 11, CORAL),
    circle(288, 113, 2.8, DARK),
    line('M284 122q5 3 9 0', DARK, 2.4),
    curve(
      'M140 104q8 -12 20 -4M190 104q8 -12 20 -4M236 104q8 -12 20 -4',
      RED,
      4,
    ),
    cat(56, 170, 0.84, { eyes: 'happy', mouth: 'grin', look: 2 }),
  ),
  wilderness: stage(
    'green',
    0,
    hill(60, 120, 220, 100, '#8d9ab0', PAPER),
    hill(240, 120, 260, 90, '#9aa6ba', PAPER),
    each(
      [
        [10, 140, 1.2],
        [60, 134, 1],
        [110, 140, 1.2],
        [210, 134, 1],
        [250, 142, 1.3],
        [300, 136, 1.1],
      ],
      ([x, y, s]) =>
        at(
          x,
          y,
          path(
            'M-4 0H4V-10H20L8 -28H14L4 -44H8L0 -58L-8 -44H-4L-14 -28H-8L-20 -10H-4Z',
            '#5f8a6c',
          ),
          s,
        ),
    ),
    cat(160, 172, 0.5, { mouth: 'open', look: 2 }),
    at(
      236,
      172,
      oval(0, -14, 24, 13, '#7a5230') +
        circle(-24, -22, 11, '#7a5230') +
        circle(-30, -32, 4, '#7a5230') +
        circle(-19, -33, 4, '#7a5230') +
        circle(-27, -23, 1.8, DARK) +
        line('M-12 -6V0M12 -6V0', '#7a5230', 8),
    ),
    bird(150, 40, 0.7, '#6f4c2c', '#5c3f24'),
  ),
  witch: stage(
    'night',
    0,
    moon(276, 38, 18),
    stars([
      [40, 30],
      [220, 30],
      [100, 20],
    ]),
    at(
      150,
      120,
      line('M-90 16L70 -8', BARK, 6) +
        path('M-88 4L-126 0L-120 32L-86 28Z', GOLD) +
        line('M-116 6L-92 10M-116 16L-90 16M-114 26L-90 22', '#b98a38', 2),
    ),
    cat(152, 134, 0.86, {
      eyes: 'happy',
      mouth: 'grin',
      shirt: '#5a3f66',
      sleeve: '#4a3355',
      trousers: DARK,
      left: [130, 112],
      right: [190, 112],
      kick: true,
      shadow: false,
      hat:
        path('M22 22L60 -56L78 22Z', '#3b2b47') +
        oval(50, 22, 54, 9, '#3b2b47') +
        rect(26, 10, 48, 8, RED),
    }),
    house(270, 160, 0.7, '#4a4a6b', '#2f3548'),
  ),
  wither: stage(
    'sand',
    0,
    each(
      [
        [56, 0],
        [160, 1],
        [264, 2],
      ],
      ([x, i]) =>
        at(
          x,
          168,
          path('M-20 -30H20L15 0H-15Z', '#c0794f') +
            rect(-24, -36, 48, 9, '#a86540', 3),
        ) +
        (i === 0
          ? flower(x, 134, 70, RED, 2.4) +
            leaf(x, 116, 0.9, 50) +
            leaf(x, 116, 0.9, -50)
          : i === 1
            ? curve(`M${x} 134Q${x - 4} 84 ${x + 18} 78`, '#8a9a6a', 6) +
              flower(x + 26, 88, 4, '#c9807a', 2) +
              leaf(x, 116, 0.9, 110, '#a8a070')
            : curve(
                `M${x} 134Q${x - 6} 92 ${x + 14} 92Q${x + 28} 96 ${x + 26} 116`,
                '#8f7a5c',
                6,
              ) +
              circle(x + 26, 118, 8, '#7a5f45') +
              leaf(x, 120, 0.8, 140, '#8f7a5c') +
              oval(x - 22, 172, 7, 3, '#7a5f45') +
              oval(x + 30, 174, 7, 3, '#7a5f45')),
    ),
    arrow(96, 60, 124, 60, SLATE, 5),
    arrow(200, 60, 228, 60, SLATE, 5),
  ),
  workout: stage(
    'blue',
    160,
    cat(160, 168, 1, {
      brows: 'angry',
      mouth: 'open',
      shirt: RED,
      sleeve: NAVY,
      trousers: DARK,
      left: [106, 92],
      right: [214, 92],
      hat: rect(12, 24, 76, 9, PAPER, 3),
    }),
    each(
      [106, 214],
      (x) =>
        line(`M${x - 16} 88H${x + 16}`, SLATE, 5) +
        rect(x - 24, 76, 10, 24, DARK, 3) +
        rect(x + 14, 76, 10, 24, DARK, 3),
    ),
    circle(106, 90, 7, NAVY),
    circle(214, 90, 7, NAVY),
    drops([
      [96, 40],
      [226, 40],
      [110, 30, 0.8],
    ]),
    circle(44, 160, 15, TEAL),
    rect(260, 164, 50, 8, CORAL, 4),
    bottle(284, 164, 0.7, SKY),
  ),
  worm: stage(
    'green',
    0,
    wide(120, 1200, '#8a603f'),
    circle(180, 62, 42, RED),
    leaf(184, 22, 1, 40),
    line('M180 24V12', BARK, 5),
    circle(206, 70, 12, '#7a2f2f'),
    curve('M206 70Q240 60 240 90T270 96', '#c9d68a', 15),
    circle(274, 92, 11, '#c9d68a'),
    circle(278, 89, 2.8, DARK),
    line('M274 98q5 3 8 -1', DARK, 2.2),
    curve('M40 150q14 -14 28 0t28 0t28 0', CORAL, 10),
    cat(80, 122, 0.7, { mouth: 'open', look: 2, shadow: false }),
  ),
  worship: stage(
    'gold',
    0,
    sun(160, 54, 30),
    rays(160, 54, 48, '#f0bf5a', 16, 5, 16),
    path('M130 116H190L204 172H116Z', STONE),
    rect(122, 108, 76, 10, PAPER, 2),
    candle(136, 108, 18),
    candle(184, 108, 18),
    each(
      [
        [44, 1, WHITE],
        [92, 1, {}],
        [228, -1, GINGER],
        [278, -1, GREY],
      ],
      ([x, d, l]) =>
        at(
          x,
          174,
          cat(0, 0, 0.7, {
            ...l,
            eyes: 'closed',
            mouth: 'smile',
            left: [d * 20, -40],
            right: [d * 26, -36],
          }),
          1,
          d * 16,
        ),
    ),
  ),
  wreck: stage(
    'sand',
    0,
    wide(148, 60, '#a2a9b9'),
    rect(250, 40, 24, 130, BARK),
    at(
      170,
      160,
      path(
        'M-70 -8V-34L-48 -38L-32 -60L10 -56L26 -34L58 -46L64 -20L54 -8Z',
        RED,
      ) +
        path('M-30 -54L-42 -38H-12V-55Z', '#dcebf2') +
        line('M-34 -46L-18 -40L-24 -52', DARK, 2) +
        circle(-42, -6, 13, DARK) +
        circle(34, -8, 13, DARK) +
        path('M26 -34L40 -62L58 -46Z', '#ae4d3e'),
    ),
    each(
      [
        [224, 70, 12],
        [244, 48, 15],
        [222, 30, 12],
      ],
      ([x, y, r]) => circle(x, y, r, '#7d869c99'),
    ),
    cat(50, 172, 0.84, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [16, 112],
      right: [84, 112],
    }),
    circle(290, 172, 11, DARK),
    dash('M226 110l-6 -10M284 100l8 -8', '#f0953f'),
  ),
  wrinkle: stage(
    'rose',
    160,
    cat(110, 168, 1.12, {
      ...GREY,
      mouth: 'smile',
      hat: line(
        'M36 32Q50 27 64 32M38 39Q50 34 62 39M12 52L20 56M12 62L20 61M88 52L80 56M88 62L80 61',
        '#5a6278',
        2.4,
      ),
    }),
    path('M208 50L232 42H254L278 50L292 82L276 88V160H210V88L194 82Z', SKY),
    line(
      'M220 70L236 80L228 92M250 64L262 76L252 86M224 110L244 104L240 122M256 112L266 124M222 140L240 146L258 138',
      '#6f9fb8',
      3,
    ),
  ),
  yell: stage(
    'rose',
    160,
    cat(110, 168, 1.12, {
      brows: 'angry',
      eyes: 'closed',
      mouth: 'flat',
      left: [76, 122],
      right: [150, 114],
    }),
    oval(110, 114, 15, 14, '#7a2f2f'),
    oval(110, 121, 9, 5, CORAL),
    dash(
      'M176 70L230 44M184 90L250 80M184 112L250 120M176 132L228 156',
      RED,
      7,
    ),
    cat(284, 174, 0.54, {
      ...WHITE,
      eyes: 'cry',
      mouth: 'sad',
      left: [264, 124],
      right: [304, 124],
    }),
  ),
  yoga: stage(
    'lilac',
    0,
    circle(160, 80, 60, '#ffffff66'),
    rect(84, 168, 152, 8, MAUVE, 4),
    cat(160, 160, 0.98, {
      eyes: 'closed',
      mouth: 'smile',
      left: [152, 24],
      right: [168, 24],
      shadow: false,
      trousers: MAUVE,
    }),
    path('M172 142L204 132L176 124Z', MAUVE),
    candle(50, 172, 24),
    at(
      278,
      172,
      path('M-14 -26H14L10 0H-10Z', '#c0794f') +
        leaf(0, -24, 1.4, -24) +
        leaf(0, -24, 1.4, 24) +
        leaf(0, -24, 1.6, 0),
    ),
    sun(276, 40, 13),
  ),
}
