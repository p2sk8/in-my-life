import {
  NAVY,
  PAPER,
  CORAL,
  RED,
  TEAL,
  GOLD,
  SAGE,
  WOOD,
  BARK,
  STONE,
  SLATE,
  DARK,
  n,
  path,
  line,
  circle,
  rect,
  each,
  head,
  cat,
  WHITE,
  GINGER,
  BROWN,
  GREY,
  coin,
  stack,
  heart,
  star,
  tri,
  at,
  yarn,
  cross,
  arrow,
  box,
  car,
  jar,
  cake,
  sun,
  stage,
  boat,
  lamp,
  closed,
  mug,
  bowl,
  bottle,
  flag,
} from './art.mjs'
import { ring, curve, palm, plane, building } from './extra.mjs'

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
export const WORDS_ZBP = {
  tuition: stage(
    'blue',
    0,
    building(220, 150, 130, 100, PAPER),
    tri(150, 52, 290, 52, 220, 20, RED),
    rect(206, 114, 28, 36, BARK),
    cat(70, 172, 0.94, { ...HAPPY, look: 2, right: [118, 120] }),
    stack(134, 118, 4),
    arrow(150, 90, 196, 124, NAVY, 5),
    closed(40, 176, 40, RED),
  ),
  violation: stage(
    'rose',
    0,
    at(
      230,
      70,
      circle(0, 0, 36, PAPER) +
        ring(0, 0, 36, RED, 9) +
        cake(0, 14, 0.8) +
        line('M-25 -25L25 25', RED, 8),
    ),
    line('M230 110V176', SLATE, 6),
    cat(100, 172, 1, {
      eyes: 'sly',
      mouth: 'smirk',
      look: 2,
      right: [150, 130],
    }),
    cake(162, 128, 0.9),
  ),
  customize: stage(
    'mint',
    0,
    at(150, 110, car(0, 40, 1.5, TEAL)),
    star(130, 120, 0.9, GOLD),
    cat(50, 172, 0.86, { ...HAPPY, look: 2, right: [92, 120] }),
    line('M92 120L108 110', BARK, 5),
    jar(262, 166, 26, 22),
    jar(292, 166, 26, 22),
    rect(252, 150, 20, 14, RED),
    rect(282, 150, 20, 14, GOLD),
  ),
  economize: stage(
    'green',
    0,
    lamp(60, 160, 1.4, STONE),
    cat(150, 172, 0.98, { ...HAPPY, look: -2, left: [100, 110] }),
    at(
      240,
      146,
      path('M-36 0Q-36 -34 0 -34Q36 -34 36 0Q36 20 0 20Q-36 20 -36 0Z', CORAL) +
        circle(34, -6, 11, CORAL) +
        circle(38, -8, 1.8, DARK) +
        circle(20, -14, 2.8, DARK) +
        rect(-24, 14, 9, 16, CORAL) +
        rect(12, 14, 9, 16, CORAL) +
        rect(-10, -36, 20, 4, DARK, 2) +
        tri(4, -30, 20, -30, 16, -44, CORAL),
    ),
    coin(240, 92, 10),
    arrow(240, 58, 240, 78, RED, 5),
  ),
  inclusive: stage(
    'mint',
    0,
    `<ellipse cx="160" cy="116" rx="150" ry="58" fill="none" stroke="${RED}" stroke-width="6"/>`,
    each(
      [
        [50, GREY, 0.62],
        [105, {}, 0.76],
        [160, GINGER, 0.62],
        [215, WHITE, 0.78],
        [270, BROWN, 0.6],
      ],
      ([x, f, s]) => cat(x, 162, s, { ...f, ...HAPPY, shadow: false }),
    ),
    heart(160, 28, 0.9),
  ),
  insufficient: stage(
    'blue',
    0,
    cat(90, 172, 1, { ...SAD, look: 2, right: [142, 124] }),
    coin(148, 118, 9),
    desk(180, 134, 100),
    cake(216, 130, 1),
    stack(264, 134, 5),
    cross(180, 60, 1.4),
  ),
  dissatisfy: stage(
    'grey',
    0,
    cat(90, 172, 1.02, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 2,
    }),
    bowl(220, 150, 80, RED, SAGE),
    circle(210, 112, 4, DARK),
    circle(230, 114, 4, DARK),
    each([0, 1, 2, 3, 4], (i) =>
      star(170 + i * 26, 50, 0.9, i < 1 ? GOLD : STONE),
    ),
    desk(160, 150, 120),
  ),
  handy: stage(
    'gold',
    0,
    at(
      160,
      100,
      path('M-40 -12L-70 -60L-58 -64L-24 -12Z', STONE) +
        path('M40 -12L60 -58L68 -52L50 -8Z', SLATE) +
        path('M0 -14V-58H8V-14Z', STONE) +
        path('M-50 14Q-80 30 -76 50Q-62 40 -40 16Z', SLATE) +
        rect(-50, -13, 100, 30, RED, 13) +
        star(0, 2, 0.9, PAPER),
    ),
    cat(270, 176, 0.7, HAPPY),
  ),
  publicity: stage(
    'rose',
    0,
    rect(40, 20, 150, 90, PAPER, 4),
    rect(48, 28, 134, 74, GOLD, 2),
    cat(114, 100, 0.56, { ...GRIN, shadow: false }),
    star(66, 46, 0.8, RED),
    star(164, 46, 0.8, RED),
    line('M70 110V176M160 110V176', BARK, 7),
    cat(256, 172, 0.98, {
      ...HAPPY,
      look: -2,
      mouth: 'open',
      left: [216, 118],
    }),
    at(
      200,
      116,
      path('M10 -6L-22 -20V20L10 8Z', RED) + rect(8, -7, 12, 16, DARK, 3),
    ),
  ),
  repeatedly: stage(
    'lilac',
    0,
    curve('M210 60A62 62 0 1 0 222 100', RED, 8),
    tri(200, 46, 224, 58, 200, 74, RED),
    yarn(162, 96, 16, TEAL),
    cat(62, 174, 0.7, { ...HAPPY, look: 2, right: [94, 116] }),
    cat(268, 174, 0.7, { ...GREY, ...HAPPY, look: -2, left: [236, 116] }),
  ),
  dependable: stage(
    'mint',
    0,
    path('M0 90H150V180H0Z', SLATE),
    cat(80, 90, 0.72, {
      ...HAPPY,
      eyes: 'open',
      look: 2,
      shadow: false,
      right: [124, 56],
    }),
    line('M124 56Q190 50 210 82', '#caa04a', 6),
    cat(210, 156, 0.72, {
      ...GREY,
      ...HAPPY,
      shadow: false,
      right: [210, 82],
      look: -2,
    }),
    heart(170, 30, 0.8),
  ),
  charitable: stage(
    'rose',
    0,
    cat(90, 172, 1, { ...HAPPY, look: 2, right: [146, 124] }),
    bottle(160, 116, 0.7, SAGE),
    closed(184, 113, 24, TEAL),
    box(174, 156, 60, 44, WOOD),
    heart(174, 136, 0.8, RED),
    cat(260, 176, 0.72, { ...BROWN, ...GRIN, look: -2, left: [226, 134] }),
  ),
  freelance: stage(
    'green',
    0,
    cat(140, 160, 0.98, { ...HAPPY, eyes: 'open', shadow: false }),
    rect(110, 128, 60, 36, DARK, 4),
    circle(140, 146, 4, PAPER),
    rect(100, 162, 80, 6, SLATE, 3),
    palm(260, 170, 1.4),
    sun(50, 40, 16),
    mug(210, 168, 0.8, RED),
  ),
  internationally: stage(
    'sky',
    0,
    circle(160, 94, 58, '#6fa6c4'),
    path(
      'M118 70Q134 46 164 54Q172 72 152 86Q130 92 118 70ZM164 108Q190 94 208 112Q196 144 172 142Q158 126 164 108Z',
      SAGE,
    ),
    plane(250, 50, 0.6),
    boat(60, 130, 0.6),
    flag(100, 30, 20, RED),
    flag(212, 150, 20, GOLD),
    cat(284, 178, 0.5, HAPPY),
  ),
}
