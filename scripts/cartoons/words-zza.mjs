import {
  NAVY,
  PAPER,
  CORAL,
  RED,
  TEAL,
  GOLD,
  SAGE,
  MAUVE,
  WOOD,
  BARK,
  STONE,
  SLATE,
  DARK,
  n,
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
  coin,
  stack,
  text,
  question,
  heart,
  star,
  clock,
  tri,
  at,
  drops,
  tick,
  cross,
  arrow,
  bubble,
  table,
  box,
  tree,
  sack,
  cake,
  flower,
  rays,
  sun,
  glasses,
  chefHat,
  SUIT,
  stage,
  dash,
  door,
  letter,
  page,
  phone,
  key,
  mug,
  bowl,
  pot,
  bottle,
  milk,
  leaf,
  balloon,
  lens,
  gift,
  bill,
  cap,
} from './art.mjs'
import {
  ring,
  curve,
  note,
  sheep,
  hen,
  plane,
  sofa,
  building,
} from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }
const LAB = { shirt: PAPER, sleeve: '#e6eaf0' }
const desk = (x, y, w) =>
  rect(x + 8, y, w - 16, 180 - y, WOOD) + rect(x, y - 9, w, 11, BARK, 2)
const ruler = (x, y, w, n) =>
  rect(x, y, w, 36, '#f0d27a', 3) +
  each(
    Array.from({ length: n + 1 }, (_, i) => i),
    (i) =>
      line(
        `M${x + 8 + (i * (w - 16)) / n} ${y}V${y + (i % 5 ? 10 : 18)}`,
        DARK,
        2,
      ),
  )
export const WORDS_ZZA = {
  automate: stage(
    'blue',
    0,
    rect(20, 134, 290, 14, DARK, 7),
    each([50, 100, 150, 200, 250, 290], (x) => circle(x, 141, 5, STONE)),
    each([60, 130, 270], (x) => box(x, 134, 32, 28)),
    line('M200 20V50L236 74L214 100', SLATE, 9),
    circle(200, 48, 8, RED),
    circle(236, 74, 8, RED),
    box(206, 130, 32, 28),
    rect(170, 8, 60, 14, SLATE, 3),
    cat(60, 100, 0.6, { eyes: 'closed', mouth: 'smile', shadow: false }),
  ),
  audio: stage(
    'lilac',
    160,
    rect(70, 30, 70, 126, DARK, 8),
    circle(105, 62, 17, SLATE),
    circle(105, 62, 7, STONE),
    circle(105, 116, 26, SLATE),
    circle(105, 116, 11, STONE),
    curve('M160 70q14 20 0 44M182 58q22 34 0 68M204 46q32 48 0 92', RED, 7),
    note(272, 90, RED),
  ),
  caterer: stage(
    'rose',
    0,
    cat(80, 172, 1.02, {
      ...GREY,
      ...HAPPY,
      look: 2,
      hat: chefHat,
      shirt: PAPER,
      sleeve: '#e6eaf0',
      right: [134, 118],
    }),
    table(220, 172, 170, 54),
    cake(170, 118, 0.8),
    at(
      220,
      116,
      path('M-24 0Q-24 -26 0 -26Q24 -26 24 0Z', SLATE) +
        circle(0, -29, 4, GOLD) +
        rect(-28, -2, 56, 5, STONE),
    ),
    milk(270, 118, 0.7),
    curve('M100 20Q180 50 310 16', SLATE, 2),
    balloon(290, 40, 0.8, RED),
  ),
  ceramic: stage(
    'sand',
    160,
    path(
      'M90 156Q56 116 84 84Q92 74 88 62H132Q128 74 136 84Q164 116 130 156Z',
      TEAL,
    ),
    line('M76 108H144', PAPER, 6),
    curve('M78 122q8 -9 16 0t16 0t16 0t14 -2', PAPER, 4),
    rect(84, 54, 52, 9, '#3f746f', 3),
    mug(208, 156, 1.6, RED),
    bowl(270, 156, 58, GOLD),
  ),
  chairman: stage(
    'green',
    0,
    cat(160, 110, 0.9, {
      ...GREY,
      ...SUIT,
      mouth: 'open',
      shadow: false,
      left: [120, 96],
      right: [204, 70],
    }),
    rect(60, 104, 200, 80, WOOD, 40),
    rect(68, 110, 184, 80, '#c9a06d', 40),
    each(
      [
        [34, {}],
        [34, WHITE],
      ],
      ([x, l], i) =>
        cat(i ? 286 : 34, 150, 0.8, { ...l, mouth: 'smile', look: i ? -2 : 2 }),
    ),
    page(160, 128, 26, 14, 0),
    page(100, 146, 22, 14, 0),
    page(220, 146, 22, 14, 0),
  ),
  competitor: stage(
    'gold',
    0,
    wide(120, 90, '#c4704a'),
    line('M-60 146H400', PAPER, 4),
    cat(90, 146, 0.86, {
      ...WHITE,
      brows: 'angry',
      mouth: 'open',
      look: 2,
      kick: true,
    }),
    cat(210, 172, 0.98, { brows: 'angry', mouth: 'flat', look: 2, kick: true }),
    rect(196, 128, 26, 20, PAPER, 2),
    rect(80, 108, 22, 18, PAPER, 2),
    star(209, 138, 0.7, RED),
    heart(91, 117, 0.5, TEAL),
  ),
  component: stage(
    'mint',
    160,
    each([0, 45, 90, 135], (a) =>
      at(110, 80, rect(-6, -44, 12, 88, SLATE, 2), 1, a),
    ),
    circle(110, 80, 34, SLATE),
    circle(110, 80, 12, PAPER),
    each([0, 45, 90, 135], (a) =>
      at(190, 116, rect(-5, -32, 10, 64, GOLD, 2), 1, a),
    ),
    circle(190, 116, 24, GOLD),
    circle(190, 116, 9, PAPER),
    each([0, 45, 90, 135], (a) =>
      at(206, 50, rect(-4, -26, 8, 52, RED, 2), 1, a),
    ),
    circle(206, 50, 19, RED),
    circle(206, 50, 7, PAPER),
    arrow(276, 50, 238, 50, DARK, 6),
  ),
  dispose: stage(
    'green',
    0,
    path('M180 100H260L250 172H190Z', SLATE),
    rect(172, 90, 96, 12, '#6b7389', 4),
    line('M206 112L210 162M234 112L230 162', '#6b7389', 4),
    cat(90, 172, 1.02, { mouth: 'smile', look: 2, right: [180, 58] }),
    at(
      216,
      62,
      path('M-16 -4Q-4 -18 12 -10L18 6L4 14L-14 10Z', GOLD) +
        path('M-14 4L4 12L18 6', BARK),
      1,
    ),
    arrow(270, 40, 236, 74, RED, 6),
  ),
  dose: stage(
    'rose',
    160,
    at(
      120,
      100,
      path('M-52 -10Q-52 24 -20 24Q12 24 12 -10Z', STONE) +
        path('M-46 -8Q-46 16 -20 16Q6 16 6 -8Z', '#b9543f') +
        line('M10 -8H80', STONE, 9),
    ),
    bottle(240, 156, 1.6, '#b9743f'),
    clock(60, 40, 20),
  ),
  enroll: stage(
    'blue',
    0,
    building(230, 160, 120, 86, '#d98476'),
    tri(166, 76, 294, 76, 230, 36, RED),
    clock(230, 60, 9),
    cat(80, 172, 1, { ...HAPPY, look: 2, right: [144, 112] }),
    page(152, 98, 40, 50, 6),
    line('M144 116L160 100', GOLD, 5),
  ),
  furnish: stage(
    'sand',
    0,
    sofa(220, 168, 1),
    cat(80, 172, 0.98, {
      mouth: 'open',
      look: 2,
      left: [50, 90],
      right: [120, 90],
    }),
    at(
      84,
      34,
      line('M0 0V-22', SLATE, 5) +
        path('M-16 -22H16L24 0H-24Z', GOLD) +
        line('M0 0V26', SLATE, 5),
    ),
    rect(190, 30, 60, 44, WOOD, 3),
    rect(196, 36, 48, 32, '#a9cbdc'),
    flower(296, 168, 40, CORAL, 1.4),
  ),
  garment: stage(
    'lilac',
    160,
    line('M30 30H290', BARK, 7),
    each(
      [
        [80, RED],
        [240, MAUVE],
      ],
      ([x, c]) =>
        curve(`M${x} 32Q${x + 10} 40 ${x} 46`, SLATE, 3) +
        path(
          `M${x - 34} 58L${x - 12} 46Q${x} 56 ${x + 12} 46L${x + 34} 58L${x + 28} 78L${x + 20} 74V${c === RED ? 116 : 140}H${x - 20}V74L${x - 28} 78Z`,
          c,
        ),
    ),
    curve('M160 32Q170 40 160 46', SLATE, 3),
    path('M136 48H184L190 140H166L160 80L154 140H130Z', TEAL),
  ),
  sender: stage(
    'sky',
    160,
    cat(70, 170, 1, { ...HAPPY, look: 2, right: [126, 90] }),
    letter(158, 74, 1.3),
    arrow(190, 74, 226, 74, RED, 6),
    cat(274, 172, 0.6, { ...WHITE, mouth: 'smile', look: -2 }),
    arrow(70, 8, 70, 36, RED, 7),
  ),
  paperwork: stage(
    'sand',
    0,
    cat(160, 136, 1, {
      brows: 'sad',
      mouth: 'flat',
      shadow: false,
      right: [200, 124],
    }),
    desk(30, 140, 260),
    each(
      Array.from({ length: 9 }, (_, i) => i),
      (i) =>
        page(70 + (i % 2) * 4, 122 - i * 11, 56, 12, 0) +
        page(252 - (i % 2) * 4, 122 - i * 9, 56, 12, 0),
    ),
    line('M200 124L210 98', GOLD, 5),
  ),
  technician: stage(
    'grey',
    0,
    rect(190, 20, 100, 156, DARK, 5),
    each(
      [0, 1, 2, 3, 4],
      (i) =>
        rect(200, 32 + i * 28, 80, 20, SLATE, 3) +
        circle(212, 42 + i * 28, 4, i === 2 ? RED : SAGE) +
        line(`M226 ${42 + i * 28}H270`, STONE, 3),
    ),
    cat(100, 172, 1.02, {
      mouth: 'smile',
      look: 2,
      hat: cap(TEAL),
      shirt: TEAL,
      sleeve: '#3f746f',
      right: [178, 104],
    }),
    line('M176 106L200 98', GOLD, 6),
    rect(34, 144, 42, 28, RED, 4),
    curve('M44 144Q55 130 66 144', DARK, 4),
  ),
  upgrade: stage(
    'mint',
    160,
    at(
      90,
      104,
      rect(-24, -40, 48, 84, '#a59a8a', 8) +
        rect(-16, -32, 32, 24, '#cfe3c0', 2) +
        each([0, 1, 2], (r) =>
          each([0, 1, 2], (c) =>
            rect(-15 + c * 11, 0 + r * 13, 8, 8, PAPER, 2),
          ),
        ),
    ),
    arrow(130, 90, 176, 90, RED, 8),
    phone(226, 86, 2.2),
    star(276, 40, 1.2, GOLD),
    star(290, 66, 0.7, GOLD),
  ),
  renew: stage(
    'green',
    160,
    rect(24, 62, 100, 66, '#a59a8a', 6),
    line('M40 82H100M40 98H80', '#7a6a5a', 5),
    line('M96 62L108 84L98 100L112 128', '#7a6a5a', 3),
    arrow(134, 95, 174, 95, RED, 7),
    rect(186, 62, 110, 66, TEAL, 6),
    rect(196, 74, 32, 40, PAPER, 3),
    move('translate(198 78) scale(.28)', head(FURS.navy, { mouth: 'smile' })),
    text(238, 82, [46, 34], 14, PAPER, 5),
    star(296, 56, 1.1, GOLD),
  ),
  postal: stage(
    'gold',
    0,
    rect(196, 70, 74, 80, RED, 10),
    rect(208, 88, 50, 8, DARK, 3),
    rect(226, 150, 14, 24, SLATE),
    cat(100, 172, 1.02, {
      ...HAPPY,
      look: 2,
      hat: cap('#4a6fa5'),
      shirt: '#4a6fa5',
      sleeve: '#3a5a8a',
      right: [184, 92],
    }),
    letter(196, 86, 0.8),
    sack(48, 174, 1),
  ),
  bonus: stage(
    'gold',
    160,
    cat(90, 170, 1.04, {
      ...SUIT,
      ...GRIN,
      look: 2,
      left: [46, 84],
      right: [146, 116],
    }),
    stack(180, 158, 4),
    stack(214, 158, 4),
    at(262, 158, stack(0, 0, 6)),
    star(262, 62, 1.4, RED),
  ),
  credit: stage(
    'blue',
    160,
    at(
      110,
      80,
      rect(-60, -36, 120, 74, NAVY, 8) +
        rect(-60, -22, 120, 15, DARK) +
        rect(-48, 8, 26, 18, GOLD, 3) +
        line('M0 20H44', PAPER, 5),
      1,
      -8,
    ),
    arrow(190, 80, 220, 80, RED, 6),
    rect(232, 44, 62, 70, PAPER, 5),
    rect(232, 44, 62, 16, RED, 5),
    coin(263, 88, 14),
    gift(110, 160, 0.7),
  ),
  merger: stage(
    'sky',
    160,
    each(
      [
        [50, RED],
        [270, TEAL],
      ],
      ([x, c]) => building(x, 156, 56, 90, c),
    ),
    arrow(84, 110, 112, 110, SLATE, 6),
    arrow(236, 110, 208, 110, SLATE, 6),
    building(142, 156, 38, 126, RED),
    building(180, 156, 38, 126, TEAL),
  ),
  recruit: stage(
    'green',
    0,
    desk(180, 140, 130),
    cat(246, 136, 0.86, {
      ...GREY,
      ...SUIT,
      ...HAPPY,
      look: -2,
      left: [190, 104],
      shadow: false,
    }),
    desk(180, 140, 130),
    each(
      [
        [134, {}],
        [82, WHITE],
        [30, GINGER],
      ],
      ([x, l]) => cat(x, 174, 0.72, { ...l, mouth: 'smile', look: 2 }),
    ),
    at(
      246,
      24,
      rect(-190, -14, 100, 28, RED, 4) +
        star(-164, 0, 0.8, PAPER) +
        star(-140, 0, 0.8, PAPER) +
        star(-116, 0, 0.8, PAPER),
    ),
  ),
  replace: stage(
    'sand',
    160,
    at(
      80,
      96,
      circle(0, -8, 26, STONE) +
        rect(-11, 16, 22, 18, SLATE, 3) +
        line('M-8 -14L0 -4L-6 6L6 12', DARK, 3),
    ),
    at(240, 96, circle(0, -8, 26, '#fbe07a') + rect(-11, 16, 22, 18, SLATE, 3)),
    rays(240, 88, 31, GOLD, 10, 4, 9),
    arrow(200, 88, 124, 88, RED, 8),
    cross(80, 34, 0.8),
  ),
  sample: stage(
    'rose',
    0,
    table(220, 172, 150, 56),
    each(
      [170, 206, 242, 274],
      (x, i) =>
        rect(x - 11, 104, 22, 12, [CORAL, '#c98a4a', SAGE, GOLD][i], 3) +
        line(`M${x} 104V84`, WOOD, 2.5) +
        tri(x, 80, x, 92, x + 12, 86, RED),
    ),
    cat(90, 172, 1.02, { ...GRIN, look: 2, right: [122, 108] }),
    rect(112, 92, 18, 11, CORAL, 3),
    line('M121 92V76', WOOD, 2.5),
    bubble(150, 34, 54, 36, 124, 62, PAPER),
    question(150, 34, SLATE),
  ),
  schedule: stage(
    'blue',
    160,
    rect(60, 14, 200, 146, PAPER, 6),
    rect(60, 14, 200, 22, TEAL, 6),
    clock(82, 58, 11),
    clock(82, 90, 11),
    clock(82, 122, 11),
    rect(104, 48, 90, 20, RED, 4),
    rect(130, 80, 110, 20, GOLD, 4),
    rect(104, 112, 70, 20, MAUVE, 4),
  ),
  select: stage(
    'mint',
    160,
    each([0, 1, 2], (r) =>
      each([0, 1, 2, 3], (c) =>
        circle(80 + c * 53, 42 + r * 46, 16, r === 1 && c === 2 ? RED : STONE),
      ),
    ),
    ring(186, 88, 25, GOLD, 6),
    path('M196 98V142L207 131L216 150L226 145L217 128L232 126Z', DARK),
  ),
  slogan: stage(
    'rose',
    0,
    rect(60, 20, 200, 100, PAPER, 6),
    rect(60, 20, 200, 100, RED, 6),
    at(110, 70, bottle(0, 34, 1.3, TEAL)),
    rect(140, 50, 100, 13, PAPER, 5),
    rect(140, 74, 70, 13, PAPER, 5),
    star(228, 80, 1, GOLD),
    line('M100 120V176M220 120V176', SLATE, 9),
    cat(40, 178, 0.6, { mouth: 'open', look: 2 }),
  ),
  spokesperson: stage(
    'blue',
    0,
    cat(160, 146, 1.02, {
      ...SUIT,
      mouth: 'open',
      shadow: false,
      right: [204, 116],
    }),
    path('M106 120H214L204 184H116Z', WOOD),
    star(160, 150, 1.3, GOLD),
    each(
      [
        [126, RED],
        [146, TEAL],
        [174, GOLD],
        [194, MAUVE],
      ],
      ([x, c]) =>
        line(`M${x} 122V108`, DARK, 4) + rect(x - 6, 92, 12, 18, c, 5),
    ),
    rays(40, 60, 5, PAPER, 8, 4, 9),
    rays(280, 60, 5, PAPER, 8, 4, 9),
  ),
  strategy: stage(
    'green',
    160,
    rect(60, 14, 200, 140, '#4f7a5c', 6),
    each(
      [
        [90, 120],
        [120, 60],
        [100, 90],
      ],
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${PAPER}" stroke-width="4"/>`,
    ),
    cross(200, 60, 0.8),
    cross(180, 120, 0.8),
    cross(230, 100, 0.8),
    `<path d="M102 118Q150 110 150 80T206 34" fill="none" stroke="#f5cf6b" stroke-width="5" stroke-dasharray="9 7"/>`,
    tri(200, 24, 212, 42, 222, 24, '#f5cf6b'),
  ),
  textile: stage(
    'lilac',
    160,
    each(
      [
        [70, RED],
        [124, GOLD],
        [178, TEAL],
      ],
      ([x, c]) =>
        rect(x - 22, 40, 44, 114, c, 8) +
        oval(x, 40, 22, 8, PAPER) +
        oval(x, 40, 8, 3, BARK),
    ),
    path('M200 100Q250 84 300 104V156Q250 136 200 156Z', TEAL),
    each(
      [
        [220, 116],
        [246, 112],
        [272, 116],
        [232, 134],
        [260, 132],
        [286, 138],
      ],
      ([x, y]) => circle(x, y, 4, PAPER),
    ),
  ),
  vacancy: stage(
    'blue',
    0,
    each(
      [
        [60, {}],
        [260, WHITE],
      ],
      ([x, l]) =>
        cat(x, 130, 0.86, {
          ...l,
          mouth: 'smile',
          look: x > 160 ? -2 : 2,
          shadow: false,
        }),
    ),
    path('M140 146V80Q140 70 160 70Q180 70 180 80V146Z', RED),
    desk(10, 144, 300),
    each([60, 260], (x) => rect(x - 20, 112, 40, 26, SLATE, 3)),
    arrow(160, 14, 160, 58, RED, 7),
    question(196, 100, SLATE),
  ),
  volume: stage(
    'mint',
    160,
    path('M50 72H76L110 42V134L76 104H50Z', DARK),
    curve('M128 72q10 16 0 32M146 58q20 30 0 60', DARK, 6),
    each([0, 1, 2, 3, 4, 5], (i) =>
      rect(182 + i * 19, 124 - i * 14, 13, 14 + i * 14, i < 4 ? RED : STONE, 2),
    ),
  ),
  airfare: stage(
    'sky',
    0,
    plane(120, 60, 1.6),
    bill(230, 110, 1),
    coin(276, 120, 11),
    rect(180, 134, 110, 34, PAPER, 4),
    dash('M256 136V166', STONE, 3),
    line('M192 146H236M192 156H222', SLATE, 4),
  ),
  alternate: stage(
    'gold',
    0,
    path(
      'M130 200V130L60 60L86 40L160 110L234 40L260 60L190 130V200Z',
      '#a2a9b9',
    ),
    cross(70, 48, 1.4),
    tick(252, 46, 1.6),
    `<path d="M160 170V130L216 74" fill="none" stroke="${PAPER}" stroke-width="6" stroke-dasharray="12 9"/>`,
    cat(40, 178, 0.62, { mouth: 'open', look: 2 }),
  ),
  boardroom: stage(
    'blue',
    0,
    rect(100, 14, 120, 56, PAPER, 4),
    line('M112 60L140 44L164 50L206 24', RED, 5),
    path('M90 100H230L290 172H30Z', WOOD),
    path('M90 100H230L238 110H82Z', '#c9a06d'),
    each(
      [
        [60, 118],
        [36, 148],
        [260, 118],
        [284, 148],
      ],
      ([x, y]) => rect(x - 13, y - 34, 26, 40, DARK, 8),
    ),
    each(
      [
        [120, 122],
        [200, 122],
        [100, 150],
        [220, 150],
      ],
      ([x, y]) => page(x, y, 26, 14, 0),
    ),
    rect(140, 82, 40, 18, DARK, 6),
  ),
  compile: stage(
    'mint',
    160,
    each(
      [
        [50, 40, -14],
        [60, 100, 10],
        [270, 40, 14],
        [264, 104, -8],
      ],
      ([x, y, a]) => page(x, y, 36, 44, a),
    ),
    arrow(84, 50, 124, 74, SLATE, 5),
    arrow(88, 100, 122, 100, SLATE, 5),
    arrow(238, 50, 198, 74, SLATE, 5),
    arrow(234, 102, 200, 100, SLATE, 5),
    rect(130, 60, 62, 84, RED, 5),
    rect(140, 72, 42, 22, PAPER, 2),
    rect(130, 60, 9, 84, '#ae4d3e', 3),
  ),
  creativity: stage(
    'rose',
    160,
    cat(160, 170, 1.06, { ...HAPPY, left: [112, 104], right: [208, 104] }),
    circle(160, 30, 14, '#fbe07a'),
    each(
      [
        [84, 60, RED],
        [60, 104, TEAL],
        [236, 60, MAUVE],
        [262, 104, GOLD],
      ],
      ([x, y, c]) => star(x, y, 1.5, c),
    ),
    note(104, 34, SLATE),
    heart(208, 30, 0.9, RED),
    curve('M30 140Q40 120 56 134T84 130', RED, 6),
    curve('M240 140Q250 120 266 134T294 130', TEAL, 6),
  ),
  culinary: stage(
    'sand',
    0,
    cat(90, 172, 1.02, {
      ...HAPPY,
      look: 2,
      hat: chefHat,
      shirt: PAPER,
      sleeve: '#e6eaf0',
      right: [176, 86],
    }),
    rect(170, 134, 130, 46, SLATE, 4),
    pot(230, 134, 1.4),
    line('M180 80L214 112', WOOD, 6),
    curve('M216 60q-8 -10 0 -20M240 56q8 -10 0 -20', PAPER, 5),
  ),
  directory: stage(
    'sky',
    160,
    at(
      150,
      92,
      rect(-60, -66, 120, 132, PAPER, 5) +
        rect(-60, -66, 12, 132, RED, 4) +
        each(
          [0, 1, 2, 3],
          (i) =>
            circle(-32, -44 + i * 30, 9, [TEAL, GOLD, MAUVE, SAGE][i]) +
            rect(-16, -49 + i * 30, 36, 6, DARK, 2) +
            rect(-16, -39 + i * 30, 56, 5, STONE, 2),
        ) +
        each([RED, GOLD, TEAL, MAUVE, SAGE], (c, i) =>
          rect(60, -58 + i * 24, 14, 20, c, 3),
        ),
    ),
    phone(262, 110, 1.2, 10),
  ),
  documentary: stage(
    'green',
    0,
    tree(280, 164, 1.2),
    hen(230, 150, 1.2),
    cat(80, 172, 1, {
      mouth: 'flat',
      look: 2,
      right: [126, 116],
      hat: cap('#a59a6a'),
    }),
    at(
      148,
      96,
      rect(-22, -14, 44, 28, DARK, 5) +
        circle(-10, -22, 9, SLATE) +
        circle(10, -22, 9, SLATE) +
        path('M22 -8L36 -14V14L22 8Z', SLATE),
    ),
    line('M146 112L130 172M150 112L168 172', SLATE, 5),
    circle(40, 40, 8, RED),
  ),
  economical: stage(
    'green',
    160,
    cat(90, 170, 1.04, { ...HAPPY, look: 2, right: [148, 120] }),
    at(
      210,
      100,
      path(
        'M-44 6Q-44 -30 0 -30Q44 -30 46 4Q44 30 26 32V46H12V34H-16V46H-30V30Q-42 24 -44 6Z',
        CORAL,
      ) +
        path('M20 -26L36 -40L36 -18Z', '#c9665a') +
        circle(28, -6, 3, DARK) +
        oval(48, 6, 6, 9, '#c9665a') +
        rect(-14, -32, 22, 4, DARK, 2),
    ),
    coin(206, 46, 11),
    leaf(280, 50, 1.2, 30),
  ),
  efficient: stage(
    'mint',
    160,
    each(
      [
        [80, {}, 4],
        [240, GREY, 1],
      ],
      ([x, l, n], i) =>
        cat(x, 170, 0.96, {
          ...l,
          ...(i ? { brows: 'sad', mouth: 'flat' } : HAPPY),
        }) +
        each(
          Array.from({ length: n }, (_, k) => k),
          (k) => box(x + 60 - i * 118, 170 - k * 26, 30, 25),
        ),
    ),
    clock(160, 40, 24),
    tick(80, 34, 1),
    drops([[196, 66]]),
  ),
  enclose: stage(
    'green',
    0,
    each(
      [
        [130, 90],
        [190, 90],
        [160, 114],
      ],
      ([x, y]) => sheep(x, y, 0.9),
    ),
    each([70, 100, 130, 160, 190, 220, 250], (x) =>
      line(`M${x} 40V66`, WOOD, 7),
    ),
    line('M66 52H254', WOOD, 6),
    line('M66 52L40 160M254 52L280 160', WOOD, 6),
    each([40, 80, 120, 160, 200, 240, 280], (x) =>
      line(`M${x} 134V172`, WOOD, 9),
    ),
    line('M36 144H284M36 160H284', WOOD, 6),
  ),
  entrepreneur: stage(
    'gold',
    0,
    rect(170, 70, 120, 104, '#f3dcb0'),
    each([0, 1, 2, 3, 4], (i) =>
      rect(166 + i * 25.6, 62, 25.6, 22, i % 2 ? PAPER : RED),
    ),
    door(262, 174, 32, 60, BARK),
    rect(184, 98, 50, 40, '#cfe9f2', 3),
    rect(192, 34, 76, 24, TEAL, 4),
    star(230, 46, 0.9, GOLD),
    cat(90, 172, 1.04, {
      ...SUIT,
      ...GRIN,
      look: 2,
      right: [148, 90],
      left: [54, 126],
    }),
    key(154, 78, 0.8),
  ),
  fare: stage(
    'blue',
    0,
    rect(110, 30, 240, 126, RED, 12),
    rect(130, 46, 60, 46, '#cfe9f2', 4),
    rect(204, 46, 60, 46, '#cfe9f2', 4),
    circle(160, 156, 17, DARK),
    circle(270, 156, 17, DARK),
    move(
      'translate(140 52) scale(.36)',
      head(FURS.grey, { mouth: 'smile', hat: '' }),
    ),
    cat(60, 172, 0.92, { ...HAPPY, look: 2, right: [118, 96] }),
    coin(128, 86, 11),
  ),
  fundraise: stage(
    'rose',
    160,
    cat(80, 170, 1, { ...HAPPY, look: 2, right: [130, 120] }),
    rect(136, 100, 60, 56, RED, 5),
    rect(152, 96, 28, 6, DARK, 2),
    heart(166, 130, 1.2, PAPER),
    coin(166, 74, 10),
    cat(256, 170, 0.96, { ...WHITE, ...HAPPY, look: -2, left: [182, 70] }),
  ),
  graphics: stage(
    'lilac',
    160,
    rect(60, 14, 200, 122, DARK, 8),
    rect(70, 24, 180, 102, '#cfe9f2', 3),
    path('M70 126L120 70L156 106L186 80L250 126Z', SAGE),
    sun(214, 52, 11),
    rect(144, 136, 32, 16, SLATE),
    rect(116, 150, 88, 8, SLATE, 3),
    rect(80, 34, 22, 22, RED, 2),
    circle(124, 46, 11, GOLD),
  ),
  healthcare: stage(
    'mint',
    160,
    heart(160, 80, 5.2, RED),
    line('M160 56V104M136 80H184', PAPER, 13),
    path(
      'M60 150Q100 116 140 138H190Q206 140 196 150H250Q276 130 288 140Q250 172 200 172H60Z',
      '#f0c9b4',
    ),
  ),
  interpreter: stage(
    'sky',
    160,
    cat(56, 170, 0.9, { ...WHITE, mouth: 'open', look: 2 }),
    cat(160, 170, 0.96, { mouth: 'open', look: 2 }),
    cat(264, 170, 0.9, { ...GINGER, mouth: 'smile', look: -2 }),
    bubble(90, 36, 64, 38, 74, 66, RED),
    bubble(214, 36, 64, 38, 190, 66, TEAL),
    circle(74, 36, 5, PAPER),
    rect(86, 31, 10, 10, PAPER),
    tri(100, 42, 112, 42, 106, 30, PAPER),
    curve('M194 36q6 -10 12 0t12 0t12 0', PAPER, 4),
  ),
  centimeter: stage(
    'gold',
    160,
    ruler(30, 90, 260, 10),
    rect(38, 66, 24.4, 9, RED, 2),
    line('M38 60V84M62.4 60V84', RED, 3),
    arrow(50, 26, 50, 54, RED, 6),
  ),
  millimeter: stage(
    'mint',
    160,
    ruler(30, 96, 260, 40),
    lens(150, 70, 2.1),
    rect(143, 58, 5, 20, RED),
    line('M138 78V88M152 78V88', DARK, 2),
  ),
  kilometer: stage(
    'green',
    0,
    path('M130 200L156 60H164L190 200Z', '#8d95a8'),
    dash('M160 70V196', PAPER, 3),
    at(
      70,
      150,
      line('M0 0V-60', SLATE, 6) +
        rect(-24, -86, 48, 34, TEAL, 5) +
        rect(-4, -80, 8, 22, PAPER, 2),
    ),
    at(214, 80, line('M0 0V-14', SLATE, 3) + rect(-9, -26, 18, 14, TEAL, 2)),
    arrow(240, 130, 220, 88, RED, 6),
  ),
  kilogram: stage(
    'blue',
    160,
    rect(90, 116, 140, 40, SLATE, 8),
    rect(132, 126, 56, 20, '#cfe3c0', 3),
    rect(158, 129, 5, 14, DARK, 1),
    rect(100, 104, 120, 14, STONE, 4),
    path('M130 104L136 50H184L190 104Z', PAPER),
    path('M136 50Q160 34 184 50Z', '#e0ddd0'),
    leaf(160, 82, 1.3, 30, GOLD),
  ),
  memo: stage(
    'gold',
    160,
    at(
      150,
      90,
      rect(-56, -56, 112, 112, '#fbe07a', 3) +
        path('M56 30L30 56H56Z', '#d9b84a') +
        line('M-40 -30H36M-40 -8H36M-40 14H10', SLATE, 5) +
        circle(0, -52, 9, RED),
      1,
      -5,
    ),
    line('M228 150L260 70', TEAL, 8),
  ),
  organizer: stage(
    'lilac',
    0,
    cat(90, 172, 1.02, {
      mouth: 'smile',
      look: 2,
      hat: glasses(DARK),
      left: [66, 124],
      right: [160, 80],
    }),
    rect(168, 18, 130, 110, PAPER, 5),
    each(
      [
        [36, RED],
        [60, GOLD],
        [84, TEAL],
        [108, MAUVE],
      ],
      ([y, c], i) =>
        circle(186, y, 7, c) + rect(202, y - 4, 60 + (i % 2) * 20, 8, STONE, 3),
    ),
    tick(286, 36, 0.6),
    tick(286, 60, 0.6),
    page(60, 118, 26, 34, -6),
  ),
  periodical: stage(
    'sand',
    160,
    each(
      [
        [90, -8, TEAL],
        [160, 0, RED],
        [230, 8, MAUVE],
      ],
      ([x, a, c], i) =>
        at(
          x,
          92,
          rect(-34, -50, 68, 100, c, 3) +
            rect(-26, -42, 52, 12, PAPER, 2) +
            (i === 1
              ? move(
                  'translate(-24 -22) scale(.48)',
                  head(FURS.white, { mouth: 'smile' }),
                )
              : i
                ? flower(0, 10, 0, GOLD, 1.8)
                : sun(0, 10, 11)),
          1,
          a,
        ),
    ),
  ),
  questionnaire: stage(
    'sky',
    160,
    rect(100, 10, 120, 150, PAPER, 5),
    each(
      [32, 66, 100, 134],
      (y, i) =>
        question(116, y, SLATE) +
        `<circle cx="146" cy="${y}" r="7" fill="none" stroke="${SLATE}" stroke-width="3"/><circle cx="172" cy="${y}" r="7" fill="none" stroke="${SLATE}" stroke-width="3"/><circle cx="198" cy="${y}" r="7" fill="none" stroke="${SLATE}" stroke-width="3"/>` +
        (i < 3 ? circle(146 + ((i * 2) % 3) * 26, y, 4, RED) : ''),
    ),
    line('M240 150L268 80', GOLD, 8),
  ),
}
