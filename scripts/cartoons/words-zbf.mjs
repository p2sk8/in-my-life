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
  each,
  wide,
  FURS,
  head,
  cat,
  WHITE,
  GINGER,
  BROWN,
  GREY,
  cloud,
  heart,
  star,
  tri,
  at,
  yarn,
  arrow,
  thought,
  flower,
  rays,
  sun,
  rain,
  glasses,
  stage,
  dash,
  bowl,
  hill,
  castle,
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

export const WORDS_ZBF = {
  afar: stage(
    'sky',
    0,
    hill(70, 120, 260, 60, SAGE),
    hill(230, 90, 300, 90, '#9fbf97'),
    castle(270, 92, 0.3),
    cat(60, 172, 0.9, { eyes: 'open', look: 2, right: [98, 74] }),
    dash('M100 90L250 84', NAVY, 4),
    sun(150, 34, 12),
  ),
  desolation: stage(
    'sand',
    0,
    path('M0 140Q80 120 160 140T320 134V180H0Z', '#cbb48d'),
    path('M190 140V90L200 98L208 84L216 100V140Z', '#a08c6c'),
    path('M240 138V110L252 116L262 104V138Z', '#a08c6c'),
    line('M70 140V80M70 104L48 84M70 96L92 74M70 88L60 66', '#8a7355', 6),
    cat(130, 168, 0.4, { ...SAD }),
    sun(280, 34, 14),
    curve('M20 160q12 -10 24 0t24 0', '#b89f76', 3),
  ),
  glean: stage(
    'gold',
    0,
    each(count(12), (i) => line(`M${20 + i * 26} 146V134`, '#caa04a', 4)),
    cat(110, 170, 0.98, {
      ...HAPPY,
      eyes: 'open',
      look: 2,
      right: [160, 158],
      hat: straw,
    }),
    each(
      [
        [180, 164],
        [204, 168],
        [236, 162],
        [262, 168],
      ],
      ([x, y]) => at(x, y, wheat(0, 0, 0.6), 1, 80),
    ),
    wheat(30, 152, 0.6, -10),
    wheat(42, 152, 0.6, 12),
    bowl(36, 168, 50, WOOD, GOLD),
    sun(280, 40, 16),
  ),
  heifer: stage(
    'green',
    0,
    wide(144, 36, SAGE),
    at(
      170,
      100,
      rect(-56, -26, 100, 52, PAPER, 22) +
        path(
          'M-34 -26H8Q4 0 -14 -2Q-30 -4 -34 -26ZM-20 26Q-16 8 2 10Q14 12 14 26Z',
          BARK,
        ) +
        line('M-44 20V60M-26 20V60M20 20V60M36 20V60', PAPER, 11) +
        curve('M-56 -10Q-76 0 -70 26', PAPER, 5) +
        path('M34 -44H78L74 0Q56 12 40 0Z', PAPER) +
        rect(40, -12, 34, 18, CORAL, 8) +
        circle(50, -4, 2.5, BARK) +
        circle(64, -4, 2.5, BARK) +
        circle(46, -28, 3.5, DARK) +
        circle(68, -28, 3.5, DARK) +
        oval(28, -38, 9, 5, PAPER) +
        oval(84, -38, 9, 5, PAPER),
    ),
    flower(50, 164, 14),
    flower(270, 166, 14, GOLD),
    sun(40, 36, 14),
  ),
  prostrate: stage(
    'sand',
    0,
    rect(40, 158, 200, 8, RED, 4),
    rect(120, 134, 80, 22, TEAL, 10),
    rect(192, 138, 46, 14, '#caa04a', 6),
    oval(242, 146, 7, 11, NAVY),
    path('M80 156Q76 122 104 120Q134 122 130 156Z', NAVY),
    tri(82, 134, 74, 112, 100, 122, NAVY),
    tri(126, 134, 134, 112, 110, 122, NAVY),
    line('M120 152H52', '#3f7672', 9),
    circle(48, 152, 8, NAVY),
    rays(60, 50, 26, GOLD, 12, 5, 9),
    star(60, 50, 1.5, GOLD),
  ),
  accuser: stage(
    'rose',
    0,
    cat(90, 172, 1.06, {
      ...GINGER,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [166, 104],
    }),
    cat(246, 172, 0.92, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: -2,
      left: [214, 118],
      right: [278, 118],
    }),
    line('M166 104H184', '#d98a50', 6),
  ),
  disobedient: stage(
    'mint',
    0,
    at(
      60,
      60,
      circle(0, 0, 26, PAPER) +
        ring(0, 0, 26, RED, 6) +
        at(0, 0, yarn(0, 0, 12, TEAL)) +
        line('M-18 -18L18 18', RED, 6),
    ),
    line('M60 92V172', SLATE, 5),
    cat(160, 166, 0.98, {
      eyes: 'sly',
      mouth: 'smirk',
      kick: true,
      shadow: false,
      look: 2,
    }),
    yarn(236, 160, 14, TEAL),
    curve('M224 166Q210 176 196 172', TEAL, 3),
    cat(290, 176, 0.56, {
      ...GREY,
      brows: 'angry',
      eyes: 'open',
      mouth: 'open',
      look: -2,
    }),
  ),
  exclaim: stage(
    'gold',
    0,
    cat(90, 172, 1.08, {
      ...GRIN,
      eyes: 'open',
      look: 2,
      left: [44, 90],
      right: [138, 90],
    }),
    path(
      'M180 70L200 30L214 46L236 14L248 42L280 26L276 58L306 70L278 86L288 116L256 104L240 130L222 106L190 116L200 88Z',
      RED,
    ),
    rect(236, 42, 14, 36, PAPER, 6),
    circle(243, 92, 8, PAPER),
  ),
  foretell: stage(
    'lilac',
    0,
    cat(90, 172, 1, {
      ...WHITE,
      eyes: 'closed',
      look: 2,
      left: [60, 124],
      right: [130, 120],
    }),
    circle(150, 128, 26, '#a9cbd8'),
    circle(142, 120, 7, '#ffffffaa'),
    path('M132 150H168L174 160H126Z', GOLD),
    thought(240, 56, 120, 80, 164, 100),
    rain([
      [214, 62],
      [236, 66],
      [260, 62],
    ]),
    cloud(238, 42, SLATE, 0.8),
    arrow(200, 130, 280, 130, RED, 6),
  ),
  genealogy: stage(
    'sand',
    0,
    rect(20, 10, 280, 160, PAPER, 6),
    line(
      'M100 60V80H220V60M160 80V104M70 130V104H250V130M160 104V130',
      SLATE,
      4,
    ),
    at(100, 44, face(0, 0, 0.4, FURS.grey, HAPPY)),
    at(220, 44, face(0, 0, 0.4, FURS.white, HAPPY)),
    at(70, 142, face(0, 0, 0.36, FURS.navy, GRIN)),
    at(160, 142, face(0, 0, 0.36, FURS.white, GRIN)),
    at(250, 142, face(0, 0, 0.36, FURS.grey, GRIN)),
    heart(160, 50, 0.7, RED),
  ),
  haughty: stage(
    'rose',
    0,
    cat(170, 172, 1.1, {
      ...WHITE,
      eyes: 'closed',
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      hat: glasses(GOLD),
      shirt: MAUVE,
      sleeve: '#75658e',
      left: [146, 136],
      right: [196, 136],
    }),
    each(count(7), (i) =>
      circle(148 + i * 7, 126 + Math.sin((i / 6) * Math.PI) * 6, 4, GOLD),
    ),
    cat(60, 176, 0.64, { eyes: 'open', brows: 'sad', look: 2 }),
    star(260, 50, 1, GOLD),
    star(280, 80, 0.7, GOLD),
  ),
  lowly: stage(
    'grey',
    0,
    castle(236, 130, 1.3),
    cat(90, 172, 0.6, { ...BROWN, eyes: 'open', brows: 'sad', look: 2 }),
    line('M128 172L144 108', BARK, 5),
    path('M118 168L134 164L138 178L116 178Z', GOLD),
    each([0, 1, 2, 3], (i) =>
      rect(170 + i * 8, 170 - i * 10, 132 - i * 16, 10, i % 2 ? PAPER : STONE),
    ),
  ),
}
