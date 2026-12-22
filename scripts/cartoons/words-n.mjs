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
  text,
  question,
  cloud,
  heart,
  star,
  clock,
  tri,
  at,
  drops,
  fish,
  tick,
  arrow,
  bubble,
  thought,
  table,
  box,
  house,
  tree,
  car,
  sack,
  cake,
  flower,
  fire,
  rays,
  sun,
  mouse,
  crown,
  helmet,
  glasses,
  policeHat,
  topHat,
  SUIT,
  stage,
  sea,
  dash,
  moon,
  stars,
  bed,
  door,
  pane,
  boat,
  closed,
  page,
  phone,
  screen,
  hammer,
  suitcase,
  bird,
  dog,
  snake,
  bee,
  mug,
  bowl,
  flag,
  hill,
  cactus,
  leaf,
  horn,
  mic,
  lens,
  gift,
  bolt,
  rock,
  ghost,
  cap,
} from './art.mjs'

const dotted = (d, color, w = 4) =>
  line(d, color, w).replace('fill', 'stroke-dasharray="2 9" fill')
export const WORDS_N = {
  nap: stage(
    'gold',
    0,
    rect(70, 104, 190, 50, CORAL, 14),
    rect(70, 70, 190, 50, '#d9786d', 16),
    rect(56, 96, 26, 60, '#cc7467', 10),
    rect(248, 96, 26, 60, '#cc7467', 10),
    oval(190, 112, 54, 20, NAVY),
    rect(150, 100, 90, 30, TEAL, 14),
    move(
      'translate(92 72) scale(.6)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    pane(200, 44, 50, 44, SKY),
    sun(200, 22, 6),
    clock(110, 34, 16),
    each(
      [
        [72, 60, 4],
        [60, 46, 6],
        [44, 28, 8],
      ],
      ([x, y, r]) => circle(x, y, r, PAPER),
    ),
  ),
  nasty: stage(
    'green',
    160,
    cat(90, 168, 1, {
      eyes: 'cry',
      mouth: 'sad',
      left: [70, 134],
      right: [138, 128],
    }),
    bowl(224, 160, 90, SLATE, '#8fa35a'),
    circle(206, 122, 6, '#a8bb70'),
    circle(230, 120, 8, '#a8bb70'),
    at(246, 118, line('M0 6V-20', STONE, 5) + circle(0, -22, 5, STONE)),
    line(
      'M196 100Q188 90 196 80T196 60M222 94Q214 84 222 74T222 54M248 88Q240 78 248 68T248 48',
      '#8a9a55',
      4,
    ),
    bee(180, 50, 0.7),
    bee(270, 60, 0.7),
    path('M118 106Q124 118 116 122Q108 118 112 106Z', CORAL),
  ),
  nausea: stage(
    'mint',
    160,
    cat(160, 168, 1.08, {
      eyes: 'sly',
      brows: 'sad',
      mouth: 'flat',
      left: [148, 126],
      right: [172, 140],
    }),
    circle(124, 104, 12, '#9db36a'),
    circle(196, 104, 12, '#9db36a'),
    line(
      'M80 60Q66 46 80 36Q96 28 102 44Q104 58 90 58M240 60Q226 46 240 36Q256 28 262 44Q264 58 250 58',
      '#8a9a55',
      4,
    ),
    at(
      256,
      172,
      path('M-18 -30H18L14 0H-14Z', SLATE) + oval(0, -30, 18, 4, DARK),
    ),
    drops([[104, 50]]),
  ),
  neat: stage(
    'sky',
    0,
    rect(140, 30, 150, 138, WOOD, 4),
    rect(148, 38, 134, 36, '#7a5230'),
    rect(148, 80, 134, 36, '#7a5230'),
    rect(148, 122, 134, 38, '#7a5230'),
    each([0, 1, 2, 3, 4, 5, 6, 7], (i) =>
      rect(154 + i * 12, 44, 10, 30, [RED, TEAL, GOLD, MAUVE][i % 4], 1),
    ),
    each(
      [
        [168, 108],
        [198, 108],
        [228, 108],
        [258, 108],
      ],
      ([x, y]) =>
        rect(x - 11, y - 12, 22, 8, PAPER, 2) +
        rect(x - 11, y - 3, 22, 8, SKY, 2) +
        rect(x - 11, y - 21, 22, 8, CORAL, 2),
    ),
    each(
      [
        [172, 158],
        [215, 158],
        [258, 158],
      ],
      ([x, y]) =>
        rect(x - 17, y - 24, 34, 24, GOLD, 3) +
        rect(x - 6, y - 16, 12, 4, BARK, 2),
    ),
    cat(70, 168, 0.98, {
      eyes: 'happy',
      mouth: 'smile',
      left: [54, 134],
      right: [86, 134],
    }),
    star(112, 40, 0.9, GOLD),
    star(28, 50, 0.8, GOLD),
  ),
  newcomer: stage(
    'green',
    0,
    house(262, 158, 1.2),
    each(
      [
        [176, WHITE],
        [214, GINGER],
        [290, BROWN],
      ],
      ([x, l]) =>
        cat(x, 172, 0.62, {
          ...l,
          mouth: 'smile',
          look: -2,
          left: x === 176 ? [152, 108] : undefined,
        }),
    ),
    cat(76, 170, 0.92, {
      mouth: 'smile',
      look: 2,
      left: [44, 132],
      right: [108, 104],
    }),
    suitcase(38, 172, 0.8, RED),
    star(76, 26, 0.9, GOLD),
    sun(150, 32, 12),
  ),
  nightmare: stage(
    'night',
    0,
    thought(200, 56, 200, 100, 108, 100, '#4a4060'),
    ghost(150, 92, 0.8),
    at(
      226,
      90,
      circle(0, -26, 28, '#1c2030') +
        circle(-10, -32, 5, '#e85c4a') +
        circle(10, -32, 5, '#e85c4a') +
        path('M-16 -20H16L10 -8L4 -18L-2 -8L-8 -18Z', PAPER),
    ),
    bolt(274, 50, 0.7, '#f5cf6b'),
    bed(170, 176, 1.5, MAUVE),
    move(
      'translate(82 92) scale(.6)',
      head(FURS.navy, { eyes: 'cry', mouth: 'open' }),
    ),
    drops([
      [82, 96, 0.8],
      [148, 100, 0.8],
    ]),
  ),
  noisy: stage(
    'rose',
    160,
    at(
      92,
      168,
      rect(-34, -40, 68, 40, RED, 6) +
        oval(0, -40, 34, 9, PAPER) +
        line('M-30 -30L-14 -4L4 -30L20 -4L32 -30', GOLD, 3),
    ),
    cat(92, 128, 0.8, {
      eyes: 'happy',
      mouth: 'grin',
      left: [48, 60],
      right: [136, 60],
      shadow: false,
    }),
    line('M48 60L64 84M136 60L120 84', WOOD, 5),
    rays(92, 122, 38, GOLD, 9, 4, 8),
    cat(246, 170, 0.92, {
      ...WHITE,
      eyes: 'cry',
      brows: 'angry',
      mouth: 'sad',
      left: [210, 92],
      right: [282, 92],
    }),
    dash('M160 60q10 14 0 28M174 50q16 24 0 48', RED),
  ),
  notify: stage(
    'blue',
    160,
    rect(170, 20, 90, 150, DARK, 12),
    rect(177, 30, 76, 130, '#dcebf2', 5),
    rect(160, 44, 124, 34, PAPER, 8),
    at(
      180,
      62,
      path('M-9 5Q-7 0 -7 -5Q-7 -12 0 -12Q7 -12 7 -5Q7 0 9 5Z', GOLD) +
        circle(0, 8, 3, GOLD),
    ),
    text(198, 54, [70, 50], 13, SLATE, 4),
    circle(282, 46, 9, RED),
    cat(78, 168, 0.98, { mouth: 'open', look: 2, right: [126, 122] }),
    dash('M156 28l-10 -8M150 44h-12', RED),
  ),
  novice: stage(
    'sky',
    0,
    wide(148, 60, '#ecd9b0'),
    at(
      168,
      140,
      cat(0, 0, 0.84, {
        brows: 'sad',
        mouth: 'open',
        left: [-44, -50],
        right: [44, -56],
        shadow: false,
        hat: helmet(RED),
      }),
      1,
      7,
    ),
    at(
      160,
      150,
      `<circle cx="-34" cy="0" r="17" fill="none" stroke="${DARK}" stroke-width="5"/><circle cx="40" cy="0" r="17" fill="none" stroke="${DARK}" stroke-width="5"/>` +
        line('M-34 0L-6 -14L30 -20L40 0', RED, 5) +
        `<circle cx="-24" cy="10" r="7" fill="none" stroke="${SLATE}" stroke-width="4"/>`,
    ),
    cat(56, 172, 0.7, { ...GREY, mouth: 'smile', look: 2, right: [92, 120] }),
    drops([[112, 40, 0.8]]),
    leaf(270, 60, 1, 28),
    leaf(270, 60, 1, -28),
  ),
  oath: stage(
    'blue',
    160,
    cat(160, 160, 1.04, {
      mouth: 'open',
      brows: 'sad',
      eyes: 'open',
      left: [118, 130],
      right: [214, 72],
      ...SUIT,
    }),
    circle(216, 66, 13, NAVY),
    rect(76, 130, 84, 12, RED, 2),
    rect(80, 126, 78, 5, PAPER),
    circle(118, 122, 8, NAVY),
    rect(92, 142, 54, 36, WOOD, 2),
    flag(268, 168, 130, TEAL),
    star(292, 46, 0.7, PAPER),
  ),
  obese: stage(
    'rose',
    160,
    oval(160, 134, 66, 42, '#5d9b9c'),
    cat(160, 166, 1.02, {
      mouth: 'flat',
      left: [94, 126],
      right: [226, 126],
      shadow: false,
    }),
    oval(160, 142, 62, 30, '#4f8c8d'),
    oval(136, 172, 20, 7, NAVY),
    oval(184, 172, 20, 7, NAVY),
    rect(108, 176, 104, 8, SLATE, 3),
    at(
      270,
      168,
      path('M-24 -18Q-24 -34 0 -34Q24 -34 24 -18Z', '#d99a55') +
        rect(-26, -18, 52, 6, SAGE, 3) +
        rect(-24, -12, 48, 7, '#7a4a2c', 3) +
        rect(-24, -5, 48, 7, '#d99a55', 3),
    ),
    cake(48, 166, 0.8),
  ),
  obey: stage(
    'green',
    160,
    dog(214, 170, 1.4),
    cat(80, 168, 1, {
      mouth: 'open',
      brows: 'angry',
      look: 2,
      right: [128, 100],
    }),
    bubble(150, 34, 60, 36, 112, 70),
    arrow(150, 24, 150, 44, RED, 5),
    tick(270, 60, 1.3),
  ),
  obscure: stage(
    'grey',
    0,
    rect(-60, -10, 460, 200, '#5a6278'),
    at(
      166,
      168,
      `<g opacity=".3">${cat(0, 0, 1.1, { fur: 'grey', shirt: SLATE, sleeve: SLATE, trousers: SLATE, eyes: 'closed', mouth: 'flat', shadow: false })}</g>`,
    ),
    each(
      [
        [-20, 70, 170],
        [120, 96, 220],
        [-40, 124, 220],
        [160, 146, 200],
      ],
      ([x, y, w]) => rect(x, y, w, 20, '#98a0b366', 10),
    ),
    question(166, 50, PAPER),
    cat(44, 176, 0.6, { mouth: 'open', look: 2 }),
  ),
  optical: stage(
    'mint',
    0,
    at(110, 6, move('scale(1.8)', glasses(DARK))),
    rect(20, 150, 280, 8, WOOD, 3),
    cat(60, 172, 0.7, { mouth: 'smile', look: 2 }),
    lens(236, 146, 0.8, 80),
  ),
  orbit: stage(
    'night',
    0,
    stars([
      [30, 30],
      [80, 160],
      [280, 150],
      [290, 40],
      [150, 20],
      [220, 170],
    ]),
    `<ellipse cx="160" cy="92" rx="124" ry="54" fill="none" stroke="#f5cf6b" stroke-width="3" stroke-dasharray="3 9"/>`,
    circle(160, 92, 38, '#6fa6c4'),
    path(
      'M134 72Q152 58 168 70Q164 88 146 92Q130 92 134 72ZM170 98Q188 92 192 104Q184 122 172 120Z',
      SAGE,
    ),
    at(
      276,
      72,
      rect(-10, -8, 20, 16, STONE, 3) +
        rect(-34, -6, 20, 12, TEAL, 1) +
        rect(14, -6, 20, 12, TEAL, 1) +
        line('M0 -8V-18', STONE, 3) +
        circle(0, -20, 3, RED),
      1,
      30,
    ),
    circle(48, 114, 14, '#dfe3ea'),
    circle(43, 110, 3, '#b9c0cc'),
    circle(53, 118, 4, '#b9c0cc'),
    arrow(214, 142, 176, 148, '#f5cf6b', 4),
  ),
  orchestra: stage(
    'night',
    0,
    path('M-1000 -100H1320V20Q160 60 -1000 20Z', RED),
    each(
      [
        [40, WHITE],
        [96, GINGER],
        [224, BROWN],
        [280, GREY],
      ],
      ([x, l], i) =>
        cat(x, 140, 0.6, {
          ...l,
          eyes: 'closed',
          mouth: 'smile',
          shirt: DARK,
          sleeve: '#2e3244',
          trousers: DARK,
          left: [x - 14, 108],
          right: [x + 18, 106],
          shadow: false,
        }) +
        (i === 0 || i === 2
          ? at(
              x + 4,
              122,
              oval(0, 0, 8, 11, '#c98a4b') + rect(-1.5, -30, 3, 26, BARK),
              1,
              24,
            )
          : horn(x + 18, 104, 0.6, 0)),
    ),
    cat(160, 172, 0.84, {
      ...SUIT,
      eyes: 'happy',
      mouth: 'open',
      left: [116, 90],
      right: [206, 80],
    }),
    line('M206 80L222 56', PAPER, 3),
    each(
      [
        [124, 56],
        [186, 48],
        [250, 54],
        [60, 56],
      ],
      ([x, y]) =>
        at(
          x,
          y,
          oval(-4, 8, 6, 4.5, PAPER) + line('M1 7V-10Q8 -8 9 0', PAPER, 3),
        ),
    ),
  ),
  outdated: stage(
    'sand',
    0,
    at(
      210,
      164,
      rect(-50, -84, 100, 74, WOOD, 6) +
        rect(-40, -74, 62, 54, '#8d95a8', 8) +
        circle(36, -62, 5, DARK) +
        circle(36, -44, 5, DARK) +
        line('M-20 -84L-36 -116M10 -84L30 -118', SLATE, 4) +
        line('M-34 -10L-40 4M34 -10L40 4', BARK, 6),
    ),
    line('M166 96L190 110M178 120L196 104', PAPER, 2),
    cat(76, 168, 0.96, {
      mouth: 'flat',
      eyes: 'sly',
      look: 2,
      right: [112, 126],
    }),
    phone(116, 118, 0.6),
    line('M260 80q10 -4 14 4M264 74q4 10 16 10', PAPER, 2),
  ),
  outfit: stage(
    'lilac',
    160,
    rect(180, 16, 110, 8, SLATE, 4),
    line('M186 20V170M284 20V170', SLATE, 5),
    path('M206 40L222 34H238L254 40L262 62L250 66V104H210V66L198 62Z', RED),
    path('M212 108H248L252 156H234L230 122L226 156H208Z', DARK),
    at(230, 34, line('M0 -14Q8 -14 6 -8L0 -2', SLATE, 3)),
    cat(96, 168, 1.04, {
      ...SUIT,
      mouth: 'grin',
      eyes: 'happy',
      left: [58, 128],
      right: [138, 104],
      hat: topHat,
    }),
    star(44, 50, 0.9, GOLD),
    star(160, 60, 0.8, GOLD),
  ),
  outrage: stage(
    'rose',
    0,
    each(
      [
        [52, GINGER],
        [122, {}],
        [194, BROWN],
        [266, WHITE],
      ],
      ([x, l]) =>
        cat(x, 172, 0.8, {
          ...l,
          brows: 'angry',
          mouth: 'open',
          left: [x - 36, 82],
          right: [x + 36, 82],
        }),
    ),
    bolt(88, 32, 0.7, RED),
    bolt(230, 32, 0.7, RED),
    dash('M160 40V24M40 40l-8 -10M284 40l8 -10', RED),
  ),
  outweigh: stage(
    'blue',
    160,
    line('M160 60V166M128 166H192', BARK, 7),
    line('M76 96L244 34', BARK, 6),
    circle(160, 65, 7, GOLD),
    line('M76 96L54 134M76 96L98 134M244 34L222 72M244 34L266 72', SLATE, 2.5),
    path('M44 134H108Q102 154 76 154Q50 154 44 134Z', GOLD),
    path('M212 72H276Q270 92 244 92Q218 92 212 72Z', GOLD),
    rock(76, 134, 1),
    leaf(244, 72, 0.7, 10),
    cat(270, 176, 0.56, { mouth: 'open', look: -2 }),
    arrow(28, 70, 28, 120, RED, 5),
  ),
  overcrowd: stage(
    'blue',
    0,
    rect(24, 44, 272, 110, GOLD, 14),
    rect(38, 58, 244, 54, '#dcebf2', 6),
    each(
      [
        [44, 'white'],
        [74, 'ginger'],
        [104, 'navy'],
        [134, 'brown'],
        [164, 'grey'],
        [194, 'white'],
        [224, 'ginger'],
        [250, 'navy'],
      ],
      ([x, f], i) =>
        move(
          `translate(${x - 6} ${72 - (i % 2) * 8}) scale(.42)`,
          head(FURS[f], {
            eyes: i % 3 ? 'open' : 'cry',
            brows: 'sad',
            mouth: 'flat',
          }),
        ),
    ),
    rect(24, 112, 272, 42, GOLD, 10),
    rect(24, 120, 272, 7, RED),
    circle(76, 156, 14, DARK),
    circle(244, 156, 14, DARK),
    cat(110, 46, 0.36, { mouth: 'open', shadow: false }),
    cat(200, 46, 0.36, { ...GREY, mouth: 'open', shadow: false }),
    drops([
      [14, 60],
      [304, 60],
    ]),
  ),
  overdue: stage(
    'rose',
    0,
    rect(36, 24, 100, 90, PAPER, 6),
    rect(36, 24, 100, 22, RED, 6),
    each([0, 1, 2, 3], (i) =>
      each([0, 1, 2], (r) =>
        rect(
          46 + i * 21,
          54 + r * 19,
          14,
          12,
          r * 4 + i < 9 ? '#e8a99c' : STONE,
          2,
        ),
      ),
    ),
    `<circle cx="74" cy="60" r="13" fill="none" stroke="${RED}" stroke-width="3.5"/>`,
    arrow(92, 60, 126, 98, RED, 4),
    cat(218, 168, 1, {
      brows: 'sad',
      mouth: 'open',
      look: -2,
      left: [174, 124],
      right: [262, 96],
    }),
    closed(160, 128, 34, TEAL),
    closed(158, 118, 34, GOLD),
    drops([[262, 44]]),
  ),
  overflow: stage(
    'mint',
    0,
    path('M50 88H270V120Q270 158 232 158H88Q50 158 50 120Z', PAPER),
    path('M50 90Q80 76 110 88T170 86T230 88T270 90V100H50Z', '#8fc0da'),
    path(
      'M50 88Q36 110 40 172H20Q26 96 50 88ZM270 88Q284 110 280 172H300Q294 96 270 88Z',
      '#8fc0da',
    ),
    path('M-20 166Q160 152 340 166V190H-20Z', '#8fc0da'),
    line('M236 76V30H200V46', SLATE, 8),
    line('M200 52V84', '#8fc0da', 9),
    cat(110, 92, 0.62, { brows: 'sad', mouth: 'open', shadow: false }),
    path('M80 88Q110 80 146 88V98H80Z', '#8fc0da'),
  ),
  overlap: stage(
    'lilac',
    0,
    circle(124, 82, 54, '#c95f4ebb'),
    circle(192, 82, 54, '#4f8c8dbb'),
    path('M158 40A54 54 0 0 1 158 124A54 54 0 0 1 158 40Z', '#6b4a66'),
    star(158, 82, 1.1, GOLD),
    arrow(158, 160, 158, 132, DARK, 5),
    cat(50, 176, 0.5, { mouth: 'open', look: 2 }),
  ),
  overtake: stage(
    'green',
    0,
    rect(-100, 60, 520, 96, '#a2a9b9'),
    line('M-20 108H340', PAPER, 4).replace(
      'fill',
      'stroke-dasharray="16 12" fill',
    ),
    car(100, 146, 1.1, TEAL),
    car(214, 94, 1.1, RED),
    dash('M140 70H164M132 84H160', PAPER),
    arrow(250, 40, 300, 40, RED, 6),
    tree(40, 54, 0.6),
    tree(200, 50, 0.5),
  ),
  overthrow: stage(
    'rose',
    0,
    at(
      212,
      164,
      rect(-30, -90, 60, 70, RED, 8) +
        rect(-36, -30, 72, 16, GOLD, 4) +
        rect(-32, -14, 9, 16, GOLD) +
        rect(23, -14, 9, 16, GOLD),
      1,
      26,
    ),
    at(
      246,
      120,
      cat(0, 0, 0.7, {
        ...GREY,
        brows: 'sad',
        mouth: 'open',
        left: [-30, -40],
        right: [30, -60],
        shadow: false,
      }),
      1,
      60,
    ),
    at(300, 40, move('translate(-30 0) scale(.6)', crown), 1, 30),
    each(
      [
        [48, GINGER],
        [110, {}],
      ],
      ([x, l]) =>
        cat(x, 170, 0.82, {
          ...l,
          brows: 'angry',
          mouth: 'open',
          look: 2,
          right: [x + 40, 98],
          left: [x - 34, 82],
        }),
    ),
    flag(14, 90, 60, TEAL),
  ),
  overtime: stage(
    'night',
    0,
    pane(256, 80, 70, 62, '#59689a'),
    moon(256, 48, 10),
    table(170, 174, 240, 48),
    cat(130, 150, 0.94, {
      eyes: 'sly',
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      ...SUIT,
      left: [110, 122],
      right: [160, 120],
      shadow: false,
    }),
    rect(50, 126, 240, 10, WOOD, 4),
    screen(186, 126, 0.9),
    each([0, 1, 2, 3, 4], (i) =>
      rect(228, 120 - i * 7, 38, 6, i % 2 ? PAPER : STONE, 1),
    ),
    clock(40, 40, 22),
    mug(74, 126, 0.8),
    drops([[88, 40, 0.8]]),
  ),
  owl: stage(
    'night',
    0,
    moon(270, 40, 18),
    stars([
      [40, 30],
      [90, 60],
      [220, 30],
    ]),
    line('M-20 150H340', BARK, 13),
    line('M250 150L290 116', BARK, 8),
    at(
      160,
      146,
      oval(0, -46, 42, 48, '#8a6a4a') +
        path('M-36 -78L-30 -108L-8 -90ZM36 -78L30 -108L8 -90Z', '#8a6a4a') +
        oval(0, -34, 26, 32, '#d8b486') +
        line(
          'M-12 -44l6 6l6 -6l6 6l6 -6M-12 -28l6 6l6 -6l6 6l6 -6',
          '#8a6a4a',
          3,
        ) +
        circle(-17, -74, 17, PAPER) +
        circle(17, -74, 17, PAPER) +
        circle(-17, -74, 9, DARK) +
        circle(17, -74, 9, DARK) +
        circle(-14, -77, 3, PAPER) +
        circle(20, -77, 3, PAPER) +
        tri(-6, -66, 6, -66, 0, -52, GOLD) +
        path(
          'M-42 -60Q-56 -30 -34 -6Q-30 -30 -32 -56ZM42 -60Q56 -30 34 -6Q30 -30 32 -56Z',
          '#6f5238',
        ) +
        line('M-12 0V8M12 0V8', GOLD, 6),
    ),
  ),
  pact: stage(
    'sand',
    160,
    table(160, 176, 150, 34),
    cat(74, 168, 0.96, { ...SUIT, mouth: 'smile', look: 2, right: [152, 104] }),
    cat(246, 168, 0.96, {
      ...WHITE,
      ...SUIT,
      mouth: 'smile',
      look: -2,
      left: [168, 104],
    }),
    circle(155, 104, 8, NAVY),
    circle(165, 104, 8, CREAM),
    page(160, 134, 40, 16, 0),
    at(
      160,
      58,
      circle(0, 0, 13, RED) +
        star(0, 0, 0.7, GOLD) +
        path('M-8 10L-12 28L-4 22L0 12ZM8 10L12 28L4 22L0 12Z', RED),
    ),
  ),
  painful: stage(
    'rose',
    160,
    cat(110, 168, 1.06, {
      eyes: 'cry',
      mouth: 'open',
      tears: true,
      right: [190, 110],
    }),
    circle(194, 106, 15, RED),
    hammer(250, 86, 1.2, -60),
    rays(194, 106, 20, RED, 9, 5, 12),
    bolt(150, 40, 0.6, RED),
    line('M214 172V148M206 148H222', SLATE, 5),
  ),
  palace: stage(
    'sky',
    0,
    rect(50, 76, 220, 88, '#f3e3c0'),
    rect(128, 54, 64, 110, '#ecd5a3'),
    path('M124 54Q124 14 160 6Q196 14 196 54Z', GOLD),
    line('M160 6V-6', GOLD, 4),
    each(
      [
        [66, 1],
        [254, 1],
      ],
      ([x]) =>
        rect(x - 16, 56, 32, 108, '#ecd5a3') +
        path(
          `M${x - 19} 56Q${x - 18} 30 ${x} 22Q${x + 18} 30 ${x + 19} 56Z`,
          GOLD,
        ),
    ),
    path('M146 164V128Q160 108 174 128V164Z', BARK),
    each(
      [
        [66, 84],
        [98, 100],
        [222, 100],
        [254, 84],
        [160, 82],
      ],
      ([x, y]) =>
        path(
          `M${x - 7} ${y + 18}V${y}Q${x} ${y - 12} ${x + 7} ${y}V${y + 18}Z`,
          '#6fa6c4',
        ),
    ),
    path('M130 190L146 164H174L190 190Z', RED),
    tree(20, 166, 0.9),
    tree(300, 166, 0.9),
    cat(106, 176, 0.36, { mouth: 'open' }),
  ),
  parade: stage(
    'gold',
    0,
    line('M-20 36Q60 60 140 36T300 36T400 40', RED, 3),
    each([0, 1, 2, 3, 4, 5, 6, 7], (i) =>
      tri(
        10 + i * 40,
        44,
        30 + i * 40,
        44,
        20 + i * 40,
        62,
        [RED, TEAL, GOLD, MAUVE][i % 4],
      ),
    ),
    each(
      [
        [50, GINGER],
        [130, {}],
        [210, WHITE],
        [286, BROWN],
      ],
      ([x, l]) =>
        cat(x, 168, 0.74, {
          ...l,
          eyes: 'happy',
          mouth: 'grin',
          kick: true,
          shirt: RED,
          sleeve: '#ae4d3e',
          right: [x + 28, 106],
          hat:
            rect(26, -14, 48, 34, RED, 4) +
            rect(18, 16, 64, 6, GOLD, 3) +
            line('M50 -14V-28', PAPER, 7),
        }),
    ),
    horn(84, 104, 0.7),
    line('M158 108V60', BARK, 4),
    star(158, 62, 1, GOLD),
    at(214, 142, oval(0, 0, 17, 14, PAPER) + line('M-17 0H17', RED, 3)),
    horn(318, 104, 0.5),
  ),
  paralyze: stage(
    'blue',
    160,
    cat(150, 168, 1.06, {
      brows: 'sad',
      mouth: 'open',
      left: [98, 112],
      right: [202, 112],
      shirt: '#a9c4d4',
      sleeve: '#8fb0c4',
      trousers: '#8fb0c4',
    }),
    snake(268, 170, 1),
    rect(90, 60, 120, 116, '#dcf0f855', 14),
    line('M104 74L116 66M192 160L200 150M106 150L112 160', PAPER, 4),
    dash('M80 60l-8 -8M220 60l8 -8M70 120H58M230 120h12', '#6fa6c4'),
  ),
  parcel: stage(
    'sky',
    0,
    door(262, 166, 72, 130, RED),
    box(176, 170, 74, 56),
    line('M139 142H213M176 114V170', RED, 5),
    path(
      'M176 114Q160 98 158 108Q160 116 176 114Q192 98 194 108Q192 116 176 114Z',
      RED,
    ),
    rect(190, 148, 16, 12, PAPER, 1),
    cat(78, 168, 0.98, {
      mouth: 'grin',
      look: 2,
      right: [134, 128],
      hat: cap(TEAL),
    }),
    cloud(100, 26, PAPER, 0.7),
  ),
  pardon: stage(
    'sand',
    160,
    door(238, 168, 96, 140, SLATE),
    rect(196, 36, 84, 132, '#f5e0a8'),
    line('M196 40V168M280 40V168', DARK, 6),
    cat(238, 168, 0.8, {
      ...GREY,
      eyes: 'happy',
      mouth: 'smile',
      shirt: PAPER,
      sleeve: DARK,
      front: each([88, 98, 108], (y) =>
        line(`M33 ${y}Q50 ${y + 4} 67 ${y}`, DARK, 5),
      ),
    }),
    cat(90, 168, 1, {
      ...SUIT,
      eyes: 'closed',
      mouth: 'smile',
      right: [156, 118],
    }),
    page(162, 104, 34, 42, 6),
    circle(170, 116, 5, RED),
    at(212, 172, line('M-10 0q6 -10 12 0t12 0', SLATE, 4)),
  ),
  passionate: stage(
    'rose',
    160,
    cat(150, 168, 1.06, {
      eyes: 'closed',
      mouth: 'open',
      left: [104, 108],
      right: [172, 128],
      shirt: RED,
      sleeve: '#ae4d3e',
    }),
    mic(172, 122, 1.1, -14),
    heart(150, 156, 1.1, '#f0b0a4'),
    fire(250, 170, 1.3),
    fire(54, 170, 1.1),
    heart(230, 40, 1.4, RED),
    heart(76, 40, 1.1, RED),
    each(
      [
        [250, 60],
        [110, 26],
        [196, 26],
      ],
      ([x, y]) =>
        at(
          x,
          y,
          oval(-4, 8, 6, 4.5, NAVY) + line('M1 7V-10Q8 -8 9 0', NAVY, 3),
        ),
    ),
  ),
  pasture: stage(
    'sky',
    0,
    path('M-1000 110Q-300 80 60 104T340 96T1320 110V400H-1000Z', '#a8c79a'),
    path('M-1000 140Q80 116 320 140T1320 140V400H-1000Z', '#94b887'),
    each(
      [
        [90, 136, 0.8],
        [170, 126, 0.7],
        [240, 140, 0.8],
      ],
      ([x, y, s]) =>
        at(
          x,
          y,
          line('M-11 0V14M11 0V14', DARK, 5) +
            circle(-12, -10, 13, PAPER) +
            circle(5, -17, 15, PAPER) +
            circle(17, -6, 12, PAPER) +
            circle(0, -3, 14, PAPER) +
            oval(-26, -14, 9, 10, DARK) +
            circle(-28, -15, 1.8, PAPER),
          s,
        ),
    ),
    line('M-60 164H400M-60 176H400', BARK, 4),
    each([-30, 20, 70, 120, 170, 220, 270, 320, 370], (x) =>
      rect(x, 154, 7, 34, BARK, 2),
    ),
    sun(270, 34, 15),
    cloud(80, 40, PAPER, 0.9),
  ),
  patrol: stage(
    'night',
    0,
    stars([
      [40, 24],
      [260, 20],
    ]),
    moon(286, 40, 12),
    house(60, 150, 0.9),
    house(150, 150, 0.8, PAPER, TEAL),
    wide(150, 60, '#6b7391'),
    path('M232 114L330 80V170Z', '#f5e6a866'),
    cat(204, 170, 0.9, {
      mouth: 'flat',
      look: 2,
      kick: true,
      right: [232, 122],
      hat: policeHat,
    }),
    rect(228, 108, 16, 10, DARK, 2),
    dotted('M20 172H150', PAPER, 3),
    dog(110, 172, 0.7),
  ),
  peaceful: stage(
    'sky',
    0,
    wide(118, 1200, '#6f9fb8'),
    hill(80, 120, 200, 70, '#a9bfa8'),
    hill(250, 120, 180, 50, SAGE),
    sun(170, 50, 18),
    boat(200, 130, 1),
    path('M-1000 152Q60 136 160 156T1320 150V400H-1000Z', '#a8c79a'),
    cat(84, 172, 0.72, {
      eyes: 'closed',
      mouth: 'smile',
      left: [54, 146],
      right: [114, 146],
    }),
    bird(140, 158, 0.7, PAPER, STONE),
    flower(250, 172, 14, CORAL, 1.2),
    flower(276, 172, 14, GOLD, 1.2),
    line('M40 134H80M250 138H290', PAPER, 2.5),
  ),
  peculiar: stage(
    'lilac',
    160,
    cat(100, 168, 0.98, {
      mouth: 'open',
      look: 2,
      left: [74, 134],
      right: [114, 130],
    }),
    at(
      228,
      168,
      line('M-16 -40V0M16 -40V0', GOLD, 5) +
        line('M-24 0H-8M8 0H24', GOLD, 5) +
        oval(0, -58, 34, 24, TEAL) +
        line('M0 -70V-104', TEAL, 13) +
        circle(0, -110, 16, TEAL) +
        circle(-6, -114, 6, PAPER) +
        circle(8, -114, 6, PAPER) +
        circle(0, -124, 6, PAPER) +
        circle(-6, -114, 2.6, DARK) +
        circle(8, -114, 2.6, DARK) +
        circle(0, -124, 2.6, DARK) +
        path('M-14 -104L-40 -98L-14 -96Z', '#e0793f') +
        path('M32 -62Q60 -80 56 -50Q46 -44 32 -52Z', RED) +
        star(0, -56, 0.8, GOLD) +
        star(-18, -62, 0.5, PAPER) +
        star(18, -50, 0.5, PAPER),
    ),
    question(160, 50, RED),
  ),
  pedestrian: stage(
    'blue',
    0,
    wide(118, 1200, '#8f97a8'),
    each([60, 100, 140, 180, 220], (x) =>
      path(`M${x} 124H${x + 24}L${x + 16} 190H${x - 10}Z`, PAPER),
    ),
    cat(130, 164, 0.84, {
      mouth: 'smile',
      look: 2,
      kick: true,
      right: [160, 112],
      left: [98, 116],
    }),
    car(286, 146, 0.9, RED),
    at(
      34,
      116,
      rect(-13, -76, 26, 50, DARK, 5) +
        circle(0, -64, 7, '#6b4a4a') +
        circle(0, -42, 8, '#7fcf9a') +
        rect(-3, -26, 6, 30, SLATE),
    ),
  ),
  peek: stage(
    'green',
    0,
    move(
      'translate(92 22) scale(.98)',
      head(FURS.navy, { mouth: 'smile', look: 2 }),
    ),
    rect(-60, 100, 236, 90, '#c97a62'),
    line(
      'M-60 118H176M-60 136H176M-60 154H176M-60 172H176M20 100V118M80 100V118M140 100V118M50 118V136M110 118V136M20 136V154M80 136V154M140 136V154M50 154V172M110 154V172',
      '#e6b9a8',
      2.5,
    ),
    rect(-64, 94, 246, 9, '#ae5f4a', 2),
    oval(108, 98, 9, 7, NAVY),
    oval(174, 98, 9, 7, NAVY),
    cat(256, 172, 0.72, { ...WHITE, eyes: 'closed', mouth: 'smile' }),
    gift(292, 172, 0.5, RED),
  ),
  penalize: stage(
    'rose',
    0,
    wide(140, 60, SAGE),
    cat(100, 168, 1, {
      ...GREY,
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [156, 66],
      shirt: DARK,
      sleeve: '#2e3244',
      trousers: DARK,
    }),
    at(158, 46, rect(-13, -22, 26, 36, RED, 2), 1, 8),
    cat(240, 168, 0.96, {
      ...GINGER,
      brows: 'sad',
      mouth: 'open',
      look: -2,
      left: [202, 118],
      right: [278, 118],
    }),
    circle(292, 164, 10, PAPER),
    circle(292, 164, 4, DARK),
    rays(160, 40, 26, RED, 7, 4, 7),
  ),
  penetrate: stage(
    'sand',
    0,
    rect(176, 20, 34, 150, WOOD),
    line('M184 20V170M200 20V170', BARK, 2.5),
    line('M56 92H262', '#b0703c', 7),
    path('M258 78L292 92L258 106Z', SLATE),
    path('M56 92L36 76H58L72 92L58 108H36Z', RED),
    dash('M168 74l-10 -10M168 112l-10 10M218 70l8 -8M218 114l8 8', '#e0793f'),
    cat(76, 178, 0.5, { mouth: 'open', look: 2 }),
  ),
  penguin: stage(
    'snow',
    0,
    sea(150),
    path('M-1000 128H200L230 150L190 176H-1000Z', PAPER),
    at(
      140,
      146,
      oval(0, -46, 34, 46, DARK) +
        oval(0, -38, 23, 36, PAPER) +
        circle(0, -86, 24, DARK) +
        oval(-9, -84, 11, 13, PAPER) +
        oval(9, -84, 11, 13, PAPER) +
        circle(-8, -86, 4, DARK) +
        circle(8, -86, 4, DARK) +
        tri(-7, -80, 7, -80, 0, -70, '#e0a33f') +
        path(
          'M-32 -62Q-56 -44 -50 -18Q-36 -28 -28 -40ZM32 -62Q56 -44 50 -18Q36 -28 28 -40Z',
          DARK,
        ) +
        oval(-13, 0, 13, 5, '#e0a33f') +
        oval(13, 0, 13, 5, '#e0a33f'),
    ),
    at(
      60,
      150,
      oval(0, -22, 17, 23, SLATE) +
        oval(0, -18, 11, 17, PAPER) +
        circle(0, -44, 14, SLATE) +
        circle(-5, -45, 2.4, DARK) +
        circle(5, -45, 2.4, DARK) +
        tri(-4, -41, 4, -41, 0, -35, '#e0a33f'),
    ),
    fish(264, 168, 0.8, CORAL),
    hill(270, 150, 90, 50, PAPER),
    each(
      [
        [40, 40],
        [230, 30],
        [290, 70],
        [110, 20],
      ],
      ([x, y]) => circle(x, y, 3, PAPER),
    ),
  ),
  persecute: stage(
    'storm',
    0,
    cat(160, 170, 0.8, {
      ...WHITE,
      brows: 'sad',
      mouth: 'sad',
      tears: true,
      left: [128, 108],
      right: [192, 108],
    }),
    each(
      [
        [44, GREY, 2],
        [102, GINGER, 2],
        [222, BROWN, -2],
        [280, GREY, -2],
      ],
      ([x, l, d]) =>
        cat(x, 172, 0.84, {
          ...l,
          brows: 'angry',
          mouth: 'open',
          look: d,
          right: d > 0 ? [x + 36, 96] : undefined,
          left: d < 0 ? [x - 36, 96] : undefined,
        }),
    ),
    rock(130, 56, 0.3),
    rock(196, 50, 0.3),
    rock(160, 34, 0.26),
  ),
  pest: stage(
    'sand',
    160,
    sack(214, 168, 2.1, WOOD),
    mouse(262, 170, 1.1),
    mouse(160, 172, 0.9),
    at(214, 90, mouse(0, 0, 0.8)),
    each(
      [
        [180, 132],
        [236, 126],
        [204, 160],
        [250, 152],
      ],
      ([x, y]) =>
        at(
          x,
          y,
          oval(0, 0, 7, 5, DARK) +
            circle(-7, 0, 3.4, DARK) +
            line('M-4 -4L-7 -10M2 -4V-10M-4 4L-7 10M2 4V10', DARK, 1.8),
        ),
    ),
    cat(70, 168, 0.96, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [38, 108],
      right: [104, 108],
    }),
  ),
  petition: stage(
    'blue',
    160,
    rect(180, 16, 90, 126, PAPER, 3),
    text(190, 28, [70, 56], 11, SLATE, 4),
    each([56, 72, 88, 104, 120], (y, i) =>
      line(
        `M192 ${y}q6 -8 12 0t12 0t12 0${i % 2 ? 't12 0' : ''}`,
        [NAVY, RED, TEAL, MAUVE, BARK][i],
        3,
      ),
    ),
    cat(110, 168, 0.94, {
      mouth: 'smile',
      look: 2,
      right: [186, 118],
      left: [70, 128],
    }),
    line('M186 118L198 122', GOLD, 5),
    each(
      [
        [34, WHITE],
        [286, GINGER],
      ],
      ([x, l]) =>
        cat(x, 174, 0.62, { ...l, mouth: 'smile', look: x < 100 ? 2 : -2 }),
    ),
  ),
  pierce: stage(
    'rose',
    200,
    circle(222, 90, 52, RED),
    circle(222, 90, 37, PAPER),
    circle(222, 90, 22, RED),
    circle(222, 90, 8, PAPER),
    line('M130 104L268 82', WOOD, 6),
    path('M262 72L292 78L266 94Z', SLATE),
    path('M130 104L112 94L122 106L114 118Z', TEAL),
    cat(66, 168, 0.96, { mouth: 'open', look: 2, right: [104, 118] }),
    dash('M206 66l-6 -10M236 112l8 8', GOLD),
    line('M190 140L180 170M254 140L264 170', BARK, 6),
  ),
  pigeon: stage(
    'sky',
    0,
    wide(144, 60, '#b9c0cc'),
    at(
      170,
      140,
      oval(0, -30, 46, 28, '#98a0b3') +
        circle(-40, -66, 19, '#7d869c') +
        path('M-56 -60Q-60 -30 -30 -20L-20 -52Z', '#6f9a8c') +
        path('M-12 -48Q40 -64 66 -26Q30 -10 -4 -20Z', '#7d869c') +
        line('M20 -44L30 -20M34 -42L42 -22', '#5a6278', 4) +
        path('M40 -36L82 -26L78 -12L38 -18Z', '#5a6278') +
        circle(-44, -70, 5, '#e0793f') +
        circle(-44, -70, 2.4, DARK) +
        path('M-58 -68L-72 -62L-58 -60Z', GOLD) +
        line('M-8 -4V14M8 -4V14', CORAL, 5) +
        line('M-16 14H0M2 14H18', CORAL, 4),
    ),
    each(
      [
        [90, 160],
        [104, 166],
        [82, 168],
        [116, 158],
      ],
      ([x, y]) => circle(x, y, 3, GOLD),
    ),
    cat(280, 174, 0.62, { mouth: 'smile', look: -2, left: [252, 128] }),
    tree(40, 146, 1),
  ),
  pillar: stage(
    'sand',
    0,
    rect(20, 16, 280, 18, STONE, 2),
    path('M20 16L160 -20L300 16Z', '#e2e5eb'),
    each(
      [48, 104, 216, 272],
      (x) =>
        rect(x - 13, 42, 26, 118, PAPER) +
        line(`M${x - 6} 44V158M${x + 6} 44V158`, STONE, 3) +
        rect(x - 18, 34, 36, 9, STONE, 2) +
        rect(x - 18, 156, 36, 10, STONE, 2),
    ),
    rect(10, 164, 300, 12, STONE, 2),
    cat(160, 166, 0.78, { mouth: 'open', look: 2, shadow: false }),
  ),
  pinch: stage(
    'rose',
    160,
    cat(104, 168, 1.04, {
      ...GREY,
      mouth: 'smirk',
      eyes: 'sly',
      look: 2,
      right: [172, 110],
    }),
    cat(228, 168, 1, { eyes: 'cry', mouth: 'open' }),
    oval(180, 110, 15, 8, NAVY),
    circle(174, 104, 7, '#8d95a8'),
    circle(174, 116, 7, '#8d95a8'),
    dash('M170 90l-6 -10M182 88V76M170 130l-6 10', RED),
  ),
  pioneer: stage(
    'gold',
    0,
    wide(140, 1200, '#c9b06a'),
    hill(250, 142, 180, 70, '#a9bfa8', PAPER),
    dotted('M-20 168H130', BARK, 4),
    cat(160, 168, 0.94, {
      mouth: 'smile',
      look: 2,
      left: [124, 130],
      right: [204, 88],
      hat:
        path('M20 24Q24 -4 50 -4Q76 -4 80 24Z', BARK) +
        oval(50, 25, 48, 7, BARK),
    }),
    flag(206, 124, 96, RED),
    rect(92, 112, 26, 36, TEAL, 7),
    sun(60, 40, 16),
    cactus(294, 168, 0.7),
    cat(36, 172, 0.4, { ...WHITE, look: 2 }),
  ),
}
