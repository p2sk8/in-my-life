import {
  NAVY,
  CREAM,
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
  cloud,
  heart,
  star,
  clock,
  tri,
  at,
  drops,
  fish,
  yarn,
  arrow,
  table,
  box,
  car,
  sack,
  flower,
  fire,
  rays,
  sun,
  mouse,
  crown,
  helmet,
  glasses,
  stage,
  dash,
  moon,
  stars,
  pane,
  candle,
  page,
  phone,
  lock,
  bird,
  dog,
  mug,
  flag,
  bricks,
  leaf,
  balloon,
  mic,
  medal,
  bill,
  bolt,
  germ,
  thermometer,
  cap,
  DOCTOR,
} from './art.mjs'
import { dotted, ring, curve, note, pine, guitar, building } from './extra.mjs'

export const WORDS_Y = {
  animal: stage(
    'green',
    0,
    sun(160, 28, 13),
    at(
      60,
      168,
      line('M-26 -24V4M-10 -22V4M14 -22V4M28 -26V4', SLATE, 11) +
        oval(0, -38, 42, 24, SLATE) +
        circle(40, -48, 19, SLATE) +
        path('M52 -44Q72 -30 66 -2H58Q60 -26 46 -36Z', SLATE) +
        oval(30, -50, 12, 14, '#98a0b3') +
        circle(46, -52, 2.6, DARK),
    ),
    at(
      170,
      168,
      path('M-22 0V-30H-12L0 -92L16 -90L14 -30H26V0H18V-14H-14V0Z', '#f0bf5a') +
        path('M-4 -90Q-2 -108 14 -108L32 -98Q32 -90 18 -88Z', '#f0bf5a') +
        circle(14, -100, 2, DARK) +
        each(
          [
            [4, -70],
            [8, -50],
            [2, -34],
            [14, -24],
            [-10, -22],
          ],
          ([x, y]) => circle(x, y, 4, '#c9803f'),
        ),
    ),
    at(
      250,
      168,
      circle(0, -30, 32, '#c98a4b') +
        circle(0, -30, 21, '#f0bf5a') +
        circle(-7, -33, 2.4, DARK) +
        circle(7, -33, 2.4, DARK) +
        tri(-5, -26, 5, -26, 0, -20, DARK) +
        curve('M-7 -16Q0 -12 7 -16', DARK, 2.4),
    ),
    mouse(114, 172, 0.7),
    bird(230, 60, 0.8, RED, GOLD),
  ),
  arm: stage(
    'mint',
    160,
    cat(130, 168, 1.06, { mouth: 'smile', look: 2 }),
    line('M150 112Q200 130 220 60', TEAL, 24),
    circle(221, 48, 17, NAVY),
    arrow(284, 110, 228, 100, RED, 8),
    oval(190, 104, 14, 9, '#5fa8a3'),
  ),
  army: stage(
    'green',
    0,
    flag(280, 160, 130, RED),
    each(
      [
        [60, 150, 0.6],
        [120, 150, 0.6],
        [180, 150, 0.6],
        [240, 150, 0.6],
        [30, 174, 0.7],
        [90, 174, 0.7],
        [150, 174, 0.7],
        [210, 174, 0.7],
      ],
      ([x, y, s], i) =>
        cat(x, y, s, {
          ...[{}, GREY, GINGER, WHITE][i % 4],
          mouth: 'flat',
          shirt: '#6f7a4c',
          sleeve: '#59633c',
          trousers: '#59633c',
          hat:
            path('M6 34Q4 -8 50 -8Q96 -8 94 34Z', '#6f7a4c') +
            rect(4, 28, 92, 7, '#59633c', 3),
        }),
    ),
  ),
  artist: stage(
    'rose',
    160,
    cat(110, 168, 1.06, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      right: [178, 70],
      left: [64, 124],
      hat: path('M8 24Q8 -12 54 -14Q100 -8 90 20Q50 10 8 24Z', RED),
      front:
        path('M34 88H66L70 114H30Z', PAPER) +
        circle(44, 98, 3, RED) +
        circle(56, 106, 3, TEAL),
    }),
    at(
      58,
      124,
      oval(0, 0, 26, 16, WOOD) +
        circle(-12, -5, 4, RED) +
        circle(-2, -9, 4, GOLD) +
        circle(10, -6, 4, TEAL),
    ),
    rect(196, 24, 100, 104, PAPER, 2),
    move('translate(208 42) scale(.76)', head(FURS.white, { mouth: 'smile' })),
    line('M214 128L200 172M280 128L292 172', WOOD, 6),
    line('M174 76L198 62', BARK, 4),
  ),
  athlete: stage(
    'gold',
    160,
    wide(150, 60, '#c9805f'),
    line('M-60 166H400', PAPER, 3),
    at(
      150,
      128,
      cat(0, 0, 1, {
        brows: 'angry',
        mouth: 'open',
        look: 2,
        kick: true,
        left: [-52, -76],
        right: [52, -76],
        shirt: RED,
        sleeve: NAVY,
        hat: rect(12, 24, 76, 9, PAPER, 3),
        shadow: false,
      }),
      1,
      8,
    ),
    at(
      230,
      164,
      rect(-34, -44, 6, 46, PAPER) +
        rect(28, -44, 6, 46, PAPER) +
        rect(-40, -48, 80, 12, RED, 2) +
        rect(-20, -48, 14, 12, PAPER) +
        rect(10, -48, 14, 12, PAPER),
    ),
    medal(280, 50, 1.3),
  ),
  bag: stage(
    'rose',
    200,
    at(
      214,
      164,
      path('M-52 -84H52L62 0H-62Z', RED) +
        curve('M-24 -80Q-24 -124 0 -124Q24 -124 24 -80', '#ae4d3e', 7) +
        rect(-54, -66, 108, 7, '#ae4d3e') +
        rect(-9, -72, 18, 18, GOLD, 4),
    ),
    cat(76, 168, 0.98, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [160, 110],
    }),
  ),
  ball: stage(
    'green',
    200,
    circle(210, 100, 56, RED),
    path('M157 82A56 56 0 0 1 263 82Q210 106 157 82Z', PAPER),
    path('M160 126Q210 104 260 126A56 56 0 0 1 160 126Z', GOLD),
    circle(190, 66, 8, '#ffffffaa'),
    cat(72, 168, 0.98, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [36, 106],
      right: [146, 112],
    }),
    dash('M150 160q-8 6 -14 4M270 160q8 6 14 4', BARK),
  ),
  band: stage(
    'night',
    0,
    rect(30, 130, 260, 60, '#5a3f66', 3),
    path('M60 0L20 130H110ZM260 0L210 130H300Z', '#f5e6a833'),
    cat(80, 140, 0.8, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'grin',
      left: [56, 100],
      right: [116, 100],
      shadow: false,
    }),
    guitar(76, 116, 0.7, 60),
    cat(160, 140, 0.84, {
      eyes: 'closed',
      mouth: 'open',
      right: [184, 104],
      shadow: false,
    }),
    mic(184, 100, 0.7, -20),
    cat(246, 124, 0.76, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      left: [214, 74],
      right: [280, 74],
      shadow: false,
    }),
    at(
      246,
      134,
      circle(0, -8, 22, RED) +
        circle(0, -8, 17, PAPER) +
        star(0, -8, 1, RED) +
        oval(-32, -26, 14, 4, GOLD) +
        oval(32, -26, 14, 4, GOLD) +
        line('M-32 -26V8M32 -26V8', STONE, 3),
    ),
    note(120, 40, '#f5cf6b', 1.2),
    note(200, 34, CORAL, 1.2),
  ),
  bank: stage(
    'gold',
    0,
    path('M60 66L170 14L280 66V76H60Z', SLATE),
    rect(72, 76, 196, 12, STONE),
    each(
      [84, 130, 184, 230],
      (x) =>
        rect(x, 88, 24, 62, PAPER, 2) +
        rect(x - 4, 86, 32, 7, STONE) +
        rect(x - 4, 146, 32, 7, STONE),
    ),
    rect(60, 152, 220, 14, SLATE),
    coin(170, 48, 14),
    rect(156, 104, 26, 48, BARK),
    cat(40, 174, 0.7, { mouth: 'smile', look: 2 }),
    sack(296, 172, 0.9),
  ),
  bath: stage(
    'mint',
    0,
    cat(180, 130, 0.94, {
      eyes: 'closed',
      mouth: 'smile',
      left: [138, 92],
      right: [222, 92],
      shadow: false,
      shirt: NAVY,
      sleeve: NAVY,
      trousers: NAVY,
    }),
    path('M80 98H280Q278 156 240 160H120Q82 156 80 98Z', PAPER),
    rect(72, 92, 216, 11, '#dfe6ea', 5),
    line('M116 160L108 174M244 160L252 174', GOLD, 8),
    each(
      [
        [110, 90, 13],
        [130, 84, 15],
        [150, 92, 12],
        [220, 90, 13],
        [240, 84, 15],
        [260, 92, 11],
        [180, 30, 9],
        [194, 34, 7],
        [60, 50, 8],
        [74, 34, 5],
        [290, 50, 7],
      ],
      ([x, y, r]) => circle(x, y, r, '#ffffffdd'),
    ),
    at(
      236,
      80,
      path(
        'M-20 -10Q-8 -4 0 -14Q18 -16 22 -6Q18 4 0 4Q-14 4 -20 -10Z',
        '#f0bf5a',
      ) +
        circle(6, -22, 9, '#f0bf5a') +
        path('M14 -23L24 -20L14 -18Z', '#f0953f') +
        circle(9, -24, 1.8, DARK),
    ),
    curve('M286 90V60Q286 48 270 50', STONE, 6),
  ),
  beautiful: stage(
    'rose',
    160,
    cat(150, 168, 1.1, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      shirt: MAUVE,
      sleeve: '#7d6a94',
      left: [104, 122],
      right: [196, 122],
      hat:
        flower(22, 14, 0, RED, 1.4) +
        flower(38, 6, 0, CORAL, 1.1) +
        line('M22 48L14 42M20 54L10 52M78 48L86 42M80 54L90 52', DARK, 3),
    }),
    each(
      [
        [60, 50],
        [250, 40],
        [280, 100],
        [40, 110],
        [230, 80],
      ],
      ([x, y], i) => star(x, y, 0.6 + (i % 2) * 0.4, GOLD),
    ),
    flower(262, 174, 40, CORAL, 2),
    flower(50, 174, 34, RED, 1.8),
  ),
  beer: stage(
    'gold',
    200,
    at(
      208,
      164,
      path('M-36 -88H36V-6Q36 0 28 0H-28Q-36 0 -36 -6Z', '#e8a93a') +
        curve('M36 -72H52Q62 -70 62 -58V-34Q62 -22 50 -22H36', '#dfe6ea', 9) +
        line('M-20 -68V-14M0 -68V-14M20 -68V-14', '#f5cf6b', 6) +
        circle(-28, -90, 13, PAPER) +
        circle(-10, -98, 15, PAPER) +
        circle(12, -98, 15, PAPER) +
        circle(28, -90, 13, PAPER) +
        rect(-38, -90, 76, 14, PAPER, 6),
    ),
    cat(72, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [150, 100],
    }),
  ),
  belt: stage(
    'sand',
    200,
    path('M120 84Q210 60 306 84V112Q210 88 120 112Z', BARK),
    rect(178, 62, 54, 44, GOLD, 7),
    rect(188, 72, 34, 24, BARK, 3),
    line('M186 84H214', GOLD, 5),
    each([250, 266, 282], (x) => circle(x, 90 + (x - 250) * 0.14, 3, DARK)),
    cat(68, 168, 0.98, {
      mouth: 'smile',
      look: 2,
      right: [124, 100],
      front: rect(28, 98, 44, 8, BARK) + rect(44, 96, 12, 12, GOLD, 2),
    }),
  ),
  bite: stage(
    'mint',
    160,
    cat(110, 168, 1.08, {
      eyes: 'closed',
      mouth: 'open',
      look: 2,
      right: [170, 112],
      left: [80, 126],
    }),
    at(
      190,
      96,
      circle(0, 0, 34, RED) +
        circle(-32, -8, 12, '#d3e4df') +
        circle(-34, 10, 12, '#d3e4df') +
        path(
          'M-24 -16Q-14 -6 -22 2Q-14 12 -26 18L-18 22Q-6 4 -16 -20Z',
          CREAM,
        ) +
        leaf(6, -34, 0.8, 40) +
        line('M0 -30V-42', BARK, 4),
    ),
    dash('M152 60l-6 -10M166 52l-2 -12', RED),
  ),
  blind: stage(
    'sand',
    160,
    cat(130, 168, 1.06, {
      mouth: 'smile',
      right: [184, 116],
      left: [92, 124],
      hat:
        path(
          'M10 48H46V60Q42 72 28 72Q14 72 10 60ZM54 48H90V60Q86 72 72 72Q58 72 54 60Z',
          DARK,
        ) + line('M44 52H56', DARK, 5),
    }),
    line('M184 112L226 172', PAPER, 6),
    line('M216 158L226 172', RED, 6),
    dog(268, 172, 0.9),
  ),
  blood: stage(
    'rose',
    200,
    at(
      200,
      84,
      path('M0 -70Q46 -8 42 20Q36 56 0 56Q-36 56 -42 20Q-46 -8 0 -70Z', RED) +
        curve('M-22 20Q-20 38 -4 40', '#e07a6a', 7),
    ),
    cat(70, 168, 0.96, {
      ...DOCTOR,
      mouth: 'smile',
      look: 2,
      right: [142, 116],
    }),
    at(
      280,
      110,
      rect(-18, -34, 36, 56, '#ffffffbb', 6) +
        rect(-18, -10, 36, 32, RED, 5) +
        line('M0 22V60', RED, 3) +
        rect(-6, -42, 12, 9, SLATE, 2),
    ),
  ),
  blow: stage(
    'sky',
    160,
    cat(90, 168, 1.06, { eyes: 'closed', mouth: 'open', look: 2 }),
    curve('M136 96Q160 90 180 96M136 106Q156 106 176 110', PAPER, 5),
    at(
      236,
      172,
      line('M0 0Q-6 -40 0 -70', SAGE, 5) +
        rays(0, -76, 6, PAPER, 16, 3, 16) +
        circle(0, -76, 5, BARK),
    ),
    each(
      [
        [270, 60],
        [290, 84],
        [280, 40],
        [300, 62],
        [262, 34],
      ],
      ([x, y]) => line(`M${x} ${y}l-8 6`, BARK, 2) + circle(x, y, 4, PAPER),
    ),
  ),
  bomb: stage(
    'sand',
    200,
    circle(210, 104, 48, DARK),
    rect(196, 46, 28, 18, DARK, 3),
    curve('M210 46Q214 20 240 26', BARK, 5),
    rays(246, 28, 5, '#f0953f', 9, 4, 11),
    circle(192, 84, 9, '#6a7084'),
    cat(70, 168, 0.98, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [34, 104],
      right: [108, 104],
    }),
  ),
  boot: stage(
    'green',
    200,
    at(
      214,
      164,
      path('M-40 -118H18V-46Q56 -44 60 -14V-6H-40Z', BARK) +
        rect(-46, -10, 112, 12, DARK, 4) +
        rect(-46, -124, 70, 14, GOLD, 5) +
        line('M-4 -96H12M-4 -80H12M-4 -64H12', CREAM, 4),
    ),
    cat(72, 168, 0.98, { mouth: 'open', look: 2, right: [168, 104] }),
    oval(280, 176, 26, 4, '#8a603f'),
  ),
  boy: stage(
    'sky',
    160,
    cat(150, 168, 1.06, {
      eyes: 'happy',
      mouth: 'grin',
      left: [104, 122],
      right: [200, 100],
      hat: cap(RED),
      shirt: SKY,
      sleeve: '#6f9fb8',
      trousers: '#48688c',
    }),
    curve('M200 100Q240 70 246 60', DARK, 2),
    at(
      252,
      44,
      path('M0 -26L20 0L0 32L-20 0Z', RED) +
        line('M0 -26V32M-20 0H20', '#ae4d3e', 2.5),
    ),
    at(
      70,
      166,
      circle(0, -12, 14, PAPER) + path('M0 -18L6 -13L4 -6H-4L-6 -13Z', DARK),
    ),
  ),
  brain: stage(
    'lilac',
    160,
    at(
      206,
      84,
      path(
        'M-4 -44Q-34 -58 -44 -34Q-68 -26 -58 0Q-66 26 -40 32Q-24 50 -4 38ZM4 -44Q34 -58 44 -34Q68 -26 58 0Q66 26 40 32Q24 50 4 38Z',
        CORAL,
      ) +
        curve(
          'M-20 -36Q-14 -20 -32 -14M-50 -4Q-34 -4 -28 10M-14 10Q-24 24 -34 20M20 -36Q14 -20 32 -14M50 -4Q34 -4 28 10M14 10Q24 24 34 20',
          '#c9675a',
          4.5,
        ),
    ),
    cat(72, 168, 0.98, { mouth: 'open', look: 2, right: [58, 84] }),
    bolt(130, 40, 0.6),
    bolt(284, 40, 0.6),
  ),
  break: stage(
    'rose',
    0,
    at(
      200,
      166,
      path(
        'M-44 0L-52 -40L-30 -30L-16 -56L0 -30L18 -48L26 -24L48 -36L42 0Z',
        TEAL,
      ),
    ),
    each(
      [
        [130, 168, 20],
        [270, 170, -30],
        [286, 160, 60],
        [150, 176, -10],
      ],
      ([x, y, t]) => at(x, y, path('M-10 4L0 -12L12 6Z', TEAL), 1, t),
    ),
    flower(256, 150, 0, CORAL, 1.4),
    oval(200, 174, 90, 6, '#8fc0da'),
    cat(76, 168, 0.98, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [42, 104],
      right: [112, 104],
    }),
    dash('M160 100l-10 -12M200 94V78M240 100l10 -12', RED),
  ),
  brush: stage(
    'mint',
    160,
    cat(120, 168, 1.08, {
      eyes: 'happy',
      mouth: 'grin',
      right: [178, 92],
      left: [78, 124],
    }),
    line('M178 94L142 104', TEAL, 6),
    rect(126, 98, 18, 9, PAPER, 2),
    circle(116, 108, 5, PAPER),
    circle(108, 114, 4, PAPER),
    circle(124, 114, 4, PAPER),
    at(
      256,
      166,
      path('M-14 0L-18 -50H18L14 0Z', SKY) +
        line('M-6 -48L-14 -80', RED, 5) +
        rect(-20, -92, 9, 16, PAPER, 2),
    ),
    circle(206, 50, 7, PAPER),
    circle(222, 64, 5, PAPER),
    circle(200, 72, 4, PAPER),
  ),
  build: stage(
    'sky',
    0,
    bricks(150, 170, 5, 6, '#d9836f'),
    bricks(150, 118, 2, 3, '#d9836f'),
    cat(90, 168, 1, {
      mouth: 'grin',
      look: 2,
      right: [148, 80],
      left: [52, 126],
      hat: helmet(GOLD),
    }),
    rect(140, 60, 28, 14, RED, 2),
    line('M280 176V20H170M280 40L250 20', GOLD, 7),
    line('M200 20V50', DARK, 3),
    rect(184, 50, 32, 16, STONE, 2),
  ),
  burn: stage(
    'gold',
    160,
    fire(208, 160, 1.9),
    page(208, 130, 50, 60, 12),
    path('M184 150Q200 130 210 150Q222 128 236 152L232 168H184Z', '#f0953f'),
    cat(80, 168, 0.98, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [44, 106],
      right: [118, 106],
    }),
    each(
      [
        [180, 30, 9],
        [196, 14, 12],
        [220, 4, 14],
      ],
      ([x, y, r]) => circle(x, y, r, '#7d869c88'),
    ),
  ),
  busy: stage(
    'sand',
    0,
    table(170, 176, 250, 44),
    at(
      80,
      130,
      each([0, 1, 2, 3, 4], (i) =>
        rect(
          -24 + (i % 2) * 4,
          -10 * i - 10,
          46,
          9,
          i % 2 ? PAPER : '#e3e6ee',
          1,
        ),
      ),
    ),
    at(
      262,
      130,
      each([0, 1, 2, 3, 4, 5], (i) =>
        rect(
          -24 + (i % 2) * 4,
          -10 * i - 10,
          46,
          9,
          i % 2 ? PAPER : '#e3e6ee',
          1,
        ),
      ),
    ),
    cat(170, 152, 0.96, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'flat',
      left: [122, 96],
      right: [218, 96],
      shadow: false,
    }),
    rect(46, 132, 248, 12, WOOD, 4),
    phone(220, 92, 0.8, 10),
    at(118, 92, rect(-3, -20, 6, 26, GOLD, 1)),
    clock(40, 40, 22),
    drops([
      [130, 40, 0.8],
      [212, 40, 0.8],
    ]),
    mug(170, 132, 0.7, RED),
  ),
  button: stage(
    'rose',
    200,
    circle(210, 92, 56, RED),
    circle(210, 92, 42, '#d9786d'),
    each(
      [
        [196, 78],
        [224, 78],
        [196, 106],
        [224, 106],
      ],
      ([x, y]) => circle(x, y, 7, '#7a2f2f'),
    ),
    line('M196 78L224 106M224 78L196 106', PAPER, 4),
    cat(70, 168, 0.96, {
      mouth: 'open',
      look: 2,
      right: [150, 110],
      front: each([82, 94, 106], (y) => circle(50, y, 3, RED)),
    }),
  ),
  buy: stage(
    'mint',
    160,
    table(170, 176, 80, 44),
    cat(80, 168, 0.96, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [146, 112],
    }),
    bill(150, 108, 0.8),
    cat(262, 168, 0.96, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'smile',
      look: -2,
      left: [204, 104],
    }),
    at(
      190,
      104,
      path('M-14 -14H14L16 16H-16Z', CORAL) +
        curve('M-7 -14Q0 -28 7 -14', '#ae4d3e', 3) +
        star(0, 2, 0.7, PAPER),
    ),
    at(
      170,
      40,
      rect(-30, -14, 60, 26, GOLD, 5) +
        circle(-16, -1, 5, PAPER) +
        line('M-4 -1H20', PAPER, 4),
    ),
  ),
  camp: stage(
    'night',
    0,
    pine(24, 146, 1.5),
    pine(70, 140, 1.2),
    pine(296, 146, 1.5),
    at(
      230,
      160,
      tri(-54, 0, 54, 0, 0, -72, '#f0953f') +
        tri(-18, 0, 18, 0, 0, -54, '#7a3f1f'),
    ),
    fire(130, 170, 0.9),
    line('M110 172L150 164M110 164L150 172', BARK, 6),
    cat(76, 172, 0.72, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [106, 128],
    }),
    line('M106 128L124 134', BARK, 3),
    circle(126, 135, 5, PAPER),
    cat(184, 172, 0.7, { ...WHITE, eyes: 'happy', mouth: 'smile', look: -2 }),
    moon(160, 30, 14),
    stars([
      [40, 30],
      [110, 40],
      [220, 30],
      [270, 50],
    ]),
  ),
  candidate: stage(
    'blue',
    0,
    each(
      [
        [70, RED, {}],
        [160, TEAL, WHITE],
        [250, GOLD, GINGER],
      ],
      ([x, c, l], i) =>
        rect(x - 36, 14, 72, 74, PAPER, 3) +
        rect(x - 36, 72, 72, 16, c, 2) +
        move(
          `translate(${x - 28} 18) scale(.56)`,
          head(FURS[['navy', 'white', 'ginger'][i]], { mouth: 'smile' }),
        ),
    ),
    box(160, 172, 60, 44),
    rect(144, 128, 32, 5, DARK, 2),
    page(160, 116, 18, 24, 0),
    cat(76, 174, 0.72, { ...GREY, mouth: 'open', look: 2, right: [140, 112] }),
  ),
  car: stage(
    'green',
    0,
    wide(150, 60, '#a2a9b9'),
    at(160, 160, car(0, 0, 2.6, RED)),
    dash('M20 90H50M10 114H44', PAPER),
    sun(280, 30, 12),
  ),
  card: stage(
    'rose',
    200,
    at(
      170,
      92,
      rect(-34, -50, 68, 100, PAPER, 6) +
        heart(0, 0, 2, RED) +
        heart(-22, -36, 0.5, RED) +
        heart(22, 36, 0.5, RED),
      1,
      -14,
    ),
    at(
      238,
      88,
      rect(-34, -50, 68, 100, PAPER, 6) +
        star(0, 0, 2.2, DARK) +
        star(-22, -36, 0.5, DARK) +
        star(22, 36, 0.5, DARK),
      1,
      12,
    ),
    cat(66, 168, 0.96, {
      eyes: 'sly',
      mouth: 'smirk',
      look: 2,
      right: [138, 126],
    }),
  ),
  cat: stage(
    'gold',
    160,
    cat(160, 174, 1.24, { mouth: 'smile' }),
    yarn(262, 160, 16, RED),
    curve('M250 168Q220 180 214 168', RED, 3),
    mouse(56, 170, 0.9),
    fish(280, 60, 0.9, CORAL),
  ),
  chain: stage(
    'grey',
    160,
    each([0, 1, 2, 3, 4, 5, 6, 7, 8], (i) =>
      at(
        40 + i * 32,
        76,
        i % 2
          ? rect(-18, -4, 36, 8, '#5a6278', 4)
          : `<ellipse rx="20" ry="13" fill="none" stroke="${SLATE}" stroke-width="8"/>`,
      ),
    ),
    cat(80, 172, 0.84, {
      brows: 'angry',
      mouth: 'open',
      look: -2,
      left: [40, 82],
      right: [120, 82],
    }),
    lock(262, 130, 1),
  ),
  champion: stage(
    'gold',
    160,
    cat(160, 168, 1.08, {
      brows: 'angry',
      mouth: 'grin',
      left: [106, 96],
      right: [214, 96],
      shirt: NAVY,
      sleeve: NAVY,
      trousers: RED,
      front: rect(20, 92, 60, 18, GOLD, 5) + star(50, 101, 0.8, RED),
      hat: crown,
    }),
    circle(104, 88, 15, RED),
    circle(216, 88, 15, RED),
    rect(97, 100, 14, 8, PAPER),
    rect(209, 100, 14, 8, PAPER),
    line('M-60 140H60M-60 158H60M260 140H400M260 158H400', RED, 4),
    rays(160, 60, 74, '#e8b84f', 14, 4, 8),
  ),
  child: stage(
    'green',
    160,
    cat(110, 168, 1.1, { ...GREY, mouth: 'smile', look: 2, right: [168, 130] }),
    cat(200, 170, 0.62, {
      eyes: 'happy',
      mouth: 'grin',
      left: [172, 130],
      right: [228, 104],
    }),
    balloon(236, 66, 1.1, RED),
    sun(40, 34, 13),
    flower(280, 174, 24, CORAL, 1.5),
  ),
  cigarette: stage(
    'grey',
    200,
    at(
      210,
      100,
      rect(-60, -9, 86, 18, PAPER) +
        rect(-90, -9, 32, 18, '#d99a55') +
        rect(26, -9, 12, 18, '#a2a9b9') +
        rect(36, -8, 6, 16, '#f0793f'),
    ),
    curve('M250 84Q240 64 254 50T250 14', '#a2a9b9', 6),
    ring(210, 96, 72, RED, 10),
    line('M160 46L260 146', RED, 10),
    cat(66, 170, 0.88, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      left: [36, 114],
      right: [96, 114],
    }),
  ),
  city: stage(
    'night',
    0,
    building(30, 160, 60, 96, '#59618a', '#f5cf6b'),
    building(96, 160, 56, 140, '#6a7096', '#f5cf6b'),
    building(160, 160, 64, 110, '#59618a', '#f5cf6b'),
    building(224, 160, 50, 150, '#6a7096', '#f5cf6b'),
    building(286, 160, 64, 120, '#59618a', '#f5cf6b'),
    building(-30, 160, 50, 130, '#6a7096', '#f5cf6b'),
    building(350, 160, 50, 90, '#6a7096', '#f5cf6b'),
    wide(158, 60, '#3b435a'),
    car(120, 174, 0.6, RED),
    car(240, 174, 0.6, GOLD),
    moon(130, 14, 9),
  ),
  clean: stage(
    'mint',
    0,
    pane(210, 80, 130, 110, '#cfe9f2'),
    cat(100, 168, 1, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [176, 70],
      left: [58, 132],
      hat: path('M10 34Q14 -8 50 -10Q86 -8 90 34Q50 18 10 34Z', RED),
    }),
    rect(162, 56, 28, 20, GOLD, 5),
    at(
      54,
      170,
      path('M-20 -34H20L15 0H-15Z', SKY) +
        curve('M-20 -34Q0 -58 20 -34', SLATE, 3) +
        circle(-8, -36, 6, PAPER) +
        circle(4, -38, 7, PAPER),
    ),
    star(236, 50, 1, PAPER),
    star(256, 100, 0.8, PAPER),
    star(196, 110, 0.7, PAPER),
  ),
  clothes: stage(
    'lilac',
    0,
    line('M30 26H290', BARK, 6),
    at(
      70,
      28,
      path('M-22 6L-34 26L-22 34V80H22V34L34 26L22 6Q0 18 -22 6Z', RED),
    ),
    at(138, 28, path('M-14 6H14L18 30L32 84H-32L-18 30Z', CORAL)),
    at(206, 28, path('M-20 6H20L24 86H6L0 34L-6 86H-24Z', '#48688c')),
    at(
      266,
      28,
      path('M-20 6L-30 80H30L20 6Q0 18 -20 6Z', TEAL) +
        line('M0 16V80', '#3f746f', 3),
    ),
    cat(170, 176, 0.62, {
      eyes: 'happy',
      mouth: 'grin',
      left: [138, 116],
      right: [202, 116],
    }),
  ),
  cloud: stage(
    'sky',
    0,
    move(
      'translate(120 10) scale(.8)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    cloud(160, 116, PAPER, 2.4),
    circle(128, 92, 8, NAVY),
    circle(192, 92, 8, NAVY),
    cloud(40, 40, PAPER, 0.7),
    cloud(296, 150, PAPER, 0.8),
    bird(270, 30, 0.7, CORAL, RED),
  ),
  coat: stage(
    'snow',
    160,
    cat(150, 168, 1.08, {
      eyes: 'happy',
      mouth: 'smile',
      shirt: RED,
      sleeve: '#ae4d3e',
      trousers: RED,
      left: [104, 126],
      right: [196, 126],
      front:
        line('M50 74V122', '#ae4d3e', 3) +
        each([84, 96, 108], (y) => circle(44, y, 2.6, GOLD)) +
        rect(22, 68, 56, 10, PAPER, 5),
    }),
    each(
      [
        [40, 40],
        [80, 80],
        [240, 30],
        [280, 70],
        [260, 120],
        [50, 130],
        [100, 20],
        [210, 60],
      ],
      ([x, y]) => circle(x, y, 3.6, PAPER),
    ),
  ),
  cold: stage(
    'snow',
    160,
    cat(150, 168, 1.06, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      left: [134, 122],
      right: [166, 122],
      front: rect(20, 70, 60, 11, RED, 5),
    }),
    curve('M92 70q-8 10 0 20t0 20M208 70q8 10 0 20t0 20', SKY, 4),
    path(
      'M120 8H230V14L224 40L216 14L206 50L196 14L186 36L178 14L168 44L158 14L148 34L138 14L130 40L124 14Z',
      '#a9d3e6',
    ),
    thermometer(270, 110, 1.1),
    each(
      [
        [40, 40],
        [60, 100],
        [90, 20],
        [290, 40],
        [250, 60],
      ],
      ([x, y]) => circle(x, y, 3.6, PAPER),
    ),
  ),
  computer: stage(
    'blue',
    200,
    table(212, 176, 180, 40),
    at(
      212,
      130,
      rect(-58, -96, 116, 80, DARK, 6) +
        rect(-51, -89, 102, 64, '#8fc0da', 2) +
        rect(-10, -16, 20, 12, SLATE) +
        rect(-30, -5, 60, 5, SLATE, 2) +
        star(0, -58, 1.8, PAPER),
    ),
    rect(170, 130, 76, 7, PAPER, 2),
    oval(272, 131, 9, 5, PAPER),
    cat(70, 168, 0.96, {
      mouth: 'open',
      look: 2,
      right: [168, 124],
      hat: glasses(),
    }),
  ),
  concert: stage(
    'night',
    0,
    path('M160 -10L60 110H260Z', '#f5e6a833'),
    rect(60, 104, 200, 14, '#5a3f66', 3),
    cat(160, 106, 0.72, {
      eyes: 'closed',
      mouth: 'open',
      left: [128, 60],
      right: [184, 70],
      shadow: false,
    }),
    mic(182, 66, 0.6, -20),
    rect(66, 60, 28, 44, DARK, 3),
    circle(80, 84, 9, SLATE),
    circle(80, 68, 5, SLATE),
    rect(226, 60, 28, 44, DARK, 3),
    circle(240, 84, 9, SLATE),
    circle(240, 68, 5, SLATE),
    each(
      [
        [20, '#2f3a63'],
        [66, '#2a3358'],
        [112, '#2f3a63'],
        [158, '#2a3358'],
        [204, '#2f3a63'],
        [250, '#2a3358'],
        [296, '#2f3a63'],
      ],
      ([x, c]) =>
        circle(x, 164, 22, c) +
        tri(x - 21, 158, x - 4, 144, x - 18, 132, c) +
        tri(x + 21, 158, x + 4, 144, x + 18, 132, c) +
        line(`M${x - 22} 174L${x - 26} 128`, c, 9),
    ),
    note(120, 34, '#f5cf6b'),
    note(200, 28, CORAL),
  ),
  cough: stage(
    'green',
    160,
    cat(110, 168, 1.08, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      right: [142, 118],
      left: [84, 128],
    }),
    cloud(200, 104, '#c4cfa8', 0.8),
    each(
      [
        [180, 90, 5, RED],
        [214, 80, 6, RED],
        [236, 106, 5, RED],
        [204, 124, 4, RED],
      ],
      ([x, y, r, c]) => germ(x, y, r, c),
    ),
    dash('M160 80l12 -10M164 130l12 8', RED),
  ),
  crowd: stage(
    'sand',
    0,
    each(
      [
        [-20, 100],
        [30, 96],
        [80, 100],
        [130, 96],
        [180, 100],
        [230, 96],
        [280, 100],
        [330, 96],
      ],
      ([x, y], i) =>
        cat(x, y + 24, 0.62, {
          ...[WHITE, GREY, GINGER, BROWN][i % 4],
          mouth: ['smile', 'open'][i % 2],
          shadow: false,
        }),
    ),
    each(
      [
        [0, 0],
        [54, 1],
        [108, 2],
        [162, 3],
        [216, 0],
        [270, 1],
        [324, 2],
      ],
      ([x, i]) =>
        cat(x, 152, 0.68, {
          ...[GINGER, BROWN, WHITE, GREY][i],
          mouth: ['open', 'smile'][i % 2],
          shadow: false,
        }),
    ),
    each(
      [
        [24, 1],
        [78, 2],
        [132, 9],
        [186, 3],
        [240, 0],
        [296, 2],
      ],
      ([x, i]) =>
        cat(x, 180, 0.74, {
          ...(i === 9 ? {} : [GINGER, WHITE, BROWN, GREY][i]),
          mouth: 'smile',
          shadow: false,
        }),
    ),
  ),
  cup: stage(
    'gold',
    200,
    at(
      208,
      156,
      path('M-54 -90H50L36 0H-40Z', TEAL) +
        oval(-2, -90, 52, 11, '#3f746f') +
        curve('M46 -72Q86 -70 78 -42Q70 -20 42 -26', TEAL, 11) +
        star(-2, -46, 2, PAPER),
    ),
    cat(68, 168, 0.96, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [152, 100],
    }),
  ),
  cut: stage(
    'rose',
    160,
    page(224, 90, 80, 100, 0),
    dotted('M170 90H262', RED, 4),
    at(
      168,
      90,
      line('M-6 -6L34 -14M-6 6L34 -2', STONE, 6) +
        ring(-18, -12, 10, RED, 6) +
        ring(-18, 12, 10, RED, 6),
    ),
    cat(80, 168, 1, { mouth: 'flat', look: 2, right: [142, 100] }),
  ),
  dark: stage(
    'night',
    0,
    wide(-1000, 2320, '#262d47'),
    each(
      [
        [100, 80],
        [240, 60],
        [280, 130],
      ],
      ([x, y]) =>
        oval(x, y, 7, 9, '#f5cf6b') +
        oval(x + 20, y, 7, 9, '#f5cf6b') +
        rect(x - 1.5, y - 7, 3, 14, '#262d47', 1) +
        rect(x + 18.5, y - 7, 3, 14, '#262d47', 1),
    ),
    circle(150, 144, 46, '#f5cf6b33'),
    cat(140, 176, 0.72, {
      brows: 'sad',
      mouth: 'flat',
      fur: 'navy',
      right: [172, 136],
      shadow: false,
    }),
    candle(174, 136, 22),
  ),
}
