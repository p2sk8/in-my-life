import {
  NAVY,
  PAPER,
  CORAL,
  RED,
  TEAL,
  GOLD,
  SAGE,
  MAUVE,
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
  FURS,
  head,
  cat,
  WHITE,
  question,
  at,
  drops,
  fish,
  cross,
  arrow,
  box,
  cake,
  rays,
  sun,
  stage,
  bed,
  page,
  hammer,
  butterfly,
  mug,
  plate,
  bottle,
  leaf,
  bolt,
  germ,
  thermometer,
  bandage,
} from './art.mjs'
import { ring, curve, note } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const ILL = { eyes: 'closed', brows: 'sad', mouth: 'sad' }
const SKIN = '#f0c9b4'
const DEEP = '#dca58e'
const torso = (x, inside) =>
  circle(x, 26, 26, SKIN) +
  rect(x - 11, 46, 22, 18, SKIN) +
  path(
    `M${x - 56} 190V92Q${x - 54} 62 ${x - 20} 60H${x + 20}Q${x + 54} 62 ${x + 56} 92V190Z`,
    SKIN,
  ) +
  inside
const profile = (x, y, s, inside) =>
  at(
    x,
    y,
    path(
      'M-40 60V20Q-60 -10 -50 -40Q-36 -74 6 -72Q46 -68 48 -34L60 -8L48 -4L46 10L40 16L42 28Q36 38 14 36V60Z',
      SKIN,
    ) + inside,
    s,
  )
const leg = (x) =>
  path(
    `M${x - 26} -20H${x + 26}L${x + 18} 78Q${x + 24} 104 ${x + 12} 144L${x + 46} 156V168H${x - 16}V144Q${x - 26} 104 ${x - 18} 78Z`,
    SKIN,
  )
const palmOf = (x, y, s, inside = '') =>
  at(
    x,
    y,
    path('M-30 60Q-40 20 -34 0H30Q36 24 26 60Z', SKIN) +
      each(
        [
          [-28, -44],
          [-11, -56],
          [6, -54],
          [22, -40],
        ],
        ([a, b]) => rect(a - 7, b, 15, 60, SKIN, 7),
      ) +
      at(40, 14, rect(-7, -28, 15, 46, SKIN, 7), 1, 40) +
      inside,
    s,
  )
const bigEye = (inside) =>
  path('M50 88Q160 -14 270 88Q160 190 50 88Z', PAPER) + inside
const heartShape = (x, y, s, c) =>
  at(
    x,
    y,
    path('M0 40Q-46 10 -34 -22Q-20 -42 0 -22Q22 -44 36 -20Q46 10 0 40Z', c),
    s,
  )
export const WORDS_ZZD = {
  waist: stage(
    'sky',
    160,
    path('M110 -10H210V30Q176 74 206 130V190H114V130Q144 74 110 30Z', TEAL),
    path('M133 70Q160 80 187 70V86Q160 94 133 86Z', GOLD),
    arrow(60, 78, 122, 78, RED, 7),
    arrow(260, 78, 198, 78, RED, 7),
  ),
  waistline: stage(
    'rose',
    160,
    path('M104 -10H216V30Q190 74 214 130V190H106V130Q130 74 104 30Z', MAUVE),
    rect(116, 76, 88, 15, '#f0cf4a', 3),
    each([126, 138, 150, 162, 174, 186, 196], (x) =>
      line(`M${x} 76V84`, DARK, 2),
    ),
    path('M196 82Q236 84 250 120L238 126Q226 96 196 91Z', '#f0cf4a'),
  ),
  shin: stage(
    'mint',
    160,
    leg(160),
    curve('M172 86Q180 106 170 140', RED, 8),
    curve('M144 74Q160 84 176 74', DEEP, 4),
    arrow(256, 80, 190, 108, NAVY, 7),
  ),
  foot: stage(
    'sand',
    160,
    path(
      'M110 -10H166V84Q196 96 250 118Q266 128 260 146H112Q100 110 110 84Z',
      SKIN,
    ),
    each([236, 244, 250], (x, i) =>
      curve(`M${x - i * 2} ${122 + i * 8}h12`, DEEP, 3),
    ),
    circle(130, 96, 5, DEEP),
    arrow(286, 60, 226, 100, NAVY, 7),
  ),
  nostril: stage(
    'rose',
    160,
    path(
      'M150 -10Q146 70 104 104Q92 134 128 138Q144 134 160 140Q176 134 192 138Q228 134 216 104Q174 70 170 -10Z',
      SKIN,
    ),
    oval(134, 120, 13, 8, '#8a4f3e'),
    oval(186, 120, 13, 8, '#8a4f3e'),
    arrow(276, 90, 206, 116, NAVY, 7),
  ),
  knuckle: stage(
    'sky',
    160,
    path(
      'M90 180V100Q92 76 112 76Q132 72 134 80Q152 68 158 78Q176 68 182 80Q202 74 208 94L220 120V180Z',
      SKIN,
    ),
    curve('M134 82V112M158 80V112M182 82V112', DEEP, 4),
    each([112, 146, 170, 196], (x) => circle(x, 82, 6, RED)),
    arrow(270, 34, 210, 72, NAVY, 7),
  ),
  palm: stage(
    'mint',
    160,
    palmOf(
      150,
      98,
      1.2,
      curve(
        'M-26 24Q0 10 24 20M-22 40Q0 24 26 34M-10 56Q-14 30 -26 14',
        DEEP,
        3,
      ),
    ),
    circle(150, 128, 27, '#d0604c44'),
    arrow(272, 90, 190, 122, NAVY, 7),
  ),
  belly: stage(
    'gold',
    160,
    torso(
      160,
      circle(160, 126, 34, '#e8b79f') +
        circle(160, 130, 4, '#b97d66') +
        curve('M136 84Q148 92 158 86M162 86Q172 92 184 84', DEEP, 3),
    ),
    arrow(270, 80, 202, 112, NAVY, 7),
  ),
  toothache: stage(
    'rose',
    160,
    cat(110, 170, 1.12, { ...ILL, right: [148, 118] }),
    circle(146, 108, 13, '#e0705a'),
    at(
      236,
      90,
      path(
        'M-32 -30Q-34 -50 -14 -48Q0 -42 14 -48Q34 -50 32 -30Q32 0 22 34Q12 40 8 10Q0 0 -8 10Q-12 40 -22 34Q-32 0 -32 -30Z',
        PAPER,
      ) + circle(10, -24, 8, DARK),
    ),
    bolt(280, 40, 0.8, RED),
  ),
  earache: stage(
    'sand',
    160,
    cat(150, 170, 1.12, { ...ILL, right: [200, 78] }),
    rays(206, 62, 10, RED, 8, 5, 12),
    bolt(256, 40, 0.9, RED),
    bolt(270, 90, 0.7, RED),
  ),
  stomachache: stage(
    'mint',
    160,
    cat(160, 170, 1.12, { ...ILL, left: [146, 144], right: [174, 144] }),
    rays(160, 144, 20, RED, 8, 5, 10),
    drops([
      [106, 60],
      [214, 60],
    ]),
    cake(270, 160, 0.8),
  ),
  backache: stage(
    'sky',
    160,
    cat(150, 170, 1.12, { ...ILL, left: [112, 140] }),
    rays(108, 134, 10, RED, 8, 5, 12),
    box(240, 160, 56, 44),
    bolt(60, 80, 1, RED),
  ),
  migraine: stage(
    'night',
    160,
    cat(160, 170, 1.12, { ...ILL, left: [116, 84], right: [204, 84] }),
    bolt(100, 26, 1, RED),
    bolt(160, 14, 1, GOLD),
    bolt(220, 26, 1, RED),
    hammer(262, 60, 1, 30),
  ),
  overweight: stage(
    'rose',
    160,
    rect(110, 150, 100, 14, SLATE, 4),
    at(
      160,
      150,
      oval(0, -36, 54, 38, TEAL) +
        rect(-24, -6, 16, 8, NAVY, 4) +
        rect(8, -6, 16, 8, NAVY, 4),
    ),
    move('translate(118 14) scale(.84)', head(FURS.navy, { mouth: 'flat' })),
    circle(262, 90, 28, PAPER),
    line('M262 90L282 80', RED, 5),
    circle(262, 90, 4, DARK),
    cake(50, 160, 1),
  ),
  underweight: stage(
    'sky',
    160,
    rect(110, 150, 100, 14, SLATE, 4),
    at(
      160,
      150,
      rect(-12, -56, 24, 40, TEAL, 7) + line('M-6 -18V-4M6 -18V-4', GOLD, 6),
    ),
    move(
      'translate(124 28) scale(.72)',
      head(FURS.navy, { brows: 'sad', mouth: 'sad' }),
    ),
    circle(262, 90, 28, PAPER),
    line('M262 90L242 82', RED, 5),
    circle(262, 90, 4, DARK),
    plate(50, 156, 60),
    circle(50, 152, 5, SAGE),
  ),
  bleeding: stage(
    'rose',
    160,
    at(
      150,
      84,
      rect(-110, -24, 190, 50, SKIN, 24) + path('M-10 -8L24 4L-8 8Z', RED),
    ),
    path('M152 88H164V126Q158 136 152 126Z', RED),
    drops([[158, 150]], RED),
    bandage(250, 140, -20, 1.3),
  ),
  antiseptic: stage(
    'mint',
    160,
    bottle(96, 156, 1.8, TEAL),
    at(
      214,
      116,
      rect(-80, -18, 150, 44, SKIN, 20) + path('M-14 -2L18 4L-12 10Z', RED),
    ),
    drops(
      [
        [196, 60],
        [206, 82],
      ],
      '#8fc0da',
    ),
    germ(250, 60, 12, SAGE),
    cross(250, 60, 1.4),
  ),
  aspirin: stage(
    'sky',
    160,
    rect(80, 60, 74, 96, PAPER, 8),
    rect(76, 44, 82, 20, RED, 5),
    rect(80, 88, 74, 36, RED),
    line('M117 94V118M105 106H129', PAPER, 6),
    each(
      [
        [196, 146],
        [222, 150],
        [210, 128],
      ],
      ([x, y]) =>
        oval(x, y, 13, 8, PAPER) + line(`M${x - 6} ${y}H${x + 6}`, STONE, 2),
    ),
    move('translate(212 24) scale(.6)', head(FURS.navy, ILL)),
    bolt(276, 24, 0.6, RED),
  ),
  painkiller: stage(
    'gold',
    160,
    cat(80, 170, 0.92, { ...ILL, left: [50, 90], right: [110, 90] }),
    bolt(80, 24, 0.7, RED),
    at(
      160,
      100,
      rect(-22, -9, 44, 18, PAPER, 9) +
        path('M0 -9H13Q22 -9 22 0Q22 9 13 9H0Z', RED),
      1,
      -30,
    ),
    arrow(142, 140, 180, 140, SLATE, 6),
    cat(240, 170, 0.92, { ...HAPPY }),
  ),
  vitamins: stage(
    'green',
    160,
    rect(180, 60, 66, 94, '#e0913a', 8),
    rect(176, 44, 74, 20, PAPER, 5),
    rect(180, 86, 66, 38, PAPER),
    sun(213, 105, 7),
    circle(80, 90, 24, '#f0933d'),
    circle(120, 130, 19, RED),
    leaf(120, 70, 1.5, 30),
    each(
      [
        [90, 146],
        [152, 148],
        [66, 134],
      ],
      ([x, y], i) => oval(x, y, 9, 6, [RED, GOLD, SAGE][i]),
    ),
  ),
  ointment: stage(
    'lilac',
    160,
    at(
      120,
      90,
      path('M-50 -24H30L42 -10V10L30 24H-50Z', PAPER) +
        rect(-60, -28, 12, 56, STONE, 3) +
        rect(42, -9, 18, 18, RED, 3) +
        rect(-34, -10, 48, 8, TEAL, 2) +
        line('M-10 6V18M-16 12H-4', RED, 4),
      1.2,
      -16,
    ),
    at(
      230,
      140,
      rect(-60, -14, 120, 34, SKIN, 16) + circle(0, 0, 13, '#e08a78'),
    ),
    curve('M196 66Q220 80 230 134', PAPER, 9),
  ),
  gauze: stage(
    'mint',
    160,
    circle(110, 92, 44, PAPER),
    ring(110, 92, 30, STONE, 3),
    ring(110, 92, 18, STONE, 3),
    circle(110, 92, 8, STONE),
    path('M110 48H270V80H148Z', PAPER),
    line(
      'M150 58H266M156 68H266M170 50V78M190 50V78M210 50V78M230 50V78M250 50V78',
      STONE,
      2,
    ),
  ),
  eyedrops: stage(
    'sky',
    160,
    bigEye(
      circle(160, 88, 40, '#6fa6c4') +
        circle(160, 88, 19, DARK) +
        circle(174, 74, 7, PAPER),
    ),
    at(200, 10, path('M-14 -20H14V14L4 28H-4L-14 14Z', TEAL), 1, 24),
    drops([[186, 52]], '#4f9fd0'),
  ),
  iris: stage(
    'gold',
    160,
    bigEye(
      circle(160, 88, 44, '#4f9a78') +
        each([0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330], (a) =>
          at(160, 88, line('M0 -24V-40', '#7fc0a0', 4), 1, a),
        ) +
        circle(160, 88, 19, DARK) +
        circle(174, 72, 6, PAPER),
    ),
    arrow(270, 26, 200, 66, RED, 7),
  ),
  retina: stage(
    'sand',
    160,
    circle(150, 88, 68, PAPER),
    circle(150, 88, 58, '#cfe9f2'),
    `<path d="M170 36A56 56 0 0 1 170 140" fill="none" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>`,
    path('M88 60Q70 88 88 116Q102 88 88 60Z', '#8fc0da'),
    oval(102, 88, 9, 24, '#6fa6c4'),
    path('M214 78L280 70V106L214 98Z', '#f0bf4a'),
    arrow(270, 20, 208, 52, NAVY, 7),
  ),
  artery: stage(
    'rose',
    160,
    rect(-60, 60, 440, 60, '#c23a4a'),
    rect(-60, 60, 440, 9, '#9f2c3a'),
    rect(-60, 111, 440, 9, '#9f2c3a'),
    each(
      [
        [60, 82],
        [110, 98],
        [150, 80],
        [210, 96],
        [260, 82],
        [20, 100],
      ],
      ([x, y]) => oval(x, y, 12, 8, '#e8707a') + oval(x, y, 5, 3, '#c23a4a'),
    ),
    heartShape(60, 30, 0.6, RED),
    arrow(130, 34, 220, 34, NAVY, 7),
  ),
  aorta: stage(
    'rose',
    160,
    heartShape(160, 116, 1.5, '#d8604f'),
    `<path d="M156 92V52Q158 24 186 26Q214 30 212 62V170" fill="none" stroke="#b02a3a" stroke-width="17"/>`,
    line('M172 30V10M190 26V8', '#b02a3a', 7),
    arrow(286, 60, 230, 74, NAVY, 7),
  ),
  kidney: stage(
    'sand',
    160,
    path(
      'M130 40Q86 40 88 90Q90 140 126 140Q148 136 138 108Q128 90 140 72Q150 44 130 40Z',
      '#b8503f',
    ),
    path(
      'M190 40Q234 40 232 90Q230 140 194 140Q172 136 182 108Q192 90 180 72Q170 44 190 40Z',
      '#b8503f',
    ),
    curve('M138 92Q152 110 150 172M182 92Q168 110 170 172', '#e0a24a', 6),
  ),
  bladder: stage(
    'mint',
    160,
    curve('M110 -10Q112 40 134 62M210 -10Q208 40 186 62', '#e0a24a', 7),
    path(
      'M112 86Q112 54 160 54Q208 54 208 86Q206 126 170 140V170H150V140Q114 126 112 86Z',
      '#e8a08e',
    ),
    path('M122 92H198Q194 120 164 132H156Q126 120 122 92Z', '#f0cf4a'),
  ),
  intestine: stage(
    'rose',
    160,
    torso(
      160,
      `<path d="M128 164V96H192V164" fill="none" stroke="#c4604a" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>` +
        curve(
          'M142 112H176Q184 112 184 120T176 128H146Q138 128 138 136T146 144H176Q184 144 184 152T176 160H148',
          '#e58f78',
          9,
        ),
    ),
    arrow(276, 100, 206, 122, NAVY, 7),
  ),
  trachea: stage(
    'sky',
    160,
    torso(
      160,
      rect(153, 44, 14, 56, '#8fc0da', 4) +
        line('M153 54H167M153 64H167M153 74H167M153 84H167', PAPER, 3) +
        path(
          'M150 98Q124 90 118 130Q116 160 146 154Q152 130 150 98ZM170 98Q196 90 202 130Q204 160 174 154Q168 130 170 98Z',
          '#e59a8a',
        ),
    ),
    arrow(262, 40, 180, 66, NAVY, 7),
  ),
  larynx: stage(
    'sand',
    160,
    profile(140, 100, 1.1, ''),
    path('M118 112H146L150 134L146 158H120Z', '#8fc0da'),
    rect(114, 122, 40, 17, RED, 4),
    arrow(262, 120, 164, 130, NAVY, 7),
  ),
  tonsil: stage(
    'rose',
    160,
    path(
      'M90 88Q90 20 160 20Q230 20 230 88Q230 158 160 158Q90 158 90 88Z',
      '#a83a3a',
    ),
    path(
      'M100 60Q104 28 160 28Q216 28 220 60Q190 46 160 46Q130 46 100 60Z',
      PAPER,
    ),
    path('M154 50H166V84Q160 94 154 84Z', '#d8707a'),
    oval(118, 94, 12, 18, '#f0909a'),
    oval(202, 94, 12, 18, '#f0909a'),
    path(
      'M116 146Q124 108 160 108Q196 108 204 146Q184 158 160 158Q136 158 116 146Z',
      '#e8707a',
    ),
    arrow(286, 70, 220, 90, NAVY, 7),
  ),
  spleen: stage(
    'mint',
    160,
    torso(
      160,
      path(
        'M124 124Q126 106 146 108Q162 112 160 134Q152 154 134 148Q124 138 124 124Z',
        '#e8a99a',
      ) +
        path(
          'M182 110Q204 110 204 134Q202 152 190 148Q180 134 182 110Z',
          '#8a3f5a',
        ) +
        curve('M130 84Q160 100 190 84', DEEP, 3),
    ),
    arrow(280, 96, 214, 124, NAVY, 7),
  ),
  tendon: stage(
    'sky',
    160,
    leg(150),
    path(
      'M132 40Q122 60 134 90L140 120V150H134V120L128 96Q116 64 124 36Z',
      RED,
    ),
    line('M137 112V156', PAPER, 9),
    arrow(50, 100, 120, 136, NAVY, 7),
  ),
  femur: stage(
    'lilac',
    160,
    at(
      160,
      88,
      line('M-80 0H80', PAPER, 24) +
        circle(-88, -14, 17, PAPER) +
        circle(-88, 14, 17, PAPER) +
        circle(88, -16, 19, PAPER) +
        circle(86, 14, 15, PAPER),
      1,
      -50,
    ),
    at(
      270,
      110,
      line('M0 -40V0L-8 40M0 0L10 40M-12 -26L0 -30L14 -22', SLATE, 5) +
        circle(0, -52, 11, SLATE) +
        line('M0 0L-5 22', RED, 7),
    ),
  ),
  vertebrae: stage(
    'sand',
    160,
    torso(
      160,
      each(
        [66, 82, 98, 114, 130, 146, 162],
        (y) =>
          rect(151, y, 18, 11, PAPER, 4) + line(`M143 ${y + 6}H177`, PAPER, 5),
      ),
    ),
    arrow(276, 80, 186, 104, NAVY, 7),
  ),
  eardrum: stage(
    'gold',
    160,
    path(
      'M60 60Q60 10 106 14Q150 22 140 70Q132 90 122 104Q118 144 88 142Q66 134 72 104Q56 88 60 60Z',
      SKIN,
    ),
    curve('M80 60Q82 34 106 36Q126 42 120 66Q112 84 104 90', DEEP, 5),
    rect(118, 74, 106, 26, '#e8b79f', 8),
    oval(222, 87, 8, 24, RED),
    curve('M250 87a12 12 0 1 1 12 12a20 20 0 1 1 20 -20', '#c98a78', 7),
    arrow(222, 10, 222, 52, NAVY, 7),
  ),
  pacemaker: stage(
    'blue',
    160,
    heartShape(200, 100, 1.5, RED),
    rect(60, 30, 60, 54, STONE, 16),
    rect(70, 40, 40, 14, SLATE, 4),
    curve('M106 80Q116 140 190 110', DARK, 4),
    circle(190, 110, 5, GOLD),
    curve('M150 104h18l8 -20l10 40l10 -28l6 8h40', PAPER, 5),
  ),
  ventilator: stage(
    'sky',
    0,
    bed(130, 170, 1.6, TEAL),
    move('translate(36 74) scale(.72)', head(FURS.white, { eyes: 'closed' })),
    rect(56, 118, 32, 18, '#8fc0da', 8),
    curve('M86 124Q150 40 236 90', '#8fc0da', 8),
    rect(236, 50, 64, 106, SLATE, 6),
    rect(244, 58, 48, 34, DARK, 3),
    curve('M248 78h8l5 -12l6 18l5 -8h16', SAGE, 3),
    circle(256, 108, 5, RED),
    circle(276, 108, 5, GOLD),
  ),
  chickenpox: stage(
    'rose',
    160,
    cat(160, 170, 1.14, { ...WHITE, brows: 'sad', mouth: 'sad' }),
    each(
      [
        [122, 78],
        [134, 98],
        [152, 56],
        [176, 62],
        [196, 80],
        [186, 102],
        [160, 108],
        [148, 138],
        [172, 146],
        [160, 130],
      ],
      ([x, y]) => circle(x, y, 5, RED),
    ),
    curve('M96 90l-10 -6M224 90l10 -6', RED, 4),
  ),
  measles: stage(
    'mint',
    0,
    bed(150, 170, 1.7, MAUVE),
    move('translate(46 62) scale(.84)', head(FURS.white, { ...ILL })),
    each(
      [
        [70, 100],
        [80, 116],
        [90, 84],
        [104, 118],
        [112, 100],
        [98, 92],
        [62, 90],
        [118, 86],
        [88, 124],
      ],
      ([x, y]) => circle(x, y, 3.4, RED),
    ),
    thermometer(150, 60, 1.1),
  ),
  gargle: stage(
    'sky',
    160,
    at(
      130,
      170,
      cat(0, 0, 1.08, { eyes: 'closed', mouth: 'open', shadow: false }),
      1,
      -16,
    ),
    each(
      [
        [112, 70],
        [104, 56],
        [118, 48],
        [108, 34],
      ],
      ([x, y]) => circle(x, y, 5, '#8fc0da'),
    ),
    mug(236, 150, 1.6, TEAL),
    curve('M170 60q10 10 0 22M184 50q16 18 0 42', SLATE, 4),
  ),
  wheeze: stage(
    'grey',
    160,
    cat(120, 170, 1.12, {
      ...ILL,
      mouth: 'open',
      left: [112, 136],
      right: [130, 136],
    }),
    curve('M176 100q12 -12 24 0t24 0t24 0', SLATE, 5),
    curve('M180 120q10 -9 20 0t20 0', SLATE, 5),
    note(270, 90, RED),
  ),
  numbness: stage(
    'blue',
    160,
    palmOf(
      130,
      100,
      1.15,
      each(
        [
          [-28, -30],
          [-11, -42],
          [6, -40],
          [22, -26],
        ],
        ([x, y]) => rect(x - 7, y - 14, 15, 30, '#b9c3d6', 7),
      ),
    ),
    at(214, 60, line('M-30 -8L20 6', STONE, 3) + circle(26, 8, 5, RED), 1, 170),
    question(270, 100, SLATE),
  ),
  hallucination: stage(
    'lilac',
    160,
    cat(90, 170, 1.08, { eyes: 'open', mouth: 'open', look: 2 }),
    `<g opacity=".55">${fish(220, 50, 1.8, CORAL)}${fish(260, 110, 1.4, TEAL)}${butterfly(190, 120, 1.2, GOLD)}</g>`,
    curve('M160 30q10 -10 20 0t20 0M230 150q10 -10 20 0t20 0', MAUVE, 4),
  ),
  shivering: stage(
    'snow',
    160,
    cat(160, 170, 1.12, {
      brows: 'sad',
      mouth: 'flat',
      left: [138, 134],
      right: [182, 134],
    }),
    curve(
      'M104 70q-10 9 0 18t0 18M216 70q10 9 0 18t0 18M108 130q-10 9 0 18M212 130q10 9 0 18',
      '#7fa3c4',
      5,
    ),
    thermometer(274, 90, 1.2),
    each(
      [
        [50, 40],
        [270, 24],
        [60, 110],
      ],
      ([x, y]) => at(x, y, line('M0 -9V9M-8 -4L8 4M8 -4L-8 4', PAPER, 3)),
    ),
  ),
  fetus: stage(
    'rose',
    160,
    circle(160, 88, 66, '#e8a99a'),
    circle(160, 88, 54, '#f7dccf'),
    circle(174, 70, 22, SKIN),
    path('M160 84Q126 96 134 124Q160 140 186 116Q192 100 176 92Z', SKIN),
    curve('M184 74Q190 72 192 76', DEEP, 3),
    curve('M172 104Q190 98 194 90M150 128Q176 124 182 112', DEEP, 4),
    curve('M150 112Q120 110 116 80', '#c4604a', 5),
  ),
  prescription: stage(
    'sky',
    160,
    page(130, 88, 90, 118, -4),
    circle(116, 52, 12, RED),
    line('M116 45V59M109 52H123', PAPER, 4),
    curve('M108 136q8 -14 14 0t14 0t16 -6', NAVY, 4),
    bottle(230, 156, 1.5, '#b9743f'),
    at(
      262,
      150,
      rect(-14, -6, 28, 12, PAPER, 6) +
        path('M0 -6H8Q14 -6 14 0Q14 6 8 6H0Z', RED),
    ),
  ),
}
