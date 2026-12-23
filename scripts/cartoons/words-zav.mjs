import {
  NAVY,
  PAPER,
  CORAL,
  RED,
  TEAL,
  GOLD,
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
  FURS,
  head,
  cat,
  WHITE,
  GINGER,
  GREY,
  cloud,
  heart,
  clock,
  tri,
  at,
  drops,
  arrow,
  bubble,
  tree,
  jar,
  cake,
  flower,
  rays,
  stage,
  bed,
  candle,
  page,
  phone,
  plate,
  bolt,
  DOCTOR,
} from './art.mjs'
import { curve } from './extra.mjs'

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
const barbell = (x, y, w, c = RED) =>
  line(`M${x - w} ${y}H${x + w}`, SLATE, 5) +
  rect(x - w - 6, y - 22, 12, 44, c, 4) +
  rect(x + w - 6, y - 22, 12, 44, c, 4)

export const WORDS_ZAV = {
  respiration: stage(
    'sky',
    0,
    cat(90, 172, 1.05, { eyes: 'closed', mouth: 'open', look: 2 }),
    curve('M210 70Q170 60 130 100', '#5b83b8', 6),
    tri(136, 88, 126, 108, 146, 104, '#5b83b8'),
    curve('M130 122Q180 150 220 136', RED, 6),
    tri(214, 126, 216, 146, 234, 132, RED),
    cloud(260, 60, PAPER, 0.8),
    tree(284, 160, 0.9),
  ),
  resuscitation: stage(
    'blue',
    0,
    path('M130 152Q130 126 170 126H270V152Z', TEAL),
    rect(260, 138, 34, 14, '#caa04a', 6),
    at(
      108,
      136,
      face(0, 0, 0.62, FURS.ginger, { eyes: 'closed', mouth: 'flat' }),
    ),
    cat(180, 122, 0.8, {
      ...DOCTOR,
      ...WHITE,
      eyes: 'open',
      brows: 'angry',
      look: -2,
      shadow: false,
      left: [168, 122],
      right: [180, 122],
    }),
    rect(20, 152, 290, 6, SLATE, 3),
    heart(50, 50, 1.2, RED),
    line('M70 50H86L92 36L100 66L106 50H120', RED, 4),
  ),
  sinus: stage(
    'rose',
    160,
    face(160, 100, 1.4, FURS.white, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'flat',
    }),
    each(
      [
        [142, 78],
        [178, 78],
        [136, 112],
        [184, 112],
      ],
      ([x, y]) => oval(x, y, 11, 8, RED),
    ),
    arrow(40, 60, 126, 76, NAVY, 6),
    arrow(280, 60, 194, 76, NAVY, 6),
  ),
  spasm: stage(
    'gold',
    0,
    path('M30 90Q100 50 170 70L290 84V130L170 140Q100 150 30 130Z', '#f0c3ad'),
    path('M70 100Q110 66 150 84Q172 100 150 122Q110 136 70 100Z', RED),
    curve('M84 100q10 -14 20 0t20 0t20 0', PAPER, 4),
    bolt(110, 34, 0.9),
    bolt(150, 44, 0.7),
    cat(276, 180, 0.5, { eyes: 'cry', brows: 'sad', mouth: 'open' }),
  ),
  stammering: stage(
    'lilac',
    0,
    cat(80, 172, 1.02, { eyes: 'open', brows: 'sad', mouth: 'open', look: 2 }),
    bubble(200, 60, 170, 64, 124, 100),
    each([0, 1, 2], (i) => rect(130 + i * 24, 50, 14, 14, RED, 3)),
    circle(214, 57, 3, SLATE),
    circle(226, 57, 3, SLATE),
    rect(240, 50, 34, 14, RED, 3),
    cat(260, 174, 0.8, { ...GINGER, ...HAPPY, look: -2 }),
  ),
  stressful: stage(
    'storm',
    0,
    desk(90, 134, 140),
    cat(160, 126, 0.92, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      shadow: false,
      left: [128, 54],
      right: [192, 54],
    }),
    each([0, 1, 2, 3, 4], (i) => page(106, 128 - i * 7, 34, 8, i % 2 ? 3 : -3)),
    each(
      [
        [40, 60],
        [280, 60],
      ],
      ([x, y]) => clock(x, y, 20),
    ),
    phone(212, 118, 0.7),
    bolt(60, 110, 0.8),
    bolt(264, 110, 0.8),
    curve('M136 22q8 -12 16 0t16 0t16 0', RED, 4),
  ),
  swab: stage(
    'mint',
    160,
    at(
      160,
      90,
      line('M-60 0H60', STONE, 6) +
        oval(-68, 0, 18, 10, PAPER) +
        oval(68, 0, 18, 10, PAPER),
      1.1,
      -30,
    ),
    cat(270, 176, 0.72, { ...WHITE, ...DOCTOR, ...HAPPY, look: -2 }),
    jar(50, 160, 46, 50),
    each(
      [
        [36, 120],
        [48, 116],
        [60, 120],
      ],
      ([x, y]) =>
        oval(x, y, 6, 8, PAPER) + line(`M${x} ${y + 8}V150`, STONE, 3),
    ),
  ),
  syringe: stage(
    'blue',
    160,
    at(
      150,
      92,
      rect(-50, -16, 90, 32, '#ffffffdd', 4) +
        rect(-50, -16, 50, 32, CORAL, 4) +
        line('M-50 0H-96', SLATE, 3) +
        line('M40 0H82', SLATE, 7) +
        line('M82 -16V16', SLATE, 7) +
        line('M42 -24V24', SLATE, 6) +
        line('M-36 -16V-6M-20 -16V-6M-4 -16V-6M12 -16V-6M26 -16V-6', DARK, 2.5),
      1.1,
      -25,
    ),
    drops([
      [58, 136],
      [50, 152],
    ]),
  ),
  tartar: stage(
    'sky',
    160,
    path('M80 40H240V70Q160 50 80 70Z', '#d9707e'),
    each(
      [110, 160, 210],
      (x) =>
        path(
          `M${x - 22} 62Q${x} 56 ${x + 22} 62V116Q${x} 134 ${x - 22} 116Z`,
          PAPER,
        ) +
        path(
          `M${x - 22} 62Q${x} 56 ${x + 22} 62V76Q${x + 10} 84 ${x} 76Q${x - 12} 86 ${x - 22} 78Z`,
          '#d8b84c',
        ),
    ),
    arrow(280, 110, 236, 82, RED, 7),
    cat(40, 178, 0.6, { eyes: 'open', mouth: 'open' }),
  ),
  tonsillitis: stage(
    'rose',
    160,
    path(
      'M90 40Q160 10 230 40Q250 90 220 140Q160 170 100 140Q70 90 90 40Z',
      '#8d3040',
    ),
    path('M120 140Q160 100 200 140Q160 162 120 140Z', CORAL),
    path('M152 34H168L164 72Q160 80 156 72Z', CORAL),
    circle(118, 86, 18, RED),
    circle(202, 86, 18, RED),
    each(
      [
        [112, 80],
        [122, 92],
        [196, 92],
        [206, 80],
      ],
      ([x, y]) => circle(x, y, 4, '#f3e9b8'),
    ),
    arrow(30, 60, 94, 80, NAVY, 6),
    arrow(290, 60, 226, 80, NAVY, 6),
  ),
  twitch: stage(
    'mint',
    160,
    face(160, 98, 1.35, FURS.ginger, { eyes: 'open', mouth: 'flat' }),
    curve('M206 56q10 6 6 16M218 50q14 10 8 26', RED, 5),
    curve('M208 96q8 6 4 14M220 92q12 10 6 24', RED, 5),
    arrow(280, 90, 236, 98, NAVY, 6),
  ),
  vascular: stage(
    'rose',
    0,
    line(
      'M160 30V80M160 80L100 120M160 80L220 120M100 120L60 170M100 120L120 176M220 120L200 176M220 120L262 170',
      RED,
      12,
    ),
    line('M144 30V74L90 108L40 160M176 30V74L230 108L282 160', '#5b83b8', 7),
    heart(160, 26, 1.6, RED),
  ),
  vertigo: stage(
    'lilac',
    0,
    curve(
      'M160 90Q172 76 184 90T160 116T126 90T166 48T218 92T160 156T84 90T170 14T262 90',
      MAUVE,
      7,
    ),
    at(
      160,
      172,
      cat(0, 0, 0.95, {
        eyes: 'cry',
        brows: 'sad',
        mouth: 'open',
        shadow: false,
        left: [-44, -84],
        right: [44, -84],
      }),
      1,
      14,
    ),
  ),
  willpower: stage(
    'rose',
    0,
    cat(90, 172, 1.02, {
      eyes: 'closed',
      brows: 'angry',
      mouth: 'flat',
      look: -2,
      right: [148, 98],
    }),
    plate(230, 146, 70),
    cake(230, 140, 1.4),
    rays(230, 118, 46, GOLD, 12, 4, 9),
    at(150, 92, rect(-4, -14, 14, 28, NAVY, 6)),
  ),
  lengthen: stage(
    'mint',
    0,
    rect(40, 40, 80, 18, RED, 5),
    rect(40, 100, 80, 18, RED, 5),
    rect(118, 100, 150, 18, RED, 5),
    arrow(136, 82, 262, 82, NAVY, 6),
    cat(210, 178, 0.6, HAPPY),
  ),
  tricep: stage(
    'gold',
    0,
    cat(80, 172, 0.98, { ...GRIN, right: [126, 72] }),
    path(
      'M170 150L186 96Q200 70 250 70L262 40L286 46L276 96Q230 110 216 160Z',
      '#f0c3ad',
    ),
    path('M206 100Q236 84 262 90Q250 112 226 114Q208 114 206 100Z', RED),
    arrow(290, 150, 246, 114, NAVY, 7),
  ),
  tuck: stage(
    'night',
    0,
    bed(150, 168, 2, TEAL),
    face(90, 100, 0.74, FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    cat(268, 172, 0.98, { ...GREY, ...HAPPY, look: -2, left: [210, 118] }),
    crescent(40, 34, 14),
    heart(180, 50, 0.9, RED),
  ),
  width: stage(
    'sky',
    0,
    rect(60, 50, 200, 70, RED, 6),
    rect(74, 62, 172, 46, CORAL, 4),
    arrow(160, 144, 62, 144, NAVY, 7),
    arrow(160, 144, 258, 144, NAVY, 7),
    line('M60 130V158M260 130V158', NAVY, 5),
  ),
  jack: stage(
    'mint',
    0,
    cat(90, 160, 0.9, { ...HAPPY, left: [64, 140], right: [116, 140] }),
    arrow(142, 100, 176, 100, RED, 7),
    cat(240, 146, 0.9, {
      ...GRIN,
      shadow: false,
      left: [196, 44],
      right: [284, 44],
    }),
    line('M226 138L200 166M254 138L280 166', '#caa04a', 11),
    oval(196, 170, 10, 5, NAVY),
    oval(284, 170, 10, 5, NAVY),
  ),
  namaste: stage(
    'sand',
    160,
    cat(160, 172, 1.1, {
      ...HAPPY,
      eyes: 'closed',
      left: [152, 146],
      right: [168, 146],
    }),
    path('M151 150Q153 130 160 122Q167 130 169 150Z', NAVY),
    line('M160 126V148', '#4b6bb0', 2),
    candle(60, 164, 24),
    candle(260, 164, 24),
    flower(90, 168, 1, CORAL, 1),
    flower(230, 168, 1, CORAL, 1),
  ),
  deadlift: stage(
    'grey',
    0,
    cat(160, 160, 1.02, {
      eyes: 'closed',
      brows: 'angry',
      mouth: 'flat',
      shadow: false,
      left: [112, 136],
      right: [208, 136],
    }),
    barbell(160, 138, 92),
    arrow(284, 120, 284, 70, RED, 7),
    rect(40, 166, 240, 6, SLATE),
  ),
  cobra: stage(
    'green',
    0,
    rect(40, 150, 240, 10, MAUVE, 5),
    path('M280 148H150Q120 146 116 104L146 100Q150 122 180 124L280 136Z', TEAL),
    rect(262, 134, 34, 12, '#caa04a', 6),
    at(130, 84, face(0, -8, 0.78, FURS.navy, { ...HAPPY, eyes: 'closed' })),
    line('M122 116L108 150', '#3f7672', 10),
    arrow(72, 120, 72, 60, RED, 6),
  ),
}
