import {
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
  clock,
  tri,
  at,
  drops,
  fish,
  tick,
  arrow,
  thought,
  table,
  box,
  house,
  tree,
  car,
  jar,
  cake,
  flower,
  fire,
  rays,
  sun,
  crown,
  helmet,
  glasses,
  chefHat,
  SUIT,
  stage,
  sea,
  dash,
  moon,
  door,
  pane,
  boat,
  lamp,
  book,
  closed,
  page,
  phone,
  suitcase,
  bee,
  mug,
  bowl,
  pot,
  bottle,
  milk,
  map,
  flag,
  hill,
  cactus,
  leaf,
  lens,
  castle,
  germ,
  thermometer,
  rock,
  cap,
  DOCTOR,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  note,
  palm,
  pine,
  sheep,
  plane,
  straw,
  bush,
} from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }
const count = (points, size = 1.5) =>
  each(points, ([x, y]) => fish(x, y, size, CORAL))
const LAB = { shirt: PAPER, sleeve: '#e6eaf0' }
const shelf = (x, y, w) => rect(x, y, w, 7, WOOD, 2)
const desk = (x, y, w) =>
  rect(x + 8, y, w - 16, 180 - y, WOOD) + rect(x, y - 9, w, 11, BARK, 2)
const awning = (x, y, w, c) =>
  each([0, 1, 2, 3, 4, 5], (i) =>
    path(
      `M${x + (i * w) / 6} ${y}H${x + ((i + 1) * w) / 6}V${y + 20}Q${x + ((i + 0.5) * w) / 6} ${y + 32} ${x + (i * w) / 6} ${y + 20}Z`,
      i % 2 ? PAPER : c,
    ),
  )
const shop = (x, w, c, wall = '#f3dcb0') =>
  rect(x, 50, w, 126, wall) + awning(x - 6, 48, w + 12, c)
export const WORDS_ZR = {
  two: stage(
    'mint',
    160,
    count(
      [
        [110, 90],
        [210, 90],
      ],
      2.4,
    ),
  ),
  three: stage(
    'sky',
    160,
    count(
      [
        [80, 100],
        [160, 70],
        [240, 100],
      ],
      2.1,
    ),
  ),
  four: stage(
    'gold',
    160,
    count(
      [
        [110, 56],
        [210, 56],
        [110, 116],
        [210, 116],
      ],
      2,
    ),
  ),
  five: stage(
    'rose',
    160,
    count(
      [
        [90, 50],
        [230, 50],
        [160, 88],
        [90, 126],
        [230, 126],
      ],
      1.9,
    ),
  ),
  ten: stage(
    'lilac',
    160,
    count(
      [
        [50, 60],
        [105, 60],
        [160, 60],
        [215, 60],
        [270, 60],
        [50, 116],
        [105, 116],
        [160, 116],
        [215, 116],
        [270, 116],
      ],
      1.4,
    ),
  ),
  graph: stage(
    'sky',
    160,
    rect(70, 14, 180, 146, PAPER, 6),
    line('M94 32V138H234', DARK, 5),
    line('M94 110H230M94 82H230M94 54H230', '#dfe4ec', 2),
    line('M100 124L130 98L158 108L190 66L224 40', RED, 6),
    each(
      [
        [130, 98],
        [158, 108],
        [190, 66],
        [224, 40],
      ],
      ([x, y]) => circle(x, y, 6, TEAL),
    ),
  ),
  acid: stage(
    'gold',
    160,
    circle(100, 84, 38, '#f0c93f'),
    circle(100, 84, 32, '#fbeea6'),
    line('M100 54V114M70 84H130M79 63L121 105M121 63L79 105', '#f0c93f', 4),
    path(
      'M196 40H232V74L262 140Q264 154 250 154H178Q164 154 166 140L196 74Z',
      '#e6eef2',
    ),
    path(
      'M182 104H246L262 140Q264 154 250 154H178Q164 154 166 140Z',
      '#b9d23f',
    ),
    circle(204, 124, 6, '#e3efa0'),
    circle(226, 134, 5, '#e3efa0'),
    circle(212, 88, 5, '#b9d23f'),
    rect(190, 34, 48, 8, STONE, 3),
  ),
  neuron: stage(
    'lilac',
    160,
    line(
      'M96 84L60 50L40 54M60 50L62 28M96 84L52 96L34 86M52 96L42 118M96 84L78 126L60 140M78 126L92 148M96 84L110 40L96 22M110 40L130 28',
      MAUVE,
      7,
    ),
    line('M100 86Q170 70 236 96', MAUVE, 9),
    each(
      [
        [142, 79],
        [172, 78],
        [202, 84],
      ],
      ([x, y]) => oval(x, y, 11, 9, '#f5cf6b'),
    ),
    line(
      'M236 96L268 74L288 78M268 74L272 54M236 96L274 112L294 104M274 112L276 134',
      MAUVE,
      6,
    ),
    circle(98, 86, 25, MAUVE),
    circle(98, 86, 10, PAPER),
  ),
  molecule: stage(
    'blue',
    160,
    line('M160 76L104 122M160 76L216 122', SLATE, 12),
    circle(160, 72, 38, RED),
    circle(100, 124, 25, PAPER),
    circle(220, 124, 25, PAPER),
    circle(148, 58, 9, '#ffffff66'),
  ),
  thermal: stage(
    'rose',
    160,
    sun(80, 60, 26),
    curve('M130 96q-10 -14 0 -28t0 -28M156 96q-10 -14 0 -28t0 -28', RED, 6),
    thermometer(236, 90, 1.8),
    fire(110, 164, 0.9),
  ),
  diagram: stage(
    'mint',
    160,
    rect(54, 10, 212, 150, PAPER, 6),
    flower(160, 146, 70, CORAL, 2.4),
    leaf(174, 124, 1.3, 50),
    line(
      'M182 62L220 46M184 126L222 126M154 142L104 136M146 76L104 66',
      SLATE,
      3,
    ),
    text(224, 44, [30], 11, RED, 5),
    text(226, 124, [28], 11, RED, 5),
    text(72, 134, [28], 11, RED, 5),
    text(72, 64, [28], 11, RED, 5),
  ),
  fiber: stage(
    'sand',
    200,
    circle(214, 86, 50, '#f3ecd9'),
    curve(
      'M172 70Q212 40 254 68M168 90Q214 62 260 88M174 110Q214 84 254 110M190 46Q176 90 196 128M236 46Q252 90 232 128',
      '#d9cba8',
      4,
    ),
    curve('M250 118Q290 150 240 164T150 150', '#e8dcbf', 5),
    cat(70, 170, 1, { mouth: 'smile', look: 2, right: [150, 150] }),
  ),
  injection: stage(
    'mint',
    0,
    cat(90, 172, 1.02, { eyes: 'cry', mouth: 'flat', look: 2 }),
    cat(248, 172, 1.02, {
      ...DOCTOR,
      mouth: 'smile',
      look: -2,
      left: [190, 122],
    }),
    at(
      164,
      126,
      line('M-44 0H-20', SLATE, 2.5) +
        rect(-20, -9, 38, 18, PAPER, 3) +
        rect(-20, -9, 22, 18, '#8fd0c0', 3) +
        line('M18 0H32M32 -9V9', SLATE, 4),
    ),
  ),
  oxygen: stage(
    'sky',
    0,
    tree(80, 170, 1.7),
    each(
      [
        [134, 60, 15],
        [166, 36, 11],
        [176, 76, 13],
        [204, 54, 10],
        [146, 98, 10],
      ],
      ([x, y, r]) =>
        circle(x, y, r, '#ffffffcc') +
        circle(x - r / 3, y - r / 3, r / 4, PAPER),
    ),
    cat(246, 172, 1, { ...HAPPY, look: -2, left: [226, 132] }),
    arrow(130, 126, 190, 116, TEAL, 6),
  ),
  pulse: stage(
    'rose',
    160,
    heart(160, 84, 5, RED),
    line(
      'M20 88H100L116 88L128 56L146 124L162 40L178 108L188 88H300',
      PAPER,
      6,
    ),
  ),
  chromosome: stage(
    'lilac',
    160,
    at(
      120,
      90,
      path(
        'M-8 -60Q-34 -64 -30 -44L-10 0L-30 44Q-34 64 -8 60L0 16L8 60Q34 64 30 44L10 0L30 -44Q34 -64 8 -60L0 -16Z',
        RED,
      ) +
        line('M-26 -40L-8 -44M8 -44L26 -40M-24 40L-8 42M8 42L24 40', PAPER, 4),
    ),
    at(
      222,
      96,
      path(
        'M-8 -60Q-34 -64 -30 -44L-10 0L-30 44Q-34 64 -8 60L0 16L8 60Q34 64 30 44L10 0L30 -44Q34 -64 8 -60L0 -16Z',
        TEAL,
      ) +
        line('M-26 -40L-8 -44M8 -44L26 -40M-24 40L-8 42M8 42L24 40', PAPER, 4),
      0.72,
      16,
    ),
  ),
  infect: stage(
    'sand',
    160,
    cat(80, 170, 1, { eyes: 'closed', mouth: 'open', look: 2 }),
    each(
      [
        [132, 90, 9],
        [156, 110, 10],
        [174, 84, 8],
        [194, 104, 9],
      ],
      ([x, y, r]) => germ(x, y, r),
    ),
    cat(246, 170, 1, {
      ...WHITE,
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: -2,
    }),
    arrow(130, 40, 200, 40, RED, 6),
  ),
  adolescent: stage(
    'blue',
    160,
    cat(60, 170, 0.5, { mouth: 'smile' }),
    cat(150, 170, 0.86, {
      eyes: 'sly',
      mouth: 'smirk',
      hat: cap(RED),
      shirt: '#4a4f63',
      sleeve: '#3a3f50',
    }),
    cat(256, 170, 1.12, { mouth: 'smile' }),
    arrow(150, 26, 150, 58, RED, 7),
    dash('M88 130H108M192 130H210', PAPER, 4),
  ),
  rotation: stage(
    'sky',
    160,
    circle(160, 90, 44, '#6fa6c4'),
    path(
      'M126 70Q140 48 166 50Q172 66 156 76Q152 92 136 96ZM170 84Q194 74 202 92Q196 116 178 122Q164 108 170 84Z',
      SAGE,
    ),
    line('M160 28V46M160 134V152', SLATE, 5),
    `<ellipse cx="160" cy="92" rx="80" ry="22" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="190 400" stroke-dashoffset="-14"/>`,
    tri(80, 72, 92, 92, 70, 92, RED),
  ),
  classroom: stage(
    'gold',
    0,
    rect(90, 12, 140, 60, '#3f6b58', 4),
    star(130, 42, 1, PAPER),
    text(156, 32, [54, 40], 13, PAPER, 5),
    cat(266, 128, 0.7, {
      ...GREY,
      mouth: 'smile',
      look: -2,
      hat: glasses(DARK),
      left: [232, 74],
    }),
    each(
      [
        [50, {}],
        [130, WHITE],
        [210, GINGER],
      ],
      ([x, l]) =>
        cat(x, 160, 0.62, { ...l, mouth: 'smile', shadow: false }) +
        rect(x - 34, 138, 68, 9, WOOD, 2) +
        line(`M${x - 26} 146V178M${x + 26} 146V178`, BARK, 6),
    ),
  ),
  composer: stage(
    'lilac',
    0,
    cat(130, 170, 1.06, {
      ...GREY,
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      shirt: DARK,
      sleeve: '#2a2e3d',
      hat: path(
        'M4 60Q-10 10 24 0Q50 -16 76 0Q110 10 96 60Q92 30 78 22Q50 8 22 22Q8 30 4 60Z',
        PAPER,
      ),
      right: [190, 122],
    }),
    desk(160, 140, 130),
    rect(196, 116, 60, 14, PAPER, 2),
    line('M190 122L210 90', GOLD, 5),
    note(230, 60, RED, 1.4),
    note(270, 84, TEAL, 1.2),
    note(60, 50, GOLD, 1.3),
  ),
  calcium: stage(
    'sky',
    160,
    milk(84, 164, 1.9),
    at(
      170,
      100,
      line('M-24 24L24 -24', PAPER, 18) +
        circle(-32, 20, 12, PAPER) +
        circle(-20, 32, 12, PAPER) +
        circle(20, -32, 12, PAPER) +
        circle(32, -20, 12, PAPER),
    ),
    path('M222 164V116L282 100V164Z', '#f3c95a'),
    circle(246, 138, 7, '#d9a83a'),
    circle(268, 122, 5, '#d9a83a'),
    circle(266, 150, 6, '#d9a83a'),
  ),
  disability: stage(
    'mint',
    160,
    cat(150, 156, 0.98, { ...GRIN, look: 2, shadow: false, right: [206, 76] }),
    line('M106 90V130H190L204 160', SLATE, 7),
    ring(138, 142, 28, DARK, 6),
    circle(138, 142, 6, SLATE),
    circle(206, 162, 9, DARK),
  ),
  clone: stage(
    'blue',
    0,
    sheep(86, 128, 1.5),
    sheep(236, 128, 1.5),
    arrow(136, 50, 190, 50, RED, 7),
  ),
  transmit: stage(
    'night',
    0,
    hill(160, 150, 200, 40, '#5f7a80'),
    line('M160 130V40M144 130L160 60L176 130M148 108H172', SLATE, 6),
    circle(160, 34, 7, RED),
    curve(
      'M138 16Q124 34 138 52M182 16Q196 34 182 52M120 4Q98 34 120 64M200 4Q222 34 200 64',
      PAPER,
      5,
    ),
    at(
      50,
      130,
      rect(-28, -20, 56, 36, WOOD, 5) +
        circle(-10, -2, 10, DARK) +
        rect(8, -10, 14, 6, GOLD) +
        line('M16 -20L28 -40', SLATE, 3),
    ),
    at(
      270,
      130,
      rect(-30, -24, 60, 42, DARK, 5) +
        rect(-24, -18, 48, 30, '#cfe9f2', 2) +
        heart(0, -3, 0.7, RED),
    ),
  ),
  dictionary: stage(
    'sand',
    200,
    at(
      214,
      90,
      rect(-54, -64, 108, 128, RED, 6) +
        rect(-54, 48, 108, 12, PAPER) +
        rect(-54, -64, 14, 128, '#a94c3e', 4) +
        rect(-26, -40, 66, 40, PAPER, 4) +
        text(-18, -32, [50, 36, 44], 10, SLATE, 4),
    ),
    cat(70, 170, 1, { mouth: 'flat', look: 2, right: [160, 110] }),
    question(130, 40, SLATE),
  ),
  philosopher: stage(
    'sand',
    160,
    rock(130, 172, 1.8),
    cat(130, 146, 0.96, {
      ...GREY,
      eyes: 'closed',
      mouth: 'flat',
      shirt: PAPER,
      sleeve: PAPER,
      right: [140, 100],
      shadow: false,
    }),
    path('M108 104H156Q152 142 132 148Q112 142 108 104Z', '#e6e4dc'),
    thought(240, 46, 86, 56, 180, 70, PAPER),
    question(240, 44, TEAL),
  ),
  lifetime: stage(
    'mint',
    0,
    wide(158, 60, SAGE),
    cat(36, 168, 0.34, { mouth: 'smile' }),
    cat(92, 168, 0.56, { ...GRIN }),
    cat(166, 168, 0.8, { mouth: 'smile' }),
    cat(250, 168, 0.8, {
      ...GREY,
      eyes: 'closed',
      mouth: 'smile',
      hat: glasses(DARK),
      right: [288, 130],
    }),
    line('M288 130V168', BARK, 5),
    arrow(30, 40, 290, 40, RED, 6),
  ),
  drift: stage(
    'sky',
    0,
    wide(96, 200, '#8fc0da'),
    cloud(80, 40, PAPER, 1),
    dash('M20 40H40M130 44H160', PAPER, 4),
    at(170, 128, path('M-50 0H50L38 22H-38Z', WOOD), 1, -3),
    cat(170, 126, 0.62, { eyes: 'closed', mouth: 'smile', shadow: false }),
    path('M118 128L226 128L212 150H132Z', WOOD),
    dash('M40 140H100M50 156H110M250 150H290', PAPER, 4),
  ),
  stack: stage(
    'rose',
    160,
    closed(160, 160, 100, RED),
    closed(154, 140, 90, TEAL),
    closed(166, 120, 94, GOLD),
    closed(158, 100, 84, MAUVE),
    closed(164, 80, 78, RED),
    at(196, 40, closed(0, 0, 76, TEAL), 1, 10),
    arrow(110, 14, 110, 58, SLATE, 6),
  ),
  artifact: stage(
    'sand',
    0,
    rect(190, 118, 90, 58, STONE, 3),
    path(
      'M222 60H250Q242 72 258 84Q264 108 246 118H226Q208 108 214 84Q230 72 222 60Z',
      '#c4704a',
    ),
    line('M214 90L222 84L230 90L238 84L246 90L254 84L260 90', DARK, 3),
    `<rect x="194" y="44" width="82" height="74" fill="#cfe9f244" stroke="${PAPER}" stroke-width="4"/>`,
    cat(90, 172, 1, { eyes: 'open', mouth: 'smile', look: 2 }),
  ),
  ray: stage(
    'sky',
    0,
    path('M-1000 -1000H1320V1200H-1000Z', '#a9b9cc'),
    path(
      'M130 40L40 190H100L148 44ZM156 44L130 190H190L172 44ZM184 44L230 190H290L200 38Z',
      '#f8ebb0',
    ),
    cloud(160, 34, PAPER, 1.7),
    circle(160, 10, 12, GOLD),
    wide(160, 60, SAGE),
  ),
  vegetation: stage(
    'sky',
    0,
    wide(140, 60, SAGE),
    tree(50, 160, 1.2),
    palm(260, 160, 1.2),
    pine(110, 160, 1.4),
    bush(180, 164, 1.3, '#5f9f6a'),
    flower(148, 172, 26, CORAL, 1.1),
    flower(216, 176, 24, MAUVE, 1.1),
    cactus(300, 172, 0.8),
    bush(20, 176, 1, '#5f9f6a'),
  ),
  clinic: stage(
    'mint',
    0,
    rect(70, 50, 180, 126, PAPER, 4),
    rect(60, 42, 200, 14, TEAL, 3),
    circle(160, 82, 18, RED),
    line('M160 72V92M150 82H170', PAPER, 6),
    door(160, 176, 44, 62, SLATE),
    pane(84, 100, 34, 30),
    pane(202, 100, 34, 30),
    cat(286, 176, 0.7, { ...DOCTOR, mouth: 'smile', look: -2 }),
    cat(32, 176, 0.6, { ...SAD, look: 2 }),
  ),
  architect: stage(
    'blue',
    0,
    cat(80, 172, 1, {
      mouth: 'smile',
      look: 2,
      hat: glasses(DARK),
      right: [150, 112],
    }),
    rect(130, 16, 170, 108, '#4a78b0', 4),
    line(
      'M170 104V60L215 34L260 60V104ZM200 104V78H226V104M170 60H260',
      PAPER,
      3.5,
    ),
    dash('M160 112H270M276 60V104', PAPER, 2.5),
    line('M150 112L176 88', GOLD, 5),
    house(280, 176, 0.5),
  ),
  rainfall: stage(
    'storm',
    0,
    cloud(90, 30, SLATE, 1.5),
    cloud(220, 34, '#8d95a8', 1.7),
    each([30, 60, 90, 120, 150, 180, 210, 240, 270, 300], (x) =>
      line(
        `M${x} ${64 + (x % 40)}l-7 20M${x - 6} ${110 + (x % 50) / 2}l-7 20`,
        '#5a86b0',
        4,
      ),
    ),
    oval(80, 168, 44, 6, '#8fb3d0'),
    oval(230, 172, 56, 6, '#8fb3d0'),
  ),
  invasion: stage(
    'sand',
    0,
    sea(120),
    path('M190 112H1320V400H190Z', SAGE),
    castle(262, 114, 0.9),
    boat(50, 134, 1, SLATE, RED),
    boat(118, 156, 1.1, SLATE, RED),
    arrow(140, 70, 196, 90, RED, 7),
    each(
      [
        [180, 172],
        [224, 170],
      ],
      ([x, y]) =>
        cat(x, y, 0.5, {
          ...GREY,
          brows: 'angry',
          mouth: 'open',
          look: 2,
          kick: true,
          hat: helmet(RED),
        }),
    ),
  ),
  textbook: stage(
    'green',
    160,
    at(
      120,
      92,
      rect(-46, -60, 92, 120, TEAL, 5) +
        rect(-46, -60, 12, 120, '#3f746f', 4) +
        circle(6, -20, 18, PAPER) +
        line('M6 -30V-10M-4 -20H16', RED, 5) +
        text(-14, 14, [44, 30], 12, PAPER, 5),
      1,
      -6,
    ),
    at(
      218,
      100,
      rect(-40, -52, 80, 104, GOLD, 5) +
        rect(-40, -52, 11, 104, '#a87f32', 4) +
        leaf(6, -10, 1.6, 30, PAPER),
      1,
      8,
    ),
  ),
  cord: stage(
    'sky',
    160,
    curve(
      'M40 60C120 -10 200 20 180 80S60 140 120 156S260 140 290 90',
      '#c89a5a',
      11,
    ),
    dash(
      'M40 60C120 -10 200 20 180 80S60 140 120 156S260 140 290 90',
      '#a5783c',
      3,
    ),
  ),
  continent: stage(
    'blue',
    0,
    wide(-1000, 2400, '#8fc0da'),
    path(
      'M120 30Q160 10 200 24Q250 30 246 66Q222 80 214 110Q196 160 176 152Q164 130 160 104Q130 100 112 76Q100 46 120 30Z',
      SAGE,
    ),
    path('M130 40Q160 26 196 36L176 54Q146 60 130 40Z', '#ecd9b0'),
    oval(236, 126, 7, 14, SAGE),
    dash('M20 40H60M40 120H90M260 40H300M270 150H310', PAPER, 3),
  ),
  chemistry: stage(
    'lilac',
    0,
    table(160, 174, 250, 46),
    path('M66 70H86V96L104 124H48L66 96Z', PAPER),
    path('M58 108H94L104 124H48Z', RED),
    rect(140, 74, 14, 50, PAPER, 6),
    rect(140, 96, 14, 28, TEAL, 6),
    rect(162, 74, 14, 50, PAPER, 6),
    rect(162, 86, 14, 38, GOLD, 6),
    cat(240, 128, 0.96, {
      ...GREY,
      ...LAB,
      mouth: 'smile',
      look: -2,
      hat: glasses(DARK),
      left: [186, 78],
      shadow: false,
    }),
    table(160, 174, 250, 46),
    circle(76, 54, 6, '#e8a39a'),
    circle(84, 38, 8, '#e8a39a'),
    circle(70, 24, 5, '#e8a39a'),
  ),
  mechanic: stage(
    'grey',
    0,
    car(200, 172, 2, RED),
    path('M118 116L96 82L104 78L130 110Z', '#ae4d3e'),
    cat(70, 172, 1, {
      mouth: 'smile',
      look: 2,
      shirt: '#4a6fa5',
      sleeve: '#3a5a8a',
      hat: cap('#4a6fa5'),
      right: [126, 116],
    }),
    at(
      126,
      112,
      line('M0 0L0 -28', SLATE, 7) + ring(0, -34, 8, SLATE, 6),
      1,
      20,
    ),
  ),
  bargain: stage(
    'gold',
    0,
    table(230, 172, 130, 50),
    at(
      214,
      92,
      path(
        'M-34 -26L-14 -34Q0 -24 14 -34L34 -26L28 -8L20 -12V28H-20V-12L-28 -8Z',
        TEAL,
      ),
    ),
    at(
      270,
      56,
      path('M-30 -20H20L36 0L20 20H-30Z', PAPER) +
        circle(20, 0, 4, SLATE) +
        coin(-16, -8, 6) +
        coin(-2, -8, 6) +
        coin(12, -8, 6) +
        line('M-24 -2L20 -14', RED, 4) +
        coin(-6, 10, 6),
    ),
    cat(80, 172, 1.02, { ...GRIN, look: 2, right: [178, 94] }),
  ),
  diary: stage(
    'rose',
    160,
    at(
      150,
      94,
      rect(-50, -62, 100, 124, MAUVE, 7) +
        rect(-50, -62, 14, 124, '#74658c', 5) +
        heart(8, -10, 1.6, PAPER) +
        rect(36, -10, 22, 18, GOLD, 4) +
        circle(48, -1, 3, DARK),
      1,
      -6,
    ),
    line('M232 150L262 60', GOLD, 8),
    tri(227, 164, 228, 148, 238, 152, DARK),
  ),
  treaty: stage(
    'sand',
    0,
    table(160, 172, 170, 52),
    page(160, 118, 90, 10, 0),
    cat(80, 172, 0.98, {
      ...GREY,
      ...SUIT,
      mouth: 'smile',
      look: 2,
      right: [160, 82],
    }),
    cat(240, 172, 0.98, {
      ...WHITE,
      ...SUIT,
      mouth: 'smile',
      look: -2,
      left: [160, 82],
    }),
    flag(30, 110, 80, RED),
    flag(292, 110, 80, TEAL),
  ),
  machinery: stage(
    'grey',
    0,
    rect(60, 90, 200, 84, SLATE, 6),
    each(
      [
        [110, 124, 26, GOLD],
        [168, 130, 20, RED],
        [212, 118, 22, TEAL],
      ],
      ([x, y, r, c]) =>
        each([0, 45, 90, 135, 180, 225, 270, 315], (a) =>
          at(x, y, rect(-4, -r - 6, 8, 12, c, 2), 1, a),
        ) +
        circle(x, y, r, c) +
        circle(x, y, r * 0.4, SLATE),
    ),
    rect(80, 50, 18, 42, DARK),
    rect(108, 62, 18, 30, DARK),
    cloud(96, 28, '#c4cad6', 0.8),
    line('M240 90V60H290V100', BARK, 7),
    rect(278, 100, 24, 14, WOOD),
  ),
  vitamin: stage(
    'green',
    160,
    circle(90, 96, 32, '#f0933d'),
    leaf(100, 62, 0.8, 50),
    at(
      166,
      100,
      rect(-34, -13, 68, 26, PAPER, 13) +
        path('M0 -13H-21A13 13 0 0 0 -21 13H0Z', RED),
      1,
      -30,
    ),
    jar(240, 156, 60, 80),
    rect(212, 96, 56, 32, PAPER),
    sun(240, 112, 7),
    rect(208, 66, 64, 14, RED, 4),
  ),
  leisure: stage(
    'sky',
    0,
    sun(270, 34, 16),
    line('M60 172V60M240 172V60', BARK, 10),
    path('M62 76Q150 176 238 76Q150 130 62 76Z', RED),
    move(
      'translate(84 66) scale(.7)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    path('M62 76Q90 116 130 122Q210 126 238 76Q150 176 62 76Z', RED),
    mug(282, 172, 0.8, TEAL),
  ),
  bacteria: stage(
    'mint',
    160,
    circle(160, 86, 72, PAPER),
    each(
      [
        [130, 60, 20],
        [186, 54, -30],
        [200, 100, 60],
        [140, 116, -10],
        [164, 86, 80],
        [110, 92, 40],
      ],
      ([x, y, t], i) =>
        at(
          x,
          y,
          rect(-15, -7, 30, 14, i % 2 ? SAGE : CORAL, 7) +
            circle(-5, -1, 1.7, DARK) +
            circle(3, -1, 1.7, DARK) +
            curve('M15 0q6 -5 10 0t9 0', i % 2 ? SAGE : CORAL, 2.5),
          1,
          t,
        ),
    ),
    `<circle cx="160" cy="86" r="72" fill="none" stroke="${SLATE}" stroke-width="9"/>`,
    line('M212 138L244 170', SLATE, 13),
  ),
  plantation: stage(
    'sky',
    0,
    wide(76, 200, '#b98255'),
    sun(270, 30, 14),
    each([94, 122, 156], (y, r) =>
      each([0, 1, 2, 3, 4, 5, 6], (i) =>
        bush(14 + i * 50, y, 0.5 + r * 0.16, SAGE),
      ),
    ),
  ),
  helix: stage(
    'lilac',
    160,
    curve('M70 60C100 20 120 20 150 90S200 160 230 120', TEAL, 9),
    curve('M70 120C100 160 120 160 150 90S200 20 230 60', RED, 9),
    line(
      'M84 50V130M104 38V142M126 48V132M172 52V128M194 38V142M214 46V134',
      SLATE,
      3,
    ),
  ),
  dye: stage(
    'sand',
    160,
    pot(90, 164, 1.3),
    oval(90, 116, 34, 8, MAUVE),
    bottle(170, 164, 1.1, RED),
    bottle(206, 164, 1.1, TEAL),
    line('M190 30H300', SLATE, 4),
    path('M210 30H280V96H210Z', PAPER),
    path('M210 60Q228 52 245 60T280 60V96H210Z', MAUVE),
    drops(
      [
        [226, 108],
        [262, 110],
      ],
      MAUVE,
    ),
  ),
  container: stage(
    'blue',
    160,
    jar(70, 160, 50, 70),
    box(140, 160, 60, 50),
    at(
      214,
      160,
      path('M-24 -50H24L18 0H-18Z', RED) +
        curve('M-24 -50Q0 -80 24 -50', SLATE, 4),
    ),
    at(
      272,
      160,
      rect(-20, -44, 40, 44, TEAL, 5) + rect(-24, -52, 48, 10, '#3f746f', 4),
    ),
  ),
  fungus: stage(
    'green',
    160,
    rect(30, 134, 260, 32, BARK, 14),
    circle(290, 150, 16, '#c99a68'),
    each(
      [
        [90, 134, 1.3, RED],
        [140, 134, 0.8, '#d9a86a'],
        [184, 134, 1.5, RED],
        [232, 134, 0.9, '#d9a86a'],
      ],
      ([x, y, s, c]) =>
        at(
          x,
          y,
          rect(-8, -30, 16, 32, PAPER, 5) +
            path('M-30 -26Q-28 -58 0 -58Q28 -58 30 -26Z', c) +
            circle(-12, -40, 4, PAPER) +
            circle(8, -46, 4, PAPER) +
            circle(14, -34, 3, PAPER),
          s,
        ),
    ),
  ),
  jazz: stage(
    'night',
    0,
    path('M160 -10L60 180H260Z', '#f9efc022'),
    cat(110, 172, 1, {
      ...GREY,
      eyes: 'closed',
      mouth: 'flat',
      look: 2,
      shirt: DARK,
      sleeve: '#2a2e3d',
      hat:
        path('M16 22Q20 -8 50 -8Q80 -8 84 22Z', DARK) +
        oval(50, 22, 48, 6, DARK) +
        rect(18, 12, 64, 7, RED),
      right: [160, 128],
    }),
    curve('M136 104Q158 100 160 126Q162 164 184 160Q202 156 200 126', GOLD, 12),
    oval(202, 118, 18, 9, GOLD),
    oval(202, 117, 12, 5, '#8a6a2a'),
    note(240, 60, RED, 1.4),
    note(276, 90, GOLD, 1.2),
    note(50, 50, TEAL, 1.2),
  ),
  legend: stage(
    'night',
    0,
    moon(270, 36, 16),
    wide(130, 60, '#5f86a8'),
    path(
      'M60 140Q66 90 90 90Q114 90 110 140ZM130 140Q140 100 160 104Q180 108 176 140ZM194 140Q204 114 218 118Q232 122 230 140Z',
      '#4a7a6a',
    ),
    path(
      'M66 110Q50 60 84 40Q120 30 124 54Q110 62 100 58Q88 70 104 100Z',
      '#4a7a6a',
    ),
    circle(100, 46, 3.4, PAPER),
    dash('M20 150H60M120 156H180M240 150H290', PAPER, 3),
    cat(278, 134, 0.4, {
      eyes: 'open',
      mouth: 'open',
      look: -2,
      shadow: false,
    }),
  ),
  slot: stage(
    'sand',
    160,
    rect(100, 40, 120, 124, RED, 10),
    rect(128, 74, 64, 12, DARK, 4),
    coin(160, 54, 17),
    arrow(236, 30, 236, 80, SLATE, 6),
    rect(126, 110, 68, 30, '#ae4d3e', 5),
  ),
  media: stage(
    'gold',
    160,
    at(
      80,
      90,
      rect(-40, -34, 80, 56, DARK, 5) +
        rect(-33, -27, 66, 42, '#cfe9f2', 2) +
        tri(-6, -16, -6, 6, 12, -5, RED) +
        line('M-14 34H14', DARK, 6),
    ),
    at(
      180,
      110,
      rect(-30, -38, 60, 74, PAPER, 2) +
        rect(-24, -32, 48, 8, DARK) +
        rect(-24, -18, 22, 20, STONE) +
        text(4, -18, [20, 20, 16], 8, SLATE, 3.5) +
        text(-24, 10, [48, 40], 9, SLATE, 3.5),
      1,
      -5,
    ),
    phone(248, 80, 1.3),
  ),
  swell: stage(
    'rose',
    160,
    cat(160, 170, 1.12, { eyes: 'cry', mouth: 'sad' }),
    circle(196, 110, 22, CORAL),
    circle(196, 110, 13, RED),
    bee(262, 50, 1.2),
    dash('M222 96l10 -5M224 114h11', RED, 4),
  ),
  emperor: stage(
    'gold',
    0,
    rect(100, -10, 120, 190, RED),
    cat(160, 160, 1.12, {
      ...GREY,
      brows: 'angry',
      mouth: 'flat',
      shirt: MAUVE,
      sleeve: '#7a6592',
      hat: crown,
      right: [214, 92],
    }),
    line('M214 60V172', GOLD, 6),
    circle(214, 54, 10, RED),
    rect(90, 160, 140, 20, STONE),
    flag(40, 172, 100, MAUVE),
    flag(270, 172, 100, MAUVE),
  ),
  blank: stage(
    'mint',
    160,
    at(150, 88, rect(-50, -64, 100, 128, PAPER, 4), 1, -4),
    line('M236 140L260 60', GOLD, 8),
    tri(232, 156, 232, 138, 242, 142, DARK),
  ),
  destination: stage(
    'sand',
    0,
    map(150, 100, 2.4),
    dotted('M70 130Q120 90 150 120T230 80', RED),
    at(
      230,
      78,
      path(
        'M0 0Q-24 -28 -20 -42Q-14 -60 0 -60Q14 -60 20 -42Q24 -28 0 0Z',
        RED,
      ) + circle(0, -40, 8, PAPER),
    ),
  ),
  aluminum: stage(
    'sky',
    160,
    each(
      [
        [110, 0],
        [170, 1],
      ],
      ([x, i]) =>
        rect(x - 22, 66, 44, 94, '#b9c2d0', 8) +
        rect(x - 18, 60, 36, 8, '#dfe3ec', 3) +
        rect(x - 22, 92, 44, 40, i ? TEAL : RED) +
        rect(x - 16, 70, 5, 86, '#ffffff66', 2),
    ),
    path(
      'M214 160L222 120L238 128L250 108L264 126L276 118L280 160Z',
      '#c9d0de',
    ),
    line('M230 150L240 132M256 150L252 126', PAPER, 4),
    star(210, 50, 1, PAPER),
  ),
  marble: stage(
    'lilac',
    160,
    rect(80, 26, 160, 130, PAPER, 4),
    curve(
      'M80 60Q120 50 140 80T200 100T240 92M110 26Q130 50 124 70M160 156Q170 120 190 108T206 26M80 120Q100 110 120 130T150 156',
      '#b4b8c6',
      3.5,
    ),
    curve('M190 156Q200 130 240 126', '#d3d6de', 6),
  ),
  pesticide: stage(
    'green',
    0,
    wide(130, 60, SAGE),
    cat(80, 170, 1, { mouth: 'flat', look: 2, hat: straw, right: [138, 100] }),
    at(148, 98, rect(-8, -6, 30, 12, SLATE, 3)),
    each(
      [
        [190, 90, 9],
        [210, 106, 11],
        [214, 80, 8],
        [236, 96, 12],
      ],
      ([x, y, r]) => circle(x, y, r, '#ffffff88'),
    ),
    leaf(262, 140, 1.8, -30),
    leaf(280, 144, 1.8, 30),
    oval(250, 118, 8, 5, DARK),
    oval(284, 110, 8, 5, DARK),
    at(
      272,
      40,
      circle(0, 0, 18, PAPER) +
        oval(0, 0, 8, 5, DARK) +
        line('M-13 -13L13 13', RED, 5),
    ),
  ),
  fringe: stage(
    'rose',
    160,
    rect(70, 34, 180, 80, TEAL),
    rect(70, 50, 180, 9, GOLD),
    rect(70, 88, 180, 9, RED),
    each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], (i) =>
      line(`M${76 + i * 14} 114V146`, GOLD, 5),
    ),
    arrow(290, 90, 260, 128, RED, 6),
  ),
  biologist: stage(
    'green',
    0,
    cat(90, 172, 1.04, {
      ...GREY,
      ...LAB,
      mouth: 'smile',
      look: 2,
      hat: glasses(DARK),
      right: [168, 110],
    }),
    lens(180, 100, 1.4),
    at(
      230,
      120,
      oval(0, 0, 30, 21, '#5f9f6a') +
        circle(-13, -20, 10, '#5f9f6a') +
        circle(13, -20, 10, '#5f9f6a') +
        circle(-13, -21, 4, DARK) +
        circle(13, -21, 4, DARK) +
        curve('M-12 2Q0 12 12 2', '#3f7a4c', 3),
    ),
    rock(230, 172, 1),
    flower(290, 172, 40, CORAL, 1.3),
  ),
  delta: stage(
    'green',
    0,
    path(
      'M150 -10H170Q160 30 166 60L240 130H200L170 90L176 130H146L152 90L110 130H70L154 60Q146 30 150 -10Z',
      '#6f9fb8',
    ),
    wide(126, 80, '#6f9fb8'),
    dash('M20 150H80M130 160H200M240 146H300', PAPER, 3),
    tree(60, 90, 0.8),
    tree(260, 90, 0.8),
    pine(100, 60, 0.8),
  ),
  slab: stage(
    'sand',
    160,
    path('M60 84L110 60H270L220 84Z', '#dfe3ec'),
    path('M60 84H220V124H60Z', '#a2a9b9'),
    path('M220 84L270 60V98L220 124Z', '#8891a5'),
    dash('M84 104H120M150 112H180', '#b9bfcc', 4),
  ),
  powder: stage(
    'blue',
    160,
    bowl(130, 160, 100, TEAL, PAPER),
    path('M84 128Q110 80 130 84Q154 84 176 128Z', PAPER),
    at(
      222,
      84,
      path('M-26 -14Q-26 10 0 10Q26 10 26 -14Z', SLATE) +
        line('M24 -8L62 -26', SLATE, 6) +
        path('M-24 -14Q0 -34 24 -14Z', PAPER),
    ),
    each(
      [
        [200, 104],
        [210, 118],
        [192, 126],
        [220, 130],
        [204, 140],
      ],
      ([x, y]) => circle(x, y, 2.6, PAPER),
    ),
  ),
  clip: stage(
    'mint',
    160,
    at(140, 90, page(0, 0, 90, 110, 0), 1, -4),
    curve(
      'M116 70V24Q116 10 130 10Q144 10 144 24V62Q144 72 135 72Q126 72 126 62V30',
      RED,
      5,
    ),
    at(
      236,
      100,
      `<path d="M-10 40V-34Q-10 -50 6 -50Q22 -50 22 -34V34Q22 46 11 46Q0 46 0 34V-26" fill="none" stroke="${SLATE}" stroke-width="7" stroke-linecap="round"/>`,
      1,
      12,
    ),
  ),
  quiz: stage(
    'blue',
    0,
    each(
      [
        [60, {}, RED],
        [160, WHITE, TEAL],
        [260, GINGER, GOLD],
      ],
      ([x, l, c], i) =>
        cat(x, 150, 0.8, {
          ...l,
          ...(i === 1 ? GRIN : { mouth: 'flat' }),
          ...(i === 1 ? { right: [204, 66] } : {}),
          shadow: false,
        }) +
        rect(x - 38, 122, 76, 60, c, 4) +
        question(x, 146, PAPER),
    ),
    rays(204, 66, 10, GOLD, 8, 3, 6),
  ),
  liter: stage(
    'sky',
    160,
    path('M100 34H196L188 160H108Z', '#e6f0f4'),
    path('M103 70H193L188 160H108Z', '#8fc0da'),
    curve('M196 54Q236 56 226 100Q216 124 190 122', '#cfdfe6', 9),
    line('M110 70H134M110 92H126M110 114H134M111 136H126', SLATE, 4),
    path('M100 34L84 28L104 50Z', '#e6f0f4'),
    arrow(60, 70, 96, 70, RED, 6),
  ),
  mercury: stage(
    'grey',
    160,
    thermometer(110, 90, 2),
    each(
      [
        [200, 80, 22, 18],
        [236, 116, 16, 13],
        [196, 132, 12, 10],
        [250, 70, 8, 7],
      ],
      ([x, y, a, b]) =>
        oval(x, y, a, b, '#aeb6c6') +
        oval(x - a / 3, y - b / 3, a / 4, b / 5, PAPER),
    ),
  ),
  lever: stage(
    'grey',
    160,
    rect(100, 120, 120, 44, SLATE, 6),
    rect(150, 108, 20, 16, DARK),
    at(160, 114, line('M0 0V-70', STONE, 9) + circle(0, -76, 13, RED), 1, 28),
    curve('M116 40Q150 10 190 24', PAPER, 5),
    tri(114, 48, 110, 30, 126, 38, PAPER),
    cat(270, 172, 0.7, { mouth: 'smile', look: -2, left: [226, 62] }),
  ),
  rub: stage(
    'gold',
    160,
    cat(160, 170, 1.12, { ...HAPPY, left: [148, 136], right: [172, 136] }),
    arrow(90, 124, 90, 90, RED, 6),
    arrow(230, 90, 230, 124, RED, 6),
    dash('M136 146l-10 8M184 146l10 8', RED, 4),
  ),
  bullet: stage(
    'grey',
    160,
    at(
      110,
      90,
      path('M-20 0Q-20 -50 0 -62Q20 -50 20 0Z', '#c4704a') +
        rect(-20, 0, 40, 58, GOLD) +
        rect(-24, 56, 48, 9, '#a87f32', 2),
    ),
    at(220, 80, path('M-30 -11H8Q28 -9 36 0Q28 9 8 11H-30Z', '#c4704a')),
    dash('M150 68H180M146 80H180M150 92H180', PAPER, 4),
  ),
  homework: stage(
    'night',
    0,
    pane(210, 14, 70, 56, '#3a4068'),
    circle(256, 34, 9, '#f3ecd0'),
    desk(50, 140, 220),
    cat(140, 136, 0.98, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      right: [192, 122],
      shadow: false,
    }),
    desk(50, 140, 220),
    book(188, 130, 1),
    closed(80, 130, 46, RED),
    closed(78, 118, 40, TEAL),
    lamp(250, 130, 0.9),
    line('M192 122L206 96', GOLD, 4),
  ),
  aerosol: stage(
    'sky',
    160,
    rect(90, 70, 56, 94, RED, 8),
    path('M94 70Q96 52 118 52Q140 52 142 70Z', STONE),
    rect(108, 36, 20, 16, DARK, 3),
    rect(90, 100, 56, 30, PAPER),
    leaf(118, 124, 1, 40),
    each(
      [
        [156, 42, 7],
        [176, 34, 10],
        [178, 56, 10],
        [204, 28, 13],
        [208, 60, 14],
        [236, 42, 16],
        [260, 70, 10],
      ],
      ([x, y, r]) => circle(x, y, r, '#ffffffaa'),
    ),
  ),
  athletic: stage(
    'green',
    0,
    wide(120, 90, '#c4704a'),
    line('M-60 146H400', PAPER, 4),
    line('M206 170V116M270 170V116M200 118H276', PAPER, 7),
    cat(196, 100, 0.94, {
      brows: 'angry',
      mouth: 'grin',
      look: 2,
      kick: true,
      left: [150, 40],
      right: [252, 40],
      shirt: RED,
      sleeve: '#ae4d3e',
      shadow: false,
    }),
    dash('M90 60H130M80 80H124', PAPER, 5),
  ),
  scroll: stage(
    'sand',
    160,
    rect(96, 30, 128, 120, '#f3dcb0'),
    rect(82, 18, 156, 18, '#d9b980', 9),
    rect(82, 144, 156, 18, '#d9b980', 9),
    circle(82, 27, 7, BARK),
    circle(238, 27, 7, BARK),
    circle(82, 153, 7, BARK),
    circle(238, 153, 7, BARK),
    text(114, 54, [92, 76, 88, 60], 14, BARK, 5),
    circle(196, 124, 11, RED),
  ),
  rack: stage(
    'mint',
    0,
    rect(60, 40, 200, 12, WOOD, 3),
    each([90, 140, 190, 240], (x) =>
      curve(`M${x} 50V66Q${x} 74 ${x + 9} 70`, SLATE, 5),
    ),
    path('M76 66H104L116 130H64Z', RED),
    at(
      140,
      86,
      path('M-24 0Q-20 -24 0 -24Q20 -24 24 0Z', GOLD) + oval(0, 0, 32, 5, GOLD),
    ),
    line('M190 66V130', TEAL, 9),
    path('M180 72H200L194 128H186Z', TEAL),
    path('M226 66H254L246 140H234Z', MAUVE),
  ),
  calculator: stage(
    'gold',
    160,
    rect(104, 12, 112, 150, DARK, 10),
    rect(116, 24, 88, 32, '#cfe3c9', 4),
    line('M160 40H172M180 40H192', DARK, 5),
    each([0, 1, 2, 3], (r) =>
      each([0, 1, 2, 3], (c) =>
        rect(
          116 + c * 23,
          66 + r * 23,
          18,
          17,
          c === 3 ? RED : r === 3 && c === 2 ? GOLD : STONE,
          4,
        ),
      ),
    ),
  ),
  fax: stage(
    'sky',
    160,
    rect(70, 92, 180, 66, '#dfe3ec', 8),
    path('M110 92V24H200V92Z', PAPER),
    text(122, 38, [66, 50, 60, 40], 12, SLATE, 4.5),
    rect(100, 88, 110, 9, DARK, 3),
    rect(56, 86, 34, 64, DARK, 9),
    each([0, 1, 2], (c) =>
      each([0, 1, 2], (r) => circle(200 + c * 15, 114 + r * 13, 4.5, SLATE)),
    ),
    rect(110, 112, 70, 18, '#cfe3c9', 3),
  ),
  invoice: stage(
    'mint',
    200,
    at(
      210,
      86,
      rect(-52, -68, 104, 136, PAPER, 4) +
        rect(-52, -68, 104, 20, TEAL, 4) +
        each(
          [-34, -16, 2, 20],
          (y) => rect(-40, y, 46, 6, STONE, 3) + coin(32, y + 3, 5),
        ) +
        line('M-42 38H42', SLATE, 3) +
        coin(32, 52, 9) +
        rect(-40, 48, 40, 8, RED, 3),
    ),
    cat(64, 170, 0.98, {
      ...GREY,
      ...SUIT,
      mouth: 'smile',
      look: 2,
      right: [156, 112],
    }),
  ),
  accountant: stage(
    'sand',
    0,
    desk(40, 140, 250),
    cat(130, 136, 0.98, {
      ...GREY,
      ...SUIT,
      mouth: 'flat',
      look: 2,
      hat: glasses(DARK),
      right: [188, 118],
      shadow: false,
    }),
    desk(40, 140, 250),
    at(
      200,
      112,
      rect(-18, -20, 36, 40, DARK, 5) +
        rect(-13, -15, 26, 9, '#cfe3c9', 2) +
        each(
          [0, 1, 2],
          (i) =>
            rect(-13 + i * 9, 0, 7, 6, STONE, 1) +
            rect(-13 + i * 9, 9, 7, 6, STONE, 1),
        ),
    ),
    stack(246, 128, 5),
    stack(268, 128, 3),
    page(74, 110, 34, 40, -4),
  ),
  lobby: stage(
    'gold',
    0,
    rect(20, 20, 60, 120, '#c9a06d'),
    rect(24, 26, 52, 114, '#8fa9c9'),
    line('M50 26V140', PAPER, 4),
    desk(180, 136, 110),
    cat(236, 130, 0.76, {
      ...WHITE,
      ...HAPPY,
      look: -2,
      shirt: RED,
      sleeve: '#ae4d3e',
      shadow: false,
    }),
    desk(180, 136, 110),
    each([200, 236, 272], (x) => clock(x, 34, 12)),
    cat(130, 174, 0.8, { mouth: 'smile', look: 2 }),
    suitcase(92, 174, 0.8),
    at(
      160,
      0,
      line('M0 0V14', GOLD, 4) + path('M-20 14H20L12 28H-12Z', '#fbe896'),
    ),
  ),
  receipt: stage(
    'green',
    160,
    path(
      'M108 10H212V150L200 142L188 150L176 142L164 150L152 142L140 150L128 142L116 150L108 144Z',
      PAPER,
    ),
    text(124, 26, [40], 11, RED, 7),
    each(
      [46, 62, 78, 94],
      (y) => rect(124, y, 40, 5, STONE, 2) + rect(180, y, 18, 5, SLATE, 2),
    ),
    line('M122 110H198', SLATE, 3),
    rect(124, 120, 30, 7, DARK, 2),
    rect(172, 120, 26, 7, DARK, 2),
    tick(240, 40, 1.3),
  ),
  traveler: stage(
    'sky',
    0,
    hill(240, 130, 160, 60, '#a9c79a'),
    wide(128, 80, SAGE),
    path('M196 60H250V130H196Z', CORAL),
    cat(130, 172, 1.06, {
      ...GRIN,
      look: 2,
      hat: straw,
      right: [184, 80],
      left: [90, 130],
    }),
    rect(70, 100, 32, 44, RED, 8),
    map(190, 78, 0.7),
    at(276, 126, path('M-14 0L-6 -74H6L14 0Z', '#c9b08a')),
    plane(60, 34, 0.6),
  ),
  shipment: stage(
    'sky',
    0,
    sea(120),
    path('M30 104H290L270 140H54Z', RED),
    each(
      [
        [70, TEAL],
        [112, GOLD],
        [154, MAUVE],
        [196, RED],
      ],
      ([x, c]) =>
        rect(x, 82, 40, 22, c) + rect(x, 58, 40, 22, c === TEAL ? GOLD : TEAL),
    ),
    rect(244, 60, 32, 44, PAPER),
    rect(250, 66, 20, 10, DARK),
    cloud(60, 28, PAPER, 0.8),
  ),
  cafeteria: stage(
    'gold',
    0,
    rect(110, 104, 230, 72, SLATE),
    rect(104, 96, 240, 10, STONE),
    each(
      [
        [140, RED],
        [190, '#7fa65a'],
        [240, GOLD],
        [290, CORAL],
      ],
      ([x, c]) => oval(x, 96, 20, 7, c),
    ),
    cat(210, 92, 0.62, {
      ...WHITE,
      mouth: 'smile',
      look: -2,
      hat: chefHat,
      shadow: false,
    }),
    rect(110, 104, 230, 72, SLATE),
    rect(104, 96, 240, 10, STONE),
    each(
      [
        [140, RED],
        [190, '#7fa65a'],
        [240, GOLD],
        [290, CORAL],
      ],
      ([x, c]) => path(`M${x - 18} 97Q${x} 78 ${x + 18} 97Z`, c),
    ),
    cat(60, 172, 0.98, {
      mouth: 'smile',
      look: 2,
      left: [44, 118],
      right: [96, 118],
    }),
    rect(38, 112, 70, 8, BARK, 3),
    mug(92, 112, 0.5),
  ),
  suitcase: stage(
    'sand',
    160,
    suitcase(160, 160, 2.6),
    circle(200, 128, 9, GOLD),
  ),
  cellphone: stage(
    'mint',
    200,
    rect(180, 14, 74, 138, DARK, 12),
    rect(187, 26, 60, 108, '#cfe9f2', 4),
    circle(217, 143, 4, SLATE),
    each(
      [
        [202, 42, RED],
        [232, 42, TEAL],
        [202, 72, GOLD],
        [232, 72, MAUVE],
        [202, 102, SAGE],
        [232, 102, CORAL],
      ],
      ([x, y, c]) => rect(x - 9, y - 9, 18, 18, c, 5),
    ),
    cat(74, 170, 1, { ...HAPPY, look: 2, right: [180, 104] }),
  ),
  receptionist: stage(
    'blue',
    0,
    clock(60, 40, 18),
    desk(90, 126, 200),
    cat(190, 120, 0.98, {
      ...WHITE,
      ...HAPPY,
      shirt: TEAL,
      sleeve: '#3f746f',
      right: [226, 60],
      shadow: false,
    }),
    rect(214, 36, 13, 36, DARK, 5),
    desk(90, 126, 200),
    at(
      130,
      114,
      path('M-14 4Q-14 -14 0 -14Q14 -14 14 4Z', GOLD) +
        circle(0, -16, 3, GOLD) +
        rect(-18, 3, 36, 4, DARK),
    ),
    flower(264, 118, 26, RED, 1.1),
    cat(40, 176, 0.62, { mouth: 'smile', look: 2 }),
  ),
  outdoor: stage(
    'sky',
    0,
    sun(260, 34, 16),
    wide(130, 70, SAGE),
    tree(50, 146, 1.2),
    rect(130, 120, 120, 8, RED),
    each([[140], [240]], ([x]) => line(`M${x} 128V160`, BARK, 5)),
    cat(100, 172, 0.8, { ...GRIN, look: 2 }),
    cat(280, 172, 0.8, { ...WHITE, ...GRIN, look: -2 }),
    mug(170, 118, 0.7, TEAL),
    cake(208, 118, 0.6),
  ),
}
