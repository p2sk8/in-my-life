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
  question,
  cloud,
  heart,
  star,
  clock,
  tri,
  at,
  drops,
  fish,
  tick,
  cross,
  arrow,
  bubble,
  table,
  box,
  house,
  tree,
  car,
  sign,
  sack,
  flower,
  fire,
  rays,
  sun,
  rain,
  mouse,
  crown,
  helmet,
  glasses,
  policeHat,
  chefHat,
  SUIT,
  stage,
  sea,
  dash,
  stars,
  door,
  pane,
  lamp,
  page,
  phone,
  ladder,
  lock,
  hammer,
  suitcase,
  dog,
  steamUp,
  plate,
  bottle,
  flag,
  bricks,
  hill,
  cactus,
  leaf,
  horn,
  sword,
  shieldUp,
  castle,
  bill,
  bolt,
  germ,
  rock,
  cap,
} from './art.mjs'

const dotted = (d, color, w = 4) =>
  line(d, color, w).replace('fill', 'stroke-dasharray="2 9" fill')
const ring = (x, y, r, color, w) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`
const burst = (x, y, r, color = RED) => rays(x, y, r, color, 9, 4, 9)
export const WORDS_P = {
  plague: stage(
    'storm',
    0,
    house(60, 150, 1.1, '#cfc6b4', '#6b5a52'),
    cross(60, 100, 0.8),
    house(270, 150, 1, '#cfc6b4', '#6b5a52'),
    cross(270, 104, 0.8),
    cat(166, 168, 1, {
      eyes: 'open',
      shirt: DARK,
      sleeve: '#2e3244',
      trousers: DARK,
      hat:
        rect(24, -6, 52, 30, DARK, 3) +
        rect(8, 20, 84, 8, DARK, 4) +
        path('M30 62Q50 52 70 62L62 80Q50 118 34 116Q42 100 38 80Z', PAPER),
    }),
    mouse(96, 172, 0.9, SLATE),
    mouse(230, 172, 0.8, SLATE),
    germ(120, 40, 8),
    germ(216, 50, 8),
    germ(20, 60, 7),
  ),
  plead: stage(
    'rose',
    160,
    at(
      104,
      168,
      cat(0, 8, 0.96, {
        brows: 'sad',
        mouth: 'open',
        look: 2,
        tears: true,
        left: [30, -40],
        right: [36, -34],
        shadow: false,
      }),
    ),
    rect(66, 168, 80, 30, '#d9bdb5'),
    oval(100, 168, 34, 8, GOLD),
    cat(238, 168, 1.08, {
      ...GREY,
      eyes: 'closed',
      mouth: 'flat',
      left: [214, 126],
      right: [262, 126],
      hat: crown,
    }),
    heart(160, 40, 0.8),
  ),
  pledge: stage(
    'blue',
    160,
    cat(130, 168, 1.08, { eyes: 'closed', mouth: 'smile', right: [146, 122] }),
    heart(150, 128, 0.7, RED),
    circle(144, 126, 8, NAVY),
    flag(238, 168, 136, RED),
    star(258, 52, 0.9, PAPER),
    star(60, 50, 0.8, GOLD),
  ),
  plow: stage(
    'gold',
    0,
    wide(126, 1200, '#a87c55'),
    each([140, 156, 172], (y) => line(`M-60 ${y}H130`, '#8a603f', 6)),
    at(
      196,
      158,
      line('M-34 -30V0M-14 -28V0M20 -28V0M36 -30V0', '#6f4c33', 9) +
        oval(0, -42, 44, 21, '#7b5a48') +
        path('M28 -50L52 -76L86 -62Q86 -50 68 -48L46 -34Z', '#7b5a48') +
        line('M52 -74Q50 -94 66 -96M62 -74Q68 -88 80 -84', PAPER, 5) +
        circle(62, -64, 2.6, DARK) +
        line('M-42 -46L-52 -24', '#6f4c33', 5),
    ),
    line('M98 128L118 160M98 128L150 138', BARK, 6),
    path('M110 152L142 164L118 172Z', SLATE),
    cat(66, 164, 0.86, {
      mouth: 'smile',
      look: 2,
      right: [98, 128],
      hat:
        path('M20 24Q24 -2 50 -2Q76 -2 80 24Z', '#e6c680') +
        oval(50, 25, 48, 7, '#e6c680'),
    }),
    sun(40, 32, 13),
  ),
  plug: stage(
    'blue',
    200,
    rect(204, 44, 72, 88, PAPER, 10),
    circle(240, 88, 25, STONE),
    circle(231, 88, 4, DARK),
    circle(249, 88, 4, DARK),
    cat(76, 168, 1, { mouth: 'smile', look: 2, right: [140, 96] }),
    at(
      166,
      94,
      rect(-20, -15, 32, 30, DARK, 7) + line('M12 -7H26M12 7H26', GOLD, 5),
    ),
    line('M146 94Q120 100 124 134T60 176T-60 176', DARK, 5),
    circle(140, 97, 7, NAVY),
  ),
  plunge: stage(
    'sky',
    0,
    wide(126, 1200, '#6f9fb8'),
    rect(-60, 40, 130, 10, WOOD, 3),
    rect(0, 50, 14, 90, SLATE),
    at(
      160,
      78,
      cat(0, 40, 0.8, {
        eyes: 'closed',
        mouth: 'open',
        left: [-14, -104],
        right: [14, -104],
        shadow: false,
      }),
      1,
      150,
    ),
    dotted('M74 34Q130 10 160 40', PAPER),
    line('M140 128Q134 108 118 104M186 128Q194 108 210 104', PAPER, 5),
    drops([
      [116, 92],
      [212, 90],
      [128, 80, 0.7],
    ]),
    line('M110 136H210M126 148H196', PAPER, 3),
    sun(276, 34, 14),
  ),
  poisonous: stage(
    'green',
    160,
    each(
      [
        [200, 168, 1.5],
        [262, 170, 0.9],
      ],
      ([x, y, s]) =>
        at(
          x,
          y,
          rect(-9, -34, 18, 34, CREAM, 6) +
            path('M-36 -30Q-34 -72 0 -72Q34 -72 36 -30Z', RED) +
            circle(-16, -46, 6, PAPER) +
            circle(6, -58, 6, PAPER) +
            circle(20, -42, 5, PAPER),
          s,
        ),
    ),
    at(
      200,
      30,
      circle(0, -4, 14, DARK) +
        rect(-8, 5, 16, 9, DARK, 2) +
        circle(-5, -4, 3.6, PAPER) +
        circle(5, -4, 3.6, PAPER),
    ),
    cat(74, 168, 0.98, {
      brows: 'sad',
      mouth: 'sad',
      look: 2,
      left: [40, 114],
      right: [108, 114],
    }),
  ),
  pollute: stage(
    'grey',
    0,
    rect(150, 90, 150, 66, '#8d95a8'),
    path('M150 90L180 66V90L210 66V90L240 66V90Z', SLATE),
    rect(252, 34, 20, 60, RED),
    rect(280, 46, 18, 48, RED),
    each(
      [
        [250, 22, 14],
        [226, 12, 18],
        [196, 16, 14],
        [276, 28, 14],
        [300, 16, 16],
      ],
      ([x, y, r]) => circle(x, y, r, '#5a627899'),
    ),
    wide(152, 1200, '#7d9a86'),
    line('M150 136H128V160', SLATE, 12),
    path('M118 156H138Q146 176 170 190H100Q118 176 118 156Z', '#6f5c7d'),
    fish(60, 168, 0.9, STONE),
    cross(54, 166, 0.4, DARK),
    bottle(200, 176, 0.7),
    cat(56, 144, 0.74, {
      brows: 'sad',
      mouth: 'sad',
      left: [44, 98],
      right: [68, 98],
      shadow: false,
    }),
  ),
  portable: stage(
    'sky',
    160,
    cat(130, 168, 1.02, {
      mouth: 'grin',
      kick: true,
      look: 2,
      right: [196, 126],
      left: [86, 126],
    }),
    rect(182, 128, 64, 42, TEAL, 6),
    rect(188, 134, 52, 30, '#dcebf2', 2),
    line('M200 128V120H228V128', DARK, 4),
    phone(80, 122, 0.8),
    at(
      280,
      60,
      rect(-18, -12, 36, 24, SAGE, 4) +
        ring(-8, 0, 6, PAPER, 3) +
        ring(8, 0, 6, PAPER, 3) +
        line('M-12 -12V-20H12V-12', SLATE, 3),
    ),
    arrow(236, 100, 284, 100, RED, 5),
  ),
  pottery: stage(
    'sand',
    160,
    table(200, 176, 60, 30),
    oval(200, 142, 42, 7, SLATE),
    path('M180 140Q168 104 186 92H214Q232 104 220 140Z', '#c97a52'),
    line('M177 116Q200 122 223 116M180 128Q200 134 220 128', '#a86540', 3),
    cat(104, 168, 0.98, {
      mouth: 'smile',
      look: 2,
      right: [178, 112],
      left: [84, 132],
      front: path('M34 88H66L70 114H30Z', BARK),
    }),
    line('M150 152Q200 168 250 152', RED, 3),
    at(276, 170, path('M-14 -34H14Q26 -16 12 0H-12Q-26 -16 -14 -34Z', TEAL)),
    at(40, 170, path('M-10 -44H10Q26 -20 10 0H-10Q-26 -20 -10 -44Z', GOLD)),
    rect(250, 40, 60, 6, WOOD),
    at(280, 40, path('M-12 -22H12L8 0H-8Z', RED)),
  ),
  preach: stage(
    'lilac',
    0,
    path('M160 -20Q240 0 240 70V130H80V70Q80 0 160 -20Z', '#ffffff66'),
    cat(160, 140, 0.92, {
      shirt: PAPER,
      sleeve: '#e6e2d8',
      eyes: 'closed',
      mouth: 'open',
      left: [112, 70],
      right: [208, 70],
      shadow: false,
    }),
    path('M122 116H198L190 170H130Z', WOOD),
    rect(114, 110, 92, 9, BARK, 2),
    line('M160 126V156M150 136H170', PAPER, 4),
    each(
      [
        [40, WHITE],
        [90, GINGER],
        [232, BROWN],
        [284, GREY],
      ],
      ([x, l]) =>
        cat(x, 178, 0.56, { ...l, look: x < 160 ? 2 : -2, mouth: 'smile' }),
    ),
  ),
  precious: stage(
    'gold',
    160,
    cat(110, 168, 1.04, {
      eyes: 'closed',
      mouth: 'smile',
      left: [124, 134],
      right: [142, 130],
    }),
    path('M118 128L108 114L116 104H144L152 114L130 138Z', '#7fc4d6'),
    path('M108 114H152L144 104H116Z', '#b5e2ec'),
    circle(116, 134, 7, NAVY),
    circle(144, 134, 7, NAVY),
    at(
      244,
      170,
      rect(-34, -36, 68, 36, SLATE, 4) +
        path('M-34 -36L-28 -66H40L34 -36Z', '#5a6278') +
        rect(-28, -42, 56, 8, RED, 3),
    ),
    rays(130, 118, 26, GOLD, 9, 3, 7),
    heart(180, 50, 1, RED),
  ),
  predator: stage(
    'green',
    0,
    at(
      76,
      162,
      line('M-30 -30L-36 0M-14 -28V0M24 -28V0M40 -30L50 0', '#c98a4b', 10) +
        oval(4, -40, 46, 20, '#d99a55') +
        line('M-38 -44Q-66 -50 -58 -76', '#d99a55', 6) +
        circle(-58, -78, 6, BARK),
    ),
    each(
      Array.from({ length: 12 }, (_, i) => i),
      (i) => at(124, 96, tri(-11, -30, 11, -30, 0, -46, '#8a4c24'), 1, i * 30),
    ),
    circle(124, 96, 36, '#a8602f'),
    move(
      'translate(94 64) scale(.6)',
      head(FURS.ginger, {
        eyes: 'sly',
        brows: 'angry',
        mouth: 'smirk',
        look: 2,
      }),
    ),
    at(
      262,
      166,
      line('M-16 -26V0M-6 -24V0M12 -24V0M20 -26V0', WOOD, 5) +
        oval(2, -32, 25, 12, WOOD) +
        path('M16 -38L30 -66L46 -60L30 -28Z', WOOD) +
        line('M34 -64L28 -82M38 -66L44 -82', BARK, 4) +
        circle(36, -58, 2.2, DARK),
    ),
    each(
      [
        [170, 176],
        [190, 178],
        [206, 176],
        [20, 178],
      ],
      ([x, y]) =>
        line(`M${x - 6} ${y}l3 -26l3 26M${x} ${y}l4 -34l4 34`, '#5f8a6c', 4),
    ),
    sun(286, 30, 13),
  ),
  prey: stage(
    'sky',
    0,
    wide(140, 60, '#a8c79a'),
    at(
      160,
      50,
      path(
        'M-6 0Q-50 -44 -104 -30Q-70 -16 -40 16ZM6 0Q50 -44 104 -30Q70 -16 40 16Z',
        '#6f4c2c',
      ) +
        oval(0, 10, 15, 24, '#5c3f24') +
        circle(0, -18, 11, PAPER) +
        tri(-4, -14, 4, -14, 0, -4, GOLD) +
        line(
          'M-6 32L-10 44M6 32L10 44M-10 44l-6 4M-10 44l2 6M10 44l6 4M10 44l-2 6',
          GOLD,
          3.5,
        ),
    ),
    mouse(160, 168, 1.4),
    dash('M128 140l-8 -6M192 140l8 -6', RED),
    tree(30, 150, 1),
    tree(296, 150, 1),
  ),
  privacy: stage(
    'lilac',
    0,
    line('M40 20H280', SLATE, 6),
    path('M170 22H284V170H170Q180 96 170 22Z', MAUVE),
    line('M196 24V168M222 24V168M248 24V168', '#78698f', 4),
    path('M36 22H96Q86 96 96 170H36Z', MAUVE),
    line('M58 24V168', '#78698f', 4),
    cat(132, 168, 0.92, {
      brows: 'angry',
      mouth: 'open',
      look: -2,
      right: [174, 110],
      left: [92, 110],
    }),
    cat(14, 174, 0.6, { ...GINGER, mouth: 'smirk', eyes: 'sly', look: 2 }),
    lock(240, 110, 1.1),
  ),
  propaganda: stage(
    'rose',
    0,
    rect(170, 16, 120, 100, DARK, 6),
    rect(178, 24, 104, 84, RED, 2),
    move(
      'translate(200 34) scale(.6)',
      head(FURS.grey, { mouth: 'grin', hat: crown }),
    ),
    star(190, 98, 0.6, GOLD),
    star(270, 98, 0.6, GOLD),
    line('M190 116V150M270 116V150', DARK, 6),
    horn(80, 40, 1.4),
    dash('M112 26l14 -8M116 40h16M112 54l14 8', RED),
    each(
      [
        [30, WHITE],
        [82, GINGER],
        [134, {}],
        [210, BROWN],
        [262, WHITE],
      ],
      ([x, l]) =>
        cat(x, 178, 0.56, {
          ...l,
          look: 1,
          mouth: x === 134 ? 'sad' : 'smile',
          brows: x === 134 ? 'angry' : undefined,
        }),
    ),
  ),
  prophecy: stage(
    'night',
    160,
    stars([
      [40, 30],
      [270, 30],
      [60, 90],
      [290, 90],
    ]),
    cat(110, 168, 1, {
      eyes: 'closed',
      mouth: 'open',
      shirt: MAUVE,
      sleeve: '#78698f',
      left: [128, 118],
      right: [176, 104],
      hat:
        path('M10 40Q14 0 50 -4Q86 0 90 40Q70 16 50 18Q30 16 10 40Z', MAUVE) +
        star(50, 8, 0.7, '#f5cf6b'),
    }),
    table(214, 174, 90, 38, MAUVE),
    rect(198, 126, 32, 12, GOLD, 3),
    circle(214, 100, 30, '#bcd4ef'),
    circle(203, 90, 6, PAPER),
    at(
      218,
      102,
      rect(-12, -8, 24, 16, '#8fa9cf', 0) + tri(-14, -8, 14, -8, 0, -18, RED),
    ),
    rays(214, 100, 36, '#f5cf6b', 11, 3, 8),
  ),
  protester: stage(
    'sand',
    0,
    each(
      [
        [60, GINGER, RED],
        [160, {}, TEAL],
        [260, WHITE, GOLD],
      ],
      ([x, l, c], i) =>
        line(`M${x + 34} 124V44`, BARK, 5) +
        rect(x, 14, 68, 42, c, 3) +
        (i === 1
          ? cross(x + 34, 35, 1.1, PAPER)
          : i
            ? heart(x + 34, 34, 1.1, PAPER)
            : circle(x + 34, 35, 13, PAPER) +
              line(`M${x + 25} 44L${x + 43} 26`, c, 4)) +
        cat(x, 170, 0.92, {
          ...l,
          brows: 'angry',
          mouth: 'open',
          right: [x + 34, 116],
        }),
    ),
  ),
  punctual: stage(
    'blue',
    160,
    clock(230, 62, 40),
    dash('M184 24l-10 -8M276 24l10 -8', RED),
    cat(106, 168, 1.04, {
      ...SUIT,
      eyes: 'happy',
      mouth: 'smile',
      left: [70, 124],
      right: [146, 108],
    }),
    circle(146, 104, 8, DARK),
    circle(146, 104, 5, PAPER),
    tick(284, 126, 1.6),
  ),
  punish: stage(
    'grey',
    160,
    rect(30, 0, 5, 170, STONE),
    rect(-60, 0, 90, 190, '#b9c0cc'),
    at(
      84,
      164,
      rect(-16, -30, 32, 6, WOOD) + line('M-13 -24V0M13 -24V0', WOOD, 5),
    ),
    cat(84, 142, 0.82, {
      brows: 'sad',
      mouth: 'sad',
      look: -2,
      shadow: false,
      tears: true,
    }),
    cat(228, 168, 1.08, {
      ...GREY,
      brows: 'angry',
      mouth: 'open',
      look: -2,
      left: [168, 96],
      hat: glasses(),
    }),
    circle(166, 94, 7, '#8d95a8'),
    line('M164 94L150 90', '#8d95a8', 6),
    clock(146, 30, 15),
  ),
  purify: stage(
    'mint',
    200,
    path('M176 14H264L240 56V70H200V56Z', '#ffffff99'),
    path('M182 24H258L238 56H202Z', '#8a7a5c'),
    rect(200, 60, 40, 10, PAPER),
    drops([[220, 86, 0.9]]),
    path('M180 100H260L252 166H188Z', '#ffffff99'),
    path('M184 124H256L252 166H188Z', '#8fd0e8'),
    star(208, 144, 0.7, PAPER),
    star(236, 138, 0.6, PAPER),
    cat(82, 168, 1, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [148, 60],
    }),
    arrow(286, 40, 286, 140, TEAL, 6),
  ),
  pursuit: stage(
    'night',
    0,
    wide(140, 60, '#6b7391'),
    dash('M4 100H24M10 116H26', PAPER),
    at(
      84,
      166,
      cat(0, 0, 0.92, {
        brows: 'angry',
        mouth: 'open',
        look: 2,
        kick: true,
        right: [48, -62],
        left: [-36, -44],
        hat: policeHat,
      }),
      1,
      8,
    ),
    at(
      230,
      166,
      cat(0, 0, 0.88, {
        ...GREY,
        brows: 'sad',
        mouth: 'open',
        look: -2,
        kick: true,
        left: [-30, -44],
        right: [36, -50],
        shirt: PAPER,
        sleeve: DARK,
        front: each([88, 98, 108], (y) =>
          line(`M33 ${y}Q50 ${y + 4} 67 ${y}`, DARK, 5),
        ),
      }),
      1,
      8,
    ),
    sack(276, 132, 0.8),
    coin(196, 166, 6),
    coin(178, 172, 6),
    stars([
      [40, 24],
      [150, 30],
      [280, 24],
    ]),
  ),
  puzzle: stage(
    'mint',
    160,
    rect(150, 26, 130, 110, PAPER, 5),
    path(
      'M156 32H214V54Q228 48 228 62Q228 76 214 70V82H196Q202 96 188 96Q174 96 180 82H156Z',
      RED,
    ),
    path(
      'M218 32H274V82H252Q258 96 244 96Q230 96 236 82H218V74Q232 78 232 62Q232 46 218 50Z',
      TEAL,
    ),
    path('M156 86H176Q172 100 188 100Q204 100 200 86H214V130H156Z', GOLD),
    at(
      128,
      142,
      path('M-28 -22H-8Q-14 -8 0 -8Q14 -8 8 -22H28V22H-28Z', MAUVE),
      1,
      -20,
    ),
    cat(68, 168, 1, { mouth: 'flat', look: 2, right: [112, 138] }),
    question(252, 104, STONE),
  ),
  quake: stage(
    'rose',
    160,
    at(
      126,
      168,
      cat(0, 0, 1.04, {
        brows: 'sad',
        mouth: 'open',
        left: [-22, -40],
        right: [22, -40],
      }),
    ),
    line(
      'M66 60q-8 10 0 20t0 20M52 66q-8 10 0 20t0 20M186 60q8 10 0 20t0 20M200 66q8 10 0 20t0 20',
      '#c9604f',
      4,
    ),
    drops([
      [82, 44],
      [170, 44],
    ]),
    path('M320 190V20Q230 30 220 190Z', '#3b435a'),
    circle(268, 90, 8, '#e85c4a'),
    circle(300, 90, 8, '#e85c4a'),
  ),
  quarantine: stage(
    'mint',
    0,
    rect(150, 20, 180, 152, '#dcf0f8'),
    line('M150 20V172M210 20V172M270 20V172M150 20H400', PAPER, 7),
    cat(236, 168, 0.86, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'sad',
      hat: path('M24 66H76V84Q50 94 24 84Z', PAPER),
    }),
    rect(150, 20, 400, 152, '#bfe0ea55'),
    germ(284, 60, 9),
    germ(180, 70, 8),
    cat(62, 170, 0.88, {
      ...WHITE,
      mouth: 'smile',
      look: 2,
      right: [104, 116],
      hat: path('M24 66H76V84Q50 94 24 84Z', SKY),
    }),
    plate(118, 116, 34),
    at(
      182,
      134,
      tri(-20, 14, 20, 14, 0, -20, '#f0bf5a') +
        line('M0 -6V4', DARK, 4) +
        circle(0, 10, 2, DARK),
    ),
  ),
  quarrel: stage(
    'rose',
    160,
    cat(84, 168, 1.04, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [142, 116],
    }),
    cat(238, 168, 1, {
      ...WHITE,
      brows: 'angry',
      mouth: 'open',
      look: -2,
      left: [180, 116],
    }),
    line(
      'M138 34Q148 22 158 34T178 34M138 48L152 60M152 48L138 60M168 46l8 16',
      RED,
      4,
    ),
    bolt(160, 90, 0.7, '#e8a93a'),
    fish(160, 146, 0.9, CORAL),
  ),
  quench: stage(
    'gold',
    0,
    sun(270, 36, 18),
    cat(130, 168, 1.08, {
      eyes: 'closed',
      mouth: 'open',
      right: [172, 100],
      left: [94, 126],
    }),
    at(
      166,
      88,
      path('M-14 -26H14L10 16H-10Z', '#ffffffbb') +
        path('M-13 -14H13L10 16H-10Z', '#8fc0da'),
      1,
      -60,
    ),
    drops([
      [150, 120, 0.7],
      [120, 126, 0.7],
    ]),
    bottle(240, 168, 1.1, '#8fc0da'),
    cactus(40, 162, 0.9),
  ),
  queue: stage(
    'blue',
    0,
    rect(236, 40, 90, 130, RED, 4),
    path('M228 40H334V58H228Z', PAPER),
    each([228, 256, 284, 312], (x) => rect(x, 40, 14, 18, '#ae4d3e')),
    rect(250, 74, 70, 36, '#dcebf2', 3),
    move('translate(268 78) scale(.32)', head(FURS.white, { mouth: 'smile' })),
    each(
      [
        [-30, BROWN],
        [22, WHITE],
        [74, GREY],
        [126, {}],
        [178, GINGER],
      ],
      ([x, l], i) =>
        cat(x + 24, 170, 0.62, {
          ...l,
          look: 2,
          mouth: i % 2 ? 'flat' : 'smile',
        }),
    ),
  ),
  quit: stage(
    'grey',
    160,
    cat(110, 168, 1, {
      ...SUIT,
      eyes: 'closed',
      mouth: 'smile',
      kick: true,
      left: [66, 120],
      right: [150, 108],
    }),
    box(58, 124, 44, 28),
    leaf(50, 96, 0.8, -10),
    leaf(62, 96, 0.8, 20),
    door(240, 168, 80, 134, BARK),
    rect(206, 40, 68, 128, '#f5e0a8'),
    page(174, 84, 28, 34, 20),
    page(188, 130, 26, 32, -30),
    arrow(150, 40, 194, 40, RED, 6),
  ),
  rabbit: stage(
    'green',
    160,
    at(
      170,
      166,
      oval(0, -28, 38, 30, PAPER) +
        circle(38, -20, 11, PAPER) +
        circle(-24, -66, 25, PAPER) +
        oval(-32, -106, 8, 28, PAPER) +
        oval(-12, -106, 8, 28, PAPER) +
        oval(-32, -104, 4, 20, CORAL) +
        oval(-12, -104, 4, 20, CORAL) +
        circle(-34, -68, 3.6, DARK) +
        circle(-16, -68, 3.6, DARK) +
        tri(-29, -60, -21, -60, -25, -55, CORAL) +
        oval(-16, -2, 17, 7, PAPER) +
        oval(20, -2, 20, 8, '#ece6d8') +
        line('M-25 -55V-50', DARK, 2),
    ),
    path('M100 150L126 138L122 156Z', '#e0793f'),
    line('M100 150L90 142M100 150L88 152', SAGE, 4),
    leaf(270, 172, 1, 20),
    leaf(270, 172, 1, -20),
    flower(40, 172, 26, CORAL, 1.4),
  ),
  rage: stage(
    'rose',
    0,
    wide(-1000, 1148, '#c9604f'),
    cat(160, 168, 1.14, {
      brows: 'angry',
      eyes: 'sly',
      mouth: 'open',
      left: [104, 84],
      right: [216, 84],
    }),
    fire(60, 160, 1.4),
    fire(264, 160, 1.4),
    dash('M112 30l-10 -10M160 14V2M208 30l10 -10', PAPER, 5),
    at(280, 60, path('M-14 -10L10 -14L14 12L-8 8Z', TEAL), 1, 20),
    at(40, 50, rect(-10, -14, 20, 28, WOOD), 1, 40),
  ),
  raid: stage(
    'night',
    0,
    door(240, 168, 96, 140, BARK),
    rect(198, 36, 84, 132, '#3b435a'),
    at(196, 100, path('M0 -64L-40 -50L-36 74L0 66Z', RED)),
    each(
      [
        [60, 0],
        [128, 1],
      ],
      ([x, i]) =>
        cat(x, 170 - i * 4, 0.88, {
          ...(i ? {} : GINGER),
          brows: 'angry',
          mouth: 'open',
          look: 2,
          right: [x + 38, 112],
          hat: policeHat,
        }) + path(`M${x + 38} 108L${x + 110} 80V140Z`, '#f5e6a844'),
    ),
    cat(240, 166, 0.7, {
      ...GREY,
      brows: 'sad',
      mouth: 'open',
      look: -2,
      left: [208, 90],
      right: [272, 90],
      shadow: false,
    }),
  ),
  ramp: stage(
    'sky',
    0,
    path('M60 168L230 96H400V190H60Z', STONE),
    path('M60 168L230 96H400V104H232L70 172Z', SLATE),
    at(
      140,
      128,
      cat(0, 0, 0.66, {
        mouth: 'smile',
        look: 2,
        left: [-24, -18],
        right: [24, -18],
        shadow: false,
        kick: true,
      }) +
        ring(-6, -2, 17, DARK, 5) +
        line('M-22 -14V-50M-22 -14H20', RED, 6),
      1,
      -22,
    ),
    rect(262, 26, 70, 70, WOOD, 2),
    door(290, 96, 34, 56, RED),
    arrow(76, 128, 116, 110, RED, 5),
  ),
  ransom: stage(
    'night',
    160,
    cat(84, 168, 1, {
      ...GREY,
      eyes: 'sly',
      mouth: 'smirk',
      look: 2,
      shirt: DARK,
      sleeve: '#2e3244',
      trousers: DARK,
      right: [142, 110],
      hat:
        path('M8 46Q50 34 92 46V68Q72 76 50 66Q28 76 8 68Z', DARK) +
        oval(31, 57, 9, 7, PAPER) +
        oval(69, 57, 9, 7, PAPER) +
        circle(33, 57, 4, DARK) +
        circle(71, 57, 4, DARK),
    }),
    sack(166, 134, 1),
    cat(246, 168, 0.98, {
      brows: 'sad',
      mouth: 'sad',
      look: -2,
      left: [188, 118],
    }),
    at(
      290,
      60,
      rect(-24, -24, 48, 48, PAPER, 2) +
        move(
          'translate(-17 -16) scale(.34)',
          head(FURS.white, { eyes: 'closed', brows: 'sad', mouth: 'sad' }),
        ),
    ),
    at(
      172,
      40,
      rect(-30, -16, 60, 32, PAPER, 2) +
        rect(-24, -10, 12, 12, RED) +
        rect(-8, -8, 12, 12, TEAL) +
        rect(8, -11, 12, 12, GOLD) +
        line('M-22 10H20', SLATE, 3),
    ),
  ),
  rash: stage(
    'rose',
    160,
    cat(150, 168, 1.12, {
      ...WHITE,
      brows: 'sad',
      mouth: 'sad',
      left: [110, 140],
      right: [190, 140],
    }),
    each(
      [
        [120, 60],
        [130, 54],
        [124, 104],
        [134, 110],
        [178, 104],
        [188, 98],
        [182, 112],
        [172, 54],
        [182, 62],
        [150, 50],
        [110, 138],
        [194, 136],
      ],
      ([x, y]) => circle(x, y, 4, RED),
    ),
    at(
      264,
      166,
      rect(-16, -44, 32, 44, SAGE, 5) +
        rect(-12, -56, 24, 13, PAPER, 3) +
        line('M0 -32V-14M-9 -23H9', PAPER, 5),
    ),
  ),
  ravine: stage(
    'green',
    0,
    path('M-1000 60H130L142 100L128 140L150 190H-1000Z', '#8f7a5c'),
    path('M1320 60H196L184 100L200 140L176 190H1320Z', '#7d6a4f'),
    path('M-1000 60H130L133 72H-1000ZM1320 60H196L193 72H1320Z', SAGE),
    path('M146 170H184L176 190H150Z', '#6fa6c4'),
    tree(50, 62, 0.8),
    tree(284, 62, 0.8),
    cat(108, 62, 0.4, { mouth: 'open', brows: 'sad', look: 2, shadow: false }),
    arrow(162, 66, 162, 140, RED, 5),
    line(
      'M30 100L90 106M50 140L110 132M230 104L300 98M220 146L290 138',
      '#6f5c42',
      4,
    ),
  ),
  reap: stage(
    'gold',
    0,
    wide(124, 1200, '#d3a452'),
    each(
      [200, 220, 240, 260, 280, 300, 320, 340],
      (x, i) =>
        line(`M${x} 176V${98 + (i % 2) * 8}`, '#b98a38', 4) +
        oval(x, 92 + (i % 2) * 8, 6, 15, '#f0bf5a'),
    ),
    cat(110, 168, 1, {
      brows: 'angry',
      mouth: 'smile',
      look: 2,
      left: [90, 116],
      right: [146, 104],
    }),
    line('M84 124L190 82', BARK, 6),
    path('M184 80Q214 92 206 146Q196 110 176 92Z', SLATE),
    at(
      46,
      172,
      path('M-14 0L-20 -40H20L14 0Z', '#e0b04f') +
        line('M-18 -18H18', RED, 5) +
        each([-16, -8, 0, 8, 16], (x) => oval(x, -48, 4, 10, '#f0bf5a')),
    ),
    sun(60, 34, 14),
  ),
  reassure: stage(
    'mint',
    160,
    cat(100, 168, 1.06, { mouth: 'smile', eyes: 'closed', right: [186, 120] }),
    cat(222, 172, 0.84, {
      ...WHITE,
      brows: 'sad',
      mouth: 'flat',
      look: -2,
      left: [208, 142],
      right: [234, 142],
    }),
    circle(188, 122, 8, NAVY),
    bubble(184, 32, 70, 36, 140, 62),
    heart(172, 32, 0.8, RED),
    tick(198, 32, 0.8),
    cloud(282, 40, SLATE, 0.5),
  ),
  rebel: stage(
    'rose',
    160,
    cat(150, 168, 1.06, {
      brows: 'angry',
      mouth: 'smirk',
      left: [106, 128],
      right: [206, 66],
      shirt: DARK,
      sleeve: '#2e3244',
      trousers: '#48688c',
      hat:
        path('M18 34L82 34L84 24L16 24Z', RED) +
        path('M84 26L104 18L98 40Z', RED),
    }),
    circle(208, 58, 12, NAVY),
    at(56, 168, move('translate(-22 -40) scale(.45) rotate(24)', crown)),
    sign(270, 170, 60, arrow(-14, 0, 12, 0, DARK, 5), 26),
    bolt(96, 40, 0.7, RED),
  ),
  rebound: stage(
    'sand',
    0,
    rect(256, 10, 200, 180, '#c97a62'),
    circle(204, 70, 15, '#e0793f'),
    line('M189 70H219M204 55V85', DARK, 2),
    dotted('M130 100L248 118L214 82', RED),
    burst(250, 118, 6),
    cat(84, 168, 1, {
      mouth: 'open',
      look: 2,
      right: [124, 96],
      left: [44, 108],
    }),
    arrow(196, 48, 156, 28, RED, 5),
  ),
  rebuild: stage(
    'sky',
    0,
    at(
      228,
      166,
      rect(-52, -76, 104, 76, PAPER) +
        rect(-12, -40, 24, 40, BARK) +
        path('M-62 -76L0 -124L20 -108V-76Z', RED) +
        line('M20 -108L62 -76M36 -96V-76', WOOD, 5),
    ),
    bricks(180, 166, 3, 2),
    cat(90, 168, 0.98, {
      mouth: 'smile',
      look: 2,
      right: [148, 104],
      hat: helmet(),
    }),
    hammer(148, 106, 0.9, 30),
    path('M20 172Q34 156 52 160L62 172Z', '#c97a62'),
    ladder(294, 168, 110, 8),
  ),
  recline: stage(
    'mint',
    0,
    at(
      170,
      160,
      path('M-84 -88L-62 -96L-24 -26H60V-8H-36Z', RED) +
        line('M-30 -8L-40 10M50 -8L60 10', BARK, 7) +
        rect(56, -30, 34, 12, '#ae4d3e', 4),
    ),
    at(
      140,
      112,
      line('M0 0L40 14H96', GOLD, 14) +
        oval(104, 10, 8, 12, NAVY) +
        path('M-26 -36L-2 -46L36 6L20 24Z', TEAL),
    ),
    move(
      'translate(66 14) rotate(-14) scale(.84)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    at(
      276,
      168,
      rect(-16, -40, 32, 5, WOOD, 2) +
        line('M0 -36V0', WOOD, 5) +
        path('M-7 -62H7L5 -40H-5Z', '#f0a35a'),
    ),
    sun(280, 36, 13),
  ),
  recycle: stage(
    'green',
    160,
    at(
      230,
      168,
      path('M-36 -70H36L28 0H-28Z', SAGE) +
        rect(-42, -80, 84, 12, '#5f8a6c', 3) +
        each([0, 120, 240], (t) =>
          at(
            0,
            -34,
            line('M-10 -12Q0 -22 10 -12', PAPER, 5) +
              tri(6, -18, 16, -14, 8, -6, PAPER),
            1,
            t,
          ),
        ),
    ),
    cat(80, 168, 0.98, { mouth: 'smile', look: 2, right: [150, 84] }),
    bottle(172, 90, 0.8),
    at(200, 56, rect(-9, -13, 18, 26, RED, 3), 1, 24),
    page(240, 56, 24, 30, -14),
  ),
  refresh: stage(
    'sky',
    160,
    cat(120, 168, 1.06, {
      eyes: 'happy',
      mouth: 'grin',
      left: [82, 120],
      right: [180, 116],
    }),
    at(
      196,
      112,
      path('M-18 -34H18L13 24H-13Z', '#ffffffaa') +
        path('M-16 -22H16L13 24H-13Z', '#f5d36b') +
        rect(-8, -16, 11, 11, '#ffffffaa', 2) +
        circle(18, -34, 10, '#f0c94f') +
        circle(18, -34, 6, '#fbe9a8') +
        line('M-4 -30L-12 -54', RED, 4),
    ),
    drops([
      [60, 50],
      [80, 24],
      [156, 20],
      [230, 50],
      [250, 90],
    ]),
    leaf(270, 150, 0.8, 40),
    leaf(44, 110, 0.7, -30),
  ),
  refuge: stage(
    'storm',
    0,
    rain([
      [30, 30],
      [70, 60],
      [250, 30],
      [290, 70],
      [40, 110],
      [290, 130],
      [120, 16],
      [200, 14],
    ]),
    path('M80 172V104L160 44L240 104V172Z', '#cdb798'),
    path('M64 110L160 36L256 110L246 118L160 54L74 118Z', BARK),
    path('M116 172V112H204V172Z', '#f5e0a8'),
    cat(146, 170, 0.6, { eyes: 'closed', mouth: 'smile', shadow: false }),
    cat(180, 172, 0.42, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      shadow: false,
    }),
    bolt(280, 40, 0.8, '#f5cf6b'),
    cloud(60, 24, '#7d8aa3', 1),
  ),
  rehearse: stage(
    'lilac',
    0,
    path('M-1000 -100H1320V20H-1000Z', RED),
    path('M-200 0H40Q50 90 20 160H-200Z', RED),
    path('M520 0H280Q270 90 300 160H520Z', RED),
    rect(-100, 156, 520, 40, WOOD),
    cat(118, 158, 0.92, {
      mouth: 'open',
      brows: 'sad',
      left: [90, 106],
      right: [160, 110],
      hat: move('translate(-2 0)', crown),
    }),
    page(166, 100, 26, 34, 8),
    cat(224, 158, 0.86, {
      ...WHITE,
      mouth: 'open',
      eyes: 'closed',
      left: [194, 112],
      right: [228, 122],
    }),
    page(190, 104, 26, 34, -8),
  ),
  reign: stage(
    'gold',
    160,
    path('M110 30H210V168H110Z', RED),
    path('M104 36Q160 0 216 36L206 48H114Z', GOLD),
    cat(160, 156, 0.98, {
      mouth: 'smile',
      left: [104, 124],
      right: [216, 124],
      shadow: false,
      hat: crown,
    }),
    rect(92, 120, 24, 48, GOLD, 5),
    rect(204, 120, 24, 48, GOLD, 5),
    line('M224 140V60', GOLD, 5),
    star(224, 54, 1, RED),
    each(
      [
        [40, WHITE, 1],
        [282, GINGER, -1],
      ],
      ([x, l, d]) =>
        at(
          x,
          172,
          cat(0, 0, 0.6, { ...l, eyes: 'closed', mouth: 'smile' }),
          1,
          20 * d,
        ),
    ),
  ),
  reinforce: stage(
    'sand',
    0,
    bricks(186, 166, 7, 4),
    line('M186 166L186 60M286 60V166', SLATE, 6),
    line('M186 164L286 62M186 62L286 164', SLATE, 6),
    each(
      [
        [186, 62],
        [286, 62],
        [236, 113],
        [186, 164],
        [286, 164],
      ],
      ([x, y]) => circle(x, y, 6, GOLD),
    ),
    cat(90, 168, 1, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [152, 110],
      hat: helmet(),
    }),
    hammer(154, 112, 0.9, 40),
    shieldUp(40, 60, 0.7),
  ),
  rejoice: stage(
    'gold',
    0,
    each(
      [
        [60, WHITE],
        [160, {}],
        [260, GINGER],
      ],
      ([x, l], i) =>
        cat(x, 160 - (i === 1 ? 14 : 0), 0.92, {
          ...l,
          eyes: 'happy',
          mouth: 'grin',
          kick: true,
          left: [x - 44, 60 - (i === 1 ? 14 : 0)],
          right: [x + 44, 60 - (i === 1 ? 14 : 0)],
        }),
    ),
    each(
      [
        [20, 30, RED],
        [110, 24, TEAL],
        [210, 24, MAUVE],
        [300, 34, CORAL],
        [70, 16, SAGE],
        [250, 14, RED],
        [160, 12, GOLD],
        [10, 90, TEAL],
        [312, 90, MAUVE],
      ],
      ([x, y, c], i) => at(x, y, rect(-5, -3, 10, 6, c, 1), 1, i * 40),
    ),
  ),
  relocate: stage(
    'sky',
    0,
    house(40, 150, 0.9, PAPER, SLATE),
    house(284, 150, 0.9),
    wide(150, 60, '#a2a9b9'),
    at(
      150,
      164,
      rect(-50, -64, 84, 54, GOLD, 4) +
        path('M36 -10V-46H58L76 -30V-10Z', '#b98a38') +
        path('M42 -40H56L66 -28H42Z', '#dcebf2') +
        circle(-26, -8, 11, DARK) +
        circle(52, -8, 11, DARK),
    ),
    box(130, 100, 26, 18),
    at(158, 100, line('M-8 0V-20M8 0V-12M-8 -12H8', BARK, 5)),
    arrow(80, 50, 240, 50, RED, 6),
  ),
  renovate: stage(
    'mint',
    0,
    rect(-100, -10, 270, 164, '#c9bfa8'),
    rect(170, -10, 300, 164, '#f0b0a4'),
    line('M30 30L44 50L36 66M80 90L94 104', '#8f8672', 3),
    path('M168 -10H180Q174 40 182 80T170 154H160V-10Z', '#f0b0a4'),
    cat(116, 168, 0.96, {
      mouth: 'smile',
      look: 2,
      right: [186, 70],
      hat: cap(TEAL),
    }),
    at(200, 56, rect(-6, -22, 16, 44, RED, 5)),
    line('M186 70L202 58', SLATE, 5),
    at(236, 170, rect(-16, -26, 32, 26, SLATE, 3) + oval(0, -26, 16, 4, RED)),
    ladder(286, 168, 100, 0),
    hammer(40, 160, 0.8, 60),
  ),
  repay: stage(
    'sand',
    160,
    cat(84, 168, 1, { mouth: 'smile', look: 2, right: [152, 118] }),
    cat(240, 168, 0.96, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'grin',
      left: [180, 124],
    }),
    bill(166, 112, 1),
    stack(166, 170, 3),
    arrow(120, 40, 200, 40, TEAL, 6),
    arrow(200, 62, 120, 62, STONE, 5),
    tick(262, 30, 1.1),
  ),
  repent: stage(
    'lilac',
    160,
    path('M160 -20L90 190H230Z', '#fff3c855'),
    cat(160, 172, 1, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'sad',
      tears: true,
      left: [156, 124],
      right: [166, 124],
    }),
    at(60, 168, path('M-20 0L-16 -16L-6 -10L2 -22L12 -8L22 0Z', TEAL)),
    heart(228, 56, 1.2, RED),
  ),
  resemble: stage(
    'blue',
    160,
    cat(90, 168, 1, { mouth: 'smile', look: 1, hat: glasses() }),
    cat(230, 168, 0.72, { mouth: 'smile', look: -1, hat: glasses() }),
    line('M144 84H174M144 100H174', RED, 7),
    heart(160, 40, 1),
  ),
  reservoir: stage(
    'sky',
    0,
    hill(60, 100, 200, 60, '#a9bfa8'),
    hill(170, 100, 180, 40, SAGE),
    path('M-1000 80H204V170H-1000Z', '#6f9fb8'),
    line('M20 96H60M90 112H140M30 130H80', PAPER, 3),
    path('M196 66H232L268 172H196Z', STONE),
    line('M206 90H238M206 112H246M206 134H254', '#a2a9b9', 3),
    path('M1320 164H262L268 190H1320Z', SAGE),
    line('M250 150Q276 146 284 170', '#8fc0da', 8),
    cat(214, 68, 0.4, { mouth: 'open', shadow: false }),
    house(300, 166, 0.5),
  ),
  restrain: stage(
    'rose',
    160,
    dog(108, 168, 1.4, { angry: true }),
    line('M136 128Q170 118 196 124', RED, 5),
    at(
      232,
      168,
      cat(0, 0, 1, {
        brows: 'angry',
        mouth: 'flat',
        look: -2,
        left: [-34, -48],
        right: [-20, -40],
      }),
      1,
      14,
    ),
    dash('M40 70l-12 -8M34 90H18', RED),
  ),
  retreat: stage(
    'sand',
    0,
    castle(290, 150, 1.1),
    flag(290, 94, 34, RED),
    each(
      [
        [60, 0],
        [128, 1],
        [190, 2],
      ],
      ([x, i]) =>
        at(
          x,
          168 - (i % 2) * 6,
          cat(0, 0, 0.74, {
            ...(i === 1 ? {} : GREY),
            brows: 'sad',
            mouth: 'open',
            look: -2,
            kick: true,
            left: [-28, -40],
            right: [28, -44],
            hat: helmet(SAGE),
          }),
          1,
          -8,
        ),
    ),
    arrow(200, 40, 90, 40, RED, 8),
    sword(230, 172, 0.7, 80),
  ),
  retrieve: stage(
    'sky',
    0,
    sea(130),
    rect(-60, 118, 190, 12, WOOD, 3),
    cat(74, 120, 0.8, {
      mouth: 'open',
      look: 2,
      right: [118, 78],
      shadow: false,
    }),
    line('M118 78L196 34', BARK, 5),
    line('M196 34V122', DARK, 2.5),
    at(
      196,
      136,
      path('M-20 0Q-20 -20 0 -22Q20 -20 20 0Z', RED) +
        rect(-28, -4, 56, 6, '#ae4d3e', 3),
    ),
    drops([
      [180, 148, 0.8],
      [212, 150, 0.8],
    ]),
    arrow(236, 116, 236, 60, RED, 6),
  ),
  reunion: stage(
    'gold',
    0,
    rect(196, 60, 200, 92, TEAL, 10),
    rect(212, 74, 40, 34, '#dcebf2', 3),
    rect(266, 74, 40, 34, '#dcebf2', 3),
    at(
      108,
      168,
      cat(0, 0, 0.94, {
        eyes: 'happy',
        mouth: 'grin',
        tears: true,
        left: [-40, -44],
        right: [40, -50],
      }),
      1,
      6,
    ),
    at(
      174,
      168,
      cat(0, 0, 0.92, {
        ...GREY,
        eyes: 'happy',
        mouth: 'grin',
        tears: true,
        left: [-46, -50],
        right: [40, -44],
      }),
      1,
      -6,
    ),
    suitcase(236, 172, 0.8, RED),
    heart(142, 30, 1.5, RED),
    heart(100, 36, 0.7),
    heart(184, 36, 0.7),
  ),
  revolt: stage(
    'rose',
    0,
    castle(270, 150, 1.2),
    cat(270, 88, 0.42, {
      ...GREY,
      brows: 'sad',
      mouth: 'open',
      hat: crown,
      shadow: false,
    }),
    each(
      [
        [34, GINGER],
        [92, {}],
        [150, BROWN],
        [204, WHITE],
      ],
      ([x, l], i) =>
        cat(x, 172, 0.72, {
          ...l,
          brows: 'angry',
          mouth: 'open',
          look: 2,
          right: [x + 30, 98],
        }) +
        line(`M${x + 30} 120V${46}`, BARK, 5) +
        (i % 2
          ? fire(x + 30, 54, 0.45)
          : line(`M${x + 22} 30V46H${x + 38}V30M${x + 30} 46V28`, SLATE, 3.5)),
    ),
  ),
  revolve: stage(
    'night',
    0,
    circle(160, 90, 28, '#f5cf6b'),
    rays(160, 90, 34, '#f5cf6b', 14, 4, 9),
    `<ellipse cx="160" cy="90" rx="78" ry="38" fill="none" stroke="#ffffff66" stroke-width="2.5"/><ellipse cx="160" cy="90" rx="132" ry="66" fill="none" stroke="#ffffff66" stroke-width="2.5"/>`,
    circle(226, 70, 12, '#6fa6c4'),
    path('M218 66Q226 58 232 66Q230 74 222 74Z', SAGE),
    circle(52, 128, 14, CORAL),
    `<ellipse cx="52" cy="128" rx="24" ry="6" fill="none" stroke="${CREAM}" stroke-width="3"/>`,
    arrow(236, 142, 200, 152, PAPER, 4),
    stars([
      [30, 30],
      [290, 30],
      [280, 160],
      [80, 20],
    ]),
  ),
  rhythm: stage(
    'lilac',
    160,
    cat(110, 164, 1, {
      eyes: 'closed',
      mouth: 'grin',
      left: [84, 124],
      right: [140, 122],
    }),
    at(
      92,
      172,
      path('M-22 -40H22L14 0H-14Z', RED) + oval(0, -40, 22, 6, PAPER),
    ),
    at(
      134,
      172,
      path('M-18 -34H18L12 0H-12Z', TEAL) + oval(0, -34, 18, 5, PAPER),
    ),
    each([0, 1, 2, 3, 4, 5, 6, 7], (i) =>
      rect(
        196 + i * 13,
        90 - [16, 34, 16, 46, 16, 34, 16, 46][i] / 2,
        7,
        [16, 34, 16, 46, 16, 34, 16, 46][i],
        [RED, TEAL][i % 2],
        3,
      ),
    ),
    at(210, 40, oval(-4, 8, 6, 4.5, NAVY) + line('M1 7V-10Q8 -8 9 0', NAVY, 3)),
    at(260, 36, oval(-4, 8, 6, 4.5, NAVY) + line('M1 7V-10Q8 -8 9 0', NAVY, 3)),
  ),
  riddle: stage(
    'sand',
    0,
    at(
      230,
      166,
      path('M-70 0V-30Q-60 -50 -20 -50L-10 0Z', '#d8b06a') +
        path('M-20 0V-60Q-20 -80 10 -80Q40 -80 40 -60V0Z', '#d8b06a') +
        rect(-30, -10, 80, 12, '#c79a55', 5) +
        path(
          'M-28 -58L-14 -112Q10 -128 34 -112L48 -58Q10 -44 -28 -58Z',
          '#c98a4b',
        ) +
        line(
          'M-24 -72L-8 -72M44 -72L28 -72M-20 -90L-10 -90M40 -90L30 -90',
          '#4f8c8d',
          5,
        ),
    ),
    move(
      'translate(212 52) scale(.56)',
      head(FURS.ginger, { eyes: 'sly', mouth: 'smirk', look: -2 }),
    ),
    bubble(146, 34, 62, 44, 200, 66),
    question(146, 34, RED),
    cat(66, 170, 0.92, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      right: [82, 126],
    }),
  ),
  ridicule: stage(
    'rose',
    0,
    cat(160, 170, 0.9, {
      brows: 'sad',
      mouth: 'sad',
      tears: true,
      hat: path('M30 20L50 -44L70 20Z', RED) + circle(50, -46, 7, GOLD),
    }),
    each(
      [
        [50, GINGER, 2],
        [104, GREY, 0],
        [220, WHITE, 0],
        [272, BROWN, 0],
      ],
      ([x, l]) =>
        cat(x, 172, 0.8, {
          ...l,
          eyes: 'happy',
          mouth: 'grin',
          right: x < 160 ? [x + 36, 116] : undefined,
          left: x > 160 ? [x - 36, 116] : undefined,
        }),
    ),
    dash('M40 36l8 -10M60 30h10M260 36l-8 -10M240 30h-10', RED),
  ),
  rigid: stage(
    'grey',
    160,
    cat(90, 168, 1, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      left: [130, 108],
      right: [138, 108],
    }),
    line('M124 108H300', SLATE, 14),
    line('M132 104H292', '#a2a9b9', 3),
    circle(134, 110, 8, NAVY),
    rock(268, 102, 0.9),
    arrow(210, 60, 210, 90, RED, 6),
    cross(210, 142, 1.1),
    dash('M66 40l-8 -8', RED),
  ),
  riot: stage(
    'night',
    0,
    wide(-1000, 1148, '#6b5568'),
    house(270, 150, 1.1, '#8f7f8c', '#4a4060'),
    fire(270, 108, 0.8),
    car(196, 166, 0.9, SLATE),
    fire(196, 146, 0.8),
    each(
      [
        [36, GINGER],
        [96, BROWN],
        [150, WHITE],
      ],
      ([x, l]) =>
        cat(x, 174, 0.74, {
          ...l,
          brows: 'angry',
          mouth: 'open',
          look: 2,
          left: [x - 32, 90],
          right: [x + 32, 90],
        }),
    ),
    rock(186, 60, 0.4),
    bottle(130, 60, 0.6),
    rock(80, 50, 0.4),
    dash('M168 70l-8 6M112 56l-8 6', PAPER),
  ),
  rip: stage(
    'lilac',
    160,
    cat(160, 168, 1.04, {
      brows: 'angry',
      mouth: 'flat',
      left: [104, 106],
      right: [216, 106],
    }),
    at(
      104,
      100,
      path('M-30 -34H16L8 -20L18 -8L8 6L18 20L10 34H-30Z', PAPER) +
        line('M-22 -20H0M-22 -8H4M-22 4H-2M-22 16H4', STONE, 3),
      1,
      -12,
    ),
    at(
      216,
      100,
      path('M30 -34H-10L-18 -20L-8 -8L-18 6L-8 20L-16 34H30Z', PAPER) +
        line('M22 -20H-6M22 -8H2M22 4H-6M22 16H2', STONE, 3),
      1,
      12,
    ),
    dash('M152 24l-6 -10M168 24l6 -10', RED),
  ),
  ripe: stage(
    'green',
    0,
    each(
      [
        [60, 48, SAGE, 0.7],
        [130, 46, '#c9b86a', 0.95],
        [220, 48, RED, 1.35],
      ],
      ([x, y, c, s]) =>
        line(`M${x} -20V${y - 14}`, '#5f8a6c', 5) +
        at(
          x,
          y + 22 * s,
          path(
            'M-26 -10Q-22 -26 0 -20Q22 -26 26 -10Q32 24 0 28Q-32 24 -26 -10Z',
            c,
          ) +
            leaf(0, -18, 0.6, 60) +
            leaf(0, -18, 0.6, -60),
          s,
        ),
    ),
    arrow(84, 72, 100, 72, SLATE, 4),
    arrow(160, 76, 178, 76, SLATE, 4),
    cat(220, 176, 0.56, {
      eyes: 'open',
      mouth: 'grin',
      left: [196, 112],
      right: [244, 112],
    }),
    tick(276, 60, 1.2),
  ),
  risky: stage(
    'sky',
    0,
    hill(10, 190, 170, 104, SLATE),
    hill(310, 190, 170, 104, SLATE),
    line('M12 88L308 88', BARK, 4),
    at(
      160,
      88,
      cat(0, 0, 0.62, {
        brows: 'sad',
        mouth: 'flat',
        left: [-50, -34],
        right: [50, -34],
        shadow: false,
        kick: true,
      }),
      1,
      6,
    ),
    tri(120, 178, 200, 178, 160, 110, '#f0bf5a'),
    line('M160 134V154', DARK, 8),
    circle(160, 166, 4.4, DARK),
  ),
  ritual: stage(
    'night',
    0,
    stars([
      [40, 30],
      [280, 30],
      [160, 16],
    ]),
    fire(160, 150, 1.2),
    line('M134 158L186 148M134 148L186 158', BARK, 8),
    each(
      [
        [46, 1],
        [100, 0.86],
        [220, 0.86],
        [274, 1],
      ],
      ([x, s]) =>
        cat(x, 172, 0.84 * s, {
          shirt: PAPER,
          sleeve: '#e6e2d8',
          trousers: PAPER,
          eyes: 'closed',
          mouth: 'open',
          left: [x - 34, 80],
          right: [x + 34, 80],
          hat: rect(12, 24, 76, 7, RED, 3) + leaf(50, 26, 0.8, 0),
        }),
    ),
    circle(160, 130, 50, '#f5cf6b22'),
  ),
  roar: stage(
    'gold',
    0,
    each(
      Array.from({ length: 14 }, (_, i) => i),
      (i) =>
        at(
          110,
          92,
          tri(-17, -46, 17, -46, 0, -76, i % 2 ? '#a8602f' : '#8a4c24'),
          1,
          i * 25.7,
        ),
    ),
    circle(110, 92, 56, '#a8602f'),
    move(
      'translate(58 34) scale(1.04)',
      head(FURS.ginger, { eyes: 'cry', mouth: 'flat' }),
    ),
    oval(110, 124, 22, 22, '#7a2f2f'),
    path('M96 108L101 120L107 107ZM113 107L119 120L124 108Z', PAPER),
    oval(110, 138, 12, 7, CORAL),
    dash(
      'M196 60Q212 92 196 124M218 46Q242 92 218 138M242 32Q274 92 242 152',
      RED,
      6,
    ),
    cat(296, 176, 0.5, { brows: 'sad', mouth: 'open', look: -2 }),
  ),
  roast: stage(
    'sand',
    0,
    rect(160, 24, 140, 146, SLATE, 8),
    rect(174, 60, 112, 88, DARK, 5),
    rect(180, 66, 100, 76, '#e08a4a', 3),
    at(
      230,
      134,
      path('M-34 0Q-40 -36 0 -40Q40 -36 34 0Z', '#a8602f') +
        oval(-34, -8, 9, 14, '#94501f') +
        line('M30 -22L48 -36', PAPER, 6) +
        oval(0, 2, 42, 5, STONE),
    ),
    each(
      [
        [180, 42],
        [204, 42],
        [228, 42],
        [252, 42],
      ],
      ([x, y]) => circle(x, y, 6, PAPER),
    ),
    circle(280, 42, 6, RED),
    cat(78, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [124, 114],
      hat: chefHat,
    }),
    steamUp(196, 24, PAPER),
    steamUp(256, 24, PAPER),
  ),
  rob: stage(
    'night',
    0,
    rect(170, 30, 130, 140, '#cfc6b4', 2),
    path('M160 32L235 -4L310 32Z', '#b9ad96'),
    each([184, 222, 270], (x) => rect(x, 38, 14, 110, PAPER)),
    coin(235, 20, 8),
    rect(162, 150, 146, 20, '#b9ad96'),
    at(
      110,
      168,
      cat(0, 0, 0.98, {
        ...GREY,
        eyes: 'sly',
        mouth: 'smirk',
        look: -2,
        kick: true,
        left: [-44, -50],
        right: [48, -72],
        shirt: PAPER,
        sleeve: DARK,
        trousers: DARK,
        front: each([88, 98, 108], (y) =>
          line(`M33 ${y}Q50 ${y + 4} 67 ${y}`, DARK, 5),
        ),
        hat:
          path('M8 46Q50 34 92 46V68Q72 76 50 66Q28 76 8 68Z', DARK) +
          oval(31, 57, 9, 7, PAPER) +
          oval(69, 57, 9, 7, PAPER) +
          circle(29, 57, 4, DARK) +
          circle(67, 57, 4, DARK),
      }),
    ),
    sack(166, 112, 1.3),
    coin(190, 140, 7),
    coin(200, 160, 7),
    bill(204, 84, 0.7),
  ),
  robust: stage(
    'storm',
    0,
    tree(160, 168, 2.1),
    path('M144 168L130 176H190L176 168Z', BARK),
    line(
      'M20 60Q60 48 88 64M10 90Q50 78 84 92M20 120Q60 108 100 122',
      PAPER,
      5,
    ),
    leaf(262, 60, 0.8, 80),
    leaf(284, 100, 0.8, 100),
    cat(262, 172, 0.6, { mouth: 'open', look: -2, left: [238, 138] }),
  ),
  rocky: stage(
    'sky',
    0,
    rock(40, 172, 1.4),
    rock(110, 176, 1, '#98a0b3'),
    rock(200, 174, 1.6),
    rock(270, 172, 1.1, '#98a0b3'),
    rock(310, 176, 1.3),
    rock(150, 178, 0.6),
    cat(196, 108, 0.7, {
      brows: 'sad',
      mouth: 'flat',
      left: [160, 66],
      right: [232, 66],
      shadow: false,
      kick: true,
    }),
    sun(60, 36, 14),
    rock(80, 178, 0.5, '#6a7288'),
  ),
  rotate: stage(
    'mint',
    160,
    `<path d="M160 34A62 62 0 1 1 101 78" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>`,
    tri(88, 82, 114, 86, 106, 60, RED),
    at(
      160,
      96,
      move('translate(-34 -32) scale(.68)', head(FURS.navy, { mouth: 'open' })),
      1,
      40,
    ),
    move('translate(24 60) scale(.44)', head(FURS.navy, { mouth: 'smile' })),
    move(
      'translate(296 62) rotate(90) scale(.44)',
      head(FURS.navy, { mouth: 'smile' }),
    ),
  ),
  rude: stage(
    'rose',
    160,
    cat(96, 168, 1.06, {
      ...GREY,
      eyes: 'closed',
      mouth: 'flat',
      left: [58, 124],
      right: [140, 124],
    }),
    path('M88 110H106V126Q97 136 88 126Z', CORAL),
    line('M97 112V122', '#c9604f', 2),
    cat(236, 170, 0.92, {
      brows: 'sad',
      mouth: 'open',
      look: -2,
      left: [208, 128],
      right: [264, 128],
    }),
    dash('M150 90H168M148 106L166 112M148 74L166 68', RED),
  ),
  rug: stage(
    'sand',
    0,
    path('M70 126H250L300 178H20Z', RED),
    path('M84 132H236L276 172H44Z', '#ae4d3e'),
    path('M160 136L196 152L160 168L124 152Z', GOLD),
    line(
      'M20 178L14 186M60 178L56 186M100 178V186M140 178V186M180 178V186M220 178V186M260 178L264 186M300 178L306 186',
      CREAM,
      3,
    ),
    move(
      'translate(160 150)',
      oval(0, -8, 44, 15, NAVY) + rect(-14, -20, 50, 20, TEAL, 10),
    ),
    move(
      'translate(94 110) scale(.44)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    lamp(284, 122, 1, GOLD),
    pane(110, 60, 60, 50, SKY),
  ),
  ruthless: stage(
    'storm',
    0,
    cat(200, 168, 1.12, {
      ...GREY,
      eyes: 'sly',
      brows: 'angry',
      mouth: 'flat',
      look: -2,
      shirt: DARK,
      sleeve: '#2e3244',
      trousers: DARK,
      left: [130, 88],
      hat: crown,
    }),
    circle(128, 84, 8, '#8d95a8'),
    line('M126 82L108 78', '#8d95a8', 6),
    cat(60, 172, 0.68, {
      brows: 'sad',
      mouth: 'sad',
      tears: true,
      look: 2,
      left: [66, 136],
      right: [84, 136],
    }),
    sword(268, 172, 1.4, 0),
    heart(284, 40, 1, DARK),
    cross(284, 38, 0.6, PAPER),
  ),
}
