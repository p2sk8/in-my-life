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
  stack,
  text,
  question,
  cloud,
  heart,
  star,
  tri,
  at,
  drops,
  fish,
  tick,
  cross,
  arrow,
  bubble,
  thought,
  table,
  box,
  house,
  tree,
  car,
  jar,
  cake,
  flower,
  rays,
  sun,
  helmet,
  glasses,
  topHat,
  SUIT,
  stage,
  sea,
  moon,
  stars,
  closed,
  page,
  ladder,
  key,
  lock,
  hammer,
  bird,
  butterfly,
  mug,
  bowl,
  plate,
  flag,
  cage,
  leaf,
  horn,
  mic,
  lens,
  medal,
  gift,
  bolt,
  thermometer,
  cap,
  DOCTOR,
} from './art.mjs'
import { dotted, ring, curve, note, pine, bush, building } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const LAB = { shirt: PAPER, sleeve: '#e6eaf0' }
const desk = (x, y, w) =>
  rect(x + 8, y, w - 16, 180 - y, WOOD) + rect(x, y - 9, w, 11, BARK, 2)
const shoe = (x, y, s, c) =>
  at(
    x,
    y,
    path('M-30 0V-26H-8Q0 -12 22 -10Q32 -8 32 0Z', c) +
      rect(-32, -2, 66, 7, PAPER, 3),
    s,
  )
export const WORDS_ZZH = {
  education: stage(
    'green',
    0,
    rect(120, 14, 180, 76, '#4f7a5c', 5),
    text(138, 30, [90, 130, 70], 18, PAPER, 5),
    cat(74, 150, 0.98, {
      ...GREY,
      mouth: 'smile',
      look: 2,
      hat: glasses(DARK),
      right: [128, 74],
      shadow: false,
    }),
    each(
      [160, 220, 280],
      (x, i) =>
        cat(x, 178, 0.68, {
          ...[{}, WHITE, GINGER][i],
          mouth: 'smile',
          look: -2,
        }) + closed(x, 172, 26, [RED, TEAL, GOLD][i]),
    ),
  ),
  delivery: stage(
    'sky',
    0,
    house(270, 166, 1.2),
    cat(170, 172, 0.98, {
      ...HAPPY,
      look: 2,
      hat: cap(RED),
      shirt: RED,
      sleeve: '#ae4d3e',
      right: [210, 130],
      left: [190, 130],
    }),
    box(204, 142, 44, 34),
    rect(16, 90, 80, 62, PAPER, 4),
    path('M98 106H122L136 124V152H98Z', RED),
    circle(40, 156, 11, DARK),
    circle(112, 156, 11, DARK),
  ),
  freedom: stage(
    'sky',
    0,
    sun(280, 30, 13),
    cage(80, 160, 90, 96),
    bird(200, 60, 1.6),
    dotted('M110 100Q140 60 176 62', RED),
    path('M126 90L160 80V130L126 146Z', SLATE),
    cloud(260, 100, PAPER, 0.8),
  ),
  secure: stage(
    'grey',
    160,
    rect(90, 20, 140, 136, SLATE, 8),
    rect(102, 32, 116, 112, '#6b7389', 5),
    circle(160, 88, 30, STONE),
    line('M160 62V114M134 88H186', DARK, 6),
    circle(160, 88, 9, DARK),
    lock(260, 130, 1.3),
    coin(50, 146, 12),
    tick(270, 50, 1.4),
  ),
  division: stage(
    'gold',
    160,
    circle(90, 88, 54, '#e0b06a'),
    arrow(152, 88, 180, 88, SLATE, 6),
    each(
      [
        [-7, -7, 180],
        [7, -7, 270],
        [7, 7, 0],
        [-7, 7, 90],
      ],
      ([a, b, r]) =>
        at(246 + a, 88 + b, path('M0 0H46A46 46 0 0 1 0 46Z', '#e0b06a'), 1, r),
    ),
  ),
  grade: stage(
    'mint',
    0,
    each(
      [
        [60, 0.56, 1],
        [150, 0.74, 2],
        [250, 0.92, 3],
      ],
      ([x, s, k]) =>
        cat(x, 170, s, { ...HAPPY }) +
        each(
          Array.from({ length: k }, (_, i) => i),
          (i) => star(x - (k - 1) * 9 + i * 18, 170 - s * 118 - 14, 0.9, GOLD),
        ),
    ),
  ),
  theme: stage(
    'lilac',
    160,
    each(
      [
        [90, 54],
        [90, 122],
        [230, 54],
        [230, 122],
      ],
      ([x, y]) =>
        rect(x - 34, y - 24, 68, 48, PAPER, 4) + heart(x, y, 0.9, RED),
    ),
    circle(160, 88, 30, RED),
    heart(160, 88, 1.3, PAPER),
    line(
      'M136 74L124 66M136 104L124 112M184 74L196 66M184 104L196 112',
      SLATE,
      4,
    ),
  ),
  license: stage(
    'sky',
    160,
    at(
      130,
      80,
      rect(-70, -44, 140, 88, PAPER, 9) +
        rect(-70, -44, 140, 18, TEAL, 9) +
        rect(-60, -18, 42, 50, '#cfe3ec', 3) +
        move(
          'translate(-58 -12) scale(.38)',
          head(FURS.navy, { mouth: 'smile' }),
        ) +
        text(-8, -14, [64, 50, 60], 13, SLATE, 5) +
        star(48, 30, 0.8, GOLD),
      1.1,
      -6,
    ),
    car(260, 156, 1.1, RED),
  ),
  honor: stage(
    'gold',
    0,
    cat(180, 142, 1, { ...HAPPY, shadow: false }),
    rect(130, 140, 100, 40, STONE, 3),
    medal(180, 122, 0.9),
    each(
      [
        [50, WHITE],
        [280, GREY],
      ],
      ([x, l]) =>
        cat(x, 174, 0.8, {
          ...l,
          eyes: 'closed',
          mouth: 'smile',
          look: x < 160 ? 2 : -2,
          right: x < 160 ? [x + 34, 70] : undefined,
          left: x > 160 ? [x - 34, 70] : undefined,
        }),
    ),
    rays(180, 80, 60, '#f0b93a', 10, 4, 10),
  ),
  sudden: stage(
    'rose',
    160,
    box(200, 160, 80, 60),
    cat(74, 170, 0.98, {
      eyes: 'open',
      mouth: 'open',
      look: 2,
      left: [40, 90],
      right: [110, 90],
    }),
    line('M200 100Q180 90 200 80T200 60', SLATE, 5),
    move('translate(180 14) scale(.44)', head(FURS.white, { ...GRIN })),
    path(
      'M160 100L140 84L156 76L176 98ZM240 100L262 84L246 76L226 98Z',
      '#c9a06d',
    ),
    rays(200, 54, 32, RED, 9, 4, 9),
  ),
  instruction: stage(
    'sand',
    160,
    rect(56, 14, 208, 142, PAPER, 6),
    each(
      [
        [90, 50, 1],
        [190, 50, 2],
        [90, 118, 3],
        [190, 118, 4],
      ],
      ([x, y, k]) =>
        circle(x - 22, y - 18, 7, RED) +
        rect(x - 6, y + 8, 40, 6, k > 0 ? WOOD : PAPER) +
        (k > 1
          ? line(
              `M${x} ${y + 14}V${y + 30}M${x + 28} ${y + 14}V${y + 30}`,
              BARK,
              5,
            )
          : '') +
        (k > 2 ? rect(x - 6, y - 20, 6, 28, WOOD) : '') +
        (k > 3
          ? move(
              `translate(${x + 2} ${y - 18}) scale(.27)`,
              head(FURS.navy, HAPPY),
            )
          : ''),
    ),
    arrow(140, 60, 160, 60, SLATE, 4),
    arrow(140, 126, 160, 126, SLATE, 4),
  ),
  faith: stage(
    'night',
    160,
    tri(230, 50, 60, 180, 190, 180, '#a3a9bd'),
    cat(120, 170, 1.08, {
      eyes: 'closed',
      mouth: 'smile',
      left: [110, 130],
      right: [130, 130],
    }),
    rays(230, 50, 18, '#f5cf6b', 12, 5, 16),
    circle(230, 50, 14, '#fbe896'),
  ),
  mission: stage(
    'night',
    0,
    moon(270, 40, 24),
    at(
      150,
      90,
      path('M0 -50Q24 -30 18 12H-18Q-24 -30 0 -50Z', PAPER) +
        circle(0, -16, 8, '#8fc0da') +
        path('M-18 -4L-34 18L-18 10ZM18 -4L34 18L18 10Z', RED),
      1,
      50,
    ),
    dotted('M40 170Q70 130 120 112', PAPER),
    stars([
      [40, 30],
      [100, 24],
      [200, 20],
      [60, 90],
    ]),
    ring(270, 40, 34, RED, 4),
  ),
  poetry: stage(
    'rose',
    160,
    page(130, 90, 100, 130, -3),
    rect(92, 36, 78, 100, PAPER),
    text(100, 40, [50, 62, 44, 58], 11, SLATE, 4),
    text(100, 94, [54, 40, 60, 48], 11, SLATE, 4),
    flower(196, 160, 30, CORAL, 1.8),
    heart(230, 40, 1.1, RED),
    at(260, 90, path('M-6 50L10 -10Q20 -50 40 -60Q46 -30 24 0L2 52Z', SKY), 1),
  ),
  gesture: stage(
    'gold',
    160,
    cat(90, 170, 1.04, { ...HAPPY, look: 2, left: [44, 84] }),
    cat(236, 170, 1, {
      ...WHITE,
      mouth: 'flat',
      left: [180, 112],
      right: [292, 112],
    }),
    curve('M28 62q-10 12 -8 26M60 56q8 8 8 16', RED, 5),
    curve('M172 92q-8 8 -8 18M300 92q8 8 8 18', RED, 5),
  ),
  friendship: stage(
    'green',
    0,
    wide(144, 60, SAGE),
    cat(120, 172, 1, { ...HAPPY, look: 2, right: [186, 130] }),
    cat(200, 172, 1, { ...GINGER, ...HAPPY, look: -2, left: [134, 130] }),
    heart(160, 34, 1.2, RED),
    tree(290, 160, 1),
    sun(40, 34, 12),
  ),
  fortune: stage(
    'gold',
    160,
    at(
      110,
      84,
      each([0, 90, 180, 270], (a) =>
        at(
          0,
          0,
          path(
            'M0 0Q-34 -18 -20 -40Q-6 -50 0 -34Q6 -50 20 -40Q34 -18 0 0Z',
            '#5c9068',
          ),
          1,
          a,
        ),
      ) + curve('M4 6Q16 50 30 64', '#4a8455', 6),
    ),
    stack(220, 156, 6),
    stack(252, 156, 4),
    stack(284, 156, 7),
    star(240, 60, 1.4, GOLD),
  ),
  contest: stage(
    'rose',
    0,
    each(
      [
        [60, {}, 1],
        [160, WHITE, 1.5],
        [260, GINGER, 0.8],
      ],
      ([x, l, s]) =>
        cat(x, 124, 0.7, { ...l, mouth: 'smile', shadow: false }) +
        rect(x - 40, 128, 80, 50, WOOD, 3) +
        cake(x, 128, s * 0.7),
    ),
    medal(160, 160, 0.8),
    question(60, 160, PAPER),
    question(260, 160, PAPER),
  ),
  inspire: stage(
    'lilac',
    160,
    cat(80, 170, 0.8, { eyes: 'open', mouth: 'smile', look: 2 }),
    rect(166, 24, 120, 90, GOLD, 4),
    rect(174, 32, 104, 74, PAPER),
    cat(226, 104, 0.52, { ...WHITE, ...GRIN, kick: true, shadow: false }),
    star(250, 46, 0.7, GOLD),
    thought(80, 34, 62, 40, 80, 70, PAPER),
    move('translate(66 20) scale(.28)', head(FURS.navy, GRIN)),
    star(98, 28, 0.6, GOLD),
  ),
  evaluate: stage(
    'sky',
    0,
    desk(120, 140, 190),
    cat(80, 172, 1.02, {
      ...GREY,
      mouth: 'flat',
      look: 2,
      hat: glasses(DARK),
      right: [150, 112],
    }),
    each(
      [
        [170, 3],
        [240, 2],
      ],
      ([x, k], j) =>
        circle(x, 112, 17, j ? GOLD : RED) +
        leaf(x + 4, 94, 0.7, 50) +
        each([0, 1, 2], (i) =>
          star(x - 18 + i * 18, 60, 0.7, i < k ? GOLD : PAPER),
        ),
    ),
  ),
  emotional: stage(
    'blue',
    0,
    rect(190, 20, 110, 72, DARK, 6),
    rect(198, 28, 94, 56, '#e8a9b4', 3),
    heart(245, 56, 2, RED),
    cat(100, 172, 1.06, { eyes: 'cry', brows: 'sad', mouth: 'smile', look: 2 }),
    drops([
      [78, 114],
      [120, 116],
    ]),
    box(180, 172, 44, 24, PAPER),
    path('M170 148Q180 126 190 148Z', PAPER),
  ),
  construct: stage(
    'sand',
    0,
    rect(110, 120, 120, 54, '#c97a62'),
    rect(110, 80, 60, 42, '#c97a62'),
    line('M110 96H170M110 112H170M110 138H230M110 156H230', '#a85f4a', 2.5),
    line('M270 172V14H150M270 34L230 14', GOLD, 8),
    line('M170 14V44', SLATE, 3),
    rect(152, 44, 36, 14, SLATE, 2),
    cat(60, 172, 0.9, {
      mouth: 'smile',
      look: 2,
      hat: helmet(GOLD),
      right: [104, 118],
    }),
  ),
  rare: stage(
    'mint',
    160,
    each(
      Array.from({ length: 14 }, (_, i) => i),
      (i) =>
        i === 9
          ? butterfly(188, 90, 1.7, GOLD)
          : butterfly(
              48 + (i % 5) * 54,
              34 + Math.floor(i / 5) * 54,
              0.8,
              STONE,
            ),
    ),
    ring(188, 90, 33, RED, 5),
  ),
  motion: stage(
    'sky',
    160,
    `<g opacity=".25">${circle(60, 60, 20, RED)}</g><g opacity=".45">${circle(120, 120, 20, RED)}</g><g opacity=".7">${circle(180, 60, 20, RED)}</g>${circle(244, 116, 20, RED)}`,
    dotted('M60 60L120 130L180 50L244 116', SLATE),
  ),
  embarrass: stage(
    'rose',
    0,
    cat(130, 172, 1.08, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'flat',
      left: [104, 94],
      right: [156, 94],
    }),
    circle(96, 100, 9, RED),
    circle(164, 100, 9, RED),
    each(
      [
        [240, WHITE],
        [290, GINGER],
      ],
      ([x, l]) => cat(x, 176, 0.68, { ...l, ...GRIN, look: -2 }),
    ),
    at(188, 164, path('M-22 0Q-20 -14 0 -14Q20 -14 24 0Z', '#e0913a'), 1),
  ),
  strengthen: stage(
    'sand',
    160,
    each(
      [
        [80, 10, 26],
        [160, 22, 34],
        [246, 40, 44],
      ],
      ([x, w, r]) =>
        rect(x - w / 2, 44, w, 112, WOOD, 3) +
        rect(x - r, 36, r * 2, 10, BARK, 2),
    ),
    arrow(104, 100, 130, 100, RED, 6),
    arrow(180, 100, 212, 100, RED, 6),
  ),
  equipment: stage(
    'green',
    160,
    rect(60, 124, 200, 34, RED, 5),
    rect(60, 118, 200, 10, '#ae4d3e', 3),
    hammer(90, 90, 1.2, 0),
    ladder(250, 118, 100),
    at(150, 84, line('M0 34V-10', SLATE, 8) + ring(0, -22, 11, SLATE, 7)),
    at(200, 84, line('M0 34V4', BARK, 11) + line('M0 4V-34', SLATE, 5)),
  ),
  announce: stage(
    'gold',
    0,
    cat(80, 172, 1.02, { mouth: 'open', look: 2, right: [128, 112] }),
    horn(150, 100, 1.3),
    each(
      [
        [230, WHITE],
        [286, GREY],
      ],
      ([x, l]) =>
        cat(x, 176, 0.7, { ...l, eyes: 'open', mouth: 'smile', look: -2 }),
    ),
    curve('M196 80q12 18 0 38M212 68q20 30 0 62', RED, 5),
  ),
  entertainment: stage(
    'night',
    0,
    path('M-10 -10H60Q56 90 20 170H-10ZM330 -10H260Q264 90 300 170H330Z', RED),
    rect(-60, 156, 440, 40, BARK),
    cat(120, 160, 0.86, {
      ...GRIN,
      hat: topHat,
      left: [84, 80],
      right: [156, 80],
      shadow: false,
    }),
    each(
      [
        [92, 50],
        [120, 24],
        [148, 50],
      ],
      ([x, y], i) => circle(x, y, 8, [RED, GOLD, TEAL][i]),
    ),
    cat(210, 160, 0.86, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'open',
      shadow: false,
      right: [236, 118],
    }),
    mic(232, 108, 0.6),
    note(250, 50, GOLD),
  ),
  annual: stage(
    'sky',
    160,
    each([0, 1, 2], (i) =>
      at(
        64 + i * 96,
        90,
        rect(-34, -44, 68, 84, PAPER, 5) +
          rect(-34, -44, 68, 18, RED, 5) +
          pine(0, 32, 0.8) +
          star(0, -20, 0.6, GOLD),
      ),
    ),
    arrow(100, 26, 130, 26, SLATE, 6),
    arrow(196, 26, 226, 26, SLATE, 6),
  ),
  extra: stage(
    'mint',
    160,
    each(
      [
        [70, 60],
        [110, 60],
        [70, 100],
        [110, 100],
      ],
      ([x, y]) => circle(x, y, 16, TEAL),
    ),
    `<rect x="44" y="34" width="92" height="92" rx="8" fill="none" stroke="${SLATE}" stroke-width="5"/>`,
    line('M168 80H196M182 66V94', DARK, 7),
    circle(236, 80, 19, RED),
    arrow(236, 14, 236, 48, RED, 6),
  ),
  perfect: stage(
    'rose',
    160,
    each(
      [[0]],
      () =>
        circle(150, 88, 58, PAPER) +
        ring(150, 88, 44, RED, 13) +
        circle(150, 88, 15, RED),
    ),
    line('M150 88L230 34', BARK, 6),
    tri(150, 88, 164, 84, 158, 74, DARK),
    path('M226 30L246 14L250 26L262 28L238 44Z', TEAL),
    star(270, 110, 1.4, GOLD),
  ),
  satisfy: stage(
    'sand',
    0,
    cat(150, 172, 1.1, {
      eyes: 'closed',
      mouth: 'smile',
      left: [138, 142],
      right: [162, 142],
    }),
    table(256, 172, 100, 50),
    plate(256, 120, 64),
    circle(246, 114, 3, WOOD),
    circle(262, 114, 3, WOOD),
    heart(210, 50, 0.9, RED),
    tick(80, 60, 1.4),
  ),
  cool: stage(
    'sky',
    0,
    cat(110, 172, 1.04, { ...HAPPY, look: 2 }),
    line('M250 172V110', SLATE, 7),
    rect(226, 168, 48, 7, SLATE, 3),
    circle(250, 80, 38, PAPER),
    each([0, 120, 240], (a) =>
      at(250, 80, path('M0 0Q-18 -14 -8 -32Q10 -32 0 0Z', TEAL), 1, a),
    ),
    circle(250, 80, 6, DARK),
    ring(250, 80, 38, SLATE, 4),
    curve('M200 60q-14 -8 -26 0t-24 0M200 90q-14 -8 -26 0t-24 0', PAPER, 5),
    thermometer(40, 80, 0.9),
  ),
  sight: stage(
    'gold',
    160,
    path('M50 88Q160 -4 270 88Q160 180 50 88Z', PAPER),
    circle(160, 88, 42, TEAL),
    circle(160, 88, 20, DARK),
    circle(174, 74, 7, PAPER),
  ),
  locate: stage(
    'green',
    160,
    path('M40 30L110 16L190 34L270 18V146L190 160L110 142L40 156Z', PAPER),
    path('M110 16L190 34V160L110 142Z', '#e6ead9'),
    dotted('M60 130Q100 80 140 110T206 70', RED),
    cross(212, 64, 1.4),
    lens(212, 64, 1.7),
    house(80, 70, 0.4),
  ),
  selection: stage(
    'lilac',
    0,
    table(200, 172, 210, 56),
    each(
      [
        [116, RED],
        [150, GOLD],
        [184, TEAL],
        [218, MAUVE],
        [252, SAGE],
        [284, CORAL],
      ],
      ([x, c]) => shoe(x, 112, 0.44, c),
    ),
    cat(56, 172, 0.92, { mouth: 'flat', look: 2, right: [100, 118] }),
    question(120, 50, SLATE),
  ),
  inform: stage(
    'blue',
    0,
    rect(120, 16, 184, 120, DARK, 8),
    rect(130, 26, 164, 100, SKY, 3),
    cat(186, 126, 0.68, { ...SUIT, mouth: 'open', shadow: false }),
    rect(130, 106, 164, 20, RED),
    text(140, 113, [100], 10, PAPER, 6),
    sun(254, 60, 12),
    cat(60, 174, 0.86, { mouth: 'smile', look: 2 }),
    line('M190 136V156M234 136V156', DARK, 7),
  ),
  communicate: stage(
    'mint',
    160,
    cat(66, 170, 0.92, { mouth: 'open', look: 2, right: [106, 110] }),
    cat(254, 170, 0.92, {
      ...WHITE,
      mouth: 'open',
      look: -2,
      left: [214, 110],
    }),
    bubble(112, 40, 76, 40, 92, 70, RED),
    bubble(208, 40, 76, 40, 228, 70, TEAL),
    text(88, 34, [48, 30], 11, PAPER, 5),
    text(184, 34, [48, 30], 11, PAPER, 5),
    arrow(136, 100, 184, 100, SLATE, 5),
    arrow(184, 118, 136, 118, SLATE, 5),
  ),
  chemical: stage(
    'lilac',
    160,
    at(
      110,
      150,
      path('M-12 -110H12V-66L46 0H-46L-12 -66Z', PAPER) +
        path('M-30 -32H30L46 0H-46Z', SAGE),
    ),
    at(
      230,
      100,
      rect(-30, -44, 60, 100, GOLD, 6) +
        rect(-14, -58, 28, 16, DARK, 3) +
        path('M0 -30L22 14H-22Z', PAPER) +
        line('M0 -14V0', DARK, 5) +
        circle(0, 8, 2.6, DARK),
    ),
    each(
      [
        [104, 26],
        [118, 16],
        [98, 10],
      ],
      ([x, y]) => circle(x, y, 5, SAGE),
    ),
  ),
  capture: stage(
    'green',
    0,
    cat(80, 172, 1.02, { ...GRIN, look: 2, right: [150, 74], left: [130, 96] }),
    line('M130 98L190 60', BARK, 6),
    ring(216, 90, 38, SLATE, 5),
    path('M180 96Q190 170 220 168Q250 160 252 96Z', '#ffffff88'),
    butterfly(216, 124, 1.4, CORAL),
    line(
      'M188 110H248M192 130H244M202 150H234M204 98V164M228 98V164',
      PAPER,
      2,
    ),
  ),
  grateful: stage(
    'rose',
    160,
    cat(110, 170, 1.08, {
      ...HAPPY,
      look: 2,
      left: [100, 130],
      right: [124, 130],
    }),
    gift(200, 160, 1),
    cat(266, 170, 0.8, { ...WHITE, mouth: 'smile', look: -2 }),
    heart(160, 40, 1.2, RED),
    heart(196, 60, 0.7, RED),
  ),
  distribute: stage(
    'gold',
    0,
    cat(70, 172, 1, { ...HAPPY, look: 2, hat: cap(TEAL), right: [130, 112] }),
    box(110, 172, 50, 40),
    each(
      [
        [186, WHITE],
        [240, GINGER],
        [294, GREY],
      ],
      ([x, l]) =>
        cat(x, 174, 0.7, { ...l, mouth: 'smile', look: -2 }) +
        at(
          x,
          150,
          oval(0, 0, 13, 7, '#d9a45a') +
            line('M-5 -3L-2 3M2 -3L5 3', '#f0cf94', 2),
        ),
    ),
  ),
  spare: stage(
    'sky',
    0,
    wide(148, 60, '#8d95a8'),
    car(110, 166, 1.9, RED),
    circle(250, 130, 34, DARK),
    circle(250, 130, 17, STONE),
    circle(250, 130, 6, DARK),
    arrow(250, 50, 250, 88, RED, 8),
  ),
  mad: stage(
    'rose',
    160,
    cat(160, 170, 1.16, {
      brows: 'angry',
      mouth: 'open',
      left: [106, 130],
      right: [214, 130],
    }),
    circle(116, 100, 9, RED),
    circle(204, 100, 9, RED),
    curve('M116 40q-12 -10 -2 -24M204 40q12 -10 2 -24', SLATE, 6),
    bolt(60, 60, 1, RED),
    bolt(260, 60, 1, RED),
  ),
  impress: stage(
    'lilac',
    0,
    cat(90, 172, 1, { ...GRIN, left: [54, 60], right: [126, 60] }),
    line('M40 56H140', SLATE, 6),
    circle(38, 56, 16, DARK),
    circle(142, 56, 16, DARK),
    each(
      [
        [210, WHITE],
        [270, GINGER],
      ],
      ([x, l]) =>
        cat(x, 174, 0.8, { ...l, eyes: 'open', mouth: 'open', look: -2 }),
    ),
    star(210, 50, 1, GOLD),
    star(240, 36, 1.2, GOLD),
    star(270, 50, 1, GOLD),
  ),
  import: stage(
    'sky',
    0,
    sea(130),
    path('M200 120H1320V400H180Z', '#ecd9a8'),
    path('M30 126H170L152 152H48Z', SLATE),
    each(
      [
        [46, RED],
        [76, TEAL],
        [106, GOLD],
        [60, MAUVE],
        [92, SAGE],
      ],
      ([x, c], i) => rect(x, i < 3 ? 108 : 90, 28, 17, c, 2),
    ),
    arrow(176, 100, 230, 100, RED, 8),
    flag(270, 124, 84, RED),
    house(296, 130, 0.5),
  ),
  relief: stage(
    'mint',
    160,
    cat(150, 170, 1.12, { eyes: 'closed', mouth: 'smile', right: [184, 80] }),
    drops([[196, 60]]),
    curve('M206 112q12 -10 24 0t24 0', PAPER, 6),
    page(60, 80, 46, 60, -6),
    tick(60, 80, 1.3),
  ),
  both: stage(
    'gold',
    160,
    each(
      [
        [110, RED],
        [210, TEAL],
      ],
      ([x, c]) => mug(x, 140, 2, c) + arrow(x, 24, x, 70, SLATE, 8),
    ),
  ),
  own: stage(
    'green',
    0,
    house(200, 166, 1.8),
    cat(80, 172, 0.98, {
      ...HAPPY,
      look: 2,
      right: [128, 104],
      left: [66, 128],
    }),
    key(136, 92, 1.1),
    heart(200, 60, 0.9, PAPER),
  ),
  none: stage(
    'sand',
    160,
    each([70, 130, 190, 250], (x) => jar(x, 130, 46, 70)),
    rect(30, 130, 260, 10, WOOD),
    cross(160, 158, 1),
    question(160, 30, SLATE),
  ),
  gain: stage(
    'green',
    160,
    each(
      [
        [70, 2],
        [130, 4],
        [190, 7],
        [250, 11],
      ],
      ([x, k]) => stack(x, 158, k),
    ),
    arrow(60, 110, 220, 40, RED, 8),
  ),
  solve: stage(
    'mint',
    160,
    at(
      110,
      88,
      rect(-50, -50, 100, 100, TEAL, 5) +
        path('M50 -16A16 16 0 0 0 50 16Z', PAPER) +
        line('M0 -50V50M-50 0H50', '#3f746f', 3),
    ),
    cat(236, 170, 1, { ...GRIN, look: -2, left: [180, 92] }),
    at(182, 88, circle(0, 0, 14, RED)),
    circle(236, 24, 12, '#fbe07a'),
    rays(236, 24, 15, GOLD, 8, 3, 6),
  ),
  recognize: stage(
    'gold',
    160,
    cat(80, 170, 1, { eyes: 'open', mouth: 'open', look: 2, right: [130, 90] }),
    cat(254, 170, 0.98, { ...GINGER, ...HAPPY, look: -2 }),
    thought(140, 34, 72, 48, 112, 66, PAPER),
    move('translate(122 16) scale(.36)', head(FURS.ginger, { mouth: 'smile' })),
    tick(196, 50, 1.2),
  ),
  observe: stage(
    'green',
    0,
    bush(70, 178, 1.6, SAGE),
    cat(80, 160, 0.92, {
      mouth: 'flat',
      look: 2,
      shadow: false,
      right: [110, 92],
    }),
    at(118, 86, rect(-14, -10, 36, 20, DARK, 5)),
    bush(70, 184, 1.4, '#6b9a76'),
    tree(260, 170, 1.8),
    bird(236, 66, 1.1, CORAL, RED),
    dotted('M144 84L216 70', SLATE),
  ),
  examine: stage(
    'blue',
    160,
    cat(90, 170, 1.04, {
      ...DOCTOR,
      mouth: 'flat',
      look: 2,
      right: [178, 122],
    }),
    cat(230, 170, 0.98, { ...WHITE, mouth: 'smile', look: -2 }),
    circle(184, 126, 8, SLATE),
    curve('M100 122Q130 160 180 128', DARK, 4),
  ),
  demonstrate: stage(
    'sand',
    0,
    table(210, 172, 120, 56),
    at(
      210,
      116,
      rect(-26, -20, 52, 20, SLATE, 4) +
        path('M-20 -20L-14 -60H14L20 -20Z', '#cfe9f2') +
        rect(-16, -68, 32, 9, SLATE, 3) +
        each(
          [
            [-6, -30, RED],
            [6, -36, GOLD],
            [0, -46, SAGE],
          ],
          ([a, b, c]) => circle(a, b, 6, c),
        ),
    ),
    cat(100, 172, 1.02, { ...SUIT, mouth: 'open', look: 2, right: [176, 92] }),
    each([[290, WHITE]], ([x, l]) =>
      cat(x, 176, 0.7, { ...l, eyes: 'open', mouth: 'open', look: -2 }),
    ),
  ),
  avoid: stage(
    'grey',
    0,
    wide(140, 60, '#a2a9b9'),
    oval(150, 166, 44, 10, '#6fa6c4'),
    dotted('M40 150Q90 100 150 110T270 150', RED),
    cat(150, 126, 0.8, { mouth: 'flat', look: 2, kick: true, shadow: false }),
    arrow(256, 138, 280, 156, RED, 6),
  ),
  prefer: stage(
    'rose',
    160,
    cat(160, 170, 1.06, {
      ...HAPPY,
      look: 2,
      right: [218, 120],
      left: [104, 120],
    }),
    fish(256, 116, 1.6, CORAL),
    circle(60, 116, 19, '#f0933d'),
    heart(256, 60, 1.2, RED),
    line('M48 68H72', SLATE, 6),
  ),
  similar: stage(
    'sky',
    160,
    each(
      [
        [90, 0],
        [230, 1],
      ],
      ([x, k]) =>
        at(
          x,
          160,
          rect(-44, -70, 88, 70, PAPER) +
            path('M-54 -68L0 -116L54 -68Z', RED) +
            rect(-10, -34, 20, 34, BARK) +
            rect(-34, -56, 20, 18, SKY) +
            (k ? circle(24, -46, 9, SKY) : rect(14, -56, 20, 18, SKY)),
        ),
    ),
    line('M148 90q6 -8 12 0t12 0M148 104q6 -8 12 0t12 0', DARK, 5),
  ),
  contrast: stage(
    'sky',
    160,
    rect(-1000, -1000, 1160, 3000, NAVY),
    rect(160, -1000, 1160, 3000, PAPER),
    move('translate(56 38) scale(1)', head(FURS.white, { mouth: 'smile' })),
    move('translate(200 38) scale(1)', head(FURS.navy, { mouth: 'smile' })),
  ),
  mixture: stage(
    'gold',
    160,
    bowl(150, 156, 170, TEAL),
    each(
      [
        [90, 82, RED],
        [116, 76, GOLD],
        [142, 82, SAGE],
        [168, 76, RED],
        [194, 82, GOLD],
        [216, 86, SAGE],
        [104, 92, SAGE],
        [130, 94, RED],
        [156, 92, GOLD],
        [182, 94, SAGE],
        [206, 94, RED],
      ],
      ([x, y, c]) => circle(x, y, 9, c),
    ),
    line('M196 80L250 20', WOOD, 9),
  ),
  impossible: stage(
    'storm',
    0,
    building(250, 176, 80, 170, SLATE),
    cat(80, 172, 0.72, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [100, 130],
      right: [110, 130],
    }),
    arrow(140, 130, 190, 130, RED, 7),
    cross(166, 90, 1.6),
    drops([[56, 90]]),
  ),
}
