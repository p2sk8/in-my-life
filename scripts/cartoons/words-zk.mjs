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
  cross,
  arrow,
  bubble,
  table,
  box,
  house,
  tree,
  car,
  flower,
  trophy,
  rays,
  sun,
  glasses,
  stage,
  sea,
  dash,
  stars,
  page,
  bird,
  butterfly,
  mug,
  steamUp,
  flag,
  leaf,
  lens,
  medal,
  gift,
  bolt,
  rock,
  bandage,
  cap,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  note,
  pine,
  sheep,
  straw,
  sofa,
  bush,
  building,
} from './extra.mjs'

export const WORDS_ZK = {
  adhere: stage(
    'green',
    0,
    wide(120, 60, '#b9d1a5'),
    path(
      'M-60 176Q60 130 150 150T400 110V136Q240 160 150 172T-60 200Z',
      '#ecd9b0',
    ),
    cat(130, 164, 0.9, { eyes: 'happy', mouth: 'smile', look: 2, kick: true }),
    at(
      250,
      116,
      line('M0 0V-50', BARK, 6) +
        rect(-40, -84, 80, 40, '#3f7596', 5) +
        arrow(-24, -64, 24, -64, PAPER, 6),
    ),
    tick(110, 26, 1),
    tree(40, 110, 0.7),
    flower(200, 120, 14, CORAL, 1.1),
    flower(300, 176, 20, GOLD, 1.2),
  ),
  assemble: stage(
    'sand',
    0,
    circle(160, 112, 26, '#e8dcc6'),
    cat(160, 140, 0.7, {
      ...GREY,
      mouth: 'open',
      left: [128, 70],
      right: [192, 70],
    }),
    cat(48, 172, 0.74, { eyes: 'happy', mouth: 'smile', look: 2, kick: true }),
    cat(272, 172, 0.74, { ...WHITE, eyes: 'happy', mouth: 'smile', look: -2 }),
    cat(110, 176, 0.62, { ...GINGER, mouth: 'smile', look: 1 }),
    cat(212, 176, 0.62, { ...BROWN, mouth: 'smile', look: -1 }),
    arrow(20, 60, 90, 86, RED, 7),
    arrow(300, 60, 230, 86, RED, 7),
  ),
  bean: stage(
    'green',
    200,
    each(
      [
        [-34, -20],
        [-8, -4],
        [18, 12],
      ],
      ([x, t]) =>
        at(
          212 + x,
          92 + x * 0.3,
          path(
            'M-6 -58Q12 -20 4 20Q0 48 10 62Q-14 54 -16 16Q-20 -24 -10 -56Z',
            '#6f9f5a',
          ) +
            curve('M-8 -48Q-2 -16 -6 18', '#8fc07a', 4) +
            line('M-8 -56L-14 -68', '#5a8656', 4),
          1,
          t + 24,
        ),
    ),
    cat(66, 168, 0.98, { mouth: 'smile', look: 2, right: [146, 110] }),
  ),
  blade: stage(
    'mint',
    160,
    cat(110, 168, 1.06, { mouth: 'smile', eyes: 'closed', look: 2 }),
    rect(180, 18, 112, 140, '#2f3a63', 6),
    line('M236 26V150', '#cfd6e6', 5),
    path(
      'M224 50L196 58Q190 90 214 112Q226 84 224 50ZM248 50L276 58Q282 90 258 112Q246 84 248 50Z',
      PAPER,
    ),
    arrow(166, 40, 192, 66, RED, 6),
  ),
  bolt: stage(
    'sand',
    0,
    rect(110, 14, 190, 160, '#a5764a'),
    line('M172 14V174M236 14V174', BARK, 3),
    rect(150, 74, 110, 34, SLATE, 5),
    rect(120, 82, 150, 18, STONE, 8),
    line('M186 82V62', STONE, 10),
    circle(186, 60, 8, STONE),
    rect(272, 70, 28, 42, SLATE, 4),
    cat(64, 172, 0.94, { mouth: 'flat', look: 2, right: [178, 66] }),
    arrow(200, 134, 256, 134, RED, 6),
  ),
  breach: stage(
    'storm',
    160,
    at(
      126,
      86,
      rect(-40, -56, 74, 112, PAPER, 3) +
        line('M-28 -40H24M-28 -26H20M-28 -12H24M-28 2H16', STONE, 4),
      1,
      -8,
    ),
    at(
      204,
      86,
      rect(-34, -56, 74, 112, PAPER, 3) +
        line('M-20 -40H28M-20 -26H24M-20 -12H28', STONE, 4) +
        star(8, 32, 1.4, RED),
      1,
      8,
    ),
    path(
      'M168 24L156 50L172 70L154 96L170 120L158 146L172 150L186 122L172 98L188 70L174 50L184 26Z',
      '#b6c2d6',
    ),
    cat(40, 172, 0.78, {
      eyes: 'sly',
      mouth: 'smirk',
      look: 2,
      right: [84, 112],
    }),
    cat(284, 172, 0.78, {
      ...WHITE,
      brows: 'angry',
      mouth: 'open',
      look: -2,
      left: [252, 112],
    }),
  ),
  chill: stage(
    'sky',
    0,
    sofa(180, 168, 1.15),
    cat(180, 148, 0.9, {
      eyes: 'closed',
      mouth: 'smile',
      left: [128, 70],
      right: [232, 70],
      shadow: false,
    }),
    mug(286, 172, 0.8, TEAL),
    note(60, 50, RED, 1.1),
    note(90, 30, TEAL, 0.9),
    at(
      40,
      172,
      rect(-24, -28, 48, 28, RED, 5) +
        circle(-10, -14, 8, DARK) +
        circle(12, -14, 5, GOLD),
    ),
  ),
  collar: stage(
    'blue',
    200,
    line('M100 90H340', '#8d95a8', 12),
    rect(226, 30, 22, 120, DARK, 5),
    rect(250, 44, 16, 92, RED, 4),
    at(
      196,
      90,
      ring(0, 0, 17, GOLD, 9) + line('M-8 -16L-16 -36M8 -16L16 -36', GOLD, 7),
    ),
    cat(66, 172, 0.98, { mouth: 'smile', look: 2, right: [178, 62] }),
  ),
  convict: stage(
    'blue',
    0,
    at(
      230,
      100,
      cat(0, 6, 0.9, {
        ...GREY,
        brows: 'angry',
        mouth: 'open',
        shirt: DARK,
        sleeve: '#2a2e3d',
        left: [-46, -50],
        shadow: false,
      }),
    ),
    rect(170, 98, 150, 80, WOOD),
    rect(162, 90, 170, 12, BARK),
    at(
      180,
      58,
      rect(-16, -10, 32, 18, BARK, 4) + line('M0 8V30', WOOD, 6),
      1,
      -30,
    ),
    cat(84, 172, 0.92, {
      brows: 'sad',
      mouth: 'sad',
      look: 2,
      left: [70, 128],
      right: [98, 128],
    }),
    ring(76, 130, 6, SLATE, 4),
    ring(92, 130, 6, SLATE, 4),
    bubble(130, 24, 60, 34, 176, 56, PAPER),
    cross(130, 24, 0.9, RED),
  ),
  crook: stage(
    'green',
    0,
    curve('M150 170V60Q150 22 184 22Q214 24 212 52Q210 66 198 66', WOOD, 9),
    cat(96, 170, 1, {
      mouth: 'smile',
      look: 2,
      right: [150, 108],
      hat: straw,
      shirt: '#8a6a52',
      sleeve: '#6f5340',
    }),
    sheep(236, 162, 0.9),
    sheep(296, 140, 0.6),
    sun(40, 30, 13),
  ),
  crow: stage(
    'lilac',
    160,
    oval(160, 166, 90, 9, TEAL),
    at(
      150,
      96,
      cat(0, 40, 0.98, {
        eyes: 'open',
        mouth: 'flat',
        left: [-26, 62],
        right: [22, 62],
        shadow: false,
      }),
      1,
      38,
    ),
    line('M112 116L118 160M150 132L160 160', NAVY, 10),
    oval(118, 162, 10, 5, NAVY),
    oval(162, 162, 10, 5, NAVY),
    dash('M250 60V84M264 56V88M60 60V84M46 56V88', PAPER),
  ),
  crunch: stage(
    'blue',
    160,
    oval(170, 166, 110, 9, RED),
    path('M176 154Q200 156 212 116Q216 108 224 116L240 156', 'none').replace(
      'fill="none"',
      `fill="none" stroke="${GOLD}" stroke-width="17"`,
    ),
    oval(246, 158, 14, 7, NAVY),
    path('M130 150Q134 118 166 126Q196 138 190 158H140Q130 160 130 150Z', TEAL),
    move(
      'translate(80 56) rotate(8) scale(.8)',
      head(FURS.navy, { eyes: 'cry', mouth: 'open', look: 2 }),
    ),
    line('M140 138L108 116', TEAL, 10),
    circle(106, 114, 8, NAVY),
    curve('M90 44Q120 20 156 40', RED, 5),
    tri(150, 28, 168, 48, 146, 48, RED),
  ),
  curl: stage(
    'rose',
    160,
    cat(140, 168, 1.06, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'grin',
      shirt: RED,
      sleeve: NAVY,
      look: 2,
    }),
    line('M168 118L204 128', NAVY, 13),
    line('M204 128L214 84', NAVY, 13),
    at(
      214,
      78,
      rect(-24, -5, 48, 10, STONE, 3) +
        rect(-34, -16, 13, 32, DARK, 3) +
        rect(21, -16, 13, 32, DARK, 3),
    ),
    curve('M262 126Q284 96 256 66', RED, 6),
    tri(250, 76, 252, 54, 268, 66, RED),
  ),
  dip: stage(
    'mint',
    0,
    line('M96 172V104M224 172V104M70 104H122M198 104H250', SLATE, 8),
    cat(160, 158, 0.98, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      left: [104, 102],
      right: [216, 102],
      shirt: RED,
      sleeve: NAVY,
      shadow: false,
    }),
    arrow(284, 60, 284, 130, RED, 7),
    arrow(40, 130, 40, 60, RED, 7),
  ),
  dribble: stage(
    'rose',
    160,
    move(
      'translate(84 6) scale(1.52)',
      head(FURS.navy, { eyes: 'closed', mouth: 'open' }),
    ),
    curve('M168 130Q174 144 172 156', '#8fc0da', 6),
    circle(172, 160, 5, '#8fc0da'),
    bubble(272, 40, 70, 40, 236, 62, PAPER),
    fish(272, 40, 0.8, CORAL),
  ),
  duck: stage(
    'sky',
    160,
    circle(150, 40, 18, RED),
    curve('M138 28Q150 40 146 56M164 30Q152 42 160 56', '#ae4d3e', 3),
    dash('M176 34H220M180 48H214', PAPER, 4),
    cat(150, 172, 0.86, {
      eyes: 'cry',
      mouth: 'open',
      left: [118, 84],
      right: [182, 84],
    }),
    arrow(72, 60, 72, 126, RED, 7),
    cat(278, 172, 0.74, {
      ...GINGER,
      mouth: 'open',
      look: -2,
      left: [250, 92],
    }),
  ),
  fan: stage(
    'gold',
    160,
    cat(110, 168, 1.04, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      right: [186, 132],
    }),
    at(
      190,
      126,
      each([-64, -38, -12, 14, 40, 66], (t, i) =>
        at(
          0,
          0,
          path('M0 0L-15 -62Q0 -72 15 -62Z', i % 2 ? CORAL : RED) +
            line('M0 0V-64', '#ae4d3e', 2),
          1,
          t * 0.85,
        ),
      ) + circle(0, 0, 6, GOLD),
    ),
    curve('M150 40q-12 10 0 20M134 32q-16 16 0 32', '#8fc0da', 5),
    drops([[60, 60, 0.8]]),
    sun(280, 30, 14),
  ),
  fat: stage(
    'rose',
    200,
    at(
      208,
      92,
      path(
        'M-66 10Q-70 -44 -10 -50Q64 -54 68 -4Q68 44 10 46Q-60 48 -66 10Z',
        '#f7e8c8',
      ) +
        path(
          'M-48 8Q-50 -28 -8 -32Q48 -36 50 -4Q48 26 8 28Q-44 30 -48 8Z',
          '#c4564a',
        ) +
        curve('M-30 6Q-10 -16 20 -10M-10 18Q12 4 34 8', '#f7e8c8', 5) +
        circle(-26, -8, 7, '#f7e8c8'),
    ),
    arrow(278, 28, 256, 52, RED, 6),
    cat(66, 168, 0.96, { mouth: 'open', look: 2, right: [140, 112] }),
  ),
  flat: stage(
    'green',
    0,
    wide(120, 1200, '#b9d1a5'),
    rect(-60, 118, 440, 5, SAGE),
    cat(80, 122, 0.8, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      shadow: false,
    }),
    circle(210, 104, 15, RED),
    star(210, 104, 1, PAPER),
    arrow(160, 150, 60, 150, PAPER, 6),
    arrow(160, 150, 260, 150, PAPER, 6),
    sun(270, 36, 15),
    cloud(160, 34, PAPER, 0.8),
  ),
  fuse: stage(
    'grey',
    160,
    rect(170, 24, 120, 130, SLATE, 6),
    rect(180, 34, 100, 110, DARK, 4),
    each(
      [
        [204, 60],
        [256, 60],
        [204, 114],
      ],
      ([x, y]) =>
        rect(x - 9, y - 18, 18, 36, '#cfe9f2', 5) +
        rect(x - 9, y - 20, 18, 9, GOLD, 2) +
        rect(x - 9, y + 11, 18, 9, GOLD, 2) +
        line(`M${x} ${y - 10}V${y + 10}`, SLATE, 2),
    ),
    rect(247, 94, 18, 9, '#7a5f2a', 2),
    rect(247, 125, 18, 9, '#7a5f2a', 2),
    cat(80, 170, 1, { mouth: 'open', look: 2, right: [142, 96] }),
    at(
      148,
      84,
      rect(-9, -18, 18, 36, '#e9c9a0', 5) +
        rect(-9, -20, 18, 9, GOLD, 2) +
        rect(-9, 11, 18, 9, GOLD, 2) +
        line('M0 -10L-3 -2M3 3L0 10', DARK, 2.4),
    ),
    bolt(40, 40, 0.9, '#e8b84f'),
  ),
  graze: stage(
    'sky',
    0,
    building(262, 172, 110, 130, SLATE),
    bird(176, 66, 1.4, CORAL, RED),
    curve('M20 60Q120 20 190 60', PAPER, 4),
    dash('M206 74L214 88M196 82L200 96', RED),
    cat(90, 172, 0.94, { eyes: 'open', mouth: 'open', look: 2 }),
    circle(207, 70, 3, PAPER),
  ),
  hinge: stage(
    'mint',
    160,
    at(
      140,
      168,
      line('M0 0V-46', GOLD, 17) +
        oval(6, 0, 16, 6, NAVY) +
        line('M0 -48L62 -72', TEAL, 28) +
        line('M40 -60L46 -18', NAVY, 9),
    ),
    move(
      'translate(188 52) rotate(14) scale(.7)',
      head(FURS.navy, { eyes: 'open', mouth: 'smile', look: 2 }),
    ),
    curve('M130 118Q96 112 92 136', NAVY, 7),
    curve('M140 26Q196 6 240 38', RED, 6),
    tri(232, 24, 252, 48, 228, 46, RED),
    circle(140, 120, 8, RED),
  ),
  iron: stage(
    'grey',
    0,
    each(
      [
        [190, 168],
        [250, 168],
        [220, 146],
      ],
      ([x, y]) =>
        path(
          `M${x - 30} ${y}L${x - 22} ${y - 20}H${x + 22}L${x + 30} ${y}Z`,
          SLATE,
        ) +
        path(
          `M${x - 22} ${y - 20}L${x - 16} ${y - 26}H${x + 26}L${x + 22} ${y - 20}Z`,
          '#a9b0c2',
        ),
    ),
    at(
      220,
      70,
      path('M-30 0L-22 -20H22L30 0Z', '#f0793a') +
        path('M-22 -20L-16 -26H26L22 -20Z', '#f5cf6b'),
    ),
    steamUp(210, 30, PAPER),
    steamUp(234, 30, PAPER),
    cat(90, 170, 1, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [150, 82],
      front: path('M34 86H66L70 114H30Z', BARK),
    }),
    line('M148 84L192 64', DARK, 6),
  ),
  jam: stage(
    'sand',
    160,
    box(210, 170, 100, 70),
    path('M160 100L142 82L172 92ZM260 100L278 82L248 92Z', WOOD),
    each(
      [
        [184, 92, TEAL],
        [212, 88, RED],
        [238, 92, GOLD],
        [198, 78, MAUVE],
        [226, 74, CORAL],
      ],
      ([x, y, c]) => rect(x - 13, y - 10, 28, 22, c, 7),
    ),
    cat(100, 168, 1.02, {
      eyes: 'cry',
      mouth: 'flat',
      look: 2,
      right: [204, 58],
      left: [144, 80],
    }),
    arrow(270, 20, 236, 58, RED, 7),
  ),
  jerk: stage(
    'gold',
    0,
    wide(140, 60, '#a2a9b9'),
    cat(160, 164, 1, {
      brows: 'angry',
      mouth: 'open',
      left: [116, 38],
      right: [204, 38],
      kick: true,
      shirt: RED,
      sleeve: NAVY,
    }),
    line('M44 34H276', SLATE, 7),
    rect(52, -2, 16, 72, DARK, 4),
    rect(36, 8, 13, 52, RED, 4),
    rect(252, -2, 16, 72, DARK, 4),
    rect(271, 8, 13, 52, RED, 4),
    arrow(40, 150, 40, 90, RED, 7),
    arrow(284, 150, 284, 90, RED, 7),
  ),
  light: stage(
    'sky',
    160,
    leaf(176, 60, 2.2, 60, PAPER),
    curve('M130 100Q150 88 170 100T210 98', '#a9bfd6', 4),
    cat(90, 170, 1, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [160, 118],
    }),
    at(
      240,
      130,
      line('M0 0V-30M-50 -30H50', SLATE, 5) + tri(-14, 0, 14, 0, 0, -18, SLATE),
    ),
    leaf(196, 88, 0.7, 80, PAPER),
  ),
  match: stage(
    'green',
    0,
    wide(96, 1200, '#a9c79a'),
    line('M160 96V200', PAPER, 3),
    `<ellipse cx="160" cy="146" rx="44" ry="15" fill="none" stroke="${PAPER}" stroke-width="3"/>`,
    rect(96, 10, 128, 44, DARK, 6),
    line('M124 20V44M118 22L124 20', '#f5cf6b', 5),
    circle(160, 26, 2.6, PAPER),
    circle(160, 38, 2.6, PAPER),
    line('M186 20H198V32H186V44H198', '#f5cf6b', 5),
    cat(76, 170, 0.92, {
      brows: 'angry',
      mouth: 'grin',
      look: 2,
      shirt: RED,
      sleeve: '#ae4d3e',
      kick: true,
    }),
    cat(250, 170, 0.92, {
      ...GINGER,
      brows: 'angry',
      mouth: 'grin',
      look: -2,
      shirt: TEAL,
      sleeve: '#3f746f',
    }),
    at(
      160,
      150,
      circle(0, -4, 13, PAPER) + path('M0 -10L6 -6L4 1H-4L-6 -6Z', DARK),
    ),
  ),
  mine: stage(
    'rose',
    160,
    cat(130, 168, 1.08, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      left: [112, 134],
      right: [160, 132],
    }),
    at(
      140,
      136,
      circle(0, -20, 14, WOOD) +
        circle(-11, -32, 5.5, WOOD) +
        circle(11, -32, 5.5, WOOD) +
        oval(0, 6, 15, 17, WOOD) +
        circle(-5, -22, 2, DARK) +
        circle(5, -22, 2, DARK) +
        circle(0, -16, 2.6, DARK),
    ),
    circle(122, 142, 9, NAVY),
    circle(156, 142, 9, NAVY),
    cat(256, 168, 0.88, {
      ...WHITE,
      brows: 'sad',
      mouth: 'open',
      look: -2,
      left: [208, 122],
    }),
    dash('M190 104l8 -8M194 122H204', RED),
  ),
  orange: stage(
    'sand',
    0,
    each(
      [
        [60, RED],
        [160, '#f5cf6b'],
        [260, '#f0933d'],
      ],
      ([x, c]) =>
        path(
          `M${x - 30} 40Q${x - 36} 10 ${x} 14Q${x + 36} 12 ${x + 32} 46Q${x + 26} 72 ${x} 66Q${x - 30} 70 ${x - 30} 40Z`,
          c,
        ),
    ),
    line('M104 40H116M110 34V46', SLATE, 5),
    line('M204 36H216M204 46H216', SLATE, 5),
    cat(160, 172, 0.72, {
      mouth: 'grin',
      eyes: 'happy',
      shirt: '#f0933d',
      sleeve: '#d17a28',
    }),
    at(
      260,
      160,
      circle(0, -16, 20, '#f0933d') +
        curve('M-8 -34Q-14 -16 -8 2M8 -34Q14 -16 8 2', '#d17a28', 3) +
        line('M0 -36V-46', SAGE, 5),
    ),
    at(
      62,
      160,
      path('M0 14L-16 -34Q0 -46 16 -34Z', '#f0933d') +
        leaf(0, -36, 0.8, 0) +
        leaf(-3, -36, 0.7, -34) +
        leaf(3, -36, 0.7, 34),
    ),
  ),
  park: stage(
    'grey',
    0,
    wide(90, 1200, '#8d95a8'),
    line(
      'M40 100L20 180M140 100V180M240 100L260 180M340 100L380 180',
      PAPER,
      5,
    ),
    car(76, 162, 0.94, TEAL),
    at(196, 158, car(0, 0, 1, RED)),
    rect(276, 20, 44, 44, '#3f7596', 6),
    car(298, 50, 0.3, PAPER),
    line('M298 64V100', SLATE, 5),
    arrow(192, 66, 192, 106, RED, 7),
    cat(120, 82, 0.5, { mouth: 'smile', look: 2, shadow: false }),
  ),
  patch: stage(
    'blue',
    200,
    at(
      208,
      140,
      path('M-60 -92H60V-6H-60Z', DARK) +
        rect(-53, -85, 106, 72, '#2f3a63', 2) +
        path('M-60 -6H60L78 14H-78Z', STONE) +
        line('M-42 -72H-10M-42 -60H10M-34 -48H0M-42 -28H-16', '#8fd6b0', 4) +
        bandage(18, -44, -24, 1.6),
    ),
    cat(64, 170, 0.94, {
      mouth: 'smile',
      look: 2,
      right: [150, 112],
      hat: glasses(),
    }),
    at(280, 40, tick(0, 0, 1)),
  ),
  patient: stage(
    'sky',
    0,
    sea(130),
    path('M-1000 132H120V400H-1000Z', WOOD),
    cat(80, 132, 0.96, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      right: [128, 92],
      shadow: false,
    }),
    line('M124 96L210 40', BARK, 5),
    line('M210 40V146', PAPER, 1.6),
    circle(210, 146, 5, RED),
    clock(276, 44, 26),
    curve('M240 36Q262 6 296 22', RED, 4),
    tri(290, 12, 306, 26, 288, 30, RED),
  ),
  peel: stage(
    'lilac',
    160,
    oval(160, 166, 116, 8, TEAL),
    curve('M100 158Q130 160 156 142Q176 122 200 124', TEAL, 24),
    line('M200 126L236 156', GOLD, 17),
    oval(244, 160, 13, 6, NAVY),
    move(
      'translate(48 108) scale(.62)',
      head(FURS.navy, { eyes: 'closed', mouth: 'smile' }),
    ),
    line('M112 160H150', NAVY, 8),
    curve('M190 92Q140 84 116 116', RED, 6),
    tri(108, 108, 126, 114, 110, 128, RED),
  ),
  pick: stage(
    'gold',
    160,
    each(
      [
        [156, RED],
        [200, TEAL],
        [244, MAUVE],
      ],
      ([x, c], i) =>
        at(x + 14, 90, gift(0, i === 1 ? 6 : 24, i === 1 ? 1.15 : 0.9, c)),
    ),
    table(214, 174, 170, 58),
    cat(74, 168, 1, { mouth: 'smile', look: 2, right: [190, 74] }),
    question(146, 40, SLATE),
    question(276, 40, SLATE),
    tick(216, 28, 1),
  ),
  pyramid: stage(
    'gold',
    0,
    each(
      [
        [40, 20],
        [92, 34],
        [144, 50],
        [196, 34],
        [248, 20],
      ],
      ([x, r], i) =>
        rect(x + 16 - 4, 150 - r - 4, 8, 8, SLATE) +
        at(
          x + 16,
          150 - r,
          rect(-r * 0.6, -r * 0.22, r * 1.2, r * 0.44, STONE, 2) +
            rect(
              -r * 0.95,
              -r,
              r * 0.42,
              r * 2,
              [TEAL, GOLD, RED, GOLD, TEAL][i],
              4,
            ) +
            rect(
              r * 0.53,
              -r,
              r * 0.42,
              r * 2,
              [TEAL, GOLD, RED, GOLD, TEAL][i],
              4,
            ),
        ),
    ),
    curve('M44 84Q110 20 156 26', RED, 6),
    curve('M164 26Q216 24 270 80', RED, 6),
    tri(260, 82, 280, 74, 278, 94, RED),
  ),
  reach: stage(
    'green',
    0,
    path('M30 180Q140 170 160 130T290 60', 'none').replace(
      'fill="none"',
      `fill="none" stroke="#ecd9b0" stroke-width="26"`,
    ),
    flag(272, 62, 60, RED),
    cat(240, 84, 0.74, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      left: [212, 30],
      right: [270, 34],
      shadow: false,
    }),
    dotted('M34 172Q130 168 154 130T224 86', RED),
    house(40, 158, 0.7),
    tree(110, 110, 0.7),
    rock(220, 160, 0.7),
    sun(100, 34, 13),
  ),
  record: stage(
    'gold',
    0,
    rect(60, 116, 200, 60, WOOD),
    rect(120, 90, 80, 86, '#d9a24a'),
    star(160, 134, 1.6, PAPER),
    cat(160, 90, 0.72, {
      eyes: 'happy',
      mouth: 'grin',
      left: [128, 24],
      right: [192, 24],
      shadow: false,
    }),
    cat(86, 116, 0.5, { ...WHITE, mouth: 'smile', shadow: false }),
    cat(234, 116, 0.5, { ...GINGER, mouth: 'smile', shadow: false }),
    clock(270, 40, 24),
    rays(270, 40, 28, RED, 10, 4, 7),
    medal(196, 34, 0.8),
    trophy(40, 172, 0.9),
  ),
  scan: stage(
    'sand',
    0,
    each([0, 1, 2, 3], (r) =>
      each([0, 1, 2, 3, 4, 5, 6], (c) =>
        r === 1 && c === 4
          ? ''
          : move(
              `translate(${100 + c * 30} ${14 + r * 38}) scale(.26)`,
              head([FURS.grey, FURS.brown, FURS.white][(r + c) % 3], {
                mouth: 'flat',
              }),
            ),
      ),
    ),
    move(
      'translate(212 40) scale(.4)',
      head(FURS.ginger, { eyes: 'open', mouth: 'smile' }),
    ),
    ring(232, 60, 30, RED, 6),
    line('M254 82L274 104', BARK, 8),
    cat(50, 172, 0.92, { eyes: 'open', mouth: 'flat', look: 2 }),
    dash('M94 60H196', RED, 3),
  ),
  scissors: stage(
    'mint',
    160,
    oval(160, 166, 120, 8, MAUVE),
    path('M100 150Q130 136 168 144L166 160H104Z', TEAL),
    line('M166 152L264 96M166 154L268 146', GOLD, 15),
    oval(270, 92, 8, 13, NAVY),
    oval(276, 146, 8, 13, NAVY),
    move(
      'translate(40 96) scale(.68)',
      head(FURS.navy, { eyes: 'open', mouth: 'flat', look: 2 }),
    ),
    arrow(286, 120, 286, 76, RED, 5),
    arrow(300, 100, 300, 150, RED, 5),
  ),
  scrap: stage(
    'storm',
    160,
    page(204, 74, 90, 80, 5),
    line('M176 56L234 98M234 56L176 98', RED, 9),
    at(
      216,
      170,
      path('M-28 -40H28L22 0H-22Z', SLATE) +
        line('M-12 -32L-9 -6M0 -32V-6M12 -32L9 -6', '#5a6278', 4),
    ),
    cat(90, 168, 1.02, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [160, 82],
    }),
    circle(268, 160, 10, PAPER),
    circle(284, 168, 8, PAPER),
  ),
  shoot: stage(
    'green',
    0,
    wide(120, 1200, '#a9c79a'),
    line('M210 124V36H320', PAPER, 7),
    `<g stroke="${PAPER}" stroke-width="2" fill="none"><path d="M226 40V122M242 40V122M258 40V122M274 40V122M290 40V122M306 40V122M212 54H400M212 70H400M212 86H400M212 102H400"/></g>`,
    cat(80, 168, 1, {
      brows: 'angry',
      mouth: 'open',
      look: 2,
      kick: true,
      shirt: RED,
      sleeve: '#ae4d3e',
    }),
    circle(238, 72, 14, PAPER),
    path('M238 65L245 70L242 78H234L231 70Z', DARK),
    dotted('M136 146Q180 124 222 82', RED),
  ),
  shuffle: stage(
    'rose',
    0,
    wide(140, 60, '#c99a68'),
    line('M-60 156H400', '#b58652', 2),
    cat(170, 160, 1.04, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      left: [118, 100],
      right: [222, 118],
    }),
    arrow(90, 170, 40, 170, RED, 6),
    arrow(250, 170, 300, 170, RED, 6),
    dash('M96 150H118M90 138H112', PAPER, 4),
    note(60, 50, TEAL, 1.2),
    note(270, 50, RED, 1.2),
  ),
  smoke: stage(
    'grey',
    160,
    cat(130, 168, 1.08, {
      ...GREY,
      eyes: 'closed',
      mouth: 'flat',
      look: 2,
      left: [90, 126],
    }),
    rect(148, 96, 34, 7, PAPER, 2),
    rect(180, 96, 8, 7, '#f0793a', 2),
    curve('M190 92Q206 76 194 60T212 26', '#a2a9b9', 7),
    circle(214, 26, 10, '#a2a9b9'),
    circle(232, 18, 13, '#a2a9b9'),
    cat(268, 172, 0.7, {
      ...WHITE,
      eyes: 'cry',
      mouth: 'open',
      left: [250, 122],
    }),
  ),
  snatch: stage(
    'mint',
    0,
    cat(70, 170, 0.8, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      left: [44, 158],
      right: [96, 158],
      shirt: RED,
      sleeve: NAVY,
    }),
    line('M20 158H122', SLATE, 5),
    rect(14, 142, 11, 32, DARK, 3),
    rect(116, 142, 11, 32, DARK, 3),
    arrow(146, 140, 146, 40, RED, 8),
    cat(230, 170, 0.92, {
      eyes: 'open',
      mouth: 'grin',
      left: [188, 38],
      right: [272, 38],
      shirt: RED,
      sleeve: NAVY,
    }),
    line('M168 34H292', SLATE, 6),
    rect(162, 10, 14, 50, DARK, 3),
    rect(284, 10, 14, 50, DARK, 3),
  ),
  stray: stage(
    'green',
    0,
    path(
      'M-60 180Q100 150 130 90T240 -20H290Q210 60 190 110T60 190Z',
      '#ecd9b0',
    ),
    dotted('M100 172Q150 130 160 100', RED),
    dotted('M160 100Q200 110 230 130', RED),
    cat(250, 170, 0.8, { eyes: 'open', mouth: 'smile', look: 2 }),
    butterfly(296, 80, 1, GOLD),
    each(
      [
        [180, 40, WHITE],
        [154, 78, GINGER],
      ],
      ([x, y, l]) =>
        cat(x + 30, y, 0.3, { ...l, mouth: 'smile', shadow: false }),
    ),
    tree(50, 100, 1),
    pine(290, 160, 0.7),
  ),
  strike: stage(
    'gold',
    160,
    at(
      212,
      150,
      rect(-60, 0, 120, 24, WOOD, 3) +
        line('M0 0V-26', STONE, 6) +
        rect(-9, -30, 18, 6, STONE, 2),
    ),
    at(
      196,
      100,
      rect(-24, -16, 48, 24, SLATE, 4) + line('M-20 -4L-74 6', BARK, 8),
      1,
      16,
    ),
    star(212, 116, 1.6, RED),
    cat(76, 168, 1, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [124, 92],
    }),
    dash('M240 104l14 -10M244 120H260M180 128l-10 8', RED),
  ),
  subway: stage(
    'sky',
    0,
    wide(70, 30, '#7d869c'),
    car(230, 90, 0.7, RED),
    car(90, 90, 0.7, TEAL),
    wide(100, 1200, '#a98d66'),
    path('M60 180V136Q60 112 90 112H230Q260 112 260 136V180Z', '#5a6278'),
    rect(72, 126, 176, 54, '#f0e2b8', 10),
    rect(60, 168, 200, 30, STONE),
    cat(120, 172, 0.36, { mouth: 'smile', look: 2, shadow: false }),
    cat(180, 172, 0.36, { ...WHITE, mouth: 'smile', look: 2, shadow: false }),
    each([100, 160, 220], (x) => circle(x, 128, 5, '#f5cf6b')),
  ),
  suit: stage(
    'rose',
    160,
    rect(196, 20, 84, 140, GOLD, 8),
    rect(204, 28, 68, 124, '#cfe3ec', 4),
    cat(238, 148, 0.82, {
      eyes: 'happy',
      mouth: 'smile',
      shirt: RED,
      sleeve: '#ae4d3e',
      shadow: false,
      hat:
        path('M22 22Q26 -14 50 -14Q74 -14 78 22Z', RED) +
        oval(50, 22, 50, 7, RED),
    }),
    cat(96, 168, 1.04, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      shirt: RED,
      sleeve: '#ae4d3e',
      left: [60, 118],
      right: [132, 118],
      hat:
        path('M22 22Q26 -14 50 -14Q74 -14 78 22Z', RED) +
        oval(50, 22, 50, 7, RED),
    }),
    tick(160, 40, 1.4),
    star(170, 100, 0.8, GOLD),
  ),
  summit: stage(
    'blue',
    0,
    oval(160, 150, 130, 24, WOOD),
    each(
      [
        [50, 140, {}, RED],
        [122, 126, WHITE, TEAL],
        [198, 126, GINGER, GOLD],
        [270, 140, GREY, MAUVE],
      ],
      ([x, y, l, c]) =>
        flag(x + 22, y - 30, 70, c) +
        cat(x, y, 0.7, {
          ...l,
          mouth: 'smile',
          shirt: DARK,
          sleeve: '#2a2e3d',
          shadow: false,
        }),
    ),
    oval(160, 152, 130, 22, WOOD),
    each([70, 130, 190, 250], (x) => page(x, 150, 18, 12, 0)),
    circle(160, 30, 18, '#6fa6c4'),
    path(
      'M148 24Q156 14 166 20Q166 30 156 32ZM164 36Q174 34 172 42Q166 46 162 44Z',
      SAGE,
    ),
  ),
  supply: stage(
    'sky',
    0,
    wide(148, 60, '#a2a9b9'),
    house(286, 156, 0.8, PAPER, TEAL),
    at(
      96,
      160,
      rect(-60, -76, 84, 66, TEAL, 4) +
        path('M28 -56H48L66 -32V-10H28Z', RED) +
        path('M34 -50H46L58 -32H34Z', '#dcebf2') +
        circle(-34, -4, 14, DARK) +
        circle(44, -4, 14, DARK) +
        circle(-34, -4, 5, STONE) +
        circle(44, -4, 5, STONE),
    ),
    cat(200, 172, 0.82, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [236, 126],
      hat: cap(RED),
    }),
    box(244, 146, 32, 26),
    box(244, 172, 36, 26),
    arrow(120, 50, 230, 50, RED, 7),
  ),
  surf: stage(
    'blue',
    160,
    at(
      200,
      120,
      path('M-80 -78H80V26H-80Z', DARK) +
        rect(-72, -70, 144, 88, '#cfe9f2', 3) +
        rect(-72, -70, 144, 14, STONE) +
        circle(-64, -63, 3, RED) +
        circle(-54, -63, 3, GOLD) +
        circle(-44, -63, 3, SAGE) +
        rect(-60, -46, 42, 30, CORAL, 3) +
        rect(-10, -46, 32, 30, GOLD, 3) +
        rect(30, -46, 32, 30, TEAL, 3) +
        line('M-60 -4H-10M-60 6H-24M6 -4H60', '#8fa9c9', 4) +
        path('M-20 26H20L26 44H-26Z', SLATE),
    ),
    curve('M160 94Q184 60 210 86T252 92', RED, 4.5),
    tri(244, 82, 262, 94, 244, 100, RED),
    cat(56, 172, 0.94, {
      eyes: 'open',
      mouth: 'smile',
      look: 2,
      right: [108, 128],
    }),
  ),
  tablet: stage(
    'mint',
    200,
    at(
      212,
      74,
      circle(0, 0, 38, PAPER) +
        ring(0, 0, 33, '#dfe6ea', 3) +
        line('M-24 0H24', '#c9d3da', 5),
    ),
    at(262, 140, circle(0, 0, 17, PAPER) + line('M-10 0H10', '#c9d3da', 3)),
    at(166, 146, circle(0, 0, 17, CORAL) + line('M-10 0H10', '#cc7467', 3)),
    at(
      214,
      152,
      path('M-13 -16H13L10 14H-10Z', '#ffffffaa') +
        path('M-12 -4H12L10 14H-10Z', '#8fc0da'),
    ),
    cat(68, 168, 0.98, { mouth: 'open', look: 2, right: [168, 90] }),
  ),
  tap: stage(
    'rose',
    160,
    cat(210, 168, 1.02, { ...WHITE, eyes: 'open', mouth: 'open', look: -2 }),
    cat(100, 168, 1.02, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [172, 124],
    }),
    dash('M160 108l-8 -8M170 102V90M182 104l6 -10', RED, 4),
  ),
  tie: stage(
    'mint',
    160,
    cat(76, 168, 1, {
      mouth: 'flat',
      look: 2,
      right: [140, 100],
      left: [120, 118],
    }),
    curve(
      'M140 100Q180 100 206 84Q240 60 216 52Q190 56 214 86Q230 110 290 104',
      RED,
      9,
    ),
    curve(
      'M140 100Q180 104 214 84Q190 40 176 60Q180 84 216 86Q250 88 262 140',
      RED,
      9,
    ),
    circle(212, 86, 10, '#ae4d3e'),
  ),
  tire: stage(
    'blue',
    0,
    dotted('M20 170H120', PAPER),
    cat(140, 168, 1.02, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'open',
      left: [116, 156],
      right: [166, 156],
    }),
    drops([
      [92, 56],
      [190, 56],
      [84, 84, 0.8],
    ]),
    at(
      260,
      60,
      rect(-34, -18, 62, 36, DARK, 5) +
        rect(28, -8, 7, 16, DARK, 2) +
        rect(-28, -12, 11, 24, RED, 2),
    ),
    line('M240 172V118H290V172M240 140H290', WOOD, 7),
  ),
  toast: stage(
    'gold',
    200,
    at(
      212,
      134,
      rect(-52, -40, 104, 70, SLATE, 14) +
        rect(-40, -44, 80, 8, DARK, 3) +
        rect(46, -20, 14, 8, DARK, 2) +
        circle(-30, 6, 6, RED),
    ),
    at(
      194,
      62,
      path('M-26 28V-12Q-34 -30 -14 -30H14Q34 -30 26 -12V28Z', '#a5652a') +
        path('M-20 28V-12Q-26 -24 -12 -24H12Q26 -24 20 -12V28Z', '#d9984a'),
    ),
    at(
      230,
      70,
      path('M-26 20V-12Q-34 -30 -14 -30H14Q34 -30 26 -12V20Z', '#a5652a') +
        path('M-20 20V-12Q-26 -24 -12 -24H12Q26 -24 20 -12V20Z', '#d9984a'),
    ),
    rect(172, 90, 80, 8, DARK, 3),
    dash('M150 40l-8 -8M276 40l8 -8', RED),
    cat(68, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [152, 118],
    }),
  ),
  track: stage(
    'snow',
    0,
    each(
      [
        [60, 160],
        [96, 146],
        [132, 156],
        [168, 140],
        [204, 150],
      ],
      ([x, y]) =>
        oval(x, y, 8, 6, '#a9bfd6') +
        circle(x - 7, y - 8, 2.8, '#a9bfd6') +
        circle(x, y - 11, 2.8, '#a9bfd6') +
        circle(x + 7, y - 8, 2.8, '#a9bfd6'),
    ),
    pine(210, 120, 1.1),
    pine(40, 110, 0.9),
    cat(266, 160, 0.66, {
      ...GINGER,
      mouth: 'smile',
      look: 2,
      kick: true,
      right: [294, 120],
    }),
    cat(84, 140, 0.94, {
      eyes: 'open',
      mouth: 'flat',
      look: 2,
      right: [136, 98],
      hat:
        path('M12 24Q16 -12 50 -12Q84 -12 88 24Z', BARK) +
        oval(50, 24, 52, 7, BARK),
      shadow: false,
    }),
    lens(142, 100, 0.8, 0),
  ),
  transplant: stage(
    'mint',
    0,
    cat(80, 168, 0.96, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'smile',
      left: [56, 124],
      right: [104, 124],
    }),
    cat(250, 168, 0.96, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      left: [226, 124],
      right: [274, 124],
    }),
    dash('M66 140Q80 126 94 140', PAPER),
    heart(164, 70, 2.2, RED),
    arrow(98, 70, 130, 70, TEAL, 7),
    arrow(198, 70, 230, 70, TEAL, 7),
    at(
      164,
      140,
      rect(-22, -20, 44, 40, PAPER, 7) + line('M0 -11V11M-11 0H11', RED, 8),
    ),
  ),
  vacuum: stage(
    'night',
    0,
    rect(-1000, -1000, 2320, 2320, '#23294a'),
    at(
      210,
      96,
      path('M-50 60V-16Q-50 -66 0 -66Q50 -66 50 -16V60Z', '#ffffff2e') +
        curve('M-34 -14Q-34 -48 -8 -52', '#ffffff88', 5) +
        rect(-60, 58, 120, 14, WOOD, 4),
    ),
    cat(76, 172, 0.98, {
      eyes: 'open',
      mouth: 'open',
      look: 2,
      right: [154, 110],
    }),
    question(280, 50, PAPER),
    circle(210, 24, 7, STONE),
    stars([
      [30, 30],
      [120, 30],
      [290, 110],
    ]),
  ),
  vault: stage(
    'sand',
    0,
    path('M-60 180V20Q-60 -60 60 -60H260Q380 -60 380 20V180Z', '#d9c3a0'),
    path('M30 180V110Q30 20 160 20Q290 20 290 110V180Z', '#8f7a5f'),
    path('M52 180V114Q52 40 160 40Q268 40 268 114V180Z', '#c9b08a'),
    path('M80 180V120Q80 62 160 62Q240 62 240 120V180Z', '#8f7a5f'),
    path('M98 180V124Q98 80 160 80Q222 80 222 124V180Z', '#f0e2c8'),
    line('M160 20V80M52 56L110 100M268 56L210 100', '#a08a6c', 4),
    cat(160, 176, 0.62, { eyes: 'open', mouth: 'open' }),
    rect(16, 90, 22, 90, '#bda681'),
    rect(282, 90, 22, 90, '#bda681'),
  ),
  vine: stage(
    'green',
    0,
    line('M120 174V30M280 174V30M100 44H300M100 90H300', WOOD, 7),
    curve(
      'M200 174Q186 120 206 90T190 44M206 90Q240 70 270 92M200 100Q160 80 130 92M194 50Q150 26 130 46M194 48Q240 24 270 46',
      '#7a5a36',
      5,
    ),
    each(
      [
        [150, 40, 30],
        [174, 84, -40],
        [236, 80, 60],
        [250, 36, -20],
        [212, 60, 90],
        [140, 86, 20],
        [274, 88, 0],
      ],
      ([x, y, t]) => leaf(x, y, 1.1, t),
    ),
    each(
      [
        [156, 104],
        [244, 104],
        [232, 54],
      ],
      ([x, y]) =>
        each(
          [
            [-8, 0],
            [0, 0],
            [8, 0],
            [-4, 7],
            [4, 7],
            [0, 14],
          ],
          ([a, b]) => circle(x + a, y + b, 5.5, '#7d5a96'),
        ),
    ),
    cat(56, 172, 0.92, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [140, 112],
    }),
    sun(40, 30, 12),
  ),
  watch: stage(
    'lilac',
    0,
    bush(70, 176, 1.6, SAGE),
    move(
      'translate(22 44) scale(.94)',
      head(FURS.navy, { eyes: 'open', mouth: 'flat', look: 2 }),
    ),
    bush(70, 186, 1.5, '#6f9f86'),
    at(
      240,
      170,
      cat(0, 0, 0.72, {
        ...GINGER,
        mouth: 'smile',
        left: [-20, -50],
        right: [24, -50],
      }),
    ),
    box(276, 172, 30, 26),
    dash('M126 88H200', PAPER, 4),
    dash('M126 104L200 118', PAPER, 4),
    question(180, 40, SLATE),
  ),
  wave: stage(
    'sky',
    160,
    cat(150, 168, 1.1, {
      eyes: 'happy',
      mouth: 'grin',
      right: [218, 56],
      left: [112, 128],
    }),
    curve('M238 36q14 16 6 36M254 26q20 26 8 54M202 38q-10 8 -10 20', RED, 5),
    cat(40, 172, 0.5, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [60, 118],
    }),
  ),
}
