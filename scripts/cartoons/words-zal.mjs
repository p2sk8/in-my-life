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
  BROWN,
  GREY,
  stack,
  text,
  question,
  heart,
  star,
  tri,
  at,
  fish,
  tick,
  cross,
  arrow,
  bubble,
  tree,
  cake,
  flower,
  sun,
  mouse,
  crown,
  helmet,
  glasses,
  chefHat,
  POLICE,
  SUIT,
  stage,
  book,
  page,
  hammer,
  bird,
  butterfly,
  bolt,
  bandage,
  DOCTOR,
} from './art.mjs'
import { ring, curve, note, train, straw } from './extra.mjs'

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
export const WORDS_ZAL = {
  organism: stage(
    'green',
    160,
    at(
      160,
      90,
      path(
        'M-70 0Q-60 -44 -10 -40Q40 -56 66 -14Q80 20 44 40Q10 56 -30 40Q-74 34 -70 0Z',
        '#a9cdb0',
      ) +
        circle(6, 0, 16, MAUVE) +
        oval(-36, -8, 9, 5, GOLD) +
        oval(36, 14, 9, 5, GOLD) +
        oval(-20, 22, 9, 5, RED) +
        circle(-34, 12, 4, PAPER) +
        circle(34, -16, 5, PAPER),
    ),
    each(
      [
        [96, 120],
        [130, 142],
        [190, 138],
        [230, 112],
      ],
      ([x, y]) => curve(`M${x} ${y}q4 10 -2 20`, '#7fae8a', 4),
    ),
  ),
  elite: stage(
    'gold',
    0,
    rect(106, 116, 108, 64, RED),
    cat(134, 120, 0.68, {
      ...HAPPY,
      eyes: 'closed',
      hat: crown,
      shadow: false,
    }),
    cat(188, 120, 0.68, {
      ...WHITE,
      ...HAPPY,
      eyes: 'closed',
      hat: crown,
      shadow: false,
    }),
    each(
      [
        [24, GINGER],
        [66, GREY],
        [250, BROWN],
        [294, GINGER],
      ],
      ([x, o]) =>
        cat(x, 178, 0.58, { ...o, eyes: 'open', look: x < 160 ? 2 : -2 }),
    ),
  ),
  ecology: stage(
    'green',
    160,
    circle(160, 88, 62, '#6fa6c4'),
    path(
      'M110 60Q140 30 168 44Q176 70 150 80Q140 104 118 96Q100 84 110 60Z',
      SAGE,
    ),
    path('M176 84Q206 74 216 96Q210 124 186 136Q170 116 176 84Z', SAGE),
    tree(160, 34, 0.5),
    fish(160, 128, 0.7, GOLD),
    bird(66, 50, 0.8),
    butterfly(250, 60, 1, RED),
    mouse(270, 150, 0.8),
    flower(50, 164, 24, RED, 1.2),
  ),
  terminal: stage(
    'sky',
    0,
    line('M20 150H250M20 164H250', SLATE, 5),
    each(count(9), (i) => rect(26 + i * 25, 146, 7, 24, BARK)),
    rect(250, 126, 16, 46, RED, 3),
    rect(266, 134, 14, 30, DARK, 3),
    train(160, 148, 1.5),
    cat(292, 126, 0.6, {
      ...POLICE,
      eyes: 'open',
      look: -2,
      shadow: false,
      left: [270, 74],
    }),
  ),
  assignment: stage(
    'mint',
    0,
    cat(80, 172, 1.02, {
      ...GREY,
      ...SUIT,
      mouth: 'open',
      hat: glasses(DARK),
      look: 2,
      right: [142, 104],
    }),
    page(164, 96, 48, 60, 6),
    cat(248, 172, 0.96, { eyes: 'open', look: -2, left: [190, 110] }),
    arrow(140, 46, 196, 46, RED, 6),
  ),
  correction: stage(
    'sand',
    0,
    page(130, 90, 120, 140),
    text(86, 42, [86, 80, 86, 70, 84], 18, SLATE),
    line('M100 63H150', RED, 5),
    curve('M126 54q6 -10 12 0', RED, 3),
    tick(172, 124, 0.9),
    at(
      196,
      74,
      rect(-4, -40, 8, 44, RED, 2) + path('M-4 4H4L0 14Z', DARK),
      1,
      40,
    ),
    cat(268, 172, 0.95, {
      ...HAPPY,
      hat: glasses(DARK),
      look: -2,
      left: [222, 60],
    }),
  ),
  accumulation: stage(
    'blue',
    0,
    each(
      [
        [50, 1],
        [110, 3],
        [170, 6],
        [240, 11],
      ],
      ([x, n]) => stack(x, 156, n) + (n > 2 ? stack(x + 24, 156, n - 1) : ''),
    ),
    arrow(40, 90, 190, 34, RED, 7),
    cat(292, 178, 0.5, GRIN),
  ),
  occupation: stage(
    'mint',
    0,
    each(
      [
        [46, {}, helmet(GOLD)],
        [122, GINGER, chefHat],
        [198, POLICE, null],
        [274, { ...WHITE, ...DOCTOR }, null],
      ],
      ([x, o, h]) =>
        cat(x, 170, 0.86, { ...o, ...HAPPY, ...(h ? { hat: h } : {}) }),
    ),
    hammer(46, 34, 0.6, 20),
    cake(122, 44, 0.7),
    star(198, 34, 1.1, GOLD),
    bandage(274, 34, 20, 0.9),
  ),
  sensory: stage(
    'rose',
    160,
    face(160, 96, 1.3, FURS.navy, { eyes: 'open' }),
    at(
      50,
      40,
      path('M-22 0Q0 -20 22 0Q0 20 -22 0Z', PAPER) +
        circle(0, 0, 8, TEAL) +
        circle(0, 0, 4, DARK),
    ),
    note(270, 40, RED, 1.2),
    flower(44, 118, 1, MAUVE, 1.6),
    cake(272, 116, 0.8),
    at(160, 164, rect(-12, -8, 24, 16, NAVY, 7)),
    line('M74 50L104 66M248 50L218 66M66 114L96 106M248 110L222 106', GOLD, 4),
  ),
  randomize: stage(
    'lilac',
    0,
    each(
      [
        [60, 60, 1, RED],
        [60, 90, 2, TEAL],
        [60, 120, 3, GOLD],
      ],
      ([x, y, n, c]) =>
        rect(28, y - 12, 64, 24, c, 4) +
        each(count(n), (i) => circle(44 + i * 16, y, 5, PAPER)),
    ),
    curve('M104 60Q150 60 190 120', NAVY, 5),
    curve('M104 90Q150 90 190 60', NAVY, 5),
    curve('M104 120Q150 120 190 90', NAVY, 5),
    each(
      [
        [60, 2, TEAL],
        [90, 3, GOLD],
        [120, 1, RED],
      ],
      ([y, n, c]) =>
        tri(188, y - 9, 188, y + 9, 204, y, NAVY) +
        rect(212, y - 12, 64, 24, c, 4) +
        each(count(n), (i) => circle(228 + i * 16, y, 5, PAPER)),
    ),
    at(
      160,
      160,
      rect(-14, -14, 28, 28, PAPER, 5) +
        circle(-6, -6, 3, DARK) +
        circle(6, 6, 3, DARK) +
        circle(0, 0, 3, DARK),
      1,
      15,
    ),
  ),
  rejection: stage(
    'rose',
    0,
    cat(80, 172, 1, { ...SAD, look: 2, right: [128, 112] }),
    flower(134, 124, 30, RED, 1.2),
    cat(240, 172, 1, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'flat',
      look: 2,
      left: [190, 88],
    }),
    cross(170, 60, 1.6),
  ),
  mobility: stage(
    'sky',
    0,
    wide(144, 36, SLATE),
    rect(70, 78, 10, 62, DARK, 4),
    cat(112, 148, 0.86, { ...GRIN, look: 2, shadow: false, right: [152, 90] }),
    rect(74, 124, 74, 10, RED, 4),
    ring(104, 136, 28, DARK, 6),
    circle(104, 136, 5, DARK),
    line('M144 130L160 156', SLATE, 5),
    circle(158, 158, 8, DARK),
    arrow(184, 110, 296, 110, RED, 8),
    line('M46 100H16M42 118H6', PAPER, 5),
  ),
  fabric: stage(
    'lilac',
    0,
    each(
      [
        [60, RED],
        [110, GOLD],
        [160, TEAL],
      ],
      ([x, c]) => rect(x - 18, 40, 36, 110, c, 6) + oval(x, 40, 18, 7, PAPER),
    ),
    path('M178 60Q230 50 290 80V150Q240 130 178 146Z', TEAL),
    each(
      [
        [210, 80],
        [240, 94],
        [270, 104],
        [210, 112],
        [240, 122],
      ],
      ([x, y]) => circle(x, y, 5, GOLD),
    ),
    at(
      240,
      158,
      ring(-8, 6, 6, SLATE, 3) +
        ring(8, 6, 6, SLATE, 3) +
        line('M-6 2L8 -18M6 2L-8 -18', SLATE, 3),
    ),
  ),
  antiquity: stage(
    'sand',
    0,
    wide(144, 36, '#e3c07f'),
    rect(30, 138, 170, 10, STONE),
    rect(40, 50, 18, 88, PAPER),
    rect(90, 80, 18, 58, PAPER),
    rect(140, 50, 18, 88, PAPER),
    rect(176, 104, 18, 34, PAPER),
    rect(34, 40, 130, 12, PAPER),
    at(
      230,
      130,
      path('M-20 -40H20V-32Q36 0 14 30H-14Q-36 0 -20 -32Z', '#c9765b') +
        line('M-26 -10H26M-22 10H22', DARK, 3),
    ),
    cat(288, 176, 0.7, { eyes: 'open', hat: straw, look: -2 }),
  ),
  overhead: stage(
    'sky',
    0,
    line('M0 10H320', SLATE, 5),
    line('M160 10V34', SLATE, 4),
    path('M116 66Q122 34 160 34Q198 34 204 66Z', RED),
    circle(160, 70, 11, '#f7d24f'),
    cat(160, 176, 0.72, { eyes: 'open' }),
    arrow(240, 140, 240, 60, RED, 7),
    arrow(80, 140, 80, 60, RED, 7),
  ),
  subtract: stage(
    'mint',
    0,
    each(count(5), (i) => fish(50 + i * 54, 70, 0.95, i > 2 ? STONE : TEAL)),
    line('M196 90L228 50M250 90L282 50', RED, 6),
    rect(40, 118, 34, 9, RED, 3),
    cat(250, 176, 0.68, { ...GRIN, look: -2, left: [230, 134] }),
    fish(214, 138, 0.7, TEAL),
  ),
  interviewer: stage(
    'blue',
    0,
    desk(112, 132, 96),
    cat(54, 172, 0.98, {
      ...GREY,
      ...SUIT,
      mouth: 'open',
      hat: glasses(DARK),
      look: 2,
      right: [120, 112],
    }),
    page(134, 112, 30, 40),
    cat(266, 172, 0.92, { ...SUIT, eyes: 'open', look: -2 }),
    bubble(130, 34, 70, 44, 86, 62),
    question(130, 36, RED),
    arrow(40, 14, 48, 40, RED, 5),
  ),
  abdominal: stage(
    'rose',
    160,
    cat(160, 174, 1.2, {
      ...SAD,
      eyes: 'closed',
      left: [142, 146],
      right: [178, 146],
    }),
    ring(160, 144, 22, RED, 5),
    bolt(216, 130, 0.8),
    bolt(100, 130, 0.8),
  ),
  seminar: stage(
    'sand',
    0,
    at(160, 130, oval(0, 8, 110, 30, BARK) + oval(0, 0, 110, 30, WOOD)),
    rect(120, 14, 80, 46, '#4d6b62', 4),
    text(130, 24, [60, 50, 60], 11, PAPER),
    face(160, 84, 0.6, FURS.grey, { mouth: 'open', hat: glasses(DARK) }),
    face(50, 104, 0.55, FURS.navy, { eyes: 'open', look: 2 }),
    face(270, 104, 0.55, FURS.ginger, { eyes: 'open', look: -2 }),
    face(92, 158, 0.55, FURS.white, { ...HAPPY }),
    face(228, 158, 0.55, FURS.brown, { ...HAPPY }),
    book(120, 126, 0.5),
    book(200, 126, 0.5),
    page(160, 134, 24, 16),
  ),
  photographic: stage(
    'grey',
    0,
    rect(40, 70, 100, 70, DARK, 9),
    rect(70, 56, 40, 18, DARK, 4),
    circle(90, 106, 27, SLATE),
    circle(90, 106, 17, SKY),
    circle(128, 82, 5, RED),
    line('M170 30H310', BARK, 3),
    each(
      [
        [194, -5],
        [240, 4],
        [286, -3],
      ],
      ([x, t], i) =>
        at(
          x,
          70,
          rect(-20, -36, 40, 54, PAPER, 2) +
            rect(-15, -31, 30, 34, [SKY, GOLD, MAUVE][i]) +
            [sun(0, -14, 6, PAPER), '', heart(0, -14, 0.7)][i],
          1,
          t,
        ),
    ),
    face(240, 58, 0.26, FURS.navy, HAPPY),
  ),
  bizarre: stage(
    'lilac',
    0,
    at(110, 110, fish(0, 0, 2.8, TEAL)),
    line('M96 140V170M126 140V170', '#caa04a', 7),
    oval(92, 172, 11, 5, RED),
    oval(122, 172, 11, 5, RED),
    at(
      94,
      86,
      path('M-14 0V-28H14V0Z', DARK) +
        rect(-24, -3, 48, 6, DARK, 2) +
        rect(-14, -11, 28, 6, RED),
    ),
    cat(254, 172, 0.98, {
      eyes: 'open',
      mouth: 'open',
      look: -2,
      left: [222, 92],
      right: [286, 92],
    }),
    question(200, 40, RED),
  ),
}
