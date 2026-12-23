import {
  NAVY,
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
  BROWN,
  GREY,
  cloud,
  heart,
  star,
  clock,
  tri,
  at,
  drops,
  fish,
  yarn,
  cross,
  arrow,
  house,
  tree,
  sack,
  cake,
  flower,
  fire,
  rays,
  sun,
  rain,
  crown,
  glasses,
  chefHat,
  SUIT,
  stage,
  sea,
  dash,
  moon,
  stars,
  boat,
  candle,
  phone,
  lock,
  bird,
  dog,
  butterfly,
  mug,
  plate,
  bottle,
  milk,
  flag,
  tombstone,
  cactus,
  leaf,
  mic,
  sword,
  shieldUp,
  castle,
  germ,
  rock,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  palm,
  pine,
  sheep,
  hen,
  sofa,
  bush,
} from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }
const ILL = { eyes: 'closed', brows: 'sad', mouth: 'sad' }
const ROBE = '#d9c49a'
const wheat = (x, y, s, turn = 0) =>
  at(
    x,
    y,
    line('M0 60V-30', '#c9973a', 4) +
      each(
        [-30, -16, -2, 12],
        (v) => oval(-7, v, 5, 9, '#e0b04a') + oval(7, v, 5, 9, '#e0b04a'),
      ) +
      oval(0, -42, 5, 10, '#e0b04a') +
      line('M-7 -36L-14 -60M0 -48V-70M7 -36L14 -60', '#c9973a', 2),
    s,
    turn,
  )
export const WORDS_ZZC = {
  ax: stage(
    'green',
    160,
    at(
      120,
      90,
      rect(-6, -60, 13, 130, WOOD, 4) +
        path('M7 -54Q44 -66 54 -40Q50 -10 40 -4Q24 -18 7 -18Z', STONE) +
        path('M-6 -52H-16V-24H-6Z', SLATE),
      1,
      14,
    ),
    at(
      240,
      150,
      rect(-34, -40, 68, 44, BARK, 4) +
        oval(0, -40, 34, 11, '#d9b485') +
        oval(0, -40, 18, 6, '#c49a68'),
    ),
  ),
  cub: stage(
    'gold',
    0,
    wide(144, 60, SAGE),
    at(
      200,
      110,
      circle(0, 0, 56, BARK) +
        circle(0, 4, 40, '#e0a850') +
        circle(-14, -6, 5, DARK) +
        circle(14, -6, 5, DARK) +
        path('M-8 8H8L0 17Z', DARK) +
        curve('M0 17Q-10 26 -14 20M0 17Q10 26 14 20', DARK, 3),
    ),
    at(
      84,
      136,
      circle(-15, -20, 8, '#e0a850') +
        circle(15, -20, 8, '#e0a850') +
        circle(0, 0, 25, '#eabb6c') +
        circle(-9, -4, 3.6, DARK) +
        circle(9, -4, 3.6, DARK) +
        path('M-5 5H5L0 11Z', DARK) +
        curve('M0 11Q-6 16 -8 12M0 11Q6 16 8 12', DARK, 2.5),
    ),
    arrow(84, 50, 84, 94, RED, 7),
  ),
  moth: stage(
    'night',
    0,
    circle(230, 60, 60, '#fbe89633'),
    circle(230, 60, 28, '#fbe07a'),
    rect(219, 84, 22, 18, SLATE, 3),
    butterfly(130, 100, 2, '#b8a68a'),
    butterfly(180, 40, 1, '#b8a68a'),
    moon(40, 34, 14),
    dotted('M60 150Q80 120 108 112', PAPER),
  ),
  dough: stage(
    'sand',
    0,
    rect(-60, 130, 440, 60, WOOD),
    path('M90 134Q84 92 130 92Q170 80 200 98Q234 104 224 134Z', '#f0dcb4'),
    curve('M112 112Q130 100 150 108', '#d9c090', 4),
    at(
      250,
      110,
      rect(-40, -10, 80, 20, '#c9a06d', 8) +
        rect(-58, -5, 18, 10, BARK, 5) +
        rect(40, -5, 18, 10, BARK, 5),
      0.9,
      -24,
    ),
    cat(50, 176, 0.8, {
      ...GRIN,
      look: 2,
      hat: chefHat,
      right: [94, 118],
      shadow: false,
    }),
    circle(150, 146, 5, PAPER),
    circle(180, 156, 4, PAPER),
    circle(120, 156, 4, PAPER),
  ),
  tunic: stage(
    'gold',
    160,
    path(
      'M130 30H190L230 50L220 86L200 78L212 150H108L120 78L100 86L90 50Z',
      '#d9c49a',
    ),
    path('M146 30Q160 48 174 30Z', '#b8a070'),
    rect(114, 92, 92, 11, BARK, 3),
    line('M150 98L144 130M156 98L154 126', BARK, 5),
    line('M110 146H210', RED, 5),
  ),
  gazelle: stage(
    'gold',
    0,
    wide(146, 60, '#d9b46a'),
    at(
      160,
      162,
      line(
        'M-34 -44L-46 -6M-24 -44L-20 -4M22 -46L16 -4M34 -46L52 -12',
        '#c98a4a',
        6,
      ) +
        rect(-42, -72, 82, 32, '#d9a45a', 16) +
        path('M-34 -46Q0 -38 34 -48L30 -40H-30Z', PAPER) +
        path('M24 -64L40 -108H54L46 -54Z', '#d9a45a') +
        path('M38 -116H56L78 -100L74 -94L44 -96Z', '#d9a45a') +
        circle(56, -107, 2.6, DARK) +
        curve('M44 -116Q32 -132 42 -152M52 -116Q44 -134 54 -154', DARK, 4) +
        line('M-42 -62L-54 -50', BARK, 4),
    ),
    cactus(40, 156, 1),
    dash('M60 90H96M50 110H92', PAPER, 4),
  ),
  sheaf: stage(
    'gold',
    160,
    wheat(160, 80, 1.1, 0),
    wheat(140, 82, 1.1, -10),
    wheat(180, 82, 1.1, 10),
    wheat(122, 88, 1.05, -22),
    wheat(198, 88, 1.05, 22),
    rect(138, 112, 44, 13, BARK, 4),
    wheat(262, 100, 0.8, 0),
    wheat(60, 100, 0.8, 0),
  ),
  barley: stage(
    'sky',
    0,
    wide(140, 60, '#e0bd6a'),
    each([40, 90, 140, 190, 240, 290], (x, i) =>
      wheat(x, 104 + (i % 2) * 8, 1, (i % 3) * 5 - 5),
    ),
    sun(270, 28, 12),
    sack(166, 176, 0.9),
  ),
  cymbal: stage(
    'rose',
    160,
    at(
      120,
      84,
      oval(0, 0, 18, 56, '#e0b04a') +
        oval(3, 0, 6, 18, '#b8882f') +
        line('M-16 0H-40', BARK, 8),
      1,
      -12,
    ),
    at(
      200,
      84,
      oval(0, 0, 18, 56, '#e0b04a') +
        oval(-3, 0, 6, 18, '#b8882f') +
        line('M16 0H40', BARK, 8),
      1,
      12,
    ),
    rays(160, 84, 10, RED, 10, 5, 12),
  ),
  bush: stage(
    'sky',
    160,
    bush(160, 160, 2.6, SAGE),
    each(
      [
        [120, 120],
        [150, 96],
        [186, 108],
        [206, 134],
        [140, 140],
        [170, 140],
      ],
      ([x, y]) => circle(x, y, 5, RED),
    ),
    bird(210, 60, 0.9),
  ),
  thicket: stage(
    'green',
    0,
    each(
      [
        [20, 150, 1.6],
        [90, 146, 1.8],
        [170, 146, 1.8],
        [250, 146, 1.8],
        [310, 150, 1.6],
      ],
      ([x, y, s]) => bush(x, y, s, '#6b9a76'),
    ),
    move(
      'translate(136 96) scale(.44)',
      head(FURS.white, { eyes: 'open', mouth: 'flat' }),
    ),
    each(
      [
        [50, 178, 1.6],
        [130, 180, 1.7],
        [210, 180, 1.7],
        [290, 178, 1.6],
      ],
      ([x, y, s]) => bush(x, y, s, SAGE),
    ),
  ),
  burial: stage(
    'grey',
    0,
    wide(120, 90, '#8fa57c'),
    path('M100 130H230L244 176H86Z', '#5d4230'),
    rect(126, 140, 80, 22, BARK, 4),
    line('M166 144V158M160 149H172', PAPER, 3),
    path('M250 140Q270 112 300 140Z', '#7a5636'),
    tombstone(166, 122, 1),
    cat(44, 170, 0.8, { ...SAD, eyes: 'closed' }),
    flower(66, 138, 10, RED),
  ),
  rubble: stage(
    'sand',
    0,
    path('M60 160V60L84 70L90 48L110 66V160Z', '#c97a62'),
    line('M60 90H110M60 120H110M84 70V90M76 90V120M94 120V160', '#a85f4a', 3),
    each(
      [
        [130, 160, 1.1],
        [180, 164, 1.3],
        [230, 162, 1],
        [156, 140, 0.8],
        [204, 138, 0.9],
        [272, 166, 0.7],
      ],
      ([x, y, s], i) =>
        i % 2
          ? rock(x, y, s, STONE)
          : at(x, y, rect(-22, -22, 40, 22, '#c97a62', 2), s, 14),
    ),
    cloud(200, 60, '#ffffff66', 1.2),
  ),
  doorway: stage(
    'sand',
    0,
    rect(100, 20, 110, 156, BARK),
    rect(110, 30, 90, 146, '#fbe8b0'),
    cat(155, 172, 0.92, { ...HAPPY }),
    arrow(270, 60, 222, 80, RED, 7),
  ),
  crown: stage(
    'lilac',
    160,
    path('M90 130L78 50L118 86L160 34L202 86L242 50L230 130Z', GOLD),
    rect(88, 126, 144, 18, '#c08f2a', 4),
    circle(78, 48, 8, RED),
    circle(160, 32, 9, TEAL),
    circle(242, 48, 8, RED),
    each(
      [
        [120, RED],
        [160, TEAL],
        [200, RED],
      ],
      ([x, c]) => circle(x, 135, 6, c),
    ),
    star(280, 40, 0.8, PAPER),
    star(46, 100, 0.8, PAPER),
  ),
  scepter: stage(
    'lilac',
    160,
    cat(110, 170, 1.08, {
      ...GREY,
      mouth: 'smile',
      shirt: RED,
      sleeve: '#ae4d3e',
      hat: crown,
      right: [182, 110],
    }),
    line('M184 164V56', GOLD, 9),
    circle(184, 44, 15, RED),
    circle(180, 39, 4, '#e8a39a'),
    ring(184, 44, 17, GOLD, 5),
    star(184, 18, 0.9, GOLD),
    arrow(260, 70, 212, 60, SLATE, 7),
  ),
  kingdom: stage(
    'green',
    0,
    castle(110, 110, 1.2),
    wide(108, 100, SAGE),
    house(210, 130, 0.6),
    house(256, 134, 0.6),
    house(232, 164, 0.6),
    house(290, 164, 0.6),
    tree(180, 160, 0.7),
    cat(80, 172, 0.7, {
      ...GREY,
      mouth: 'smile',
      shirt: RED,
      sleeve: '#ae4d3e',
      hat: crown,
    }),
    flag(110, 40, 30, RED),
  ),
  livestock: stage(
    'green',
    0,
    wide(120, 90, SAGE),
    at(
      80,
      140,
      line('M-26 -20V12M-14 -20V12M16 -20V12M28 -20V12', PAPER, 8) +
        rect(-36, -46, 72, 34, PAPER, 14) +
        circle(-14, -32, 9, DARK) +
        circle(14, -26, 8, DARK) +
        rect(30, -58, 28, 26, PAPER, 9) +
        rect(44, -44, 18, 13, CORAL, 5) +
        circle(46, -50, 2.4, DARK),
    ),
    sheep(180, 130, 1.2),
    hen(260, 150, 1),
    at(
      190,
      170,
      rect(-26, -30, 52, 26, CORAL, 13) +
        circle(28, -22, 12, CORAL) +
        rect(35, -24, 9, 9, '#c9665a', 3) +
        circle(28, -26, 1.8, DARK) +
        line('M-16 -6V2M14 -6V2', '#c9665a', 6),
    ),
  ),
  pomegranate: stage(
    'mint',
    160,
    circle(116, 92, 46, RED),
    path('M100 48L106 28L116 42L126 28L132 48Z', '#ae4d3e'),
    circle(216, 100, 42, RED),
    circle(216, 100, 35, '#f5dcc8'),
    each(
      [
        [200, 86],
        [214, 80],
        [230, 88],
        [196, 102],
        [212, 98],
        [226, 104],
        [204, 118],
        [220, 120],
        [236, 112],
      ],
      ([x, y]) => circle(x, y, 6.5, '#c23a4a'),
    ),
    circle(262, 152, 5, '#c23a4a'),
    circle(276, 156, 5, '#c23a4a'),
  ),
  yarn: stage(
    'lilac',
    160,
    yarn(120, 110, 46, RED),
    curve('M156 140Q200 172 240 140T300 150', RED, 5),
    yarn(222, 80, 24, TEAL),
    yarn(270, 104, 18, GOLD),
  ),
  bathe: stage(
    'sky',
    0,
    wide(110, 100, '#6fb0c8'),
    rock(270, 116, 1.6),
    path('M250 40H280V110H250Z', '#cfe9f2'),
    cat(140, 150, 0.96, {
      ...HAPPY,
      shadow: false,
      left: [110, 90],
      right: [172, 90],
    }),
    path('M60 132Q140 118 220 132V200H60Z', '#6fb0c8'),
    curve('M80 140q14 -8 28 0t28 0t28 0t28 0', PAPER, 4),
    drops(
      [
        [106, 66],
        [176, 62],
        [140, 40],
      ],
      PAPER,
    ),
  ),
  pagan: stage(
    'green',
    0,
    sun(160, 30, 14),
    each(
      [
        [80, 1],
        [160, 1.15],
        [240, 1],
      ],
      ([x, s]) =>
        at(
          x,
          120,
          rect(-15, -56, 30, 56, STONE, 7) +
            circle(-6, -38, 3, DARK) +
            circle(6, -38, 3, DARK) +
            rect(-7, -26, 14, 4, DARK, 2),
          s,
        ),
    ),
    each(
      [
        [110, {}],
        [210, WHITE],
      ],
      ([x, l]) =>
        cat(x, 176, 0.68, {
          ...l,
          eyes: 'closed',
          left: [x - 22, 112],
          right: [x + 22, 112],
        }),
    ),
    fire(160, 168, 1),
  ),
  prayer: stage(
    'night',
    160,
    cat(150, 170, 1.12, {
      eyes: 'closed',
      mouth: 'smile',
      left: [142, 128],
      right: [158, 128],
    }),
    candle(240, 164, 40),
    stars([
      [50, 40],
      [90, 20],
      [230, 24],
      [280, 60],
    ]),
  ),
  disciple: stage(
    'gold',
    0,
    wide(140, 60, '#d9bd84'),
    cat(80, 166, 1.04, {
      ...WHITE,
      mouth: 'open',
      look: 2,
      shirt: PAPER,
      sleeve: '#e6e0cc',
      right: [140, 100],
    }),
    each(
      [
        [180, {}],
        [236, GINGER],
        [290, GREY],
      ],
      ([x, l]) =>
        cat(x, 174, 0.72, {
          ...l,
          mouth: 'smile',
          look: -2,
          shirt: ROBE,
          sleeve: '#c2ab7c',
        }),
    ),
    arrow(180, 60, 180, 92, RED, 6),
  ),
  faithful: stage(
    'snow',
    0,
    cat(110, 172, 0.98, { ...HAPPY, look: 2, right: [170, 128] }),
    dog(210, 172, 1.2),
    heart(166, 50, 1.4, RED),
    cloud(60, 24, SLATE, 0.8),
    rain([
      [40, 60],
      [250, 50],
      [280, 90],
    ]),
  ),
  captivity: stage(
    'grey',
    0,
    rect(60, 14, 200, 160, '#6b7389', 5),
    cat(160, 168, 0.98, {
      ...SAD,
      left: [118, 114],
      right: [202, 114],
      shadow: false,
    }),
    each([76, 104, 132, 160, 188, 216, 244], (x) =>
      rect(x - 4, 14, 8, 160, DARK),
    ),
    lock(256, 96, 0.9),
  ),
  shave: stage(
    'mint',
    160,
    cat(140, 170, 1.12, {
      ...GREY,
      mouth: 'smile',
      look: 2,
      right: [196, 106],
    }),
    path(
      'M100 98Q108 126 140 126Q172 126 180 98Q160 112 140 108Q120 112 100 98Z',
      PAPER,
    ),
    at(
      190,
      100,
      rect(-14, -6, 28, 9, STONE, 2) + line('M0 2V32', TEAL, 7),
      1,
      -40,
    ),
    bottle(270, 156, 1, TEAL),
    circle(250, 60, 26, '#cfe9f2'),
    ring(250, 60, 26, GOLD, 5),
  ),
  weary: stage(
    'sand',
    0,
    wide(144, 60, '#d9bd84'),
    cat(150, 170, 1.08, {
      ...ILL,
      mouth: 'open',
      left: [116, 156],
      right: [184, 156],
    }),
    drops([
      [96, 70],
      [206, 76],
    ]),
    sun(270, 30, 16),
    dash('M20 166H80', '#b8985c', 5),
  ),
  grieve: stage(
    'night',
    160,
    cat(130, 170, 1.08, {
      eyes: 'cry',
      brows: 'sad',
      mouth: 'sad',
      left: [112, 134],
      right: [150, 134],
      shirt: DARK,
      sleeve: '#2a2e3d',
    }),
    rect(210, 90, 60, 66, BARK, 3),
    rect(217, 97, 46, 52, PAPER),
    move('translate(221 104) scale(.38)', head(FURS.grey, { mouth: 'smile' })),
    path('M210 90L230 90L210 112Z', DARK),
    candle(290, 156, 26),
  ),
  blaze: stage(
    'night',
    0,
    house(160, 170, 1.8),
    fire(110, 110, 1.6),
    fire(160, 80, 1.8),
    fire(214, 112, 1.6),
    fire(90, 174, 1.2),
    fire(236, 174, 1.3),
    cloud(160, 12, '#3a4060', 1.4),
  ),
  bud: stage(
    'mint',
    160,
    line('M160 170V84', '#4a8455', 8),
    path('M160 20Q196 54 182 88Q160 104 138 88Q124 54 160 20Z', CORAL),
    path(
      'M160 104Q130 98 134 62Q152 72 160 92Q168 72 186 62Q190 98 160 104Z',
      '#5c9068',
    ),
    leaf(190, 140, 1.6, 50),
    flower(262, 150, 46, CORAL, 2.2),
    arrow(76, 50, 128, 60, RED, 7),
  ),
  potter: stage(
    'sand',
    0,
    cat(90, 172, 1.02, {
      ...HAPPY,
      look: 2,
      shirt: '#a58a5a',
      sleeve: '#8f7547',
      right: [166, 100],
      left: [140, 124],
    }),
    path('M178 130Q160 96 182 76H220Q242 96 224 130Z', '#c4704a'),
    oval(201, 76, 19, 6, '#8f4a2e'),
    oval(201, 132, 44, 9, SLATE),
    rect(193, 136, 16, 40, BARK),
    rect(256, 80, 60, 7, WOOD),
    each(
      [
        [272, RED],
        [298, TEAL],
      ],
      ([x, c]) =>
        path(
          `M${x - 9} 80Q${x - 14} 62 ${x - 6} 54H${x + 6}Q${x + 14} 62 ${x + 9} 80Z`,
          c,
        ),
    ),
  ),
  foothill: stage(
    'sky',
    0,
    path('M-1000 200L160 14L1320 200Z', '#9db0c9'),
    path('M100 60L160 14L220 60Q190 52 160 64Q130 52 100 60Z', PAPER),
    path('M20 200Q90 100 170 150Q240 96 340 200Z', SAGE),
    path('M-60 200Q20 120 100 200Z', '#93b99d'),
    house(110, 146, 0.4),
    arrow(260, 60, 240, 118, RED, 7),
  ),
  memorial: stage(
    'green',
    0,
    wide(150, 60, '#a2a9b9'),
    path('M146 150L152 24L160 10L168 24L174 150Z', STONE),
    rect(126, 146, 68, 14, '#a9afbf', 2),
    rect(116, 158, 88, 14, STONE, 2),
    each([132, 160, 188], (x) => flower(x, 172, 12, RED, 1.3)),
    cat(60, 174, 0.8, {
      eyes: 'closed',
      mouth: 'flat',
      look: 2,
      left: [54, 136],
      right: [68, 136],
    }),
    candle(230, 172, 24),
  ),
  turban: stage(
    'gold',
    160,
    cat(160, 172, 1.12, {
      mouth: 'smile',
      hat:
        path('M4 26Q-4 -20 50 -26Q104 -20 96 26Q50 6 4 26Z', PAPER) +
        curve('M12 10Q50 -20 92 14M20 -8Q60 -22 88 0', '#d9d4c4', 4) +
        circle(50, 2, 7, RED) +
        path('M50 -4Q40 -30 56 -40Q62 -22 50 -4Z', TEAL),
    }),
  ),
  engrave: stage(
    'grey',
    160,
    circle(120, 90, 54, GOLD),
    circle(120, 90, 45, '#f0cf6a'),
    move('translate(94 62) scale(.52)', heart(50, 50, 3, '#c08f2a')),
    at(
      200,
      60,
      line('M-40 24L20 -20', SLATE, 7) + line('M4 -8L36 -32', BARK, 13),
    ),
    cat(262, 172, 0.8, {
      ...GREY,
      mouth: 'flat',
      look: -2,
      left: [232, 40],
      hat: glasses(DARK),
    }),
    rays(160, 84, 5, RED, 6, 3, 6),
  ),
  bitter: stage(
    'rose',
    160,
    cat(110, 170, 1.1, { eyes: 'cry', brows: 'sad', mouth: 'open' }),
    path('M106 114Q110 132 118 114Z', CORAL),
    mug(226, 140, 1.8, PAPER),
    curve('M210 84q-8 -10 0 -20M230 84q8 -10 0 -20', SLATE, 4),
    circle(270, 150, 5, BARK),
    circle(284, 156, 5, BARK),
  ),
  jackal: stage(
    'night',
    0,
    moon(270, 34, 16),
    wide(148, 60, '#8a7a5a'),
    at(
      150,
      160,
      line('M-30 -36V-2M-18 -36V-2M18 -36V-2M30 -36V-2', '#a07a4a', 7) +
        rect(-38, -60, 76, 30, '#c09058', 13) +
        path('M22 -52L28 -88H52L50 -44Z', '#c09058') +
        tri(28, -84, 38, -86, 28, -112, '#a07a4a') +
        tri(42, -86, 54, -84, 52, -112, '#a07a4a') +
        path('M46 -84L78 -70L72 -62L46 -60Z', '#c09058') +
        circle(76, -68, 3, DARK) +
        circle(52, -76, 2.8, '#f5cf6b') +
        path('M-34 -54Q-60 -46 -62 -18Q-50 -22 -34 -40Z', '#7a5a34'),
    ),
    cactus(50, 164, 0.9),
  ),
  footstool: stage(
    'rose',
    0,
    sofa(80, 170, 1),
    cat(90, 150, 0.8, { ...HAPPY, look: 2, shadow: false }),
    line('M112 144L196 126', GOLD, 13),
    oval(204, 124, 10, 8, NAVY),
    rect(184, 134, 60, 18, RED, 8),
    line('M192 152V170M236 152V170', BARK, 6),
    arrow(260, 80, 226, 122, SLATE, 7),
  ),
  seashore: stage(
    'sky',
    0,
    sea(90),
    path('M-1000 140Q100 110 200 140T1320 130V400H-1000Z', '#ecd9a8'),
    sun(270, 30, 14),
    at(80, 160, star(0, 0, 1.6, CORAL)),
    at(
      150,
      166,
      path('M-14 6Q-16 -14 0 -16Q16 -14 14 6Z', PAPER) +
        line('M-6 4L-3 -12M0 4V-14M6 4L3 -12', '#d9cbb0', 2),
    ),
    palm(290, 160, 1),
    boat(100, 96, 0.8),
    at(
      220,
      160,
      oval(0, 0, 14, 9, RED) +
        circle(-6, -10, 3, RED) +
        circle(6, -10, 3, RED) +
        line('M-12 -4L-22 -12M12 -4L22 -12', RED, 4),
    ),
  ),
  sickness: stage(
    'blue',
    160,
    cat(150, 170, 1.1, { ...ILL }),
    at(158, 116, rect(-3, -3, 40, 7, PAPER, 3) + circle(38, 0, 5, RED), 1, -20),
    rect(108, 34, 80, 15, PAPER, 7),
    germ(60, 60, 13, SAGE),
    germ(260, 50, 15, CORAL),
    germ(270, 120, 11, MAUVE),
    germ(50, 120, 10, GOLD),
  ),
  handsome: stage(
    'lilac',
    160,
    cat(160, 170, 1.12, {
      ...SUIT,
      eyes: 'closed',
      mouth: 'smirk',
      right: [206, 86],
    }),
    each(
      [
        [80, 50],
        [240, 40],
        [264, 100],
        [60, 110],
      ],
      ([x, y]) => star(x, y, 1, GOLD),
    ),
    flower(130, 142, 0, RED, 0.9),
  ),
  onyx: stage(
    'sand',
    160,
    path('M160 30L222 66V118L160 152L98 118V66Z', '#23262f'),
    path('M160 30L222 66L160 88L98 66Z', '#4a4f5e'),
    path('M160 88V152L98 118V66Z', '#15171d'),
    line('M118 66L154 48', PAPER, 4),
    star(236, 50, 1, PAPER),
    star(80, 130, 0.8, PAPER),
  ),
  ornament: stage(
    'green',
    160,
    line('M100 0V50M200 0V70', SLATE, 3),
    rect(92, 46, 16, 10, GOLD, 2),
    circle(100, 86, 32, RED),
    curve('M70 86Q100 100 130 86', PAPER, 5),
    star(100, 72, 0.9, GOLD),
    rect(192, 66, 16, 10, GOLD, 2),
    circle(200, 106, 32, TEAL),
    each([184, 200, 216], (x) => circle(x, 106, 5, PAPER)),
    pine(290, 172, 1.4),
  ),
  radiant: stage(
    'gold',
    160,
    rays(160, 88, 74, '#f0b93a', 16, 7, 16),
    cat(160, 160, 1.04, {
      ...GRIN,
      left: [120, 104],
      right: [200, 104],
      shadow: false,
    }),
  ),
  valiant: stage(
    'storm',
    0,
    cat(90, 172, 1.02, {
      brows: 'angry',
      mouth: 'smirk',
      look: 2,
      shirt: STONE,
      sleeve: '#a9afbf',
      right: [150, 100],
      left: [60, 126],
    }),
    sword(154, 84, 1.2, 30),
    shieldUp(60, 130, 1),
    path(
      'M330 180V60Q290 20 240 50L214 60Q220 74 244 74Q240 100 270 110V180Z',
      SAGE,
    ),
    circle(250, 58, 5, '#f5cf6b'),
    tri(262, 40, 280, 40, 276, 18, GOLD),
    fire(200, 84, 0.8),
  ),
  charioteer: stage(
    'gold',
    0,
    wide(148, 60, '#c9a86a'),
    at(
      220,
      164,
      line(
        'M-30 -34L-44 -4M-18 -34L-14 -2M14 -34L24 -2M26 -34L42 -8',
        BARK,
        7,
      ) +
        rect(-36, -60, 70, 30, WOOD, 14) +
        path('M14 -52L30 -90L46 -90L44 -44Z', WOOD) +
        path('M30 -92L62 -80L60 -68L38 -70Z', WOOD) +
        path('M30 -94L8 -54L18 -50L36 -84Z', BARK) +
        circle(46, -82, 2.4, DARK),
    ),
    line('M110 130H190', BARK, 5),
    cat(86, 138, 0.8, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      shadow: false,
      right: [122, 92],
    }),
    line('M122 92L248 86', DARK, 2.5),
    path('M50 104H112Q124 120 112 144H50Z', RED),
    ring(82, 148, 22, GOLD, 5),
    line('M82 126V170M60 148H104M66 132L98 164M98 132L66 164', GOLD, 3),
  ),
  banish: stage(
    'sand',
    0,
    castle(80, 164, 1.3),
    arrow(150, 120, 200, 120, RED, 8),
    cat(250, 172, 0.86, { ...SAD, look: 2, kick: true }),
    line('M270 132L296 106', BARK, 5),
    circle(298, 98, 12, RED),
  ),
  shame: stage(
    'grey',
    160,
    cat(160, 170, 1.08, { eyes: 'closed', brows: 'sad', mouth: 'sad' }),
    circle(120, 96, 10, RED),
    circle(200, 96, 10, RED),
    arrow(40, 60, 90, 80, SLATE, 6),
    arrow(280, 60, 230, 80, SLATE, 6),
    arrow(40, 130, 90, 120, SLATE, 6),
    arrow(280, 130, 230, 120, SLATE, 6),
  ),
  shrine: stage(
    'green',
    0,
    tree(40, 160, 1.4),
    tree(284, 160, 1.4),
    path('M80 40Q160 60 240 40V54Q160 74 80 54Z', RED),
    rect(96, 76, 128, 10, RED),
    rect(108, 54, 12, 120, RED),
    rect(200, 54, 12, 120, RED),
    rect(140, 120, 40, 50, WOOD),
    path('M130 122L160 100L190 122Z', BARK),
    candle(150, 170, 14),
    candle(170, 170, 14),
  ),
  tabernacle: stage(
    'gold',
    0,
    wide(144, 60, '#d9bd84'),
    path('M70 160V80L160 50L250 80V160Z', '#c4604a'),
    path('M56 86L160 44L264 86L256 96L160 58L64 96Z', BARK),
    path('M144 160V84H176V160Z', NAVY),
    line('M100 72V160M220 72V160', '#ae4d3e', 5),
    line('M56 90L20 164M264 90L300 164', BARK, 3),
    cloud(160, 20, PAPER, 1),
  ),
  apostle: stage(
    'gold',
    0,
    each([44, 80, 116, 152, 188, 224, 260], (x, i) =>
      i < 6
        ? cat(x + 16, 122, 0.52, {
            ...[{}, WHITE, GINGER, GREY, BROWN, {}][i],
            mouth: 'smile',
            shirt: ROBE,
            sleeve: '#c2ab7c',
            shadow: false,
          })
        : '',
    ),
    each([44, 88, 132, 176, 220, 264], (x, i) =>
      cat(x + 4, 174, 0.6, {
        ...[WHITE, GINGER, {}, BROWN, WHITE, GREY][i],
        mouth: 'smile',
        shirt: ROBE,
        sleeve: '#c2ab7c',
      }),
    ),
    star(160, 30, 1.4, GOLD),
  ),
  eternal: stage(
    'night',
    160,
    `<path d="M160 90C130 40 60 40 60 90S130 140 160 90S260 40 260 90S190 140 160 90Z" fill="none" stroke="${GOLD}" stroke-width="13"/>`,
    stars([
      [40, 30],
      [120, 20],
      [220, 26],
      [290, 50],
      [50, 150],
      [280, 150],
    ]),
  ),
  mat: stage(
    'mint',
    0,
    path('M60 130H230L270 168H50Z', TEAL),
    cat(150, 160, 0.98, {
      eyes: 'closed',
      mouth: 'smile',
      left: [116, 90],
      right: [184, 90],
      shadow: false,
    }),
    at(282, 150, oval(0, 0, 16, 18, RED) + ring(0, 0, 8, '#ae4d3e', 3)),
  ),
  podcast: stage(
    'lilac',
    160,
    cat(110, 170, 1.06, {
      mouth: 'open',
      look: 2,
      hat:
        curve('M8 40Q4 -8 50 -10Q96 -8 92 40', DARK, 7) +
        rect(-2, 34, 15, 26, RED, 6) +
        rect(87, 34, 15, 26, RED, 6),
    }),
    mic(190, 116, 1.6),
    curve('M222 90q12 14 0 28M238 78q22 26 0 52', RED, 5),
    phone(280, 130, 1.1, 8),
  ),
  roller: stage(
    'sky',
    0,
    rect(100, 142, 110, 28, TEAL, 14),
    oval(204, 156, 9, 14, '#3f746f'),
    cat(150, 142, 0.9, { eyes: 'closed', mouth: 'smile', shadow: false }),
    arrow(230, 130, 280, 130, RED, 6),
    arrow(80, 130, 30, 130, RED, 6),
  ),
  lunge: stage(
    'gold',
    0,
    cat(160, 120, 0.94, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      shadow: false,
    }),
    line('M170 116L214 126L212 164', GOLD, 14),
    line('M150 116L110 144L70 164', GOLD, 14),
    oval(222, 167, 15, 7, NAVY),
    oval(64, 167, 13, 7, NAVY),
    arrow(236, 90, 286, 90, RED, 6),
  ),
  plank: stage(
    'mint',
    0,
    rect(50, 164, 220, 8, TEAL, 4),
    move(
      'translate(196 62) scale(.7)',
      head(FURS.navy, { brows: 'angry', mouth: 'flat' }),
    ),
    line('M204 128L84 146', TEAL, 22),
    line('M130 140L70 152', GOLD, 14),
    oval(62, 158, 9, 9, NAVY),
    line('M206 130V158H232', TEAL, 11),
    circle(236, 158, 7, NAVY),
    clock(60, 50, 20),
  ),
  juicy: stage(
    'gold',
    160,
    circle(160, 92, 54, '#f0933d'),
    circle(160, 92, 47, '#fbe3bd'),
    each([0, 45, 90, 135, 180, 225, 270, 315], (a) =>
      at(160, 92, path('M0 -5L-14 -36Q0 -46 14 -36Z', '#f5a94f'), 1, a),
    ),
    drops(
      [
        [230, 100],
        [246, 130],
        [90, 120],
        [76, 90],
        [222, 146],
      ],
      '#f0933d',
    ),
  ),
  vegan: stage(
    'green',
    160,
    circle(110, 90, 46, PAPER),
    leaf(100, 92, 1.8, 0),
    leaf(124, 90, 1.8, 60),
    circle(116, 112, 8, RED),
    circle(94, 72, 7, '#f0933d'),
    each(
      [
        [214, 56],
        [270, 56],
        [214, 122],
        [270, 122],
      ],
      ([x, y], i) =>
        (i === 0
          ? fish(x, y, 1, CORAL)
          : i === 1
            ? milk(x, y + 22, 0.8)
            : i === 2
              ? hen(x, y + 18, 0.6)
              : oval(x, y, 12, 16, PAPER)) + cross(x, y, 1.1),
    ),
  ),
  yummy: stage(
    'rose',
    160,
    cat(120, 170, 1.12, { ...HAPPY, look: 2, right: [122, 146] }),
    path('M130 110Q140 126 148 110Z', CORAL),
    plate(240, 150, 80),
    cake(240, 146, 1.4),
    heart(200, 50, 1, RED),
    heart(230, 76, 0.7, RED),
  ),
  sweaty: stage(
    'gold',
    0,
    cat(160, 172, 1.12, { ...ILL, mouth: 'open' }),
    rect(110, 48, 100, 13, RED, 5),
    drops([
      [96, 60],
      [88, 96],
      [224, 60],
      [232, 96],
      [120, 30],
      [200, 28],
      [110, 130],
      [212, 130],
    ]),
    sun(280, 34, 14),
  ),
  tablespoon: stage(
    'sky',
    160,
    at(
      100,
      90,
      oval(0, 0, 36, 24, STONE) +
        oval(0, -2, 28, 16, PAPER) +
        line('M34 0H150', STONE, 11),
      1,
      -6,
    ),
    at(
      100,
      146,
      oval(0, 0, 18, 10, STONE) +
        oval(0, -1, 13, 6, '#eef1f5') +
        line('M17 0H84', STONE, 6),
      1,
      -4,
    ),
    arrow(70, 24, 90, 60, RED, 7),
  ),
}
