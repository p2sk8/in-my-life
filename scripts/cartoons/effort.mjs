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
  shade,
  room,
  FURS,
  head,
  cat,
  WHITE,
  GINGER,
  BROWN,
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
  yarn,
  cross,
  arrow,
  bubble,
  table,
  box,
  house,
  tree,
  car,
  jar,
  cake,
  flower,
  trophy,
  fire,
  rays,
  sun,
  crown,
  helmet,
  topHat,
  chefHat,
  SUIT,
} from './art.mjs'

/** Words about work, trying and change. */
export const EFFORT = {
  abundance:
    room('#dde8ee', '#b9cfae') +
    circle(160, 76, 76, '#cfdfe7') +
    cat(160, 112, 0.82, {
      eyes: 'happy',
      mouth: 'grin',
      left: [118, 50],
      right: [202, 50],
      shadow: false,
    }) +
    each(
      Array.from({ length: 4 }, (_, r) => r),
      (r) =>
        each(
          Array.from({ length: 4 + r * 2 }, (_, i) => i),
          (i) =>
            fish(
              160 + (i - (3 + r * 2) / 2) * 29,
              116 + r * 17,
              0.95,
              [SKY, CORAL, GOLD, SAGE][(i + r) % 4],
              ((i * 37 + r * 20) % 40) - 20,
            ),
        ),
    ),
  intensify:
    room('#f3e3de', '#dcbfb6') +
    fire(44, 164, 0.6) +
    fire(98, 164, 1.1) +
    fire(168, 165, 1.8) +
    fire(258, 167, 2.6) +
    arrow(30, 96, 120, 34, RED, 7),
  idle:
    room('#e4ebe0', '#b7c9a4') +
    tree(34, 164, 2.1) +
    tree(286, 164, 2.1) +
    path('M46 92Q160 190 274 92Q160 158 46 92Z', CORAL) +
    oval(178, 124, 50, 22, TEAL) +
    each(
      [
        [222, 106],
        [238, 100],
      ],
      ([x, y]) => at(x, y, oval(0, 0, 6, 12, NAVY), 1, 24),
    ) +
    at(84, 58, head(FURS.navy, { eyes: 'closed', mouth: 'smile' }), 0.82, -8) +
    path('M46 92Q160 190 274 92Q160 170 46 92Z', RED) +
    rect(214, 160, 40, 6, WOOD, 3) +
    line('M236 160L250 128', BARK, 4) +
    line('M214 170V160M220 172V162M228 172V162', GOLD, 4) +
    sun(160, 26, 13),
  prevention:
    wide(-1000, 2320, '#dde8ee') +
    path('M-1000 128H214L204 190H-1000Z', '#a9c19a') +
    path(
      'M320 160L304 146L286 160L270 148L254 162L238 150L222 190H1320V160Z',
      SLATE,
    ) +
    circle(110, 66, 58, '#cfdfe7') +
    each([150, 172, 194], (x) => rect(x, 82, 9, 48, WOOD, 2)) +
    rect(142, 90, 66, 7, BARK, 2) +
    rect(142, 110, 66, 7, BARK, 2) +
    cat(116, 134, 0.86, { look: 2, left: [98, 98], right: [156, 88] }) +
    line('M156 86V74', BARK, 5) +
    rect(146, 64, 20, 12, SLATE, 2) +
    yarn(66, 126, 9, RED) +
    cat(34, 136, 0.56, {
      ...WHITE,
      kick: true,
      mouth: 'grin',
      look: 2,
      left: [16, 104],
      right: [54, 104],
    }) +
    path('M240 54L268 102H212Z', '#f0bf5a') +
    line('M240 70V84', DARK, 5) +
    circle(240, 94, 3, DARK),
  overhaul:
    room('#dfe7ef', '#bccadb') +
    circle(214, 84, 80, '#cfdbe7') +
    path('M132 140V112L158 106L180 74H238L264 106L288 114V140Z', RED) +
    path('M184 82H206V104H168ZM214 82H234L252 104H214Z', '#dcebf2') +
    path('M132 110L112 70L120 66L160 104Z', '#ae4d3e') +
    rect(150, 140, 16, 18, WOOD) +
    rect(250, 140, 16, 18, WOOD) +
    circle(196, 162, 13, DARK) +
    circle(196, 162, 5, STONE) +
    circle(228, 162, 13, DARK) +
    circle(228, 162, 5, STONE) +
    circle(300, 164, 8, SLATE) +
    rays(300, 164, 7, SLATE, 8, 5, 4) +
    circle(300, 164, 3, '#bccadb') +
    line('M124 170h12M128 162h12', SLATE, 4) +
    cat(64, 168, 1, {
      mouth: 'grin',
      look: 2,
      right: [126, 118],
      hat: helmet(),
    }) +
    line('M124 122L146 98', SLATE, 6) +
    circle(149, 95, 8, SLATE) +
    circle(152, 92, 4, RED),
  competence:
    room('#e9e4ef', '#cdc3d8') +
    circle(160, 88, 84, '#dcd4e5') +
    cat(160, 170, 0.98, {
      mouth: 'smile',
      eyes: 'happy',
      left: [106, 106],
      right: [214, 106],
      hat: chefHat,
    }) +
    each(
      [
        [106, 0],
        [214, 0],
      ],
      ([x]) =>
        each([0, 1, 2, 3], (i) =>
          oval(x + (i % 2 ? 2 : -2), 94 - i * 8, 26, 4, i % 2 ? SKY : PAPER),
        ),
    ) +
    path('M96 62H116L112 70H100Z', RED) +
    cake(214, 66, 0.7) +
    each(
      [
        [52, 42],
        [268, 42],
        [38, 90],
        [282, 90],
      ],
      ([x, y]) => star(x, y, 1.1, GOLD),
    ),
  thrive:
    room('#dde8ee', '#b9cfae') +
    sun(48, 38, 18) +
    circle(210, 80, 80, '#cfdfe7') +
    path('M182 140H242L234 170H190Z', '#c0794f') +
    rect(177, 134, 70, 10, '#a86540', 3) +
    line(
      'M212 134V50M212 112Q190 104 180 84M212 100Q236 94 246 74M212 80Q196 74 190 56',
      '#5f8a6c',
      7,
    ) +
    each(
      [
        [176, 92, -30],
        [250, 86, 30],
        [190, 116, -50],
        [236, 112, 50],
        [228, 66, 30],
      ],
      ([x, y, t]) => at(x, y, oval(0, 0, 8, 15, SAGE), 1, t),
    ) +
    flower(212, 60, 24, RED, 2.4) +
    flower(180, 84, 14, GOLD, 1.8) +
    flower(246, 76, 14, CORAL, 1.8) +
    flower(188, 56, 10, MAUVE, 1.6) +
    cat(98, 170, 0.96, { eyes: 'happy', mouth: 'grin', right: [142, 116] }) +
    path('M134 104H158V122H134Z', TEAL) +
    line('M156 116L172 104', TEAL, 5) +
    drops([
      [174, 116, 0.7],
      [180, 126, 0.7],
    ]),
  expedite:
    room('#dfe7ef', '#bccadb') +
    line('M6 72H60M0 96H48M10 120H56', PAPER, 6) +
    at(
      156,
      140,
      path('M-62 -26L-96 -14L-62 -2Z', '#e0793f') +
        path('M-62 -21L-80 -14L-62 -7Z', '#f5cf6b') +
        path('M-62 -28H46Q74 -26 84 -14Q74 -2 46 0H-62Z', RED) +
        path('M46 -28Q74 -26 84 -14Q74 -2 46 0Z', PAPER) +
        path('M-62 -28L-72 -44H-50L-38 -28ZM-62 0L-72 14H-50L-38 0Z', MAUVE) +
        box(16, -28, 46, 36) +
        line('M-7 -46H39', GOLD, 5) +
        cat(-34, -26, 0.62, {
          eyes: 'open',
          mouth: 'grin',
          look: 2,
          right: [0, -52],
          shadow: false,
          hat: helmet(CORAL),
        }),
    ) +
    house(286, 150, 0.8) +
    clock(270, 40, 20) +
    shade(156, 168, 70),
  dilemma:
    room('#ebe4ee', '#cfc2d6') +
    circle(160, 88, 78, '#ded3e4') +
    cat(160, 170, 1.05, {
      brows: 'sad',
      mouth: 'flat',
      left: [136, 128],
      right: [184, 128],
    }) +
    fish(48, 84, 1.7, CORAL) +
    cake(272, 100, 1.1) +
    rays(48, 84, 38, GOLD, 10) +
    rays(272, 82, 40, GOLD, 10) +
    arrow(98, 126, 66, 126, SLATE, 5) +
    arrow(222, 126, 254, 126, SLATE, 5) +
    question(160, 24, MAUVE) +
    drops([
      [110, 52],
      [212, 52],
    ]),
  reluctant:
    wide(-1000, 2320, '#dde8ee') +
    circle(100, 60, 60, '#cfdfe7') +
    wide(136, 1200, '#6f9fb8') +
    rect(22, 84, 12, 100, SLATE) +
    rect(-1000, 76, 1150, 9, PAPER, 4) +
    rect(-1000, 84, 1034, 5, STONE) +
    line('M34 100H60M34 120H60M60 90V140', SLATE, 4) +
    cat(118, 78, 0.56, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      left: [104, 56],
      right: [132, 56],
      shadow: false,
    }) +
    drops([
      [82, 24, 0.8],
      [156, 30, 0.8],
    ]) +
    cat(208, 190, 0.7, {
      ...GINGER,
      mouth: 'grin',
      look: -2,
      eyes: 'happy',
      left: [178, 110],
      right: [238, 110],
      shadow: false,
    }) +
    cat(284, 192, 0.7, {
      ...WHITE,
      mouth: 'grin',
      eyes: 'happy',
      right: [310, 116],
      shadow: false,
    }) +
    path('M-1000 148H1320V400H-1000Z', '#6f9fb8') +
    line(
      'M130 148Q140 142 150 148T170 148T190 148T210 148T230 148T250 148T270 148T290 148T310 148T330 148',
      '#cfe3ec',
      4,
    ),
  ambitious:
    wide(-1000, 2320, '#a9b3d6') +
    path('M-1000 156Q60 132 160 152T1320 150V400H-1000Z', '#7f8cba') +
    each(
      [
        [40, 34],
        [82, 66],
        [118, 24],
        [30, 92],
        [286, 96],
        [300, 30],
        [150, 60],
      ],
      ([x, y]) => circle(x, y, 2.2, CREAM),
    ) +
    at(238, 40, star(0, 0, 3, '#fbe08a')) +
    rays(238, 41, 36, '#fbe08a', 10, 3) +
    line('M100 168L196 58M122 176L216 72', WOOD, 6) +
    line(
      each(
        [0, 1, 2, 3, 4, 5],
        (i) =>
          `M${108 + i * 16} ${159 - i * 18.3}L${129 + i * 16} ${168.5 - i * 18}`,
      ),
      WOOD,
      5,
    ) +
    cat(164, 122, 0.74, {
      look: 2,
      mouth: 'grin',
      left: [152, 80],
      right: [204, 60],
      shadow: false,
    }),
  duplicate:
    room('#dfe7ef', '#bccadb') +
    rect(92, 74, 136, 92, STONE, 8) +
    rect(92, 74, 136, 16, SLATE, 8) +
    rect(112, 104, 96, 10, DARK, 4) +
    circle(210, 134, 6, SAGE) +
    circle(192, 134, 6, RED) +
    path('M100 74L112 34H216L220 74Z', '#e7eaf0') +
    cat(44, 168, 0.76, { mouth: 'open', look: 2, right: [88, 126] }) +
    each(
      [
        [262, 90],
        [282, 174],
      ],
      ([x, y]) =>
        rect(x - 32, y - 82, 64, 84, PAPER, 3) +
        cat(x, y - 5, 0.54, { shadow: false, mouth: 'smile' }),
    ) +
    rect(130, 8, 58, 66, PAPER, 3) +
    cat(159, 70, 0.42, { shadow: false, mouth: 'smile' }) +
    arrow(228, 108, 246, 108, RED, 4),
  accumulate:
    wide(-1000, 2320, '#cfdcea') +
    path('M-1000 60L0 84L320 160L1320 380V600H-1000Z', '#f4f7fa') +
    circle(24, 82, 8, '#eaf1f7') +
    circle(70, 82, 17, '#eaf1f7') +
    circle(228, 84, 54, '#dbe6f0') +
    circle(222, 78, 46, '#eaf1f7') +
    line('M202 58Q222 44 244 62M196 86Q222 72 252 92', '#c5d5e4', 4) +
    cat(138, 122, 0.78, {
      mouth: 'grin',
      look: 2,
      left: [174, 84],
      right: [178, 96],
      shadow: false,
    }) +
    each(
      [
        [20, 30],
        [150, 12],
        [292, 20],
        [304, 70],
        [60, 16],
      ],
      ([x, y]) => circle(x, y, 3, PAPER),
    ),
  shortage:
    room('#f4e6df', '#d9bfb2') +
    each([30, 74, 118], (y) => rect(12, y + 20, 124, 7, WOOD, 2)) +
    rect(8, 14, 7, 150, BARK) +
    rect(133, 14, 7, 150, BARK) +
    path('M64 138V122L69 114V108H79V114L84 122V138Z', PAPER) +
    rect(64, 124, 20, 8, SKY) +
    each(
      [
        [176, {}],
        [226, WHITE],
        [272, GINGER],
        [314, BROWN],
      ],
      ([x, look]) =>
        cat(x, 172, 0.66, { ...look, look: -2, brows: 'sad', mouth: 'sad' }),
    ) +
    question(232, 40, RED),
  obstacle:
    room('#dde8ee', '#b9cfae', 120) +
    path('M-1000 140H1320V172H-1000Z', '#a2a9b9') +
    line('M-20 156H20M50 156H90M300 156H340', PAPER, 4) +
    path(
      'M168 168Q156 110 184 70Q206 34 246 42Q292 52 300 110Q308 150 298 168Z',
      SLATE,
    ) +
    path(
      'M184 70Q206 34 246 42Q270 48 284 72Q240 60 222 90Q196 96 184 70Z',
      '#a2a9b9',
    ) +
    cat(120, 166, 0.76, {
      mouth: 'open',
      brows: 'sad',
      look: 2,
      left: [92, 136],
      right: [148, 136],
    }) +
    car(44, 162, 1.05) +
    question(130, 40, RED),
  harmony:
    room('#f4ead2', '#e0cd9e') +
    circle(160, 84, 84, '#f0dcae') +
    cat(64, 168, 0.88, {
      eyes: 'happy',
      mouth: 'open',
      left: [40, 134],
      right: [90, 126],
    }) +
    cat(160, 168, 0.88, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'open',
      left: [136, 142],
      right: [186, 142],
    }) +
    cat(256, 168, 0.88, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'open',
      left: [232, 142],
      right: [282, 142],
    }) +
    at(
      80,
      142,
      circle(0, 4, 14, WOOD) +
        circle(9, -7, 10, WOOD) +
        circle(3, 0, 5, BARK) +
        line('M10 -8L32 -28', BARK, 5),
      1,
    ) +
    circle(91, 127, 5.5, NAVY) +
    rect(138, 138, 44, 28, RED, 3) +
    oval(160, 138, 22, 6, PAPER) +
    line('M136 140L150 128M184 140L170 128', BARK, 3.5) +
    at(
      256,
      146,
      path('M-22 -13L-6 -9V11L-22 13ZM22 -13L6 -9V11L22 13Z', RED) +
        rect(-6, -9, 12, 20, PAPER),
      1,
    ) +
    each(
      [
        [36, 34],
        [112, 26],
        [208, 26],
        [284, 34],
      ],
      ([x, y]) =>
        at(
          x,
          y,
          oval(-4, 8, 6, 4.5, NAVY) + line('M1 7V-10Q8 -8 9 0', NAVY, 3),
        ),
    ) +
    heart(160, 28, 1.2, RED),
  vague:
    room('#dfe3ea', '#bcc4d2') +
    bubble(170, 48, 170, 80, 112, 106) +
    each(
      [
        [130, 52, 20],
        [156, 40, 24],
        [186, 52, 22],
        [210, 44, 18],
        [170, 62, 18],
      ],
      ([x, y, r]) =>
        circle(x, y, r + 6, '#cfd3dc88') + circle(x, y, r, '#cfd3dc99'),
    ) +
    cat(66, 168, 0.96, {
      mouth: 'open',
      look: 2,
      left: [28, 122],
      right: [108, 122],
    }) +
    cat(266, 168, 0.9, { ...WHITE, mouth: 'flat', brows: 'sad', look: -2 }) +
    question(292, 34, RED),
  inevitable:
    room('#e3e8f1', '#c5cfe0') +
    circle(214, 80, 78, '#d3dbe9') +
    rect(0, 142, 330, 9, WOOD, 3) +
    each(
      [
        [92, 62],
        [112, 50],
        [132, 34],
        [152, 14],
      ],
      ([x, t]) =>
        at(
          x + 8,
          142,
          rect(-8, -44, 9, 44, NAVY, 2) +
            circle(-3.5, -32, 2, CREAM) +
            circle(-3.5, -14, 2, CREAM),
          1,
          t,
        ),
    ) +
    each(
      [184, 206, 228],
      (x) =>
        rect(x, 98, 9, 44, NAVY, 2) +
        circle(x + 4.5, 110, 2, CREAM) +
        circle(x + 4.5, 128, 2, CREAM),
    ) +
    path('M262 142Q246 122 258 104V92H282V104Q294 122 278 142Z', MAUVE) +
    flower(270, 92, 26, CORAL, 1.4) +
    cat(50, 142, 0.92, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [10, 82],
      right: [90, 82],
      shadow: false,
    }) +
    arrow(150, 66, 226, 66, RED, 5),
  deliberate:
    wide(-1000, 2320, '#cfdcea') +
    wide(148, 1200, '#f1f5f9') +
    circle(78, 80, 74, '#dfe8f1') +
    cat(78, 168, 1.02, {
      eyes: 'sly',
      mouth: 'smirk',
      look: 2,
      right: [134, 78],
      left: [44, 134],
    }) +
    circle(142, 68, 13, PAPER) +
    line('M162 56Q196 26 232 40', RED, 4).replace(
      'fill',
      'stroke-dasharray="2 10" fill',
    ) +
    cat(262, 168, 0.86, {
      ...GINGER,
      eyes: 'closed',
      mouth: 'smile',
      hat: topHat,
    }) +
    `<circle cx="262" cy="46" r="21" fill="none" stroke="${RED}" stroke-width="4"/>` +
    line('M262 18V32M262 60V74M234 46H248M276 46H290', RED, 4) +
    circle(24, 164, 10, PAPER) +
    circle(42, 168, 10, PAPER) +
    circle(32, 154, 9, PAPER),
  supervise:
    room('#dde8ee', '#c9b99a') +
    circle(80, 80, 78, '#cfdfe7') +
    cat(76, 168, 1.08, {
      look: 2,
      mouth: 'open',
      left: [58, 134],
      right: [146, 96],
      hat: helmet(PAPER),
    }) +
    at(
      50,
      134,
      rect(-14, -18, 28, 34, WOOD, 3) +
        rect(-10, -13, 20, 26, PAPER, 1) +
        text(-7, -8, [14, 10, 14], 7, '#c9cdd8', 3),
      1,
      -8,
    ) +
    circle(58, 138, 6.5, NAVY) +
    each([0, 1, 2, 3], (r) =>
      each([0, 1, 2, 3], (i) =>
        r === 3 && i > 1
          ? ''
          : rect(
              204 + i * 26 - (r % 2) * 10,
              154 - r * 15,
              24,
              13,
              r % 2 ? '#c97a62' : RED,
              2,
            ),
      ),
    ) +
    cat(184, 172, 0.62, {
      ...WHITE,
      look: 2,
      hat: helmet(),
      right: [212, 104],
    }) +
    cat(290, 172, 0.62, {
      ...GINGER,
      look: -2,
      hat: helmet(),
      left: [256, 98],
    }) +
    rect(240, 88, 24, 13, RED, 2),
  bankrupt:
    room('#dfe3ea', '#bcc4d2') +
    circle(140, 84, 80, '#d2d8e2') +
    cat(140, 170, 1.05, {
      brows: 'sad',
      mouth: 'sad',
      left: [98, 126],
      right: [182, 126],
    }) +
    path('M104 129Q99 146 106 164H174Q181 146 176 129Z', WOOD) +
    line(
      'M122 130Q119 146 123 163M140 130V163M158 130Q161 146 157 163',
      BARK,
      2.5,
    ) +
    line('M103 137Q140 143 177 137M104 155Q140 161 176 155', SLATE, 5) +
    circle(99, 126, 6.3, NAVY) +
    circle(181, 126, 6.3, NAVY) +
    path('M218 156L226 136H274L282 156Z', '#7a5230') +
    rect(218, 154, 64, 14, BARK, 4) +
    path(
      'M250 104Q236 86 230 98Q230 108 250 110Q270 108 270 98Q264 86 250 104Z',
      '#a79d8a',
    ) +
    line('M250 102V114M248 102L244 94M252 102L256 94', DARK, 2.5) +
    line('M250 132Q240 126 250 120', '#a79d8a', 2),
  monopoly:
    room('#e3e8f1', '#c5cfe0') +
    each(
      [
        [40, 74],
        [120, 100],
        [200, 84],
        [280, 74],
      ],
      ([x, h], i) =>
        rect(x - 34, 154 - h, 68, h, [CORAL, GOLD, SAGE, MAUVE][i]) +
        rect(x - 24, 124, 20, 30, PAPER, 1) +
        rect(x + 2, 124, 22, 18, '#dcebf2', 1) +
        path(`M${x - 38} 112H${x + 38}L${x + 34} 122H${x - 34}Z`, PAPER) +
        circle(x, 154 - h + 16, 13, PAPER) +
        move(
          `translate(${x - 9} ${154 - h + 6.5}) scale(.18)`,
          head(FURS.grey, { eyes: 'sly', mouth: 'smirk' }),
        ),
    ) +
    cat(160, 160, 1.16, {
      ...GREY,
      ...SUIT,
      eyes: 'sly',
      mouth: 'smirk',
      left: [84, 76],
      right: [238, 76],
      hat: topHat,
    }) +
    coin(78, 172, 7) +
    coin(246, 172, 7) +
    cat(284, 176, 0.42, { brows: 'sad', mouth: 'open', look: -2 }) +
    cat(36, 176, 0.42, { ...WHITE, brows: 'sad', mouth: 'open', look: 2 }),
  surplus:
    room('#f1e5da', '#d8bfa8') +
    each(
      [48, 88],
      (y) =>
        rect(150, y, 160, 7, WOOD, 3) +
        each(
          [168, 200, 232, 264, 294],
          (x) =>
            path(
              `M${x - 14} ${y}V${y - 10}Q${x - 18} ${y - 24} ${x} ${y - 24}Q${x + 18} ${y - 24} ${x + 14} ${y - 10}V${y}Z`,
              '#d99a55',
            ) +
            line(
              `M${x - 6} ${y - 18}l3 7M${x + 2} ${y - 19}l3 7`,
              '#f0cf9a',
              2.5,
            ),
        ),
    ) +
    table(236, 168, 150, 42) +
    each(
      [
        [180, 126],
        [212, 126],
        [244, 126],
        [276, 126],
        [196, 106],
        [228, 106],
        [260, 106],
      ],
      ([x, y]) =>
        path(
          `M${x - 14} ${y}V${y - 9}Q${x - 18} ${y - 22} ${x} ${y - 22}Q${x + 18} ${y - 22} ${x + 14} ${y - 9}V${y}Z`,
          '#d99a55',
        ) +
        line(`M${x - 6} ${y - 16}l3 7M${x + 2} ${y - 17}l3 7`, '#f0cf9a', 2.5),
    ) +
    cat(112, 168, 0.96, {
      mouth: 'flat',
      brows: 'sad',
      look: 2,
      left: [76, 130],
      right: [148, 130],
      hat: chefHat,
      front: path('M38 90H62L67 114H33Z', PAPER),
    }) +
    cat(34, 172, 0.7, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      right: [58, 148],
    }) +
    at(58, 152, path('M-10 0V-8Q-13 -18 0 -18Q13 -18 10 -8V0Z', '#d99a55')),
  allocate:
    room('#e4ebe0', '#c3d0bd') +
    cat(160, 118, 0.86, {
      mouth: 'smile',
      look: 0,
      left: [92, 78],
      right: [228, 78],
      shadow: false,
    }) +
    coin(90, 72, 9) +
    coin(230, 72, 9) +
    arrow(80, 88, 66, 104, SLATE, 4) +
    arrow(240, 88, 254, 104, SLATE, 4) +
    rect(6, 160, 308, 9, WOOD, 4) +
    each(
      [
        [56, 2],
        [160, 3],
        [264, 2],
      ],
      ([x, c]) =>
        stack(x - 14, 157, c + 1) + stack(x + 14, 157, c) + jar(x, 160, 76, 46),
    ) +
    house(56, 154, 0.44) +
    fish(160, 142, 0.8, CORAL) +
    car(264, 152, 0.5),
  diminish:
    room('#cfdcea', '#f1f5f9') +
    sun(286, 28, 15) +
    each(
      [
        [58, 1.5],
        [142, 1.05],
        [210, 0.68],
        [260, 0.36],
      ],
      ([x, s]) =>
        oval(x, 166, 38 * s, 6, '#a9cbd8') +
        at(
          x,
          166,
          circle(0, -18, 21, PAPER) +
            circle(0, -48, 15, PAPER) +
            circle(-5, -51, 2, DARK) +
            circle(5, -51, 2, DARK) +
            tri(0, -47, 13, -44, 0, -43, '#e0793f') +
            line('M-13 -36Q0 -30 13 -36', RED, 5) +
            line('M-19 -24L-32 -34M19 -24L32 -34', BARK, 3),
          s,
        ),
    ) +
    arrow(120, 44, 246, 100, SLATE, 5),
  deteriorate:
    room('#e3e6e4', '#bcc6b4') +
    house(56, 160, 1.5) +
    flower(16, 160, 14, CORAL) +
    flower(98, 160, 14, GOLD) +
    arrow(104, 60, 128, 60, SLATE, 5) +
    arrow(206, 60, 230, 60, SLATE, 5) +
    at(
      164,
      160,
      house(0, 0, 1.4, '#e2dccb', '#a8685c') +
        line('M-20 -52L-10 -40L-16 -30M18 -22L26 -10', SLATE, 3) +
        path('M10 -76L22 -66L14 -60Z', '#e3e6e4'),
      1,
      -3,
    ) +
    at(
      268,
      160,
      path('M-34 0V-34L-24 -44L-14 -30L0 -38L10 -22L22 -28L32 0Z', '#b9b3a4') +
        path('M-44 -34L-22 -62L-8 -40L-18 -44L-24 -34Z', '#7d5d56') +
        path('M-6 0V-16L4 -20L8 0Z', '#5c4b3c') +
        line('M-26 -22l8 8l-4 8M20 -20l-6 10', '#7a7568', 3) +
        path('M26 0L40 -14L48 0Z', '#7d5d56') +
        line('M-38 0Q-42 -12 -36 -20M-34 0Q-30 -14 -24 -16', '#7f9a6c', 4),
    ) +
    cloud(268, 26, '#a4acb0', 0.8),
  fluctuate:
    room('#dde8ee', '#b9cfae') +
    cloud(270, 26, PAPER, 0.7) +
    each(
      [
        [20, 118],
        [70, 40],
        [122, 130],
        [176, 56],
        [232, 134],
        [288, 64],
      ],
      ([x, y]) => rect(x - 2.5, y, 5, 164 - y, STONE),
    ) +
    line(
      'M-1000 60H-30C-5 60 0 118 20 118S46 40 70 40S98 130 122 130S150 56 176 56S208 134 232 134S262 64 288 64S320 120 345 120H1320',
      RED,
      7,
    ) +
    at(
      122,
      111,
      cat(0, 4, 0.6, {
        mouth: 'open',
        eyes: 'happy',
        left: [-28, -54],
        right: [28, -54],
        shadow: false,
      }) +
        path('M-24 -14H24L18 10H-18Z', GOLD) +
        circle(-10, 11, 5, DARK) +
        circle(10, 11, 5, DARK),
      1,
      0,
    ),
  hierarchy:
    room('#e3e8f1', '#c5cfe0') +
    path('M160 8L300 176H20Z', '#d3dbe9') +
    each([[64], [118]], ([y]) =>
      rect(160 - (y - 8) * 0.83 - 14, y, (y - 8) * 1.66 + 28, 6, SLATE, 3),
    ) +
    rect(6, 170, 308, 6, SLATE, 3) +
    cat(160, 64, 0.42, {
      ...GREY,
      shirt: RED,
      sleeve: '#ae4d3e',
      hat: crown,
      shadow: false,
    }) +
    each([124, 196], (x) =>
      cat(x, 118, 0.34, { ...WHITE, ...SUIT, shadow: false }),
    ) +
    each([52, 106, 160, 214, 268], (x, i) =>
      cat(x, 170, 0.34, { ...[{}, GINGER, {}, BROWN, {}][i], shadow: false }),
    ),
  inferior:
    room('#f3e3de', '#dcbfb6') +
    circle(84, 80, 76, '#ecd5ce') +
    rays(84, 84, 56, GOLD, 12) +
    table(84, 168, 100, 40) +
    cake(84, 128, 1.5) +
    at(
      84,
      98,
      rect(-24, -20, 48, 24, '#ecd2a0', 4) +
        path(
          'M-24 -10V-18Q-24 -24 -18 -24H18Q24 -24 24 -18V-10Q18 -4 12 -10T0 -10T-12 -10T-24 -10Z',
          PAPER,
        ) +
        star(0, -34, 1.2, GOLD),
    ) +
    table(176, 168, 72, 40) +
    path(
      'M152 128Q148 112 160 112Q166 104 176 112Q190 108 192 118Q200 122 196 128Z',
      '#a8865c',
    ) +
    path(
      'M154 116Q162 104 176 111Q184 108 186 116Q178 122 170 116Q162 122 154 116Z',
      '#8a7a86',
    ) +
    oval(175, 128, 28, 3.5, PAPER) +
    cat(262, 168, 0.96, {
      brows: 'sad',
      mouth: 'sad',
      look: -2,
      left: [218, 122],
      hat: chefHat,
    }),
  postpone:
    room('#dfe7ef', '#bccadb') +
    circle(200, 84, 80, '#cfdbe7') +
    rect(120, 26, 184, 126, PAPER, 6) +
    rect(120, 26, 184, 22, RED, 6) +
    each([148, 276], (x) => rect(x - 3, 16, 6, 20, SLATE, 3)) +
    each([0, 1, 2], (r) =>
      each([0, 1, 2, 3, 4], (i) =>
        rect(
          132 + i * 33,
          56 + r * 31,
          27,
          25,
          r === 0 && i === 1 ? '#f3d5cd' : '#e7eaf0',
          3,
        ),
      ),
    ) +
    cross(178, 68, 0.9) +
    star(278, 130, 1.1, GOLD) +
    line('M194 62Q262 58 274 108', TEAL, 5) +
    line('M264 100L275 111L283 98', TEAL, 5) +
    cat(62, 168, 1, {
      eyes: 'closed',
      mouth: 'smile',
      right: [128, 112],
      left: [40, 134],
    }),
  persistent:
    wide(-1000, 2320, '#f3e5d8') +
    sun(290, 34, 15) +
    path('M-1000 170H20L1320 -266V500H-1000Z', '#b9a184') +
    path('M-1000 176H26L1320 -258V500H-1000Z', '#a9c19a') +
    circle(208, 64, 44, SLATE) +
    path('M176 44Q188 24 212 24Q196 40 200 56Q184 60 176 44Z', '#a2a9b9') +
    cat(124, 137, 0.86, {
      eyes: 'closed',
      brows: 'angry',
      mouth: 'flat',
      left: [164, 78],
      right: [166, 92],
      shadow: false,
    }) +
    drops([
      [84, 30],
      [70, 52, 0.8],
      [140, 18, 0.8],
    ]) +
    line('M18 132H50M34 112H62', '#c9b39c', 5) +
    line('M40 156L60 149M70 146L90 139', '#8f7a5c', 4),
  demolish:
    room('#f1e5da', '#c9b39c') +
    path(
      'M190 164V40L214 52L224 34L242 58L262 50L270 78L300 90V164Z',
      '#c97a62',
    ) +
    each(
      [
        [204, 70],
        [236, 78],
        [204, 106],
        [236, 110],
        [268, 106],
        [204, 138],
        [268, 138],
      ],
      ([x, y]) => rect(x, y, 16, 18, '#5c4330', 1),
    ) +
    each(
      [
        [180, 30, 20],
        [160, 58, 50],
        [172, 98, 10],
        [196, 14, 60],
        [160, 150, 30],
        [178, 162, 0],
        [150, 166, 40],
      ],
      ([x, y, t]) => at(x, y, rect(-8, -5, 16, 10, RED, 1), 1, t),
    ) +
    line('M20 164V14H132V22', SLATE, 7) +
    line('M20 44L50 14', SLATE, 5) +
    line('M132 20L168 74', DARK, 3) +
    circle(172, 82, 20, DARK) +
    circle(165, 75, 5, SLATE) +
    cat(82, 170, 0.8, {
      mouth: 'grin',
      look: 2,
      right: [120, 126],
      hat: helmet(),
    }),
  congestion:
    room('#dfe7ef', '#a2a9b9', 86) +
    line('M0 124H320', PAPER, 3) +
    each(
      [
        [30, 116, RED, 'navy'],
        [112, 116, GOLD, 'white'],
        [194, 116, TEAL, 'ginger'],
        [276, 116, MAUVE, 'grey'],
        [-4, 168, SAGE, 'brown'],
        [78, 168, SKY, 'ginger'],
        [160, 168, RED, 'white'],
        [242, 168, GOLD, 'navy'],
        [322, 168, TEAL, 'brown'],
      ],
      ([x, y, c, fur]) =>
        car(x, y, 1.05, c) +
        move(
          `translate(${x - 12} ${y - 47}) scale(.24)`,
          head(FURS[fur], { brows: 'angry', mouth: 'open' }),
        ),
    ) +
    rect(276, 6, 22, 54, DARK, 6) +
    circle(287, 17, 7, RED) +
    circle(287, 33, 7, '#6b6f80') +
    circle(287, 49, 7, '#6b6f80') +
    rect(284, 60, 6, 26, SLATE) +
    each(
      [
        [48, 40],
        [130, 34],
        [212, 42],
      ],
      ([x, y]) =>
        line(
          `M${x} ${y}l-6 -12M${x + 12} ${y - 2}v-13M${x + 24} ${y}l6 -12`,
          RED,
          4,
        ),
    ),
  triumph:
    room('#f4ead2', '#e0cd9e') +
    circle(160, 76, 84, '#f0dcae') +
    rect(116, 128, 88, 50, GOLD) +
    rect(40, 146, 76, 40, STONE) +
    rect(204, 152, 76, 40, WOOD) +
    star(160, 146, 1.2, PAPER) +
    cat(160, 128, 0.84, {
      eyes: 'happy',
      mouth: 'grin',
      left: [126, 48],
      right: [194, 48],
      shadow: false,
    }) +
    trophy(160, 36, 0.8) +
    cat(78, 146, 0.62, { ...WHITE, mouth: 'smile', look: 2, shadow: false }) +
    cat(242, 152, 0.62, {
      ...GINGER,
      mouth: 'smile',
      look: -2,
      shadow: false,
    }) +
    each(
      [
        [30, 30, RED],
        [60, 54, TEAL],
        [96, 18, MAUVE],
        [222, 20, RED],
        [262, 44, SAGE],
        [294, 24, CORAL],
        [24, 90, GOLD],
        [300, 86, TEAL],
        [280, 70, MAUVE],
        [40, 70, CORAL],
      ],
      ([x, y, c], i) => at(x, y, rect(-4, -2.5, 8, 5, c, 1), 1, i * 37),
    ),
}
