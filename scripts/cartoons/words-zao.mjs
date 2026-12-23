import {
  NAVY,
  PAPER,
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
  GREY,
  coin,
  stack,
  text,
  question,
  heart,
  star,
  at,
  drops,
  fish,
  tick,
  arrow,
  box,
  car,
  sack,
  cake,
  flower,
  trophy,
  rays,
  sun,
  crown,
  glasses,
  topHat,
  POLICE,
  SUIT,
  stage,
  sea,
  dash,
  page,
  suitcase,
  plate,
  bottle,
  flag,
  leaf,
  rock,
} from './art.mjs'
import { curve, pig } from './extra.mjs'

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
export const WORDS_ZAO = {
  nutrition: stage(
    'green',
    160,
    circle(160, 88, 64, PAPER),
    path('M160 88V30A58 58 0 0 1 218 88Z', '#cfe0c6'),
    path('M160 88H218A58 58 0 0 1 160 146Z', '#f6d9d2'),
    path('M160 88V146A58 58 0 0 1 102 88Z', '#f7e6b5'),
    path('M160 88H102A58 58 0 0 1 160 30Z', '#dce9f2'),
    leaf(184, 74, 1, 30, SAGE),
    fish(188, 112, 0.7, RED),
    oval(134, 112, 15, 8, GOLD),
    bottle(136, 80, 0.55, SKY),
    cat(50, 176, 0.72, { ...HAPPY, hat: glasses(DARK) }),
    circle(270, 150, 14, RED),
    leaf(274, 134, 0.6, 40, SAGE),
  ),
  wellness: stage(
    'mint',
    0,
    sun(50, 40, 18),
    rect(90, 156, 140, 10, MAUVE, 5),
    cat(160, 158, 1.02, {
      ...HAPPY,
      eyes: 'closed',
      shadow: false,
      left: [118, 40],
      right: [202, 40],
    }),
    heart(250, 60, 1.2, RED),
    circle(270, 150, 14, RED),
    leaf(274, 134, 0.7, 40, SAGE),
    bottle(50, 166, 0.9, SKY),
  ),
  timeline: stage(
    'sand',
    0,
    line('M20 110H300', NAVY, 6),
    each(
      [
        [50, 0.36],
        [120, 0.52],
        [194, 0.7],
      ],
      ([x, s]) =>
        circle(x, 110, 8, RED) + cat(x, 98, s, { ...HAPPY, shadow: false }),
    ),
    circle(272, 110, 8, RED),
    cat(272, 98, 0.7, { ...GREY, ...HAPPY, shadow: false, hat: glasses(DARK) }),
    arrow(50, 146, 280, 146, RED, 6),
  ),
  videoconference: stage(
    'blue',
    0,
    rect(20, 24, 196, 118, DARK, 8),
    each(
      [
        [0, 0, FURS.ginger, SKY],
        [1, 0, FURS.white, GOLD],
        [0, 1, FURS.grey, MAUVE],
        [1, 1, FURS.brown, SAGE],
      ],
      ([i, j, f, c]) =>
        rect(28 + i * 92, 32 + j * 52, 88, 49, c, 3) +
        face(72 + i * 92, 60 + j * 52, 0.5, f, HAPPY),
    ),
    rect(98, 142, 40, 16, SLATE),
    rect(78, 156, 80, 8, SLATE, 3),
    cat(270, 172, 0.92, { ...HAPPY, look: -2, left: [230, 90] }),
  ),
  allowance: stage(
    'gold',
    0,
    cat(90, 172, 1.08, { ...HAPPY, look: 2, right: [160, 116] }),
    coin(172, 112, 12),
    cat(226, 172, 0.66, { ...GRIN, look: -2, left: [190, 126] }),
    pig(286, 166, 0.6),
    rect(20, 20, 40, 38, PAPER, 4),
    rect(20, 20, 40, 10, RED, 4),
  ),
  debtor: stage(
    'storm',
    0,
    cat(110, 172, 1, { ...SAD, left: [76, 116], right: [144, 116] }),
    each(
      [
        [68, 100],
        [152, 100],
      ],
      ([x, y]) =>
        page(x, y, 26, 34, x < 100 ? -8 : 8) +
        line(`M${x - 8} ${y + 10}H${x + 8}`, RED, 4),
    ),
    cat(252, 172, 1, {
      ...GREY,
      ...SUIT,
      brows: 'angry',
      eyes: 'open',
      look: -2,
      left: [200, 118],
    }),
    coin(252, 40, 13),
    question(210, 60, RED),
  ),
  modest: stage(
    'rose',
    0,
    cat(130, 172, 1, {
      ...HAPPY,
      eyes: 'closed',
      left: [116, 130],
      right: [144, 130],
    }),
    trophy(40, 160, 1),
    each(
      [
        [210, GINGER],
        [254, WHITE],
        [296, GREY],
      ],
      ([x, o]) =>
        cat(x, 174, 0.66, {
          ...o,
          ...GRIN,
          look: -2,
          left: [x - 10, 130],
          right: [x + 10, 130],
        }),
    ),
    star(210, 60, 0.8, GOLD),
    star(254, 46, 0.8, GOLD),
  ),
  ledger: stage(
    'sand',
    0,
    path(
      'M50 40Q105 28 160 44Q215 28 270 40V146Q215 134 160 150Q105 134 50 146Z',
      PAPER,
    ),
    line('M160 44V150M120 38V140M230 38V140', STONE, 3),
    each(
      count(5),
      (i) =>
        rect(62, 56 + i * 16, 46, 6, SLATE, 3) +
        coin(140, 59 + i * 16, 5) +
        rect(172, 56 + i * 16, 46, 6, SLATE, 3) +
        coin(250, 59 + i * 16, 5),
    ),
    at(
      284,
      60,
      path('M0 0Q10 -30 26 -40Q24 -14 4 4Z', TEAL) +
        line('M-6 12L14 -20', DARK, 2),
    ),
  ),
  con: stage(
    'night',
    0,
    cat(80, 172, 1.02, {
      ...SUIT,
      eyes: 'sly',
      mouth: 'smirk',
      hat: topHat,
      look: 2,
      right: [144, 112],
    }),
    rock(162, 116, 0.5),
    rays(162, 108, 18, GOLD, 8, 3, 6),
    cat(246, 172, 1, { ...GINGER, ...HAPPY, look: -2, left: [198, 124] }),
    stack(188, 128, 4),
    arrow(200, 90, 140, 80, RED, 5),
  ),
  weaken: stage(
    'rose',
    0,
    each(
      [
        [60, 1, 40, 'happy'],
        [166, 0.9, 134, 'open'],
      ],
      ([x, s, y, e], i) =>
        cat(x, 172, s, {
          eyes: e,
          brows: i ? 'sad' : undefined,
          mouth: i ? 'flat' : 'smile',
          left: [x - 34, y],
          right: [x + 34, y],
        }) +
        line(`M${x - 46} ${y}H${x + 46}`, DARK, 5) +
        rect(x - 52, y - 14, 10, 28, DARK, 3) +
        rect(x + 42, y - 14, 10, 28, DARK, 3),
    ),
    cat(266, 160, 0.76, { ...SAD, eyes: 'closed' }),
    line('M222 164H310', DARK, 5),
    rect(217, 150, 10, 28, DARK, 3),
    rect(305, 150, 10, 28, DARK, 3),
  ),
  payout: stage(
    'gold',
    0,
    cat(80, 172, 1, { ...GREY, ...SUIT, ...HAPPY, look: 2, right: [130, 104] }),
    sack(166, 150, 1.6),
    each(
      [
        [150, 60],
        [172, 46],
        [194, 62],
        [184, 82],
      ],
      ([x, y]) => coin(x, y, 8),
    ),
    cat(252, 172, 1, { ...GRIN, look: -2, left: [206, 84], right: [298, 84] }),
  ),
  fluctuation: stage(
    'blue',
    0,
    rect(40, 24, 240, 120, PAPER, 6),
    line('M56 134V36M56 134H268', DARK, 4),
    line(
      'M60 90L84 50L106 116L130 64L152 124L178 44L204 108L228 60L258 100',
      RED,
      5,
    ),
    cat(284, 178, 0.6, { eyes: 'open', mouth: 'open', look: -2 }),
  ),
  electoral: stage(
    'mint',
    0,
    box(200, 150, 80, 70, TEAL),
    rect(178, 80, 44, 5, DARK, 2),
    page(200, 66, 28, 28),
    tick(200, 66, 0.7),
    cat(110, 172, 1, { ...HAPPY, look: 2, right: [186, 62] }),
    cat(40, 174, 0.72, { ...GINGER, ...HAPPY, look: 2 }),
    cat(284, 174, 0.72, { ...WHITE, ...HAPPY, look: -2 }),
    star(200, 118, 1, PAPER),
  ),
  ambition: stage(
    'sky',
    0,
    cat(60, 172, 0.95, {
      eyes: 'open',
      mouth: 'smile',
      look: 2,
      right: [104, 100],
    }),
    path('M110 180L220 40L320 180Z', SLATE),
    path('M196 70L220 40L242 72L228 66L218 78L208 66Z', PAPER),
    trophy(220, 34, 0.7),
    rays(220, 22, 24, GOLD, 9, 3, 7),
    dash('M120 166L150 134L146 110L186 86', PAPER, 4),
  ),
  frontier: stage(
    'green',
    0,
    rect(160, 0, 160, 180, '#ecd9a6'),
    line('M160 0V70M160 130V180', BARK, 6),
    each(count(9), (i) =>
      i > 3 && i < 6 ? '' : rect(152, 8 + i * 20, 16, 8, BARK),
    ),
    rect(100, 96, 120, 8, RED, 3),
    rect(94, 80, 10, 60, SLATE),
    cat(60, 172, 0.84, { ...POLICE, eyes: 'open', look: 2 }),
    cat(254, 172, 0.84, { ...GINGER, ...HAPPY, look: -2 }),
    suitcase(296, 172, 0.7),
    flag(30, 70, 50, RED),
    flag(270, 70, 50, TEAL),
  ),
  cheque: stage(
    'mint',
    160,
    rect(50, 44, 220, 96, PAPER, 6),
    rect(50, 44, 220, 16, SAGE, 6),
    text(66, 74, [110, 90], 16),
    rect(206, 72, 50, 20, '#cfe0c6', 3),
    coin(218, 82, 6),
    rect(230, 79, 20, 5, SLATE, 2),
    line('M180 124H254', STONE, 2),
    curve('M186 120q8 -18 14 0t14 0t14 -4t14 4', NAVY, 3),
    at(
      262,
      116,
      rect(-3, -34, 6, 34, GOLD, 2) + path('M-3 0H3L0 9Z', DARK),
      1,
      30,
    ),
  ),
  prosecutor: stage(
    'lilac',
    0,
    cat(100, 172, 1.05, {
      ...SUIT,
      brows: 'angry',
      mouth: 'open',
      eyes: 'open',
      look: 2,
      right: [186, 92],
    }),
    rect(214, 120, 90, 60, BARK),
    cat(260, 124, 0.76, {
      ...GINGER,
      eyes: 'open',
      brows: 'sad',
      look: -2,
      shadow: false,
    }),
    rect(214, 116, 90, 10, WOOD),
    page(50, 130, 30, 38),
    at(
      160,
      36,
      line('M0 -14V14M-22 -8H22', GOLD, 4) +
        path('M-32 4H-12Q-22 16 -32 4ZM12 4H32Q22 16 12 4Z', GOLD),
    ),
  ),
  exporter: stage(
    'sky',
    0,
    sea(130),
    rect(0, 110, 90, 70, STONE),
    box(30, 110, 34, 28),
    box(64, 110, 30, 24),
    path('M120 122H290L270 152H140Z', RED),
    rect(134, 94, 34, 28, GOLD),
    rect(172, 94, 34, 28, TEAL),
    rect(210, 94, 34, 28, MAUVE),
    rect(250, 78, 24, 44, PAPER),
    arrow(236, 60, 306, 60, RED, 9),
  ),
  lag: stage(
    'green',
    0,
    wide(120, 60, '#d98c70'),
    line('M0 136H320M0 160H320', PAPER, 3),
    each(
      [
        [226, GINGER],
        [262, WHITE],
        [298, GREY],
      ],
      ([x, o]) => cat(x, 158, 0.72, { ...o, ...GRIN, look: 2, shadow: false }),
    ),
    cat(60, 166, 0.86, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      shadow: false,
    }),
    dash('M100 84H190', NAVY, 4),
    drops([
      [28, 86],
      [94, 100],
    ]),
  ),
  unfair: stage(
    'rose',
    0,
    cat(80, 172, 1, { ...SAD, look: 2 }),
    plate(80, 150, 34),
    cat(240, 172, 1, { ...GINGER, ...GRIN }),
    each(
      [
        [214, 150],
        [240, 150],
        [266, 150],
        [226, 136],
        [252, 136],
      ],
      ([x, y]) => cake(x, y, 0.5),
    ),
    oval(80, 148, 4, 2, GOLD),
    line('M150 70H170M150 84H170', NAVY, 5),
    line('M172 58L148 96', RED, 5),
  ),
  installment: stage(
    'mint',
    0,
    car(240, 156, 1.3, RED),
    each(
      [0, 1, 2, 3, 4],
      (i) =>
        rect(20 + i * 40, 26, 34, 34, PAPER, 3) +
        rect(20 + i * 40, 26, 34, 9, RED, 3) +
        coin(37 + i * 40, 48, 7) +
        (i < 3 ? tick(37 + i * 40, 74, 0.6) : ''),
    ),
    cat(70, 174, 0.8, { ...HAPPY, look: 2, right: [106, 120] }),
    coin(116, 116, 9),
  ),
  revive: stage(
    'mint',
    0,
    at(
      70,
      160,
      path('M-20 -30H20L14 0H-14Z', '#c9765b') +
        curve('M0 -30Q0 -60 22 -62', '#a88b4c', 5) +
        leaf(22, -56, 0.9, 150, '#b99a5e'),
    ),
    arrow(112, 110, 146, 110, RED, 7),
    at(
      200,
      160,
      path('M-20 -30H20L14 0H-14Z', '#c9765b') +
        line('M0 -30V-76', '#5f8a6c', 5) +
        leaf(-10, -48, 0.9, -50, SAGE) +
        leaf(10, -56, 0.9, 50, SAGE) +
        flower(0, -80, 1, RED, 1.6),
    ),
    cat(276, 174, 0.8, { ...GRIN, look: -2, left: [242, 92] }),
    at(
      230,
      80,
      path('M-14 -8H12V14H-14Z', SKY) + line('M-14 -4L-26 -12', SKY, 5),
    ),
  ),
  treasury: stage(
    'gold',
    0,
    rect(20, 14, 280, 150, STONE, 4),
    rect(30, 24, 260, 140, '#b9beca', 3),
    each(
      [
        [70, 150, 7],
        [96, 150, 10],
        [122, 150, 6],
      ],
      ([x, y, n]) => stack(x, y, n),
    ),
    box(210, 152, 100, 40, BARK),
    path('M160 112Q160 86 210 86Q260 86 260 112Z', BARK),
    each(
      [
        [180, 108],
        [196, 102],
        [212, 108],
        [228, 102],
        [242, 108],
      ],
      ([x, y]) => coin(x, y, 8),
    ),
    path('M138 74L132 44L148 56L160 36L172 56L188 44L182 74Z', GOLD),
    circle(160, 62, 4, RED),
    cat(286, 178, 0.6, { ...HAPPY, hat: crown }),
  ),
}
