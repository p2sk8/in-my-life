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
  BROWN,
  GREY,
  coin,
  text,
  cloud,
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
  thought,
  table,
  box,
  house,
  tree,
  car,
  cake,
  flower,
  trophy,
  rays,
  sun,
  rain,
  mouse,
  crown,
  glasses,
  SUIT,
  stage,
  sea,
  dash,
  moon,
  stars,
  door,
  boat,
  candle,
  lamp,
  book,
  closed,
  page,
  suitcase,
  bird,
  dog,
  butterfly,
  mug,
  plate,
  bottle,
  milk,
  flag,
  stairs,
  mic,
  lens,
  medal,
  gift,
  sword,
  castle,
  bill,
  bolt,
  thermometer,
  rock,
} from './art.mjs'
import { dotted, curve, palm, sheep, hen, plane } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }
const LAB = { shirt: PAPER, sleeve: '#e6eaf0' }
const desk = (x, y, w) =>
  rect(x + 8, y, w - 16, 180 - y, WOOD) + rect(x, y - 9, w, 11, BARK, 2)
const awning = (x, y, w, c) =>
  each([0, 1, 2, 3, 4, 5], (i) =>
    path(
      `M${x + (i * w) / 6} ${y}H${x + ((i + 1) * w) / 6}V${y + 20}Q${x + ((i + 0.5) * w) / 6} ${y + 32} ${x + (i * w) / 6} ${y + 20}Z`,
      i % 2 ? PAPER : c,
    ),
  )
const shirtOf = (x, y, s, c) =>
  at(
    x,
    y,
    path(
      'M-34 -26L-14 -34Q0 -24 14 -34L34 -26L28 -8L20 -12V28H-20V-12L-28 -8Z',
      c,
    ),
    s,
  )
const shoe = (x, y, s, c) =>
  at(
    x,
    y,
    path('M-30 0V-26H-8Q0 -12 22 -10Q32 -8 32 0Z', c) +
      rect(-32, -2, 66, 7, PAPER, 3),
    s,
  )
const calendar = (x, y, w, h, mark) =>
  rect(x, y, w, h, PAPER, 6) +
  rect(x, y, w, 20, RED, 6) +
  each([0, 1, 2, 3], (r) =>
    each([0, 1, 2, 3, 4, 5, 6], (i) =>
      rect(
        x + 8 + (i * (w - 12)) / 7,
        y + 28 + (r * (h - 32)) / 4,
        (w - 12) / 7 - 4,
        (h - 32) / 4 - 5,
        mark(r, i) ? GOLD : '#dfe6ea',
        2,
      ),
    ),
  )
const gear = (x, y, r, c, hole = PAPER) =>
  each([0, 45, 90, 135, 180, 225, 270, 315], (a) =>
    at(x, y, rect(-r * 0.2, -r * 1.25, r * 0.4, r * 0.4, c, 2), 1, a),
  ) +
  circle(x, y, r, c) +
  circle(x, y, r * 0.38, hole)
export const WORDS_ZY = {
  talk: stage(
    'mint',
    160,
    cat(80, 170, 1.04, { mouth: 'open', look: 2, right: [126, 110] }),
    cat(240, 170, 1.04, { ...WHITE, mouth: 'smile', look: -2 }),
    bubble(170, 34, 90, 42, 116, 66, PAPER),
    each([148, 170, 192], (x) => circle(x, 34, 5, SLATE)),
  ),
  life: stage(
    'sky',
    0,
    sun(280, 30, 14),
    wide(130, 80, SAGE),
    tree(50, 150, 1.2),
    flower(110, 160, 30, CORAL, 1.4),
    butterfly(120, 70, 1.1, RED),
    bird(210, 50, 1),
    cat(180, 170, 0.7, { ...HAPPY }),
    sheep(260, 146, 0.8),
    mouse(230, 170, 0.6),
  ),
  many: stage(
    'gold',
    160,
    each(
      Array.from({ length: 28 }, (_, i) => i),
      (i) =>
        circle(
          48 + (i % 7) * 37 + (Math.floor(i / 7) % 2) * 6,
          34 + Math.floor(i / 7) * 34,
          13,
          [RED, TEAL, GOLD, MAUVE][(i * 3) % 4],
        ),
    ),
  ),
  month: stage(
    'blue',
    160,
    calendar(80, 12, 160, 148, () => true),
  ),
  week: stage(
    'mint',
    160,
    calendar(80, 12, 160, 148, (r) => r === 1),
  ),
  yearly: stage(
    'gold',
    160,
    each(
      [0, 1, 2],
      (i) =>
        cake(70 + i * 90, 160, 1) +
        each(
          Array.from({ length: i + 1 }, (_, k) => k),
          (k) =>
            line(`M${70 + i * 90 - i * 5 + k * 10} ${108}V${94}`, TEAL, 4) +
            circle(70 + i * 90 - i * 5 + k * 10, 89, 3.5, GOLD),
        ),
    ),
    arrow(100, 40, 130, 40, RED, 6),
    arrow(190, 40, 220, 40, RED, 6),
  ),
  yesterday: stage(
    'sand',
    160,
    each(
      [60, 160, 260],
      (x, i) =>
        rect(x - 36, 40, 72, 80, PAPER, 6) +
        rect(x - 36, 40, 72, 18, i === 0 ? RED : STONE, 6) +
        (i === 1 ? star(x, 90, 1.6, STONE) : i === 0 ? sun(x, 90, 13) : ''),
    ),
    arrow(140, 20, 90, 20, RED, 7),
  ),
  tomorrow: stage(
    'sky',
    160,
    each(
      [60, 160, 260],
      (x, i) =>
        rect(x - 36, 40, 72, 80, PAPER, 6) +
        rect(x - 36, 40, 72, 18, i === 2 ? RED : STONE, 6) +
        (i === 1 ? star(x, 90, 1.6, STONE) : i === 2 ? sun(x, 90, 13) : ''),
    ),
    arrow(180, 20, 230, 20, RED, 7),
  ),
  early: stage(
    'gold',
    0,
    sun(160, 128, 30),
    wide(128, 80, SAGE),
    hen(230, 150, 1.1),
    cat(90, 172, 0.92, {
      eyes: 'closed',
      mouth: 'open',
      left: [54, 90],
      right: [126, 90],
    }),
    clock(270, 50, 22),
  ),
  start: stage(
    'green',
    0,
    wide(120, 90, '#c4704a'),
    line('M-60 160H400', PAPER, 4),
    line('M150 110L170 180', PAPER, 8),
    cat(100, 168, 0.96, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      kick: true,
      right: [140, 140],
      left: [80, 144],
    }),
    flag(250, 160, 100, SAGE),
  ),
  store: stage(
    'rose',
    0,
    rect(70, 60, 180, 116, '#f3dcb0'),
    awning(62, 56, 196, RED),
    rect(84, 98, 94, 48, '#cfe9f2', 3),
    milk(104, 146, 0.8),
    bottle(130, 146, 0.8, TEAL),
    shoe(158, 142, 0.5, RED),
    door(214, 176, 44, 78, BARK),
    rect(110, 24, 100, 24, TEAL, 5),
    star(160, 36, 0.8, PAPER),
  ),
  visit: stage(
    'green',
    0,
    house(230, 166, 1.5),
    cat(90, 172, 1, { ...GRIN, look: 2, left: [46, 90], right: [140, 126] }),
    gift(148, 134, 0.7),
    cat(280, 176, 0.66, { ...WHITE, ...GRIN, look: -2, left: [254, 110] }),
  ),
  company: stage(
    'blue',
    0,
    rect(90, 24, 140, 150, SLATE),
    each([0, 1, 2], (r) =>
      each([0, 1, 2], (c) =>
        rect(104 + c * 40, 60 + r * 28, 30, 18, '#cfe9f2', 2),
      ),
    ),
    rect(110, 6, 100, 30, RED, 5),
    star(160, 20, 0.9, PAPER),
    door(160, 174, 36, 30, DARK),
    each(
      [
        [36, GREY],
        [280, WHITE],
      ],
      ([x, l]) => cat(x, 176, 0.72, { ...l, ...SUIT, mouth: 'smile' }),
    ),
  ),
  sort: stage(
    'sand',
    160,
    each(
      [
        [70, RED],
        [160, TEAL],
        [250, GOLD],
      ],
      ([x, c], i) =>
        path(`M${x - 34} 100H${x + 34}L${x + 28} 156H${x - 28}Z`, WOOD) +
        each(
          [
            [-18, 0],
            [0, -4],
            [18, 0],
            [-9, -20],
            [9, -20],
          ],
          ([a, b]) =>
            i === 0
              ? circle(x + a, 90 + b, 10, c)
              : i === 1
                ? rect(x + a - 9, 81 + b, 18, 18, c, 2)
                : tri(x + a - 11, 99 + b, x + a + 11, 99 + b, x + a, 79 + b, c),
        ) +
        path(`M${x - 34} 100H${x + 34}L${x + 28} 156H${x - 28}Z`, WOOD),
    ),
  ),
  shift: stage(
    'mint',
    160,
    rect(60, 60, 70, 70, '#ffffff77', 6),
    rect(170, 60, 70, 70, RED, 6),
    dash('M136 80H160M140 96H160M136 112H160', SLATE, 5),
    arrow(250, 95, 290, 95, SLATE, 7),
  ),
  transport: stage(
    'sky',
    0,
    wide(144, 60, '#8d95a8'),
    rect(50, 66, 130, 78, PAPER, 4),
    path('M184 90H224L246 116V144H184Z', TEAL),
    path('M192 98H219L232 116H192Z', '#cfe9f2'),
    circle(90, 146, 15, DARK),
    circle(214, 146, 15, DARK),
    circle(90, 146, 6, STONE),
    circle(214, 146, 6, STONE),
    box(92, 134, 36, 30),
    box(136, 134, 40, 40),
    box(92, 104, 28, 20),
    arrow(254, 90, 304, 90, RED, 7),
  ),
  copy: stage(
    'lilac',
    160,
    cat(76, 170, 0.86, { ...GREY, mouth: 'flat', look: 2, right: [104, 116] }),
    each(
      [
        [150, 80],
        [246, 80],
      ],
      ([x, y]) =>
        rect(x - 36, y - 48, 72, 96, PAPER, 3) +
        sun(x + 14, y - 26, 7) +
        house(x - 4, y + 30, 0.55),
    ),
    arrow(190, 80, 206, 80, RED, 5),
    line('M104 116L122 96', GOLD, 5),
  ),
  medical: stage(
    'mint',
    160,
    rect(86, 60, 148, 100, PAPER, 12),
    curve('M130 60V44Q130 34 140 34H180Q190 34 190 44V60', SLATE, 8),
    circle(160, 110, 32, RED),
    line('M160 92V128M142 110H178', PAPER, 11),
  ),
  religious: stage(
    'gold',
    0,
    cat(160, 160, 1, {
      eyes: 'closed',
      mouth: 'flat',
      left: [152, 122],
      right: [168, 122],
    }),
    candle(60, 172, 40),
    candle(90, 172, 28),
    candle(230, 172, 28),
    candle(260, 172, 40),
    rays(160, 60, 70, '#f5cf6b', 12, 4, 9),
    closed(160, 176, 60, RED),
  ),
  editor: stage(
    'sand',
    0,
    desk(60, 140, 220),
    cat(130, 136, 0.98, {
      ...GREY,
      mouth: 'flat',
      look: 2,
      hat: glasses(DARK),
      right: [192, 116],
      shadow: false,
    }),
    desk(60, 140, 220),
    page(214, 98, 60, 74, 4),
    line('M192 98H226M192 110H214', RED, 4),
    cross(230, 80, 0.7),
    line('M192 118L206 96', RED, 5),
    each([0, 1, 2, 3], (i) => page(86, 126 - i * 8, 40, 10, 0)),
  ),
  council: stage(
    'green',
    0,
    oval(160, 134, 110, 30, WOOD),
    each(
      [
        [60, 120, {}],
        [110, 100, WHITE],
        [160, 94, GREY],
        [210, 100, GINGER],
        [260, 120, BROWN],
      ],
      ([x, y, l]) => cat(x, y, 0.62, { ...l, mouth: 'smile', shadow: false }),
    ),
    oval(160, 134, 106, 26, WOOD),
    oval(160, 130, 100, 22, '#c9a06d'),
    each(
      [
        [100, 128],
        [160, 122],
        [220, 128],
      ],
      ([x, y]) => page(x, y, 22, 10, 0),
    ),
  ),
  expert: stage(
    'gold',
    160,
    cat(130, 170, 1.08, {
      ...GREY,
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      hat: glasses(DARK),
      right: [190, 76],
    }),
    circle(196, 50, 18, '#fbe896'),
    rays(196, 50, 21, GOLD, 10, 4, 8),
    closed(256, 160, 70, RED),
    closed(256, 144, 60, TEAL),
    closed(256, 128, 66, GOLD),
    medal(130, 130, 0.7),
  ),
  fashion: stage(
    'lilac',
    0,
    path('M130 200L146 90H174L190 200Z', RED),
    cat(160, 160, 1.02, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      shirt: MAUVE,
      sleeve: '#7a6592',
      left: [124, 132],
      right: [202, 80],
      hat:
        oval(50, 14, 60, 9, RED) +
        path('M24 14Q26 -14 50 -14Q74 -14 76 14Z', RED),
      shadow: false,
    }),
    path('M138 130H182L194 164H126Z', MAUVE),
    each(
      [
        [40, 80],
        [70, 60],
        [250, 60],
        [284, 80],
      ],
      ([x, y]) => rays(x, y, 5, PAPER, 8, 3, 7),
    ),
    cat(40, 176, 0.62, { mouth: 'open', look: 2 }),
    cat(282, 176, 0.62, { ...GREY, mouth: 'open', look: -2 }),
  ),
  crisis: stage(
    'storm',
    0,
    sea(118, '#4f7391'),
    at(170, 120, boat(0, 0, 1.6), 1, 24),
    curve('M20 130Q60 80 110 120T200 140T300 110', '#8fb3d0', 9),
    bolt(60, 50, 1.3),
    bolt(270, 50, 1.1),
    cloud(120, 20, SLATE, 1.2),
    cloud(230, 14, '#6b7389', 1.1),
    rain([
      [40, 80],
      [90, 70],
      [230, 70],
      [290, 90],
    ]),
  ),
  insurance: stage(
    'mint',
    160,
    house(160, 160, 1.3),
    path(
      'M46 78Q56 14 160 12Q264 14 274 78Q246 62 218 76Q190 60 160 74Q130 60 102 76Q74 62 46 78Z',
      RED,
    ),
    line('M160 12V60', BARK, 5),
    rain([
      [30, 40],
      [290, 40],
      [60, 0],
      [260, 0],
    ]),
  ),
  broad: stage(
    'green',
    0,
    path('M-60 200L110 70H210L380 200Z', '#8d95a8'),
    line('M160 74V200', PAPER, 5),
    dash('M136 74L70 200M184 74L250 200', PAPER, 4),
    arrow(150, 140, 30, 140, RED, 7),
    arrow(170, 140, 290, 140, RED, 7),
    wide(60, 10, SAGE),
  ),
  popular: stage(
    'rose',
    160,
    cat(160, 160, 1, { ...GRIN, left: [116, 90], right: [204, 90] }),
    each(
      [
        [40, WHITE, 2],
        [84, GINGER, 2],
        [236, GREY, -2],
        [280, BROWN, -2],
      ],
      ([x, l, k]) => cat(x, 176, 0.72, { ...l, ...HAPPY, look: k }),
    ),
    each(
      [
        [60, 70],
        [110, 40],
        [210, 40],
        [262, 70],
      ],
      ([x, y]) => heart(x, y, 0.9, RED),
    ),
  ),
  identity: stage(
    'blue',
    160,
    rect(70, 40, 180, 110, PAPER, 9),
    rect(70, 40, 180, 22, TEAL, 9),
    rect(84, 72, 56, 64, '#cfe3ec', 4),
    move('translate(87 76) scale(.5)', head(FURS.navy, { mouth: 'smile' })),
    rect(152, 76, 80, 9, DARK, 3),
    text(152, 96, [70, 54], 13, SLATE, 5),
    curve('M152 132q8 -12 14 0t14 0t14 -4', NAVY, 3),
  ),
  neighborhood: stage(
    'sky',
    0,
    wide(120, 100, SAGE),
    house(50, 124, 0.9),
    house(130, 124, 0.9, PAPER, TEAL),
    house(210, 124, 0.9, PAPER, GOLD),
    house(286, 124, 0.9, PAPER, MAUVE),
    wide(142, 24, '#a2a9b9'),
    tree(90, 124, 0.6),
    tree(170, 124, 0.6),
    cat(80, 178, 0.6, { ...HAPPY, look: 2, right: [106, 122] }),
    cat(150, 178, 0.6, { ...WHITE, ...HAPPY, look: -2 }),
    dog(230, 176, 0.7),
  ),
  minimum: stage(
    'sky',
    160,
    each(
      [
        [70, 90],
        [115, 60],
        [160, 14],
        [205, 74],
        [250, 110],
      ],
      ([x, h], i) => rect(x - 16, 158 - h, 32, h, i === 2 ? RED : STONE, 3),
    ),
    arrow(160, 90, 160, 134, RED, 7),
  ),
  maximum: stage(
    'gold',
    160,
    each(
      [
        [70, 60],
        [115, 40],
        [160, 116],
        [205, 74],
        [250, 50],
      ],
      ([x, h], i) => rect(x - 16, 158 - h, 32, h, i === 2 ? RED : STONE, 3),
    ),
    arrow(160, 4, 160, 34, RED, 7),
  ),
  catalog: stage(
    'rose',
    160,
    at(
      160,
      92,
      path(
        'M0 -56Q-40 -70 -86 -60V52Q-40 42 0 56Q40 42 86 52V-60Q40 -70 0 -56Z',
        PAPER,
      ) +
        line('M0 -56V56', '#c9cdd8', 3) +
        shirtOf(-54, -24, 0.7, RED) +
        shoe(-26, 28, 0.6, TEAL) +
        lamp(-62, 40, 0.8) +
        shirtOf(28, 26, 0.7, GOLD) +
        shoe(34, -22, 0.7, RED) +
        star(66, 10, 0.9, MAUVE),
    ),
  ),
  tournament: stage(
    'green',
    160,
    line(
      'M24 24H62V52H24M24 88H62V116H24M62 38H96V102H62M296 24H258V52H296M296 88H258V116H296M258 38H224V102H258M96 70H120M224 70H200',
      SLATE,
      6,
    ),
    trophy(160, 96, 1.5),
  ),
  publisher: stage(
    'sand',
    0,
    rect(20, 60, 130, 90, SLATE, 6),
    gear(56, 96, 15, GOLD, SLATE),
    gear(92, 106, 12, RED, SLATE),
    rect(130, 128, 180, 14, DARK, 6),
    each([170, 220, 270], (x, i) => closed(x, 128, 40, [RED, TEAL, GOLD][i])),
    arrow(200, 90, 270, 90, RED, 7),
    page(110, 40, 40, 34, 8),
  ),
  mortgage: stage(
    'green',
    160,
    house(100, 160, 1.4),
    rect(196, 50, 100, 110, SLATE, 3),
    path('M186 52L246 18L306 52Z', STONE),
    each([212, 246, 280], (x) => rect(x - 7, 60, 14, 90, PAPER)),
    circle(246, 40, 8, GOLD),
    dotted('M130 60Q160 20 196 40', RED),
    coin(160, 34, 9),
  ),
  violent: stage(
    'storm',
    160,
    cat(90, 170, 1.04, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [158, 90],
    }),
    star(190, 90, 2.6, RED),
    star(190, 90, 1.5, GOLD),
    path('M230 40L262 60L246 84L276 96L240 130L226 160H300V40Z', WOOD),
    line('M236 90L216 80M240 120L218 132', WOOD, 5),
  ),
  attraction: stage(
    'gold',
    0,
    wide(150, 60, SAGE),
    `<circle cx="180" cy="80" r="62" fill="none" stroke="${RED}" stroke-width="7"/>`,
    each(
      [0, 45, 90, 135, 180, 225, 270, 315],
      (a, i) =>
        at(180, 80, line('M0 0V-60', SLATE, 3), 1, a) +
        circle(
          180 + 62 * Math.sin((a * Math.PI) / 180),
          80 - 62 * Math.cos((a * Math.PI) / 180),
          10,
          [TEAL, GOLD, MAUVE, CORAL][i % 4],
        ),
    ),
    line('M180 80L150 172M180 80L210 172', SLATE, 7),
    circle(180, 80, 9, GOLD),
    cat(50, 176, 0.7, { ...GRIN, look: 2 }),
    cat(96, 178, 0.6, { ...WHITE, ...GRIN, look: 2 }),
  ),
  density: stage(
    'blue',
    160,
    rect(40, 36, 110, 110, PAPER, 6),
    rect(170, 36, 110, 110, PAPER, 6),
    each(
      [
        [70, 70],
        [116, 112],
        [120, 60],
      ],
      ([x, y]) => circle(x, y, 8, STONE),
    ),
    each(
      Array.from({ length: 25 }, (_, i) => i),
      (i) =>
        circle(184 + (i % 5) * 20.5, 50 + Math.floor(i / 5) * 20.5, 8, RED),
    ),
    arrow(225, 4, 225, 28, RED, 6),
  ),
  immigration: stage(
    'sand',
    0,
    wide(150, 60, '#c9b08a'),
    rect(230, 60, 90, 116, '#6b7389'),
    rect(244, 76, 60, 42, '#cfe9f2', 3),
    move('translate(254 80) scale(.38)', head(FURS.grey, { mouth: 'smile' })),
    rect(226, 118, 100, 9, BARK),
    rect(230, 40, 90, 16, TEAL, 3),
    each(
      [
        [170, {}],
        [106, WHITE],
        [42, GINGER],
      ],
      ([x, l]) =>
        cat(x, 172, 0.76, { ...l, mouth: 'smile', look: 2 }) +
        suitcase(x + 32, 174, 0.55),
    ),
    page(206, 110, 20, 26, 0),
  ),
  pure: stage(
    'sky',
    160,
    path('M110 50H210L198 160H122Z', '#e6f3f8'),
    path('M114 76H206L198 160H122Z', '#a9dcee'),
    star(230, 50, 1, PAPER),
    star(94, 100, 0.9, PAPER),
    star(160, 116, 0.8, PAPER),
    at(270, 90, path('M0 -30Q26 6 0 24Q-26 6 0 -30Z', '#8fc0da')),
  ),
  paragraph: stage(
    'mint',
    160,
    rect(90, 10, 140, 150, PAPER, 5),
    text(104, 26, [112, 100, 60], 11, STONE, 5),
    rect(98, 62, 124, 50, '#f5cf6b77', 4),
    text(104, 70, [112, 104, 110, 70], 11, DARK, 5),
    text(104, 122, [112, 100, 80], 11, STONE, 5),
    arrow(276, 87, 232, 87, RED, 7),
  ),
  symptom: stage(
    'rose',
    160,
    cat(150, 170, 1.12, { eyes: 'closed', brows: 'sad', mouth: 'open' }),
    each(
      [
        [112, 84],
        [124, 98],
        [186, 82],
        [178, 98],
        [140, 52],
        [166, 56],
      ],
      ([x, y]) => circle(x, y, 4.5, RED),
    ),
    thermometer(240, 90, 1.2),
    drops([[96, 60]]),
    lens(60, 90, 1.2),
    dotted('M78 80L106 84', RED),
  ),
  everyone: stage(
    'gold',
    0,
    each(
      [
        [40, GREY],
        [100, WHITE],
        [160, BROWN],
        [220, GINGER],
        [280, {}],
      ],
      ([x, l]) =>
        cat(x, 124, 0.7, {
          ...l,
          ...GRIN,
          left: [x - 24, 60],
          right: [x + 24, 60],
          shadow: false,
        }),
    ),
    each(
      [
        [70, {}],
        [130, GINGER],
        [190, WHITE],
        [250, GREY],
      ],
      ([x, l]) => cat(x, 174, 0.8, { ...l, ...GRIN }),
    ),
  ),
  trigger: stage(
    'sand',
    160,
    each(
      [
        [80, 0],
        [120, 0],
        [160, 0],
        [200, 0],
        [240, 0],
      ],
      ([x], i) =>
        at(
          x,
          158,
          rect(-9, -64, 18, 64, i ? PAPER : RED, 3) +
            line('M-7 -32H7', SLATE, 2) +
            circle(0, -48, 3, i ? RED : PAPER) +
            circle(0, -16, 3, i ? RED : PAPER),
          1,
          i ? 0 : 22,
        ),
    ),
    arrow(24, 80, 60, 96, RED, 8),
  ),
  reverse: stage(
    'grey',
    0,
    wide(140, 60, '#7d869c'),
    car(190, 164, 1.7, RED),
    arrow(120, 80, 40, 80, PAPER, 9),
    circle(128, 142, 7, '#fff3bd'),
    path('M126 142L60 126V160Z', '#fff3bd77'),
  ),
  brilliant: stage(
    'night',
    160,
    cat(110, 170, 1.08, {
      ...GRIN,
      hat: glasses(PAPER),
      look: 2,
      right: [172, 80],
    }),
    circle(180, 54, 22, '#fbe896'),
    rays(180, 54, 26, '#f5cf6b', 12, 4, 10),
    line(
      'M240 60H290M240 80H280M250 100L262 112M262 100L250 112M276 106H290',
      PAPER,
      4,
    ),
  ),
  rank: stage(
    'blue',
    160,
    each(
      [
        [60, 1, STONE],
        [115, 2, STONE],
        [170, 3, STONE],
        [235, 5, GOLD],
      ],
      ([x, n, c], i) =>
        rect(x - 24, 150 - i * 30, 48, 12 + i * 30, c, 3) +
        each(
          Array.from({ length: Math.min(n, 3) }, (_, k) => k),
          (k) =>
            star(x - (Math.min(n, 3) - 1) * 8 + k * 16, 136 - i * 30, 0.6, RED),
        ),
    ),
  ),
  reserve: stage(
    'rose',
    0,
    table(160, 174, 150, 54),
    rect(80, 112, 160, 14, PAPER, 2),
    path('M130 112L142 80H178L190 112Z', RED),
    star(160, 97, 0.9, PAPER),
    plate(100, 114, 34),
    plate(222, 114, 34),
    cat(270, 172, 0.92, {
      ...GREY,
      mouth: 'smile',
      look: -2,
      shirt: DARK,
      sleeve: '#2a2e3d',
      left: [226, 100],
    }),
    clock(50, 50, 20),
  ),
  pension: stage(
    'green',
    160,
    cat(110, 170, 1.04, {
      ...GREY,
      eyes: 'closed',
      mouth: 'smile',
      hat: glasses(DARK),
      right: [168, 116],
      left: [66, 128],
    }),
    line('M64 126V170', BARK, 6),
    bill(186, 106, 0.9),
    each(
      [0, 1, 2],
      (i) =>
        rect(210 + i * 34, 30, 28, 26, PAPER, 3) +
        rect(210 + i * 34, 30, 28, 7, RED, 3) +
        coin(224 + i * 34, 72, 7),
    ),
  ),
  reduce: stage(
    'mint',
    160,
    circle(80, 96, 50, RED),
    arrow(136, 96, 176, 96, SLATE, 7),
    circle(210, 96, 26, RED),
    arrow(240, 96, 262, 96, SLATE, 5),
    circle(282, 96, 11, RED),
  ),
  increase: stage(
    'gold',
    160,
    each(
      [
        [80, 30],
        [125, 54],
        [170, 80],
        [215, 112],
      ],
      ([x, h]) => rect(x - 16, 158 - h, 32, h, TEAL, 3),
    ),
    arrow(66, 96, 236, 20, RED, 8),
  ),
  discover: stage(
    'sky',
    0,
    sea(130),
    path('M150 134Q200 90 330 110V200H150Z', '#ecd9a8'),
    palm(260, 120, 0.9),
    rock(200, 124, 0.4),
    boat(70, 146, 1.4, BARK),
    cat(100, 128, 0.5, {
      eyes: 'open',
      mouth: 'open',
      look: 2,
      right: [122, 100],
      shadow: false,
    }),
    line('M112 100L136 96', GOLD, 7),
    dotted('M142 92L200 90', RED),
  ),
  hope: stage(
    'lilac',
    0,
    cat(110, 172, 1.02, {
      eyes: 'closed',
      mouth: 'smile',
      left: [102, 130],
      right: [118, 130],
    }),
    star(230, 40, 1.8, GOLD),
    dash('M250 26L290 4M254 40L296 24', '#f5cf6b', 4),
    thought(230, 100, 80, 50, 160, 90, PAPER),
    heart(230, 98, 1.1, RED),
  ),
  classic: stage(
    'sand',
    0,
    wide(148, 60, '#a2a9b9'),
    path(
      'M50 150V120Q54 108 90 106L120 84Q126 78 150 78H180Q196 80 206 104Q260 106 268 126V150Z',
      RED,
    ),
    path('M122 104L138 88H156V104ZM164 88H178Q188 90 192 104H164Z', '#cfe9f2'),
    circle(96, 150, 21, DARK),
    circle(226, 150, 21, DARK),
    circle(96, 150, 12, PAPER),
    circle(226, 150, 12, PAPER),
    circle(262, 122, 7, '#f5cf6b'),
    star(160, 40, 1.4, GOLD),
    star(120, 46, 0.9, GOLD),
    star(200, 46, 0.9, GOLD),
  ),
  historical: stage(
    'gold',
    0,
    castle(220, 166, 1.5),
    cat(80, 172, 1, {
      mouth: 'flat',
      look: 2,
      shirt: STONE,
      sleeve: '#b6bccb',
      hat:
        path('M12 34V6Q16 -22 50 -24Q84 -22 88 6V34L76 28V12H24V28Z', STONE) +
        line('M50 -24V-40', RED, 6),
      right: [124, 100],
    }),
    sword(128, 82, 0.9, 0),
  ),
  gaze: stage(
    'night',
    0,
    wide(140, 60, '#4a5480'),
    cat(110, 172, 0.98, { eyes: 'open', mouth: 'smile', look: 2 }),
    circle(240, 50, 28, '#f3ecd0'),
    circle(230, 44, 5, '#dcd3b0'),
    circle(248, 58, 7, '#dcd3b0'),
    dotted('M150 90L206 64', PAPER),
    stars([
      [40, 30],
      [90, 20],
      [160, 30],
      [290, 100],
      [190, 110],
    ]),
  ),
  gentle: stage(
    'rose',
    160,
    cat(100, 170, 1.06, {
      ...HAPPY,
      look: 2,
      right: [184, 124],
      left: [140, 134],
    }),
    path('M160 134Q190 150 220 134L212 144Q190 154 168 144Z', NAVY),
    circle(190, 118, 14, '#f5cf6b'),
    circle(188, 100, 9, '#f5cf6b'),
    circle(185, 98, 1.8, DARK),
    circle(192, 98, 1.8, DARK),
    tri(186, 102, 192, 102, 189, 107, '#f0933d'),
    heart(240, 70, 1.1, RED),
  ),
  overseas: stage(
    'sky',
    0,
    sea(100),
    path('M-1000 96H60V400H-1000Z', SAGE),
    path('M260 96H1320V400H260Z', '#ecd9a8'),
    house(28, 98, 0.6),
    palm(290, 98, 0.9),
    dotted('M50 70Q160 0 270 60', RED),
    plane(160, 36, 0.8),
    boat(160, 130, 0.8),
  ),
  novel: stage(
    'blue',
    160,
    at(
      110,
      92,
      rect(-44, -60, 88, 120, MAUVE, 5) +
        rect(-44, -60, 11, 120, '#74658c', 4) +
        moon(6, -20, 16) +
        castle(6, 44, 0.45),
      1,
      -5,
    ),
    cat(226, 170, 0.98, {
      eyes: 'open',
      mouth: 'smile',
      left: [206, 130],
      right: [246, 130],
    }),
    book(226, 140, 1),
  ),
  democracy: stage(
    'mint',
    0,
    each(
      [
        [50, {}],
        [105, WHITE],
        [160, GINGER],
        [215, GREY],
        [270, BROWN],
      ],
      ([x, l], i) =>
        cat(x, 172, 0.74, {
          ...l,
          mouth: 'smile',
          right: [x + 22, i % 2 ? 70 : 60],
        }) +
        rect(x + 12, (i % 2 ? 70 : 60) - 26, 20, 24, i % 3 ? TEAL : RED, 2) +
        tick(x + 22, (i % 2 ? 70 : 60) - 14, 0.45, PAPER),
    ),
  ),
  user: stage(
    'lilac',
    160,
    rect(150, 40, 130, 88, DARK, 7),
    rect(158, 48, 114, 72, '#cfe9f2', 3),
    circle(215, 72, 13, TEAL),
    path('M192 108Q194 88 215 88Q236 88 238 108Z', TEAL),
    rect(206, 128, 18, 14, DARK),
    rect(184, 142, 62, 7, DARK, 3),
    cat(80, 170, 1, { mouth: 'smile', look: 2, right: [140, 134] }),
    rect(126, 140, 44, 9, SLATE, 3),
  ),
  move: stage(
    'sand',
    0,
    cat(80, 172, 1, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      kick: true,
      right: [140, 118],
      left: [130, 104],
    }),
    box(190, 172, 90, 74),
    arrow(210, 70, 280, 70, RED, 8),
    dash('M20 90H44M14 110H40', PAPER, 5),
  ),
  put: stage(
    'green',
    0,
    table(230, 172, 130, 60),
    cat(90, 172, 1.02, { mouth: 'smile', look: 2, right: [200, 86] }),
    mug(212, 98, 1, RED),
    arrow(262, 56, 262, 102, RED, 7),
  ),
  change: stage(
    'green',
    160,
    at(
      64,
      110,
      curve('M-30 10Q-22 -8 -10 6T10 6T30 4', SAGE, 15) +
        circle(32, -2, 11, SAGE) +
        circle(35, -5, 2.2, DARK),
    ),
    arrow(108, 100, 130, 100, RED, 6),
    at(
      160,
      96,
      line('M0 -40V-26', BARK, 4) +
        path(
          'M0 -28Q18 -14 12 14Q6 34 0 36Q-6 34 -12 14Q-18 -14 0 -28Z',
          '#a9c36a',
        ) +
        line('M-11 -4H11M-12 10H12', '#7f9a4e', 3),
    ),
    arrow(188, 100, 210, 100, RED, 6),
    butterfly(258, 96, 2, '#f0933d'),
  ),
  staff: stage(
    'blue',
    0,
    rect(40, 14, 240, 20, TEAL, 4),
    each(
      [
        [60, {}],
        [126, WHITE],
        [194, GREY],
        [260, GINGER],
      ],
      ([x, l]) =>
        cat(x, 170, 0.86, {
          ...l,
          mouth: 'smile',
          shirt: TEAL,
          sleeve: '#3f746f',
        }) + rect(x + 2, 128, 12, 7, PAPER, 1),
    ),
  ),
  choose: stage(
    'rose',
    160,
    cat(76, 170, 1, { mouth: 'open', look: 2, right: [156, 100] }),
    each(
      [
        [180, STONE],
        [230, RED],
        [280, STONE],
      ],
      ([x, c]) => shoe(x, 116, 0.65, c),
    ),
    `<circle cx="230" cy="110" r="29" fill="none" stroke="${GOLD}" stroke-width="5"/>`,
    arrow(230, 30, 230, 70, RED, 6),
    rect(150, 122, 164, 7, WOOD),
  ),
  join: stage(
    'mint',
    160,
    path('M50 60H140V84Q160 74 160 98Q160 122 140 112V140H50Z', RED),
    path('M190 60H280V140H190V112Q212 122 212 98Q212 74 190 84Z', TEAL),
    arrow(100, 36, 146, 36, SLATE, 6),
    arrow(230, 36, 184, 36, SLATE, 6),
  ),
  step: stage(
    'sand',
    0,
    stairs(60, 172, 5, 40, 24),
    arrow(100, 60, 160, 110, RED, 7),
  ),
  touch: stage(
    'sky',
    160,
    cat(90, 170, 1.04, { mouth: 'smile', look: 2, right: [188, 110] }),
    circle(220, 110, 32, '#e6f3f8aa'),
    circle(210, 98, 7, PAPER),
    rays(188, 110, 8, RED, 6, 3, 6),
  ),
  fill: stage(
    'gold',
    160,
    path('M150 80H220L212 160H158Z', '#e6f3f8'),
    path('M153 104H217L212 160H158Z', '#8fc0da'),
    at(
      110,
      56,
      path('M-34 -26H20L30 -32L26 -14L18 26H-26Z', TEAL) +
        curve('M-32 -20Q-54 -14 -44 10Q-40 20 -28 18', '#3f746f', 7),
      1,
      30,
    ),
    curve('M142 52Q180 54 182 104', '#8fc0da', 9),
    arrow(250, 150, 250, 90, RED, 6),
  ),
  task: stage(
    'blue',
    160,
    rect(100, 14, 120, 148, WOOD, 6),
    rect(110, 28, 100, 126, PAPER, 3),
    rect(140, 6, 40, 20, SLATE, 4),
    each(
      [
        [50, 1],
        [76, 1],
        [102, 0],
        [128, 0],
      ],
      ([y, d]) =>
        `<rect x="120" y="${y - 9}" width="17" height="17" rx="3" fill="none" stroke="${SLATE}" stroke-width="3"/>` +
        rect(146, y - 3, 52, 6, STONE, 3) +
        (d ? tick(129, y - 1, 0.6) : ''),
    ),
  ),
  speech: stage(
    'lilac',
    0,
    path('M120 104H200L190 180H130Z', WOOD),
    cat(160, 158, 1.02, {
      ...GREY,
      ...SUIT,
      mouth: 'open',
      left: [112, 96],
      right: [212, 80],
      shadow: false,
    }),
    path('M116 114H204L194 180H126Z', WOOD),
    star(160, 146, 1.3, GOLD),
    mic(142, 116, 0.6),
    each([40, 280], (x) =>
      cat(x, 184, 0.6, {
        ...(x > 100 ? WHITE : GINGER),
        mouth: 'smile',
        look: x > 100 ? -2 : 2,
      }),
    ),
    curve('M226 96q12 -12 8 -30M240 102q18 -18 12 -44', RED, 4),
  ),
  scene: stage(
    'night',
    0,
    rect(-60, 156, 440, 40, BARK),
    path('M-10 -10H50Q46 90 16 156H-10ZM330 -10H270Q274 90 304 156H330Z', RED),
    castle(160, 156, 1.1),
    cat(90, 160, 0.82, {
      ...WHITE,
      eyes: 'open',
      mouth: 'open',
      look: 2,
      hat: crown,
      shadow: false,
    }),
    cat(230, 160, 0.82, {
      mouth: 'open',
      brows: 'angry',
      look: -2,
      shadow: false,
      left: [196, 110],
    }),
    sword(196, 90, 0.7, -14),
  ),
  aid: stage(
    'gold',
    0,
    plane(150, 30, 0.9),
    path('M120 86Q124 56 160 56Q196 56 200 86Z', RED),
    line('M122 86L148 112M198 86L172 112M160 86V112', SLATE, 2.5),
    box(160, 146, 40, 34),
    line('M160 118V136M151 127H169', RED, 6),
    cat(60, 176, 0.8, { ...GRIN, look: 2, left: [30, 104], right: [90, 104] }),
    cat(262, 176, 0.8, {
      ...WHITE,
      ...GRIN,
      look: -2,
      left: [232, 104],
      right: [292, 104],
    }),
  ),
  host: stage(
    'rose',
    0,
    door(60, 172, 60, 130, BARK),
    rect(34, 46, 52, 126, '#fbe8b0'),
    cat(130, 172, 1, { ...HAPPY, look: 2, right: [184, 124], left: [96, 124] }),
    cat(230, 172, 0.92, { ...WHITE, ...GRIN, look: -2 }),
    cat(286, 172, 0.92, { ...GINGER, ...GRIN, look: -2 }),
    bottle(208, 130, 0.5, TEAL),
  ),
}
