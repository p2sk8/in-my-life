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
  FURS,
  head,
  cat,
  WHITE,
  GREY,
  heart,
  star,
  clock,
  tri,
  at,
  cross,
  arrow,
  sack,
  jar,
  rays,
  sun,
  glasses,
  SUIT,
  stage,
  moon,
  bed,
  mug,
  bowl,
  bottle,
  bolt,
  germ,
  cap,
  DOCTOR,
} from './art.mjs'
import { ring, curve, note, building } from './extra.mjs'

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
export const WORDS_ZAS = {
  surveillance: stage(
    'storm',
    0,
    rect(20, 20, 12, 60, SLATE),
    at(
      56,
      50,
      rect(-24, -14, 54, 28, PAPER, 5) +
        circle(30, 0, 10, DARK) +
        circle(32, 0, 4, RED),
      1,
      18,
    ),
    path('M88 62L300 90V180H130Z', '#f7e6a34d'),
    cat(210, 172, 0.8, { eyes: 'open', mouth: 'smirk', look: 2 }),
    sack(250, 160, 0.7),
    building(290, 170, 40, 90),
  ),
  acne: stage(
    'rose',
    160,
    face(160, 96, 1.4, FURS.ginger, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'flat',
    }),
    each(
      [
        [120, 76],
        [134, 66],
        [186, 68],
        [200, 80],
        [112, 122],
        [208, 122],
        [148, 134],
        [174, 136],
        [160, 62],
      ],
      ([x, y]) => circle(x, y, 5, RED) + circle(x - 1, y - 1, 1.8, PAPER),
    ),
  ),
  adhesive: stage(
    'gold',
    0,
    at(
      90,
      110,
      path('M-20 40V-20L-8 -34H8L20 -20V40Z', PAPER) +
        rect(-20, -4, 40, 24, RED) +
        tri(-8, -34, 8, -34, 0, -60, GOLD),
      1.1,
    ),
    mug(200, 130, 1.4, TEAL),
    line('M186 104L196 124L188 146', PAPER, 4),
    oval(120, 158, 26, 6, PAPER),
    cat(276, 174, 0.8, { ...HAPPY, look: -2 }),
  ),
  adolescence: stage(
    'lilac',
    0,
    each(
      [
        [50, 0.5, GRIN],
        [160, 0.86, { eyes: 'sly', mouth: 'flat', hat: cap(RED) }],
        [270, 1.05, { ...SUIT, ...HAPPY }],
      ],
      ([x, s, o]) => cat(x, 172, s, o),
    ),
    ring(160, 120, 62, GOLD, 5),
    arrow(80, 150, 100, 150, NAVY, 5),
    arrow(218, 150, 232, 150, NAVY, 5),
    note(210, 60, RED),
  ),
  airway: stage(
    'rose',
    0,
    path(
      'M60 180V150Q40 140 44 116L30 108L46 80Q50 24 110 24Q170 24 170 84Q170 120 150 136V180Z',
      '#f0c3ad',
    ),
    curve('M36 100Q90 90 104 120Q112 140 110 180', '#6fa6c4', 12),
    arrow(10, 96, 34, 100, '#5b83b8', 5),
    circle(80, 72, 6, DARK),
    arrow(230, 100, 122, 130, RED, 7),
    cat(274, 176, 0.76, { eyes: 'open', hat: glasses(DARK), look: -2 }),
  ),
  alveoli: stage(
    'rose',
    160,
    line('M160 10V50M160 50L120 80M160 50L200 80', '#f3cfc6', 14),
    each(
      [
        [90, 90],
        [112, 108],
        [136, 96],
        [90, 124],
        [116, 134],
        [138, 120],
        [184, 96],
        [208, 108],
        [230, 90],
        [182, 120],
        [206, 134],
        [230, 124],
      ],
      ([x, y]) => circle(x, y, 17, CORAL) + circle(x - 5, y - 5, 5, '#f7c6bd'),
    ),
    curve('M66 110Q100 176 154 130M254 110Q220 176 166 130', RED, 3),
  ),
  anatomy: stage(
    'mint',
    0,
    rect(100, 10, 120, 160, PAPER, 4),
    at(
      160,
      90,
      face(0, -44, 0.5, FURS.navy, { eyes: 'open' }) +
        path('M-26 -20H26L20 40H-20Z', STONE) +
        heart(6, -4, 0.7, RED) +
        path('M-14 -12Q-22 0 -12 8L-6 6V-12ZM16 -12Q24 0 18 8L14 6Z', CORAL) +
        curve('M-12 20q6 -6 12 0t12 0M-12 28q6 -6 12 0t12 0', '#e0a08f', 4) +
        rect(-16, 40, 10, 30, STONE, 3) +
        rect(6, 40, 10, 30, STONE, 3),
    ),
    line('M172 86H238M146 88H84M166 116H238', SLATE, 2),
    each(
      [
        [238, 86],
        [84, 88],
        [238, 116],
      ],
      ([x, y]) => circle(x, y, 4, RED),
    ),
    cat(44, 176, 0.72, { ...WHITE, ...DOCTOR, ...HAPPY }),
  ),
  anesthetic: stage(
    'blue',
    0,
    bed(180, 168, 1.6, SAGE),
    face(132, 112, 0.6, FURS.ginger, { eyes: 'closed', mouth: 'smile' }),
    path('M124 118H142L138 130H128Z', SKY),
    curve('M133 130Q120 160 80 130', SLATE, 4),
    cat(50, 172, 0.92, {
      ...WHITE,
      ...DOCTOR,
      ...HAPPY,
      look: 2,
      right: [84, 126],
    }),
    each(
      [
        [160, 70, 0.8],
        [180, 50, 1.1],
        [206, 28, 1.4],
      ],
      ([x, y, s]) => at(x, y, line('M-7 -7H7L-7 7H7', NAVY, 3), s),
    ),
  ),
  antibodies: stage(
    'rose',
    0,
    path('M0 30Q160 0 320 30V150Q160 176 0 150Z', '#e9958a'),
    germ(160, 90, 24),
    each(
      [
        [100, 70, 100],
        [110, 120, 60],
        [220, 66, -110],
        [216, 122, -60],
        [160, 36, 180],
      ],
      ([x, y, t]) =>
        at(x, y, line('M0 16V0L-12 -14M0 0L12 -14', TEAL, 7), 1, t),
    ),
    each(
      [
        [40, 80],
        [280, 100],
        [60, 130],
        [270, 50],
      ],
      ([x, y]) => oval(x, y, 15, 10, RED) + oval(x, y, 7, 4, '#ae4d3e'),
    ),
  ),
  arch: stage(
    'gold',
    0,
    path(
      'M70 16H124V74Q134 104 194 112Q256 118 256 148H212Q196 118 164 116Q132 118 120 148H76Q58 116 70 16Z',
      '#f0c3ad',
    ),
    curve('M122 146Q134 120 164 118Q196 120 210 146', RED, 6),
    rect(40, 148, 240, 6, BARK),
    arrow(166, 178, 166, 128, RED, 6),
  ),
  arthritis: stage(
    'rose',
    0,
    cat(80, 172, 1, {
      ...GREY,
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      right: [120, 118],
    }),
    line('M124 118V172', BARK, 5),
    at(
      230,
      90,
      path('M-14 -70H14L18 -14H-18Z', PAPER) +
        path('M-14 70H14L18 14H-18Z', PAPER) +
        circle(-10, -10, 12, PAPER) +
        circle(10, -10, 12, PAPER) +
        circle(-10, 10, 12, PAPER) +
        circle(10, 10, 12, PAPER),
    ),
    circle(230, 90, 26, '#c8604e77'),
    rays(230, 90, 34, RED, 10, 5, 10),
  ),
  audiologist: stage(
    'blue',
    0,
    cat(80, 172, 0.98, {
      ...WHITE,
      ...DOCTOR,
      ...HAPPY,
      look: 2,
      right: [132, 96],
    }),
    cat(230, 172, 1.02, { eyes: 'open', look: -2 }),
    at(
      230,
      62,
      `<path d="M-38 24V8A38 38 0 0 1 38 8V24" fill="none" stroke="${DARK}" stroke-width="6"/>` +
        rect(-46, 18, 15, 28, RED, 6) +
        rect(31, 18, 15, 28, RED, 6),
    ),
    curve('M144 80q8 -14 0 -28M156 86q12 -20 0 -40', RED, 5),
  ),
  carbohydrate: stage(
    'sand',
    0,
    bowl(70, 140, 80, TEAL, PAPER),
    each(
      [
        [50, 100],
        [70, 94],
        [90, 100],
      ],
      ([x, y]) => circle(x, y, 13, PAPER),
    ),
    oval(170, 126, 48, 20, GOLD),
    line('M146 114L152 124M166 110L172 122M188 114L194 124', '#b98a3a', 4),
    oval(260, 138, 24, 17, '#c99b5c'),
    circle(252, 134, 2, BARK),
    circle(266, 142, 2, BARK),
    rect(24, 148, 270, 9, BARK),
    bolt(160, 50, 1),
  ),
  chemist: stage(
    'mint',
    0,
    rect(20, 20, 170, 8, BARK),
    rect(20, 66, 170, 8, BARK),
    each(
      count(5),
      (i) =>
        jar(38 + i * 34, 66, 22, 34) +
        rect(30 + i * 34, 46, 16, 18, [RED, GOLD, TEAL, MAUVE, SAGE][i], 3),
    ),
    at(140, 126, face(0, -20, 0.66, FURS.white, HAPPY)),
    rect(20, 124, 200, 14, PAPER, 3),
    rect(28, 138, 184, 38, SAGE),
    rect(112, 144, 8, 26, PAPER),
    rect(103, 153, 26, 8, PAPER),
    cat(270, 172, 0.96, { eyes: 'open', look: -2, left: [222, 112] }),
    bottle(206, 124, 0.8, RED),
  ),
  colic: stage(
    'night',
    0,
    rect(90, 90, 140, 66, WOOD, 8),
    each(count(6), (i) => rect(100 + i * 22, 96, 7, 54, BARK)),
    at(
      160,
      76,
      face(0, 0, 0.72, FURS.navy, { eyes: 'cry', brows: 'sad', mouth: 'open' }),
    ),
    curve('M80 166Q160 190 240 166', BARK, 7),
    bolt(226, 60, 0.7),
    bolt(94, 60, 0.7),
    moon(284, 34, 13),
    cat(284, 176, 0.6, { ...GREY, eyes: 'open', brows: 'sad', look: -2 }),
  ),
  deltoid: stage(
    'gold',
    0,
    cat(160, 230, 2, { ...HAPPY, left: [70, 210], right: [250, 210] }),
    oval(122, 172, 13, 17, RED),
    oval(198, 172, 13, 17, RED),
    arrow(40, 130, 104, 166, NAVY, 7),
    arrow(280, 130, 216, 166, NAVY, 7),
  ),
  disinfect: stage(
    'mint',
    0,
    rect(140, 120, 170, 12, PAPER, 3),
    rect(150, 132, 150, 44, SKY),
    cat(76, 172, 0.98, { ...HAPPY, look: 2, right: [128, 96] }),
    at(
      148,
      90,
      rect(-12, -8, 24, 34, SAGE, 5) +
        rect(-6, -18, 14, 10, SLATE, 2) +
        rect(6, -18, 14, 5, SLATE, 2),
    ),
    each(
      [
        [180, 74],
        [194, 84],
        [182, 92],
        [206, 74],
        [210, 94],
      ],
      ([x, y]) => circle(x, y, 3, '#6fa6c4'),
    ),
    germ(240, 100, 11),
    germ(280, 104, 8),
    cross(240, 70, 0.8),
    star(174, 112, 0.6, PAPER),
  ),
  dosage: stage(
    'blue',
    0,
    bottle(70, 156, 2, RED),
    at(
      170,
      110,
      path('M-24 -40H24L18 40H-18Z', '#ffffffcc') +
        path('M-20.500 4H20.500L18 40H-18Z', RED) +
        line('M-24 -24H-12M-22 -10H-10M-21 4H-6M-20 18H-10', DARK, 3),
    ),
    arrow(216, 114, 196, 114, NAVY, 5),
    sun(256, 40, 10),
    clock(256, 84, 14),
    circle(256, 128, 14, NAVY),
    path('M260 119A9 9 0 1 0 265 131A7 7 0 0 1 260 119Z', GOLD),
  ),
}
