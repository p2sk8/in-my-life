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
  n,
  path,
  line,
  circle,
  oval,
  rect,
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
  yarn,
  tick,
  cross,
  arrow,
  bubble,
  box,
  house,
  car,
  sack,
  flower,
  fire,
  rays,
  sun,
  rain,
  mouse,
  helmet,
  glasses,
  topHat,
  chefHat,
  SUIT,
  stage,
  dash,
  stars,
  book,
  closed,
  page,
  hammer,
  butterfly,
  mug,
  bowl,
  leaf,
  balloon,
  bolt,
  cap,
  DOCTOR,
} from './art.mjs'
import { ring, curve, straw } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }
const desk = (x, y, w) =>
  rect(x + 8, y, w - 16, 180 - y, WOOD) + rect(x, y - 9, w, 11, BARK, 2)
const face = (x, y, s, fur, look) =>
  at(x - 50 * s, y - 55 * s, head(fur, look), s)
const count = (n) => Array.from({ length: n }, (_, i) => i)
const NIGHT = [
  [20, 24],
  [60, 50],
  [104, 18],
  [180, 30],
  [240, 16],
  [296, 44],
  [140, 60],
]
const crescent = (x, y, r) =>
  path(
    `M${x + r * 0.4} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * 0.3}A${r * 0.8} ${r * 0.8} 0 0 1 ${x + r * 0.4} ${y - r}Z`,
    GOLD,
  )

export const WORDS_ZAI = {
  unique: stage(
    'lilac',
    0,
    each(count(8), (i) =>
      i === 5
        ? butterfly(123, 124, 1.8, RED)
        : mouse(50 + (i % 4) * 73, 56 + Math.floor(i / 4) * 68, 0.9),
    ),
    rays(123, 124, 36, GOLD, 12, 4, 8),
  ),
  association: stage(
    'green',
    0,
    each(
      [
        [60, {}],
        [260, GINGER],
        [126, WHITE],
        [194, GREY],
      ],
      ([x, o]) =>
        cat(x, 172, 0.74, { ...o, ...HAPPY, look: x < 160 ? 2 : -2 }) +
        book(x, 148, 0.5),
    ),
    bubble(160, 36, 84, 50, 160, 74),
    book(160, 40, 0.7),
  ),
  employment: stage(
    'grey',
    0,
    each(
      [
        [46, {}],
        [122, GINGER],
        [198, WHITE],
        [274, GREY],
      ],
      ([x, o], i) =>
        cat(x, 168, 0.84, {
          ...o,
          ...HAPPY,
          ...(i === 3 ? DOCTOR : {}),
          ...(i < 3 ? { hat: [helmet(GOLD), chefHat, cap(NAVY)][i] } : {}),
        }) + coin(x, 34, 11),
    ),
    hammer(78, 140, 0.6, 20),
    box(228, 150, 26, 22),
  ),
  conservative: stage(
    'sand',
    0,
    rect(40, 30, 60, 74, GOLD, 3),
    rect(47, 37, 46, 60, PAPER),
    face(70, 70, 0.5, FURS.grey, { ...HAPPY, hat: topHat }),
    cat(160, 172, 1.05, {
      ...GREY,
      ...SUIT,
      ...HAPPY,
      hat: topHat,
      right: [208, 126],
    }),
    line('M210 120V172', BARK, 5),
    at(
      270,
      96,
      rect(-26, -50, 52, 116, BARK, 4) +
        circle(0, -22, 18, PAPER) +
        line('M0 -22V-34M0 -22L8 -18', DARK, 3) +
        rect(-14, 6, 28, 50, '#5d3d20') +
        line('M0 6V36', GOLD, 3) +
        circle(0, 40, 7, GOLD),
    ),
  ),
  analyze: stage(
    'mint',
    0,
    flower(90, 160, 90, RED, 2.4),
    at(
      180,
      96,
      ring(0, 0, 42, DARK, 7) +
        circle(0, 0, 38, '#e9f3f7') +
        each([0, 72, 144, 216, 288], (t) =>
          at(0, 0, oval(0, -22, 9, 13, RED), 1, t),
        ) +
        circle(0, 0, 11, GOLD) +
        line('M30 30L50 52', DARK, 9),
    ),
    cat(274, 172, 0.95, {
      eyes: 'open',
      hat: glasses(DARK),
      look: -2,
      left: [232, 146],
    }),
  ),
  terrible: stage(
    'storm',
    0,
    house(230, 160, 1.2, STONE, SLATE),
    fire(210, 120, 1),
    fire(250, 104, 1.2),
    cloud(80, 34, DARK, 1.2),
    bolt(84, 48, 0.9),
    rain([
      [40, 60],
      [110, 60],
      [130, 80],
    ]),
    cat(90, 172, 0.95, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [56, 90],
      right: [124, 90],
    }),
  ),
  proportion: stage(
    'blue',
    0,
    rect(40, 50, 240, 50, PAPER, 6),
    rect(40, 50, 80, 50, RED, 6),
    rect(112, 50, 8, 50, RED),
    line('M200 50V100', STONE, 3),
    cat(80, 176, 0.66, GRIN),
    cat(200, 176, 0.66, { ...GINGER, eyes: 'open' }),
    arrow(80, 26, 80, 46, NAVY, 5),
  ),
  intelligence: stage(
    'lilac',
    160,
    cat(160, 172, 1.08, { ...HAPPY, hat: glasses(DARK) }),
    path(
      'M118 60Q100 30 130 22Q144 4 162 14Q184 2 196 20Q222 28 206 56Q160 34 118 60Z',
      CORAL,
    ),
    line('M140 26Q150 34 142 44M162 16V38M182 24Q172 34 184 44', '#c9664f', 3),
    closed(60, 164, 54, RED),
    closed(60, 152, 48, TEAL),
    closed(60, 140, 50, GOLD),
  ),
  presentation: stage(
    'sky',
    0,
    rect(110, 18, 180, 108, PAPER, 5),
    line('M200 126L176 170M200 126L224 170', BARK, 5),
    each([20, 34, 50, 72], (h, i) =>
      rect(130 + i * 38, 114 - h, 24, h, [TEAL, GOLD, MAUVE, RED][i], 2),
    ),
    cat(60, 172, 1, { ...SUIT, mouth: 'open', look: 2, right: [122, 92] }),
    line('M122 92L160 74', BARK, 4),
    face(256, 164, 0.5, FURS.ginger, { eyes: 'open', look: -2 }),
    face(300, 164, 0.5, FURS.white, { eyes: 'open', look: -2 }),
  ),
  reduction: stage(
    'mint',
    0,
    each(
      [
        [56, 1.3],
        [146, 0.9],
        [216, 0.6],
        [268, 0.36],
      ],
      ([x, s]) => balloon(x, 60 + (1.3 - s) * 30, s, RED),
    ),
    arrow(50, 156, 280, 156, NAVY, 7),
  ),
  complaint: stage(
    'rose',
    0,
    cat(262, 166, 0.95, {
      ...WHITE,
      ...SAD,
      hat: chefHat,
      look: -2,
      shadow: false,
    }),
    desk(176, 130, 140),
    bowl(214, 122, 50, SKY, RED),
    at(214, 110, circle(0, 0, 5, DARK) + line('M-9 -5L9 5M-9 5L9 -5', DARK, 2)),
    cat(86, 172, 1, {
      brows: 'angry',
      mouth: 'open',
      eyes: 'open',
      look: 2,
      right: [178, 104],
    }),
    bubble(140, 26, 60, 34, 112, 60),
    cross(140, 26, 0.9),
  ),
  religion: stage(
    'lilac',
    0,
    at(
      70,
      150,
      rect(-34, -56, 68, 56, PAPER) +
        tri(-40, -56, 40, -56, 0, -92, SLATE) +
        line('M0 -92V-112M-7 -105H7', GOLD, 4) +
        path('M-9 0V-24A9 9 0 0 1 9 -24V0Z', BARK),
    ),
    at(
      160,
      150,
      rect(-36, -46, 72, 46, PAPER) +
        path('M-28 -46Q-34 -78 0 -96Q34 -78 28 -46Z', TEAL) +
        crescent(0, -104, 7) +
        path('M-9 0V-24A9 9 0 0 1 9 -24V0Z', BARK),
    ),
    at(
      250,
      150,
      rect(-34, -44, 68, 44, PAPER) +
        path('M-46 -44Q0 -58 46 -44L30 -62Q0 -72 -30 -62Z', RED) +
        path('M-30 -66Q0 -76 30 -66L0 -104Z', GOLD) +
        path('M-9 0V-24A9 9 0 0 1 9 -24V0Z', BARK),
    ),
    each(
      [
        [110, {}],
        [205, GINGER],
      ],
      ([x, o]) =>
        cat(x, 178, 0.52, {
          ...o,
          eyes: 'closed',
          left: [x - 3, 158],
          right: [x + 3, 158],
        }),
    ),
  ),
  employer: stage(
    'mint',
    0,
    cat(70, 172, 1.05, {
      ...GREY,
      ...SUIT,
      ...HAPPY,
      hat: topHat,
      look: 2,
      right: [120, 116],
    }),
    each(
      [
        [160, {}],
        [220, GINGER],
        [280, WHITE],
      ],
      ([x, o]) =>
        cat(x, 172, 0.66, {
          ...o,
          ...HAPPY,
          hat: helmet(GOLD),
          look: -2,
          left: [x - 22, 124],
        }) + coin(x - 24, 118, 9),
    ),
    sack(124, 170, 0.8),
  ),
  index: stage(
    'sand',
    0,
    path(
      'M40 30Q100 16 160 34Q220 16 280 30V150Q220 136 160 154Q100 136 40 150Z',
      PAPER,
    ),
    line('M160 34V154', STONE, 3),
    text(56, 50, [86, 80, 86, 74, 84], 18),
    each(
      count(6),
      (i) =>
        rect(174, 48 + i * 15, 50, 6, SLATE, 3) +
        dash(`M230 ${51 + i * 15}H252`, STONE, 2) +
        rect(258, 48 + i * 15, 12, 6, RED, 2),
    ),
  ),
  yield: stage(
    'sky',
    0,
    wide(120, 60, SLATE),
    dash('M0 152H320', PAPER, 4),
    at(
      270,
      60,
      path('M-32 -26H32L0 30Z', RED) +
        path('M-18 -18H18L0 14Z', PAPER) +
        rect(-3, 28, 6, 62, STONE),
    ),
    car(90, 144, 1, TEAL),
    cat(190, 166, 0.76, { ...HAPPY, look: 2, kick: true, shadow: false }),
    line('M140 116V140', RED, 6),
  ),
  prior: stage(
    'gold',
    0,
    cat(80, 172, 0.44, { ...GRIN }),
    cat(220, 172, 1.05, HAPPY),
    arrow(180, 60, 100, 60, RED, 8),
    clock(270, 40, 20),
    circle(80, 134, 44, '#ffffff66'),
  ),
  priority: stage(
    'mint',
    160,
    page(150, 92, 130, 150),
    each(
      [
        [36, RED, 1],
        [72, STONE, 0],
        [104, STONE, 0],
        [136, STONE, 0],
      ],
      ([y, c, b]) =>
        rect(98, y - 9, b ? 22 : 16, b ? 22 : 16, c, 4) +
        rect(128, y - 4, b ? 76 : 60, b ? 11 : 7, b ? RED : STONE, 4),
    ),
    star(220, 38, 1.2, GOLD),
    cat(276, 174, 0.8, { ...HAPPY, look: -2, left: [230, 60] }),
  ),
  producer: stage(
    'green',
    0,
    wide(140, 40, BARK),
    each(
      [0, 1, 2, 3],
      (i) =>
        line(`M${180 + i * 36} 150V80`, '#5f8a6c', 5) +
        leaf(174 + i * 36, 110, 0.9, -50, SAGE) +
        leaf(186 + i * 36, 100, 0.9, 50, SAGE) +
        oval(180 + i * 36, 84, 7, 15, GOLD),
    ),
    cat(80, 172, 1, { ...HAPPY, hat: straw, right: [124, 126] }),
    box(134, 162, 48, 32),
    each(
      [
        [122, 142],
        [134, 140],
        [146, 142],
      ],
      ([x, y]) => oval(x, y, 5, 11, GOLD),
    ),
  ),
  resolve: stage(
    'mint',
    0,
    at(70, 80, curve('M-40 20Q-20 -40 20 -20T10 30T-20 -10T40 10', RED, 6)),
    arrow(130, 86, 170, 86, NAVY, 8),
    curve('M186 86H300', RED, 6),
    cat(240, 176, 0.72, GRIN),
    tick(240, 44, 1.4),
  ),
  concentration: stage(
    'sky',
    0,
    cat(70, 172, 1, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      left: [106, 108],
      right: [126, 100],
    }),
    curve('M126 66Q150 100 126 134', BARK, 5),
    line('M126 66L112 100L126 134', PAPER, 2),
    arrow(112, 100, 160, 100, BARK, 3),
    circle(262, 92, 44, PAPER),
    circle(262, 92, 34, RED),
    circle(262, 92, 23, PAPER),
    circle(262, 92, 12, RED),
    dash('M168 100L246 94', NAVY, 3),
    rect(256, 134, 10, 36, BARK),
  ),
  criticism: stage(
    'rose',
    0,
    rect(120, 40, 80, 70, GOLD, 4),
    rect(128, 48, 64, 54, SKY),
    face(160, 80, 0.5, FURS.ginger, { ...GRIN }),
    line('M130 110L116 170M190 110L204 170', BARK, 6),
    cat(56, 172, 0.92, { ...SAD, look: 2 }),
    cat(262, 172, 1, {
      ...GREY,
      brows: 'angry',
      mouth: 'open',
      hat: glasses(DARK),
      look: -2,
      left: [208, 80],
    }),
    bubble(226, 24, 70, 36, 240, 54),
    cross(212, 24, 0.7),
    cross(240, 24, 0.7),
  ),
  convention: stage(
    'blue',
    0,
    rect(30, 14, 260, 40, RED, 4),
    each(count(5), (i) => star(70 + i * 45, 34, 0.9, PAPER)),
    each(
      count(24),
      (i) =>
        face(
          28 + (i % 8) * 38,
          86 + Math.floor(i / 8) * 34,
          0.42,
          [FURS.navy, FURS.ginger, FURS.white, FURS.grey, FURS.brown][
            (i * 3) % 5
          ],
          HAPPY,
        ) +
        rect(22 + (i % 8) * 38, 100 + Math.floor(i / 8) * 34, 12, 7, PAPER, 1),
    ),
  ),
  negotiate: stage(
    'sand',
    0,
    cat(60, 172, 0.95, { ...SUIT, mouth: 'open', look: 2 }),
    cat(260, 172, 0.95, { ...GINGER, ...SUIT, mouth: 'open', look: -2 }),
    desk(112, 136, 96),
    bubble(106, 34, 60, 44, 80, 66),
    stack(106, 46, 3),
    bubble(214, 34, 60, 56, 240, 70),
    stack(214, 54, 6),
    page(160, 124, 40, 22),
    arrow(136, 90, 184, 90, RED, 5),
    arrow(184, 104, 136, 104, TEAL, 5),
  ),
  publication: stage(
    'sand',
    0,
    each(
      [
        [60, 60, RED],
        [118, 60, TEAL],
      ],
      ([x, y, c]) => rect(x - 24, y - 34, 48, 70, c, 3) + star(x, y, 1, PAPER),
    ),
    rect(150, 26, 60, 72, PAPER, 3),
    rect(156, 32, 48, 12, RED, 2),
    rect(156, 50, 48, 26, SKY, 2),
    text(156, 82, [46, 34], 8),
    line('M20 98H220', BARK, 7),
    cat(262, 172, 0.98, {
      ...HAPPY,
      hat: glasses(DARK),
      look: -2,
      left: [220, 126],
    }),
    rect(188, 104, 38, 50, MAUVE, 3),
    heart(207, 128, 0.8, PAPER),
    closed(90, 170, 60, GOLD),
    closed(90, 158, 60, GOLD),
    closed(90, 146, 60, GOLD),
  ),
  framework: stage(
    'sky',
    0,
    line(
      'M70 160V80L160 26L250 80V160M70 80H250M130 160V80M190 160V80M70 120H250M160 26V80',
      BARK,
      8,
    ),
    cat(40, 176, 0.62, { ...HAPPY, hat: helmet(GOLD), look: 2 }),
    hammer(284, 150, 0.9, 20),
  ),
  exclude: stage(
    'rose',
    0,
    oval(210, 150, 100, 22, SAGE),
    each(
      [
        [150, GINGER],
        [196, WHITE],
        [240, GREY],
        [282, BROWN],
      ],
      ([x, o]) => cat(x, 166, 0.66, { ...o, ...HAPPY, look: 2, shadow: false }),
    ),
    line('M108 60V170', RED, 7),
    cat(54, 172, 0.84, { ...SAD, look: 2 }),
    yarn(226, 60, 12, RED),
    cross(108, 40, 1.2),
  ),
  routine: stage(
    'gold',
    160,
    each(
      [
        [160, 32, 0],
        [250, 92, 1],
        [160, 150, 2],
        [70, 92, 3],
      ],
      ([x, y, i]) =>
        circle(x, y, 26, PAPER) +
        [
          sun(x, y, 9),
          mug(x - 3, y, 0.8, RED),
          house(x, y + 14, 0.45),
          crescent(x, y, 11),
        ][i],
    ),
    curve('M196 40Q232 46 244 60', RED, 5),
    tri(236, 60, 252, 56, 250, 70, RED),
    curve('M242 124Q226 146 196 150', RED, 5),
    tri(200, 142, 200, 158, 186, 150, RED),
    curve('M124 150Q92 146 80 126', RED, 5),
    tri(72, 130, 88, 126, 76, 114, RED),
    curve('M78 60Q92 42 124 36', RED, 5),
    tri(120, 28, 122, 44, 136, 35, RED),
    face(160, 92, 0.8, FURS.navy, HAPPY),
  ),
  fascinate: stage(
    'night',
    0,
    stars(NIGHT),
    cat(90, 172, 1.08, { eyes: 'open', mouth: 'open', look: 2 }),
    butterfly(214, 80, 2.4, GOLD),
    rays(214, 80, 50, PAPER, 14, 3, 9),
    star(136, 64, 0.8, GOLD),
    star(44, 64, 0.8, GOLD),
  ),
}
