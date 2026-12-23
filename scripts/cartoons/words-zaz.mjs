import {
  NAVY,
  PAPER,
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
  each,
  head,
  cat,
  WHITE,
  GINGER,
  GREY,
  coin,
  stack,
  cloud,
  heart,
  star,
  tri,
  at,
  drops,
  cross,
  arrow,
  bubble,
  rays,
  sun,
  rain,
  crown,
  helmet,
  glasses,
  stage,
  page,
  key,
  mug,
  bowl,
  flag,
  hill,
  castle,
  cap,
} from './art.mjs'
import { curve, sheep, horse } from './extra.mjs'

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
const wheat = (x, y, s = 1, t = 0) =>
  at(
    x,
    y,
    line('M0 0V-50', '#b98a3a', 3) +
      each(
        [0, 1, 2, 3],
        (i) =>
          oval(-5, -30 - i * 7, 4, 6, GOLD) + oval(5, -30 - i * 7, 4, 6, GOLD),
      ) +
      oval(0, -58, 4, 7, GOLD),
    s,
    t,
  )
const tent = (x, y, s, c = RED) =>
  at(x, y, tri(-40, 0, 40, 0, 0, -56, c) + tri(-12, 0, 12, 0, 0, -36, DARK), s)

export const WORDS_ZAZ = {
  thresh: stage(
    'gold',
    0,
    cat(80, 172, 1, {
      eyes: 'closed',
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [126, 80],
    }),
    line('M126 80L176 40', BARK, 6),
    line('M176 40L216 128', '#caa04a', 8),
    each([190, 214, 238, 262], (x) => at(x, 156, wheat(0, 0, 0.9), 1, 80)),
    each(
      [
        [200, 104],
        [240, 100],
        [262, 118],
        [180, 112],
        [224, 84],
        [280, 96],
      ],
      ([x, y]) => oval(x, y, 4, 6, GOLD),
    ),
  ),
  stronghold: stage(
    'storm',
    0,
    path('M20 180L70 110H250L300 180Z', SLATE),
    castle(160, 112, 1.25),
    flag(160, 26, 18, RED),
    arrow(20, 60, 76, 76, RED, 5),
    arrow(300, 60, 244, 76, RED, 5),
    cross(58, 50, 0.8),
    cross(262, 50, 0.8),
  ),
  parable: stage(
    'sand',
    0,
    cat(70, 172, 1, {
      ...GREY,
      ...HAPPY,
      mouth: 'open',
      eyes: 'open',
      look: 2,
    }),
    bubble(210, 56, 180, 84, 118, 100),
    rect(128, 22, 164, 68, SAGE, 10),
    sheep(170, 70, 0.6),
    sheep(206, 70, 0.6),
    sheep(258, 74, 0.5),
    arrow(248, 40, 222, 48, RED, 4),
    cat(180, 174, 0.5, { eyes: 'open', look: -2 }),
    cat(226, 174, 0.5, { ...GINGER, eyes: 'open', look: -2 }),
    cat(272, 174, 0.5, { ...WHITE, eyes: 'open', look: -2 }),
  ),
  pastureland: stage(
    'sky',
    0,
    hill(80, 90, 300, 100, '#9fbf97'),
    hill(250, 100, 280, 90, SAGE),
    sheep(80, 140, 0.9),
    sheep(150, 156, 0.8),
    at(240, 150, horse(0, 0, 0.9)),
    sun(270, 36, 16),
    cloud(70, 40, PAPER, 0.8),
    line(
      'M0 172H320M20 160V180M80 160V180M140 160V180M200 160V180M260 160V180M310 160V180',
      BARK,
      4,
    ),
  ),
  mock: stage(
    'rose',
    0,
    cat(70, 172, 0.94, { ...GINGER, ...GRIN, look: 2, right: [118, 108] }),
    cat(256, 172, 0.94, { ...GREY, ...GRIN, look: -2, left: [208, 108] }),
    cat(164, 174, 0.68, { eyes: 'cry', brows: 'sad', mouth: 'flat' }),
    line('M104 44L112 34M116 54L128 48M214 44L206 34M202 54L190 48', RED, 5),
    path('M144 122L164 86L184 122Q164 130 144 122Z', GOLD),
  ),
  overlay: stage(
    'sand',
    0,
    path('M60 120H220V160H60Z', BARK),
    path('M60 120L90 96H250L220 120Z', WOOD),
    path('M220 120L250 96V136L220 160Z', '#7a532f'),
    path('M60 88L90 64H250L220 88Z', GOLD),
    path('M60 88H220V94H60Z', '#b98a3a'),
    arrow(156, 30, 156, 58, RED, 7),
    star(120, 76, 0.7, PAPER),
    star(200, 74, 0.6, PAPER),
    cat(288, 178, 0.56, HAPPY),
  ),
  riches: stage(
    'gold',
    0,
    stack(60, 164, 12),
    stack(92, 164, 8),
    path('M120 164V118H220V164Z', BARK),
    path('M120 118Q120 82 170 82Q220 82 220 118Z', WOOD),
    each(
      [
        [134, 112],
        [152, 106],
        [170, 110],
        [188, 104],
        [206, 112],
      ],
      ([x, y]) => coin(x, y, 11),
    ),
    at(170, 92, path('M-12 -6H12L18 2L0 20L-18 2Z', '#7fc4d6')),
    rect(162, 118, 16, 20, GOLD, 2),
    cat(274, 172, 0.86, { ...GRIN, hat: crown, look: -2 }),
  ),
  anguish: stage(
    'storm',
    0,
    cat(160, 178, 1.12, {
      eyes: 'cry',
      brows: 'sad',
      mouth: 'open',
      left: [120, 88],
      right: [200, 88],
    }),
    curve('M130 20q8 -14 16 0t16 0t16 0t16 0', RED, 5),
    cloud(60, 50, SLATE, 1),
    cloud(262, 50, SLATE, 1),
    rain([
      [46, 80],
      [70, 92],
      [250, 80],
      [274, 92],
    ]),
    drops([
      [96, 130],
      [224, 130],
    ]),
  ),
  portico: stage(
    'sky',
    0,
    tri(50, 66, 270, 66, 160, 20, PAPER),
    rect(56, 66, 208, 12, STONE),
    each([74, 118, 188, 232], (x) => rect(x, 78, 16, 76, PAPER, 2)),
    rect(138, 92, 44, 62, BARK, 3),
    rect(46, 154, 228, 8, STONE),
    rect(36, 162, 248, 9, PAPER),
    cat(284, 178, 0.5, HAPPY),
  ),
  aroma: stage(
    'rose',
    0,
    cat(80, 172, 1.05, { ...HAPPY, eyes: 'closed', look: 2 }),
    mug(230, 150, 1.6, BARK),
    curve(
      'M206 100q12 -14 0 -28t0 -28M230 96q12 -14 0 -28t0 -28M254 100q12 -14 0 -28t0 -28',
      '#b98a3a',
      5,
    ),
    curve('M190 90Q160 70 132 108', '#b98a3a', 4),
    heart(130, 50, 0.7),
  ),
  pity: stage(
    'blue',
    0,
    cat(90, 172, 1.04, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'smile',
      look: 2,
      right: [160, 142],
    }),
    cat(230, 176, 0.74, { ...GREY, ...SAD, look: -2 }),
    bowl(176, 156, 44, RED, GOLD),
    rain([
      [220, 40],
      [250, 50],
      [280, 36],
      [240, 80],
    ]),
    heart(150, 50, 0.9),
    cloud(250, 26, SLATE, 0.9),
  ),
  worthless: stage(
    'grey',
    0,
    at(
      120,
      110,
      `<g transform="rotate(-6)">${rect(-60, -30, 120, 60, SAGE, 5)}${circle(0, 0, 18, '#c4d8bf')}${line('M-60 -30L60 30M60 -30L-60 30', RED, 7)}</g>`,
    ),
    rect(230, 118, 54, 54, SLATE, 4),
    rect(224, 108, 66, 12, DARK, 4),
    arrow(196, 90, 240, 96, NAVY, 6),
    page(256, 96, 26, 26, 20),
    cat(40, 176, 0.5, SAD),
  ),
  rebellion: stage(
    'rose',
    0,
    each(
      [
        [50, GINGER],
        [100, {}],
        [150, GREY],
      ],
      ([x, f]) =>
        cat(x, 174, 0.8, {
          ...f,
          eyes: 'open',
          brows: 'angry',
          mouth: 'open',
          look: 2,
          right: [x + 26, 82],
        }),
    ),
    flag(176, 84, 44, RED),
    line('M76 82V50M126 82V46', BARK, 5),
    rect(216, 130, 90, 44, STONE),
    cat(262, 130, 0.74, {
      ...WHITE,
      hat: crown,
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: -2,
      shadow: false,
    }),
  ),
  rebellious: stage(
    'lilac',
    0,
    cat(100, 172, 1.04, {
      eyes: 'closed',
      brows: 'angry',
      mouth: 'flat',
      look: -2,
      left: [124, 134],
      right: [76, 134],
      hat: cap(RED),
    }),
    cat(250, 172, 0.98, {
      ...GREY,
      brows: 'angry',
      eyes: 'open',
      mouth: 'open',
      look: -2,
      left: [196, 100],
    }),
    at(180, 40, page(0, 0, 44, 40) + cross(0, 0, 1.4)),
  ),
  glorify: stage(
    'gold',
    0,
    cloud(160, 60, PAPER, 1.5),
    rays(160, 50, 62, GOLD, 16, 5, 12),
    star(160, 54, 1.8, GOLD),
    each(
      [
        [60, GINGER],
        [126, {}],
        [192, WHITE],
        [258, GREY],
      ],
      ([x, f]) =>
        cat(x, 176, 0.68, {
          ...f,
          ...HAPPY,
          eyes: 'closed',
          left: [x - 30, 106],
          right: [x + 30, 106],
        }),
    ),
  ),
  allot: stage(
    'mint',
    0,
    cat(60, 172, 0.9, { ...HAPPY, look: 2, right: [104, 118] }),
    each(
      [140, 200, 260],
      (x, i) =>
        cat(x + 10, 80, 0.5, {
          ...[GINGER, GREY, WHITE][i],
          ...HAPPY,
          shadow: false,
        }) +
        rect(x - 16, 130, 52, 34, GOLD, 4) +
        line(`M${x + 10} 88V122`, RED, 4) +
        rect(x - 6, 140, 32, 4, '#b98a3a') +
        rect(x - 6, 150, 32, 4, '#b98a3a'),
    ),
  ),
  annals: stage(
    'sand',
    0,
    each(
      [0, 1, 2, 3, 4],
      (i) =>
        rect(
          110 + i * 34,
          60 + (i % 2) * 6,
          30,
          98 - (i % 2) * 6,
          [RED, TEAL, GOLD, MAUVE, SAGE][i],
          3,
        ) +
        rect(116 + i * 34, 80, 18, 5, PAPER) +
        circle(125 + i * 34, 136, 6, PAPER),
    ),
    rect(96, 158, 200, 9, BARK),
    arrow(116, 36, 284, 36, RED, 6),
    cat(50, 176, 0.76, { ...GREY, eyes: 'open', hat: glasses(DARK), look: 2 }),
  ),
  gatekeeper: stage(
    'storm',
    0,
    castle(200, 164, 1.6),
    line('M176 112V164M192 104V164M208 104V164M224 112V164', DARK, 5),
    cat(90, 172, 0.98, {
      eyes: 'open',
      mouth: 'flat',
      hat: helmet(SLATE),
      shirt: RED,
      sleeve: '#ae4d3e',
      right: [132, 116],
    }),
    line('M132 50V172', BARK, 6),
    tri(124, 54, 140, 54, 132, 30, STONE),
    key(36, 60, 1),
  ),
}
