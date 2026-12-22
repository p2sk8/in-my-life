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
  GREY,
  coin,
  question,
  cloud,
  heart,
  star,
  tri,
  at,
  drops,
  fish,
  arrow,
  table,
  box,
  house,
  tree,
  car,
  sack,
  flower,
  rays,
  sun,
  helmet,
  glasses,
  SUIT,
  stage,
  dash,
  moon,
  stars,
  door,
  boat,
  lamp,
  book,
  closed,
  ladder,
  bird,
  butterfly,
  bee,
  bowl,
  map,
  tombstone,
  hill,
  leaf,
  lens,
  bandage,
  cap,
  DOCTOR,
} from './art.mjs'
import { dotted, ring, curve, note, palm, pine } from './extra.mjs'

export const WORDS_Z = {
  dead: stage(
    'green',
    0,
    tree(40, 160, 1.2, '#8d9a8f'),
    tombstone(200, 166, 1.5),
    flower(160, 172, 0, RED, 1.3),
    flower(240, 172, 0, CORAL, 1.3),
    cat(100, 172, 0.86, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'sad',
      left: [86, 134],
      right: [114, 134],
      shirt: DARK,
      sleeve: '#2e3244',
      trousers: DARK,
    }),
    cloud(200, 30, '#b9c4cf', 1),
  ),
  deep: stage(
    'sand',
    0,
    wide(44, 1200, '#a87c55'),
    path('M130 44H230V200H130Z', '#5c3f24'),
    path('M130 100H230V200H130Z', '#3f2a17'),
    cat(180, 176, 0.5, { brows: 'sad', mouth: 'open', shadow: false }),
    cat(70, 46, 0.32, { ...WHITE, mouth: 'open', shadow: false }),
    arrow(262, 50, 262, 166, PAPER, 7),
    line('M250 46H274M250 172H274', PAPER, 4),
  ),
  deliver: stage(
    'sky',
    160,
    door(250, 168, 64, 110, TEAL),
    cat(110, 168, 1, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      left: [138, 122],
      right: [176, 122],
      hat: cap(RED),
      shirt: RED,
      sleeve: '#ae4d3e',
    }),
    box(160, 130, 52, 42),
    heart(160, 114, 0.6, RED),
    dash('M20 90H50M14 112H44M24 134H50', PAPER),
  ),
  desk: stage(
    'sand',
    200,
    rect(130, 104, 170, 12, WOOD, 3),
    rect(138, 116, 46, 56, '#a97a4b', 2),
    rect(144, 122, 34, 18, WOOD, 2),
    rect(144, 146, 34, 18, WOOD, 2),
    circle(161, 131, 2.6, GOLD),
    circle(161, 155, 2.6, GOLD),
    line('M290 116V172', BARK, 8),
    lamp(270, 104, 0.9, RED),
    book(220, 104, 0.8, TEAL),
    at(
      180,
      104,
      rect(-8, -18, 16, 18, SKY, 2) +
        line('M-3 -18L-7 -34M4 -18L8 -36', GOLD, 4),
    ),
    cat(66, 168, 0.96, { mouth: 'smile', look: 2, right: [128, 108] }),
  ),
  dirty: stage(
    'sand',
    160,
    cat(150, 168, 1.1, {
      ...WHITE,
      mouth: 'grin',
      left: [104, 112],
      right: [196, 112],
      hat:
        circle(28, 40, 9, '#8a603f') +
        circle(76, 74, 8, '#8a603f') +
        circle(60, 28, 6, '#8a603f') +
        circle(18, 66, 5, '#8a603f'),
      front: circle(40, 90, 7, '#8a603f') + circle(60, 104, 6, '#8a603f'),
    }),
    oval(150, 172, 90, 9, '#8a603f'),
    each(
      [
        [60, 140, 6],
        [48, 120, 4],
        [244, 130, 6],
        [258, 112, 4],
        [236, 104, 5],
      ],
      ([x, y, r]) => circle(x, y, r, '#8a603f'),
    ),
    bee(270, 50, 0.7),
    curve('M80 70q-8 -10 0 -20t0 -20M220 70q8 -10 0 -20t0 -20', '#a8bb70', 4),
  ),
  dish: stage(
    'blue',
    0,
    at(
      250,
      112,
      each([0, 1, 2, 3, 4], (i) =>
        oval(0, -6 - i * 9, 40, 7, i % 2 ? SKY : PAPER),
      ),
    ),
    cat(100, 154, 1, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      left: [70, 104],
      right: [150, 92],
      shadow: false,
    }),
    rect(-60, 112, 440, 11, PAPER),
    rect(-60, 122, 440, 60, TEAL),
    circle(172, 76, 27, PAPER),
    circle(172, 76, 18, '#ece6d8'),
    circle(148, 88, 7, NAVY),
    each(
      [
        [150, 112, 9],
        [166, 108, 11],
        [184, 112, 9],
        [204, 50, 6],
        [214, 34, 4],
      ],
      ([x, y, r]) => circle(x, y, r, '#ffffffdd'),
    ),
    curve('M36 112V70Q36 54 56 58', SLATE, 7),
  ),
  divide: stage(
    'rose',
    160,
    at(
      150,
      108,
      path('M0 0V-52A52 52 0 0 0 0 52Z', '#e0a368') +
        path('M-2 -8V-40A42 42 0 0 0 -2 42Z', '#f0c95f') +
        circle(-18, -18, 6, RED) +
        circle(-24, 12, 6, RED),
    ),
    at(
      176,
      108,
      path('M0 0V-52A52 52 0 0 1 0 52Z', '#e0a368') +
        path('M2 -8V-40A42 42 0 0 1 2 42Z', '#f0c95f') +
        circle(18, -18, 6, RED) +
        circle(24, 12, 6, RED),
    ),
    dotted('M163 34V176', PAPER, 4),
    cat(50, 170, 0.86, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [100, 116],
    }),
    cat(276, 170, 0.86, {
      ...WHITE,
      mouth: 'grin',
      look: -2,
      left: [226, 116],
    }),
  ),
  divorce: stage(
    'grey',
    0,
    path(
      'M150 -10H170L156 40L172 80L150 120L166 200H150L140 120L158 80L142 40Z',
      PAPER,
    ),
    cat(80, 168, 0.96, {
      ...SUIT,
      brows: 'angry',
      mouth: 'sad',
      look: -2,
      left: [66, 122],
      right: [96, 122],
    }),
    cat(240, 168, 0.96, {
      ...WHITE,
      brows: 'sad',
      mouth: 'sad',
      look: 2,
      left: [226, 122],
      right: [256, 122],
    }),
    at(
      160,
      26,
      path('M-4 -14Q-22 -28 -30 -8Q-32 8 -6 28L-10 14L0 4L-10 -4Z', RED) +
        path('M6 -14Q24 -28 32 -8Q34 8 4 30L0 14L10 4L0 -4Z', RED),
    ),
  ),
  dollar: stage(
    'gold',
    200,
    at(
      208,
      90,
      rect(-76, -42, 152, 84, SAGE, 5) +
        rect(-66, -32, 132, 64, '#a9c79a', 3) +
        circle(0, 0, 25, SAGE) +
        move(
          'translate(-17 -17) scale(.34)',
          head(FURS.white, { mouth: 'smile' }),
        ) +
        circle(-52, -18, 6, SAGE) +
        circle(52, -18, 6, SAGE) +
        circle(-52, 18, 6, SAGE) +
        circle(52, 18, 6, SAGE),
      1,
      -6,
    ),
    cat(66, 168, 0.96, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [136, 118],
    }),
    coin(150, 160, 12),
    coin(180, 166, 9),
  ),
  drag: stage(
    'sand',
    0,
    at(
      100,
      168,
      cat(0, 0, 0.98, {
        eyes: 'closed',
        brows: 'sad',
        mouth: 'open',
        look: 2,
        left: [40, -40],
        right: [52, -44],
      }),
      1,
      -16,
    ),
    line('M150 122L200 150', '#c79a55', 5),
    sack(240, 170, 2, WOOD),
    line('M286 172H400M290 164H380', '#a98d66', 4),
    drops([
      [60, 40],
      [96, 24, 0.8],
    ]),
  ),
  dress: stage(
    'rose',
    200,
    at(
      214,
      94,
      path(
        'M-22 -70L-10 -72Q0 -58 10 -72L22 -70L20 -30L58 66Q0 82 -58 66L-20 -30Z',
        CORAL,
      ) +
        rect(-21, -34, 42, 9, RED, 2) +
        each(
          [
            [-26, 30],
            [0, 10],
            [22, 34],
            [-8, 52],
            [38, 56],
          ],
          ([x, y]) => flower(x, y, 0, PAPER, 0.8),
        ),
    ),
    cat(70, 168, 0.98, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [146, 104],
    }),
    star(280, 40, 0.8, GOLD),
    star(146, 44, 0.7, GOLD),
  ),
  drop: stage(
    'sand',
    0,
    cat(110, 168, 1, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [66, 90],
      right: [164, 90],
    }),
    at(
      210,
      118,
      path('M-22 -26H22L16 18H-16Z', RED) +
        curve('M22 -18Q42 -16 34 2Q28 8 18 6', RED, 6),
      1,
      24,
    ),
    dash('M194 30V60M212 24V56M230 34V62', PAPER),
    drops(
      [
        [176, 100],
        [250, 96],
        [240, 78, 0.8],
      ],
      BARK,
    ),
    arrow(284, 60, 284, 130, RED, 7),
  ),
  drug: stage(
    'mint',
    0,
    each(
      [
        [150, 90, 30, RED],
        [200, 60, -20, TEAL],
        [230, 110, 50, GOLD],
        [280, 70, 10, CORAL],
        [180, 140, -50, MAUVE],
        [270, 146, 30, RED],
      ],
      ([x, y, t, c]) =>
        at(
          x,
          y,
          rect(-24, -11, 48, 22, PAPER, 11) +
            path('M0 -11H13A11 11 0 0 1 13 11H0Z', c),
          1,
          t,
        ),
    ),
    each(
      [
        [120, 140],
        [240, 40],
        [226, 160],
      ],
      ([x, y]) =>
        circle(x, y, 10, PAPER) + line(`M${x - 6} ${y}H${x + 6}`, STONE, 2.5),
    ),
    cat(60, 170, 0.9, { ...DOCTOR, mouth: 'flat', look: 2 }),
  ),
  dry: stage(
    'sky',
    0,
    line('M20 40H310', BARK, 4),
    at(
      150,
      40,
      path('M-26 0H26V64H-26Z', CORAL) + line('M-26 10H26M-26 54H26', PAPER, 4),
    ),
    at(
      220,
      40,
      path('M-18 0L-30 14L-20 22V60H20V22L30 14L18 0Q0 12 -18 0Z', GOLD),
    ),
    at(280, 40, path('M-12 0H12V36L24 44Q20 54 6 50L-12 42Z', TEAL)),
    cat(80, 172, 0.92, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [124, 76],
    }),
    curve(
      'M150 130Q170 120 190 130T230 130M160 148Q180 138 200 148T240 148',
      PAPER,
      5,
    ),
    at(40, 32, sun(0, 0, 14)),
  ),
  dust: stage(
    'sand',
    0,
    rect(180, 60, 110, 110, WOOD, 4),
    rect(188, 68, 94, 44, '#a97a4b', 2),
    rect(188, 118, 94, 44, '#a97a4b', 2),
    cat(90, 168, 1, {
      eyes: 'closed',
      mouth: 'flat',
      look: 2,
      right: [166, 70],
    }),
    line('M160 78L200 40', BARK, 5),
    each(
      [
        [206, 34, 10],
        [218, 28, 11],
        [216, 44, 10],
        [230, 38, 9],
      ],
      ([x, y, r]) => circle(x, y, r, CORAL),
    ),
    each(
      [
        [240, 50, 9],
        [256, 40, 12],
        [274, 52, 9],
        [250, 26, 7],
        [284, 34, 7],
        [296, 20, 5],
        [160, 30, 5],
        [180, 14, 4],
      ],
      ([x, y, r]) => circle(x, y, r, '#b9a68acc'),
    ),
  ),
  ear: stage(
    'rose',
    160,
    cat(130, 172, 1.16, { eyes: 'open', mouth: 'smile', look: 2 }),
    arrow(240, 36, 180, 36, RED, 8),
    note(270, 90, TEAL, 1.2),
  ),
  earth: stage(
    'night',
    0,
    stars([
      [30, 30],
      [80, 60],
      [120, 20],
      [290, 30],
      [290, 130],
      [100, 120],
    ]),
    circle(200, 90, 64, '#6fa6c4'),
    path(
      'M152 66Q170 30 204 34Q220 46 206 58Q212 76 192 84Q190 104 172 100Q160 84 152 66ZM214 84Q240 66 256 82Q262 110 238 134Q222 138 224 120Q208 104 214 84ZM168 122Q188 118 194 134Q190 148 180 146Q170 136 168 122Z',
      SAGE,
    ),
    moon(276, 60, 12),
    cat(60, 172, 0.84, { mouth: 'open', look: 2 }),
  ),
  engine: stage(
    'grey',
    200,
    at(
      210,
      100,
      rect(-50, -30, 100, 70, SLATE, 6) +
        rect(-40, -56, 22, 30, '#5a6278', 3) +
        rect(-11, -56, 22, 30, '#5a6278', 3) +
        rect(18, -56, 22, 30, '#5a6278', 3) +
        circle(0, 6, 22, STONE) +
        circle(0, 6, 9, DARK) +
        rect(50, -8, 26, 14, DARK, 3) +
        rect(-72, 0, 24, 26, RED, 4) +
        rays(0, 6, 17, STONE, 10, 7, 9),
    ),
    cat(66, 168, 0.96, {
      mouth: 'flat',
      look: 2,
      right: [136, 118],
      hat: helmet(GOLD),
    }),
    each(
      [
        [290, 80, 8],
        [302, 66, 10],
      ],
      ([x, y, r]) => circle(x, y, r, '#7d869c88'),
    ),
  ),
  engineer: stage(
    'blue',
    160,
    cat(110, 168, 1.06, {
      mouth: 'smile',
      look: 2,
      hat: helmet(GOLD),
      front: path('M30 74L44 74L42 112H28ZM70 74L56 74L58 112H72Z', '#f0953f'),
      left: [66, 122],
      right: [166, 104],
    }),
    at(
      222,
      92,
      rect(-54, -42, 108, 86, '#48688c', 3) +
        line(
          'M-40 26V-10L0 -30L40 -10V26ZM-12 26V4H12V26M-40 -10H40',
          PAPER,
          3,
        ),
      1,
      4,
    ),
    at(
      60,
      116,
      line('M0 0V-40', SLATE, 7) +
        path('M-10 -54L-4 -42H4L10 -54L12 -38L0 -30L-12 -38Z', SLATE),
      1,
      -14,
    ),
  ),
  exercise: stage(
    'green',
    160,
    rect(70, 168, 190, 8, MAUVE, 4),
    cat(160, 160, 1.02, {
      eyes: 'happy',
      mouth: 'open',
      left: [112, 60],
      right: [208, 60],
      kick: true,
      shirt: RED,
      sleeve: '#ae4d3e',
      hat: rect(12, 24, 76, 9, PAPER, 3),
      shadow: false,
    }),
    drops([
      [106, 100, 0.8],
      [214, 100, 0.8],
    ]),
    at(
      56,
      164,
      line('M-14 0H14', SLATE, 5) +
        rect(-24, -11, 11, 22, DARK, 3) +
        rect(13, -11, 11, 22, DARK, 3),
    ),
    curve('M250 60Q270 80 250 100M70 60Q50 80 70 100', RED, 5),
  ),
  explore: stage(
    'green',
    0,
    pine(280, 140, 1.4),
    pine(240, 134, 1),
    hill(80, 120, 200, 70, '#8d9ab0', PAPER),
    cat(130, 168, 1.02, {
      mouth: 'open',
      look: 2,
      left: [90, 122],
      right: [178, 78],
      hat:
        path('M20 24Q22 -8 50 -8Q78 -8 80 24Z', '#d9b27c') +
        oval(50, 24, 56, 8, '#d9b27c') +
        rect(22, 14, 56, 7, BARK),
      front: line('M34 74L62 112', BARK, 4),
    }),
    lens(196, 66, 1, 20),
    map(74, 118, 0.7, -10),
    butterfly(230, 60, 0.8, CORAL),
  ),
  eye: stage(
    'mint',
    200,
    at(
      204,
      88,
      path('M-90 0Q0 -78 90 0Q0 78 -90 0Z', PAPER) +
        circle(0, 0, 36, '#6fa6c4') +
        circle(0, 0, 19, DARK) +
        circle(-9, -10, 7, PAPER) +
        line(
          'M-64 -34L-76 -50M-30 -50L-36 -68M10 -52L12 -72M46 -44L56 -60',
          DARK,
          5,
        ),
    ),
    cat(56, 172, 0.8, { eyes: 'open', mouth: 'smile', look: 2 }),
  ),
  factory: stage(
    'grey',
    0,
    rect(60, 96, 220, 72, '#c98a6b'),
    path('M60 98V68L104 96V68L148 96V68L192 96V98Z', '#c98a6b'),
    rect(206, 26, 22, 80, RED),
    rect(244, 40, 22, 66, RED),
    rect(206, 36, 22, 8, PAPER),
    rect(244, 50, 22, 8, PAPER),
    each(
      [
        [222, 14, 12],
        [240, 2, 15],
        [262, 26, 12],
        [284, 12, 15],
      ],
      ([x, y, r]) => circle(x, y, r, '#a2a9b9'),
    ),
    each([76, 108, 140], (x) => rect(x, 112, 20, 20, '#f5e0a8', 2)),
    rect(200, 116, 50, 52, DARK, 2),
    box(224, 166, 26, 20),
    cat(40, 174, 0.7, { mouth: 'smile', look: 2, hat: helmet(GOLD) }),
  ),
  fall: stage(
    'sky',
    0,
    ladder(80, 172, 130, 0),
    at(
      190,
      104,
      cat(0, 40, 0.9, {
        eyes: 'open',
        brows: 'sad',
        mouth: 'open',
        left: [-44, -40],
        right: [44, -40],
        shadow: false,
      }),
      1,
      120,
    ),
    dash('M170 20V46M200 14V44M230 24V48', PAPER),
    arrow(284, 40, 284, 130, RED, 7),
    oval(190, 174, 40, 5, '#8fb58a'),
  ),
  family: stage(
    'rose',
    160,
    cat(94, 168, 1.04, { ...GREY, eyes: 'happy', mouth: 'smile' }),
    cat(226, 168, 1, { ...WHITE, eyes: 'happy', mouth: 'smile' }),
    cat(150, 170, 0.66, {
      eyes: 'happy',
      mouth: 'grin',
      left: [122, 120],
      right: [178, 120],
    }),
    cat(190, 174, 0.44, { ...GREY, eyes: 'happy', mouth: 'grin' }),
    heart(160, 30, 1.3),
  ),
  fast: stage(
    'sky',
    0,
    wide(150, 60, '#a2a9b9'),
    at(
      180,
      158,
      path('M-90 -8Q-88 -30 -40 -34L-16 -56H26L48 -32Q86 -28 90 -8Z', RED) +
        path('M-10 -50H22L36 -34H-24Z', '#dcebf2') +
        circle(-52, -4, 15, DARK) +
        circle(52, -4, 15, DARK) +
        circle(-52, -4, 6, STONE) +
        circle(52, -4, 6, STONE) +
        path('M-92 -34H-72V-22H-92Z', '#ae4d3e') +
        star(0, -20, 0.8, GOLD),
    ),
    line('M-20 110H70M-40 126H60M0 142H76M10 94H60', PAPER, 5),
    move('translate(168 84) scale(.44)', head(FURS.navy, { mouth: 'grin' })),
  ),
  feed: stage(
    'mint',
    160,
    cat(94, 168, 1.02, {
      mouth: 'smile',
      look: 2,
      right: [166, 104],
      left: [58, 126],
    }),
    cat(220, 170, 0.76, { ...WHITE, eyes: 'closed', mouth: 'open', look: -2 }),
    line('M150 108L186 118', STONE, 5),
    oval(190, 118, 9, 5, STONE),
    oval(190, 115, 6, 3, CORAL),
    bowl(120, 142, 34, RED, '#e0a368'),
    heart(160, 50, 1),
  ),
  film: stage(
    'sand',
    200,
    at(
      214,
      110,
      rect(-54, -26, 108, 66, DARK, 5) +
        path('M-54 -44L50 -62L54 -44L-50 -26Z', DARK) +
        each([-40, -14, 12, 38], (x) =>
          path(
            `M${x} ${-46 - x * 0.17}L${x + 10} ${-48 - x * 0.17}L${x + 14} ${-32 - x * 0.17}L${x + 4} ${-30 - x * 0.17}Z`,
            PAPER,
          ),
        ) +
        star(0, 8, 1.6, GOLD),
    ),
    cat(68, 168, 0.96, {
      mouth: 'open',
      look: 2,
      right: [156, 120],
      hat: cap(RED),
    }),
  ),
  finger: stage(
    'rose',
    200,
    at(
      212,
      176,
      path(
        'M-34 0V-50Q-40 -66 -26 -68Q-16 -68 -14 -56V-130Q-14 -144 0 -144Q14 -144 14 -130V-70Q22 -78 30 -70Q34 -66 32 -60Q42 -62 44 -50V0Z',
        '#f0b88a',
      ) +
        curve('M14 -66V-40M32 -58V-38', '#d99a6c', 4) +
        path('M-7 -132Q0 -140 7 -132V-122H-7Z', '#fbe0cc') +
        bandage(0, -100, 0, 0.9),
    ),
    cat(66, 168, 0.96, { mouth: 'open', look: 2 }),
  ),
  fix: stage(
    'blue',
    160,
    at(220, 146, car(0, 0, 1.6, RED)),
    path('M240 120L262 96L286 104L280 124Z', RED),
    cat(100, 168, 1, {
      mouth: 'flat',
      look: 2,
      right: [170, 104],
      left: [62, 126],
      shirt: '#48688c',
      sleeve: '#3a5575',
      trousers: '#48688c',
      hat: cap('#48688c'),
    }),
    at(
      178,
      92,
      line('M0 14V-26', SLATE, 8) +
        path('M-12 -44L-5 -30H5L12 -44L15 -24L0 -14L-15 -24Z', SLATE),
      1,
      20,
    ),
    at(
      44,
      170,
      rect(-22, -22, 44, 22, RED, 3) +
        curve('M-10 -22Q0 -36 10 -22', '#ae4d3e', 4),
    ),
    each(
      [
        [262, 80, 8],
        [274, 64, 10],
        [260, 50, 8],
      ],
      ([x, y, r]) => circle(x, y, r, '#7d869c88'),
    ),
  ),
  flag: stage(
    'sky',
    0,
    hill(200, 176, 260, 40, SAGE),
    line('M150 170V14', BARK, 7),
    path('M154 18Q190 4 224 20T300 18V92Q262 110 224 94T154 92Z', RED),
    star(226, 56, 3, GOLD),
    cat(76, 172, 0.92, { mouth: 'open', look: 2, right: [112, 82] }),
  ),
  fly: stage(
    'sky',
    0,
    cat(170, 126, 1, {
      eyes: 'happy',
      mouth: 'grin',
      left: [122, 60],
      right: [218, 60],
      shadow: false,
      kick: true,
    }),
    path('M124 60Q90 20 50 40Q70 50 64 66Q90 82 124 70Z', PAPER),
    path('M216 60Q250 20 290 40Q270 50 276 66Q250 82 216 70Z', PAPER),
    bird(60, 110, 0.8, CORAL, RED),
    cloud(60, 160, PAPER, 0.9),
    cloud(270, 150, PAPER, 0.9),
    dash('M150 146V164M170 150V168M192 146V164', PAPER),
  ),
  fold: stage(
    'mint',
    0,
    table(200, 174, 190, 50),
    at(
      180,
      122,
      path('M-46 0L-46 -30L0 -22L46 -30V0L0 8Z', PAPER) +
        path('M0 -22L46 -30V0L0 8Z', '#e7e2d4'),
    ),
    curve('M150 74Q180 44 210 74', RED, 5),
    tri(202, 72, 218, 66, 214, 84, RED),
    at(
      262,
      122,
      path('M-26 0L0 -30L28 -6L10 -2Z', PAPER) +
        path('M0 -30L28 -6L4 -8Z', '#e7e2d4') +
        line('M-10 -2L-18 -20', PAPER, 3),
    ),
    cat(66, 168, 0.98, {
      mouth: 'smile',
      look: 2,
      right: [134, 106],
      left: [40, 122],
    }),
  ),
  follow: stage(
    'green',
    0,
    path('M-60 150H400V174H-60Z', '#ecd9b0'),
    cat(250, 166, 0.96, { mouth: 'smile', look: 2 }),
    cat(160, 168, 0.6, { ...WHITE, eyes: 'happy', mouth: 'smile', look: 2 }),
    cat(104, 168, 0.52, { ...GINGER, eyes: 'happy', mouth: 'smile', look: 2 }),
    cat(56, 168, 0.44, { ...GREY, eyes: 'happy', mouth: 'smile', look: 2 }),
    arrow(60, 60, 180, 60, RED, 6),
  ),
  freeze: stage(
    'snow',
    160,
    path('M96 30L190 18L236 34V160L190 174H96L84 160V44Z', '#a9d3e6'),
    cat(160, 168, 0.98, {
      eyes: 'open',
      mouth: 'open',
      left: [120, 80],
      right: [200, 96],
      shadow: false,
    }),
    path('M96 30L190 18L236 34V160L190 174H96L84 160V44Z', '#bfe0ef88'),
    line('M104 56V110M116 44V74M218 100V146', PAPER, 5),
    each(
      [
        [40, 40],
        [60, 100],
        [270, 40],
        [290, 90],
        [260, 130],
      ],
      ([x, y]) =>
        line(
          `M${x - 7} ${y}H${x + 7}M${x - 4} ${y - 6}L${x + 4} ${y + 6}M${x + 4} ${y - 6}L${x - 4} ${y + 6}`,
          PAPER,
          2.5,
        ),
    ),
  ),
  fresh: stage(
    'mint',
    160,
    at(
      214,
      166,
      path('M-60 -30H60L48 0H-48Z', WOOD) +
        circle(-36, -40, 16, RED) +
        circle(-4, -44, 17, '#8fb84a') +
        circle(30, -40, 16, '#f0953f') +
        path('M-20 -50Q-24 -84 0 -80Q24 -84 20 -50Z', SAGE) +
        drops(
          [
            [-36, -40, 0.6],
            [0, -42, 0.6],
            [30, -38, 0.6],
          ],
          PAPER,
        ) +
        path('M-64 -34H64V-22H-64Z', '#a97a4b'),
    ),
    cat(80, 168, 1, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      right: [148, 122],
    }),
    star(150, 50, 0.9, PAPER),
    star(270, 60, 0.9, PAPER),
    star(214, 40, 0.7, PAPER),
  ),
  game: stage(
    'lilac',
    0,
    rect(150, 30, 140, 90, DARK, 6),
    rect(158, 38, 124, 74, '#2f3a63', 3),
    each([176, 200, 224, 248], (x) => circle(x, 78, 4, GOLD)),
    path('M182 64A14 14 0 1 0 182 92L172 78Z', '#f5cf6b'),
    at(
      262,
      80,
      path('M-9 10V-4A9 9 0 0 1 9 -4V10L4 6L0 10L-4 6Z', CORAL) +
        circle(-3, -4, 2, DARK) +
        circle(4, -4, 2, DARK),
    ),
    cat(80, 168, 1, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [70, 124],
      right: [96, 124],
    }),
    at(
      84,
      122,
      rect(-24, -9, 48, 20, SLATE, 10) +
        circle(12, 0, 4, RED) +
        line('M-14 -4V4M-18 0H-10', PAPER, 3),
    ),
    rect(140, 126, 160, 10, WOOD, 3),
    line('M154 136V170M286 136V170', BARK, 6),
  ),
  gate: stage(
    'green',
    0,
    rect(70, 50, 30, 120, STONE, 2),
    rect(220, 50, 30, 120, STONE, 2),
    rect(64, 40, 42, 13, SLATE, 3),
    rect(214, 40, 42, 13, SLATE, 3),
    circle(85, 32, 10, GOLD),
    circle(235, 32, 10, GOLD),
    line(
      'M104 86Q132 60 158 60V166M216 86Q188 60 162 60V166M104 86V166M216 86V166M104 150H158M216 150H162M118 78V166M132 68V166M146 62V166M202 78V166M188 68V166M174 62V166',
      DARK,
      4,
    ),
    rect(-60, 100, 130, 70, SAGE, 4),
    rect(250, 100, 130, 70, SAGE, 4),
    cat(40, 176, 0.62, { mouth: 'open', look: 2 }),
  ),
  girl: stage(
    'rose',
    160,
    cat(150, 168, 1.06, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      shirt: CORAL,
      sleeve: '#cc7467',
      left: [104, 122],
      right: [198, 104],
      hat:
        path('M20 14L4 4V28ZM20 14L38 4V26Z', RED) +
        circle(21, 15, 5, '#ae4d3e') +
        line('M20 48L12 42M80 48L88 42', DARK, 3),
    }),
    path('M126 126H174L186 152H114Z', CORAL),
    flower(204, 122, 26, RED, 1.6),
    butterfly(256, 54, 1, GOLD),
    flower(56, 174, 26, GOLD, 1.5),
  ),
  grow: stage(
    'green',
    0,
    wide(144, 1200, '#8a603f'),
    each(
      [
        [50, 0.5],
        [110, 0.9],
        [190, 1.6],
        [280, 2.3],
      ],
      ([x, s], i) =>
        i === 0
          ? line(`M${x} 148V130`, SAGE, 4) +
            leaf(x, 132, 0.6, 50) +
            leaf(x, 132, 0.6, -50)
          : i === 1
            ? line(`M${x} 148V110`, SAGE, 5) +
              leaf(x, 126, 0.9, 50) +
              leaf(x, 126, 0.9, -50) +
              leaf(x, 114, 0.8, 0)
            : tree(x, 148, i === 2 ? 1.1 : 1.75),
    ),
    arrow(70, 96, 160, 30, RED, 6),
  ),
  guard: stage(
    'grey',
    0,
    rect(140, 20, 90, 150, STONE, 2),
    door(185, 170, 56, 110, BARK),
    cat(90, 168, 1, {
      brows: 'angry',
      mouth: 'flat',
      right: [128, 120],
      hat: helmet(SLATE),
      shirt: RED,
      sleeve: '#ae4d3e',
    }),
    line('M130 176V20', BARK, 5),
    path('M130 0L138 22H122Z', SLATE),
    cat(280, 168, 0.96, {
      ...GREY,
      brows: 'angry',
      mouth: 'flat',
      left: [242, 120],
      hat: helmet(SLATE),
      shirt: RED,
      sleeve: '#ae4d3e',
    }),
    line('M240 176V20', BARK, 5),
    path('M240 0L248 22H232Z', SLATE),
  ),
  hand: stage(
    'sand',
    200,
    at(
      210,
      176,
      path(
        'M-34 0V-40L-62 -76Q-66 -90 -52 -90L-32 -68V-124Q-32 -136 -22 -136Q-12 -136 -12 -124V-144Q-12 -156 -2 -156Q8 -156 8 -144V-134Q8 -146 18 -146Q28 -146 28 -134V-112Q30 -120 38 -120Q46 -120 46 -110V-40Q46 -16 36 0Z',
        '#f0b88a',
      ) +
        curve('M-12 -122V-84M8 -132V-84M28 -112V-82', '#d99a6c', 4) +
        curve('M-22 -44Q4 -60 32 -46', '#d99a6c', 3.5),
    ),
    cat(66, 168, 0.96, { mouth: 'open', look: 2, right: [112, 90] }),
    dash('M284 50l10 -8M290 74h12', RED),
  ),
  hide: stage(
    'green',
    0,
    tree(210, 170, 2),
    move(
      'translate(170 96) scale(.7)',
      head(FURS.navy, { mouth: 'smirk', look: -2 }),
    ),
    rect(196, 80, 36, 90, BARK),
    circle(196, 140, 7, NAVY),
    cat(70, 170, 0.92, {
      ...WHITE,
      mouth: 'open',
      look: -2,
      left: [30, 92],
      right: [100, 124],
    }),
    question(124, 50, SLATE),
    sun(290, 30, 11),
  ),
  hit: stage(
    'rose',
    160,
    cat(100, 168, 1.04, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [184, 104],
      left: [66, 118],
    }),
    circle(186, 104, 14, RED),
    at(
      240,
      70,
      line('M0 -90V-34', DARK, 4) +
        rect(-20, -36, 40, 90, '#ae4d3e', 12) +
        rect(-20, -20, 40, 8, GOLD),
      1,
      -14,
    ),
    rays(204, 92, 14, '#f0953f', 8, 5, 12),
  ),
  hold: stage(
    'gold',
    160,
    cat(160, 168, 1.1, {
      eyes: 'happy',
      mouth: 'smile',
      left: [142, 130],
      right: [178, 130],
    }),
    at(160, 134, circle(0, 0, 21, CORAL) + heart(0, 0, 1, PAPER)),
    circle(140, 134, 8, NAVY),
    circle(180, 134, 8, NAVY),
    star(70, 60, 0.8, GOLD),
    star(250, 60, 0.8, GOLD),
  ),
  hole: stage(
    'green',
    0,
    wide(120, 1200, SAGE),
    oval(200, 146, 76, 22, '#5c3f24'),
    oval(200, 150, 64, 17, '#33210f'),
    cat(80, 162, 0.94, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [44, 106],
      right: [116, 106],
    }),
    move(
      'translate(176 118) scale(.5)',
      head(FURS.ginger, { brows: 'sad', mouth: 'open' }),
    ),
    path('M136 150Q200 186 264 150Q250 170 200 170Q150 170 136 150Z', SAGE),
    circle(180, 152, 6, '#d9925a'),
    circle(222, 152, 6, '#d9925a'),
  ),
  holiday: stage(
    'sky',
    0,
    wide(116, 50, '#6fb3c4'),
    wide(144, 60, '#ecd2a0'),
    palm(50, 170, 1.4),
    palm(284, 170, 1.5),
    path('M62 96Q160 176 276 92Q160 210 62 96Z', RED),
    move(
      'translate(100 84) scale(.6)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile', hat: glasses(DARK) }),
    ),
    oval(196, 136, 40, 13, TEAL),
    circle(236, 124, 7, NAVY),
    sun(160, 34, 16),
    at(160, 172, circle(0, -10, 11, '#7a5230') + line('M2 -18L10 -34', RED, 3)),
  ),
  honey: stage(
    'gold',
    200,
    at(
      214,
      164,
      path(
        'M-40 -78H40Q54 -60 50 -20Q48 0 30 0H-30Q-48 0 -50 -20Q-54 -60 -40 -78Z',
        '#e8a93a',
      ) +
        rect(-44, -92, 88, 17, RED, 6) +
        path('M-24 -54H24V-20H-24Z', PAPER) +
        path('M-10 -46H10L18 -36L10 -27H-10L-18 -36Z', '#e8a93a') +
        path('M-44 -78Q-40 -50 -34 -60Q-30 -40 -22 -76Z', '#f5cf6b'),
    ),
    at(
      280,
      60,
      line('M0 0L-24 36', WOOD, 5) + oval(-28, 42, 10, 13, '#e8a93a'),
    ),
    drops([[246, 118]], '#e8a93a'),
    cat(68, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [160, 112],
    }),
    bee(140, 50, 1),
    bee(210, 34, 0.8),
  ),
  hook: stage(
    'blue',
    0,
    wide(60, 1200, '#6fa6c4'),
    line('M180 -10V70', PAPER, 3),
    curve('M180 70V126Q180 152 206 152Q230 152 230 126', SLATE, 9),
    tri(218, 128, 230, 102, 240, 130, SLATE),
    ring(180, 70, 7, SLATE, 5),
    curve('M206 156q-10 12 4 16', CORAL, 7),
    fish(100, 120, 2, CORAL, 180),
    each(
      [
        [60, 90, 5],
        [70, 76, 4],
      ],
      ([x, y, r]) => circle(x, y, r, '#dcebf2'),
    ),
    boat(260, 66, 0.7, RED),
  ),
  house: stage(
    'sky',
    0,
    house(190, 170, 2.6),
    cat(60, 174, 0.72, { eyes: 'happy', mouth: 'smile', look: 2 }),
    tree(296, 170, 1.1),
    sun(40, 34, 14),
    cloud(100, 30, PAPER, 0.6),
  ),
  lawyer: stage(
    'sand',
    160,
    cat(120, 168, 1.06, {
      ...SUIT,
      mouth: 'open',
      look: 2,
      left: [76, 126],
      right: [176, 84],
      hat: glasses(),
    }),
    closed(66, 142, 40, RED),
    at(
      244,
      100,
      line(
        'M0 -56V50M-24 50H24M-40 -44H40M-40 -44L-54 0M-40 -44L-26 0M40 -44L26 0M40 -44L54 0',
        BARK,
        4.5,
      ) +
        path(
          'M-56 0H-24Q-28 18 -40 18Q-52 18 -56 0ZM24 0H56Q52 18 40 18Q28 18 24 0Z',
          GOLD,
        ),
    ),
  ),
}
