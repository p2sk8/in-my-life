import {
  NAVY,
  PAPER,
  CORAL,
  RED,
  GOLD,
  SAGE,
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
  each,
  wide,
  cat,
  WHITE,
  GINGER,
  GREY,
  cloud,
  heart,
  star,
  tri,
  at,
  fish,
  box,
  tree,
  sack,
  cake,
  flower,
  rays,
  sun,
  crown,
  stage,
  dash,
  moon,
  stars,
  candle,
  mug,
  steamUp,
  plate,
  bottle,
  cactus,
  leaf,
  rock,
} from './art.mjs'
import { ring, curve, palm, pine, horse, straw, bush } from './extra.mjs'

export const WORDS_ZJ = {
  kettlebell: stage(
    'mint',
    200,
    at(
      212,
      110,
      curve('M-24 -18Q-36 -66 0 -66Q36 -66 24 -18', DARK, 13) +
        circle(0, 14, 42, DARK) +
        rect(-30, 44, 60, 12, DARK, 4) +
        circle(0, 14, 17, RED) +
        curve('M-28 -4Q-22 -18 -8 -22', '#6a7084', 5),
    ),
    cat(70, 168, 0.98, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [178, 72],
    }),
  ),
  ballet: stage(
    'rose',
    160,
    cat(160, 156, 1.04, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      left: [132, 20],
      right: [188, 20],
      shirt: CORAL,
      sleeve: '#f4efe4',
      kick: true,
      hat: circle(50, 4, 9, CORAL),
    }),
    path('M98 124Q160 96 222 124Q200 142 160 138Q120 142 98 124Z', '#f0b3a8'),
    oval(160, 170, 40, 5, '#d4b1aa'),
    line('M20 90H70M250 90H300M30 90V172M290 90V172', WOOD, 5),
    star(80, 40, 0.8, GOLD),
    star(246, 40, 0.8, GOLD),
  ),
  cartwheel: stage(
    'green',
    0,
    at(
      170,
      100,
      cat(0, 62, 0.98, {
        eyes: 'happy',
        mouth: 'grin',
        left: [-52, -40],
        right: [52, -40],
        shadow: false,
      }),
      1,
      150,
    ),
    curve('M70 130Q70 40 150 26', RED, 5),
    tri(146, 16, 166, 26, 148, 36, RED),
    cat(40, 176, 0.5, { mouth: 'smile', shadow: false }),
    sun(290, 30, 12),
    flower(280, 174, 20, CORAL, 1.2),
  ),
  cave: stage(
    'green',
    0,
    path('M-1000 180Q-20 10 140 20Q300 10 1320 180Z', SLATE),
    path('M90 172Q86 70 166 66Q244 70 240 172Z', '#2a2833'),
    each(
      [
        [120, 90],
        [150, 72],
        [186, 70],
        [214, 88],
      ],
      ([x, y]) => tri(x - 7, y - 4, x + 7, y - 4, x, y + 18, SLATE),
    ),
    circle(146, 126, 4, '#f5cf6b'),
    circle(160, 126, 4, '#f5cf6b'),
    cat(56, 174, 0.78, {
      eyes: 'open',
      mouth: 'open',
      look: 2,
      right: [88, 116],
    }),
    candle(90, 114, 14),
    bush(280, 172, 0.8, SAGE),
  ),
  butterfly: stage(
    'green',
    200,
    at(
      206,
      84,
      path(
        'M0 -6Q-20 -60 -58 -46Q-74 -14 -8 4ZM0 -6Q20 -60 58 -46Q74 -14 8 4Z',
        '#f0953f',
      ) +
        path('M0 4Q-44 2 -44 34Q-22 56 0 14ZM0 4Q44 2 44 34Q22 56 0 14Z', RED) +
        circle(-38, -28, 8, PAPER) +
        circle(38, -28, 8, PAPER) +
        circle(-26, 26, 6, GOLD) +
        circle(26, 26, 6, GOLD) +
        oval(0, 4, 5, 28, DARK) +
        curve('M-2 -22Q-8 -42 -18 -44M2 -22Q8 -42 18 -44', DARK, 3),
    ),
    flower(270, 172, 40, CORAL, 1.6),
    flower(150, 174, 24, GOLD, 1.2),
    cat(66, 168, 0.96, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      left: [32, 108],
      right: [100, 108],
    }),
  ),
  claw: stage(
    'sand',
    200,
    at(
      206,
      110,
      circle(0, 20, 46, NAVY) +
        each(
          [
            [-38, -20, -24],
            [-13, -36, -8],
            [13, -36, 8],
            [38, -20, 24],
          ],
          ([x, y, t]) =>
            at(
              x,
              y,
              circle(0, 0, 17, NAVY) +
                path('M-7 -12Q-6 -34 4 -44Q10 -28 7 -12Z', PAPER),
              1,
              t,
            ),
        ) +
        oval(0, 26, 20, 16, CORAL),
    ),
    line('M270 60L290 150M284 56L304 146M256 66L274 150', RED, 4),
    cat(66, 168, 0.96, { brows: 'angry', mouth: 'open', look: 2 }),
  ),
  cactus: stage(
    'gold',
    0,
    wide(140, 60, '#e0b86a'),
    at(
      200,
      166,
      path('M-22 0V-116Q-22 -136 0 -136Q22 -136 22 -116V0Z', '#6f9f6a') +
        curve('M-22 -50H-46V-86M22 -36H48V-72', '#6f9f6a', 19) +
        line('M-8 -120V-6M8 -120V-6', '#5a8656', 3) +
        flower(0, -138, 0, CORAL, 1.3),
    ),
    sun(280, 34, 15),
    cat(70, 172, 0.94, {
      eyes: 'cry',
      mouth: 'open',
      look: 2,
      right: [124, 96],
    }),
    dash('M130 84l10 -10M136 100H150', RED),
    rock(280, 170, 0.6),
  ),
  nut: stage(
    'green',
    200,
    at(
      212,
      100,
      path('M-40 -8Q-38 52 0 60Q38 52 40 -8Z', '#c98a4b') +
        path('M-48 -6Q-46 -42 0 -44Q46 -42 48 -6Q0 8 -48 -6Z', '#7a4a2a') +
        rect(-5, -58, 10, 16, '#7a4a2a', 3) +
        curve('M-24 14Q-20 34 -10 42', '#e8b57a', 5),
    ),
    leaf(270, 150, 1, 60, '#c98a4b'),
    leaf(150, 156, 1, -40, '#f0953f'),
    cat(66, 168, 0.96, { mouth: 'smile', look: 2, right: [164, 112] }),
  ),
  peanut: stage(
    'sand',
    200,
    at(
      212,
      90,
      path(
        'M-30 -58Q4 -60 10 -30Q10 -14 24 2Q42 36 8 54Q-34 60 -38 22Q-36 6 -40 -8Q-58 -50 -30 -58Z',
        '#dcae6c',
      ) +
        line(
          'M-28 -40L-14 -20M-10 -46L-2 -30M-24 14L-6 40M0 6L16 28',
          '#b98648',
          4,
        ),
      1,
      20,
    ),
    at(270, 158, oval(0, 0, 12, 8, '#c07a4a')),
    at(294, 164, oval(0, 0, 12, 8, '#c07a4a'), 1, 30),
    cat(68, 168, 0.98, {
      eyes: 'open',
      mouth: 'grin',
      look: 2,
      right: [168, 110],
    }),
  ),
  almond: stage(
    'rose',
    200,
    at(
      200,
      84,
      path(
        'M0 -58Q44 -10 26 34Q14 54 0 54Q-14 54 -26 34Q-44 -10 0 -58Z',
        '#c07f4a',
      ) +
        line(
          'M0 -40V40M-12 -20Q-18 10 -10 36M12 -20Q18 10 10 36',
          '#9a5f32',
          3,
        ),
      1,
      20,
    ),
    at(
      266,
      140,
      path(
        'M0 -34Q26 -6 16 20Q8 32 0 32Q-8 32 -16 20Q-26 -6 0 -34Z',
        '#f4e2c2',
      ),
      1,
      -40,
    ),
    cat(68, 168, 0.98, { mouth: 'smile', look: 2, right: [160, 108] }),
  ),
  lotus: stage(
    'lilac',
    0,
    wide(110, 1200, '#7fb2c9'),
    oval(210, 140, 90, 16, '#6faa7c'),
    at(
      210,
      134,
      path(
        'M0 0Q-70 -10 -72 -40Q-40 -42 0 0Q70 -10 72 -40Q40 -42 0 0Z',
        '#f0b3c0',
      ) +
        path(
          'M0 0Q-50 -30 -42 -66Q-12 -54 0 0Q50 -30 42 -66Q12 -54 0 0Z',
          '#e58fa3',
        ) +
        path('M0 0Q-26 -44 0 -82Q26 -44 0 0Z', '#f7cdd6'),
    ),
    oval(60, 164, 34, 7, '#6faa7c'),
    cat(60, 120, 0.8, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      shadow: false,
    }),
    line('M110 170h30M270 168h26', PAPER, 3),
  ),
  yogurt: stage(
    'rose',
    200,
    at(
      208,
      156,
      path('M-42 -76H42L32 0H-32Z', PAPER) +
        path('M-39 -52H39L34 -16H-34Z', '#f0b3c0') +
        oval(0, -76, 42, 11, '#fdf6ee') +
        circle(0, -34, 11, RED) +
        leaf(0, -44, 0.5, 40),
    ),
    circle(196, 74, 9, RED),
    circle(214, 70, 9, '#7d5a96'),
    line('M238 78L270 30', STONE, 7),
    cat(68, 168, 0.98, {
      eyes: 'happy',
      mouth: 'grin',
      look: 2,
      right: [160, 116],
    }),
  ),
  smoothie: stage(
    'mint',
    200,
    at(
      208,
      164,
      path('M-34 -90H34L22 0H-22Z', '#8fc08a') +
        path('M-38 -90Q-36 -122 0 -122Q36 -122 38 -90Z', '#ffffffaa') +
        rect(-42, -94, 84, 9, PAPER, 4) +
        line('M4 -96L14 -144', RED, 6) +
        leaf(0, -46, 0.9, 40, PAPER),
    ),
    circle(272, 156, 15, '#8fb84a'),
    circle(292, 162, 11, RED),
    at(140, 156, path('M-16 -4Q-10 12 14 6L16 0Q0 4 -10 -10Z', '#f5cf6b')),
    cat(68, 168, 0.98, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [178, 112],
    }),
  ),
  boxer: stage(
    'blue',
    0,
    wide(140, 60, '#d5d9e3'),
    line('M-60 70H400M-60 92H400M-60 114H400', RED, 4),
    cat(160, 164, 1.08, {
      brows: 'angry',
      mouth: 'flat',
      shirt: RED,
      sleeve: NAVY,
      trousers: RED,
      left: [112, 86],
      right: [208, 86],
    }),
    circle(108, 80, 18, RED),
    circle(212, 80, 18, RED),
    rect(100, 94, 16, 8, PAPER, 2),
    rect(204, 94, 16, 8, PAPER, 2),
    star(262, 40, 1, GOLD),
    star(58, 40, 1, GOLD),
  ),
  kneel: stage(
    'rose',
    160,
    cat(220, 168, 1, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'open',
      left: [204, 112],
      right: [238, 112],
    }),
    at(
      110,
      172,
      cat(0, 6, 0.98, {
        eyes: 'happy',
        mouth: 'smile',
        look: 2,
        right: [48, -56],
        shadow: false,
      }) +
        path('M-30 -8Q10 -14 26 -4L24 6H-34Z', GOLD) +
        oval(30, 0, 12, 6, NAVY),
    ),
    ring(164, 104, 7, GOLD, 3),
    path('M158 94L164 88L170 94L164 101Z', '#7fc4d6'),
    heart(168, 40, 1.2),
  ),
  priest: stage(
    'lilac',
    0,
    path('M100 -20V90Q100 20 160 14Q220 20 220 90V-20Z', PAPER),
    path('M112 130V86Q112 30 160 26Q208 30 208 86V130Z', '#a9cbd8'),
    line('M160 26V130M112 80H208', PAPER, 4),
    cat(160, 172, 1.02, {
      ...GREY,
      eyes: 'closed',
      mouth: 'smile',
      shirt: DARK,
      sleeve: '#2a2e3d',
      trousers: DARK,
      left: [144, 128],
      right: [176, 128],
    }),
    rect(152, 126, 16, 6, PAPER, 1),
    candle(60, 170, 40),
    candle(260, 170, 40),
  ),
  temple: stage(
    'gold',
    0,
    wide(144, 60, '#b9d1a5'),
    path('M60 100L160 60L260 100Z', RED),
    path('M90 72L160 34L230 72Z', RED),
    path('M120 46L160 8L200 46Z', RED),
    line('M160 12V-6', GOLD, 5),
    curve(
      'M60 100Q50 100 46 90M260 100Q270 100 274 90M90 72Q80 72 78 62M230 72Q240 72 242 62',
      GOLD,
      5,
    ),
    rect(82, 100, 156, 54, PAPER),
    each([88, 118, 190, 220], (x) => rect(x, 100, 12, 54, GOLD)),
    rect(144, 112, 32, 42, BARK, 2),
    rect(70, 152, 180, 9, STONE),
    cat(50, 174, 0.62, {
      eyes: 'closed',
      mouth: 'smile',
      look: 2,
      left: [44, 130],
      right: [56, 130],
    }),
    tree(290, 160, 0.9),
  ),
  heaven: stage(
    'sky',
    0,
    rays(160, 60, 40, '#f7e6b0', 16, 8, 50),
    at(
      160,
      124,
      line('M-40 0V-70M40 0V-70', GOLD, 7) +
        curve('M-40 -70Q0 -110 40 -70', GOLD, 7) +
        line('M-24 0V-76M-8 0V-86M8 0V-86M24 0V-76', GOLD, 4),
    ),
    cloud(60, 150, PAPER, 1.8),
    cloud(160, 160, PAPER, 2),
    cloud(270, 150, PAPER, 1.8),
    rect(-60, 166, 440, 40, PAPER),
    cat(70, 136, 0.6, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      shadow: false,
      hat: `<ellipse cx="50" cy="-8" rx="24" ry="7" fill="none" stroke="${GOLD}" stroke-width="6"/>`,
    }),
    cat(256, 136, 0.6, {
      eyes: 'happy',
      mouth: 'smile',
      shadow: false,
      hat: `<ellipse cx="50" cy="-8" rx="24" ry="7" fill="none" stroke="${GOLD}" stroke-width="6"/>`,
    }),
  ),
  angel: stage(
    'sky',
    160,
    path(
      'M140 110Q60 40 50 90Q50 110 70 112Q64 130 90 128Q110 140 140 126ZM180 110Q260 40 270 90Q270 110 250 112Q256 130 230 128Q210 140 180 126Z',
      PAPER,
    ),
    cat(160, 160, 1.02, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      shirt: '#f7e6b0',
      sleeve: '#ecd593',
      trousers: '#f7e6b0',
      left: [148, 124],
      right: [172, 124],
      shadow: false,
      hat: `<ellipse cx="50" cy="-10" rx="28" ry="8" fill="none" stroke="${GOLD}" stroke-width="6"/>`,
    }),
    cloud(60, 166, PAPER, 1.1),
    cloud(262, 166, PAPER, 1.1),
    cloud(160, 176, PAPER, 1.2),
    star(60, 40, 0.9, GOLD),
    star(270, 36, 0.9, GOLD),
  ),
  robe: stage(
    'lilac',
    160,
    cat(110, 168, 1.06, {
      eyes: 'closed',
      mouth: 'smile',
      shirt: RED,
      sleeve: '#ae4d3e',
      trousers: RED,
      right: [156, 116],
    }),
    path('M82 130H138L148 162H72Z', RED),
    line('M84 138H136', GOLD, 5),
    mug(162, 116, 0.8, PAPER),
    at(
      236,
      92,
      path('M-26 -56H26L58 0L42 10L32 -8V66H-32V-8L-42 10L-58 0Z', '#8fa9c9') +
        path('M-10 -56L0 -20L10 -56Z', PAPER) +
        line('M-32 4H32', '#5f7fa6', 8) +
        line('M8 6L14 34', '#5f7fa6', 5),
    ),
    line('M236 24V36', SLATE, 4),
  ),
  demon: stage(
    'storm',
    160,
    at(
      190,
      168,
      path('M-60 0Q-70 -110 0 -118Q70 -110 60 0Z', RED) +
        path(
          'M-34 -106Q-62 -130 -52 -156Q-40 -130 -14 -116ZM34 -106Q62 -130 52 -156Q40 -130 14 -116Z',
          DARK,
        ) +
        path(
          'M-36 -84L-10 -72Q-22 -58 -36 -70ZM36 -84L10 -72Q22 -58 36 -70Z',
          '#f5cf6b',
        ) +
        path('M-34 -46Q0 -20 34 -46Q24 -10 0 -10Q-24 -10 -34 -46Z', DARK) +
        tri(-26, -40, -14, -34, -20, -24, PAPER) +
        tri(26, -40, 14, -34, 20, -24, PAPER) +
        curve('M56 -20Q90 -20 86 -56', RED, 7) +
        tri(76, -56, 98, -56, 86, -76, RED),
    ),
    cat(56, 172, 0.78, {
      eyes: 'open',
      mouth: 'open',
      brows: 'sad',
      look: 2,
      left: [28, 110],
      right: [84, 110],
    }),
  ),
  feast: stage(
    'gold',
    0,
    rect(-60, 104, 440, 100, PAPER),
    rect(-60, 104, 440, 8, RED),
    cat(60, 104, 0.66, { eyes: 'happy', mouth: 'grin', shadow: false }),
    cat(160, 104, 0.72, {
      ...GREY,
      eyes: 'happy',
      mouth: 'grin',
      shadow: false,
      hat: crown,
    }),
    cat(260, 104, 0.66, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'grin',
      shadow: false,
    }),
    rect(-60, 104, 440, 100, PAPER),
    rect(-60, 104, 440, 8, RED),
    at(
      160,
      146,
      plate(0, 6, 110) +
        path('M-40 4Q-44 -30 0 -32Q44 -30 40 4Z', '#c9803f') +
        line('M36 -8L56 -20', '#c9803f', 9) +
        circle(60, -22, 6, PAPER),
    ),
    cake(60, 148, 1),
    at(260, 146, fish(0, -6, 1.2, CORAL) + plate(0, 6, 80)),
    bottle(106, 140, 0.6, RED),
    bottle(216, 140, 0.6, SAGE),
  ),
  dove: stage(
    'sky',
    160,
    at(
      180,
      90,
      path(
        'M-60 -8Q-44 -30 -24 -14Q0 -4 20 -8Q30 -66 70 -74Q74 -30 50 4L86 20L46 26Q10 44 -20 22Q-40 8 -44 0Z',
        PAPER,
      ) +
        path('M-60 -8L-74 -2L-52 0Z', '#f0953f') +
        circle(-44, -10, 2.8, DARK) +
        path('M0 -4Q0 -56 30 -76Q40 -40 24 -4Z', '#e6e9ef') +
        curve('M-74 -2Q-90 6 -96 20', SAGE, 3) +
        leaf(-84, 4, 0.5, -120) +
        leaf(-92, 14, 0.5, 100),
    ),
    cat(50, 172, 0.8, { eyes: 'happy', mouth: 'smile', look: 2 }),
    cloud(280, 40, PAPER, 0.7),
  ),
  ash: stage(
    'grey',
    0,
    path('M110 172Q140 130 200 128Q260 130 290 172Z', '#a2a9b9'),
    path('M150 172Q170 148 206 148Q240 150 256 172Z', '#7e8799'),
    line('M160 150L230 134M190 156L250 146', DARK, 9),
    circle(170, 156, 3, '#f0793a'),
    circle(220, 150, 3, '#f0793a'),
    steamUp(180, 90, SLATE),
    steamUp(210, 80, SLATE),
    steamUp(236, 92, SLATE),
    each(
      [
        [150, 60],
        [250, 50],
        [270, 100],
        [130, 104],
        [200, 40],
      ],
      ([x, y]) => rect(x, y, 5, 4, SLATE, 1),
    ),
    cat(66, 170, 0.94, { brows: 'sad', mouth: 'flat', look: 2 }),
    circle(50, 100, 4, SLATE),
    circle(84, 96, 3, SLATE),
  ),
  raven: stage(
    'night',
    0,
    moon(230, 60, 40),
    line('M120 150Q220 130 340 150M260 140L300 90', DARK, 8),
    at(
      200,
      134,
      path(
        'M-44 -50Q-36 -78 -10 -70Q22 -56 42 -14L84 16L32 12Q-10 24 -34 -8Q-46 -26 -44 -50Z',
        '#262a3a',
      ) +
        path('M-40 -60L-76 -48L-68 -42L-40 -46Z', DARK) +
        circle(-24, -56, 4.6, '#f5cf6b') +
        circle(-24, -56, 2.2, DARK) +
        path('M-10 -36Q24 -34 46 -8Q16 10 -6 -10Z', '#3d4258') +
        line('M-6 10V18M8 10V18', SLATE, 3.5),
    ),
    cat(50, 174, 0.7, { eyes: 'open', mouth: 'open', brows: 'sad', look: 2 }),
    stars([
      [40, 30],
      [120, 40],
      [160, 20],
      [290, 30],
    ]),
  ),
  scorpion: stage(
    'sand',
    0,
    wide(120, 1200, '#e0c08a'),
    at(
      180,
      136,
      oval(0, 0, 40, 18, '#8a3f2f') +
        curve('M36 -4Q90 -10 84 -50Q76 -84 46 -74', '#8a3f2f', 12) +
        path('M50 -80Q30 -84 28 -66Q38 -66 50 -68Z', DARK) +
        line(
          'M-20 12L-34 28M-4 16L-10 32M12 16L14 32M26 12L36 28',
          '#6f3024',
          5,
        ) +
        curve('M-34 -8Q-60 -20 -66 -34M-34 6Q-64 12 -76 4', '#8a3f2f', 8) +
        path(
          'M-66 -30Q-88 -40 -76 -58L-70 -44L-58 -54Q-50 -38 -66 -30ZM-74 8Q-98 10 -98 -10L-84 -2L-78 -14Q-64 -2 -74 8Z',
          '#8a3f2f',
        ) +
        circle(-26, -8, 3, PAPER) +
        circle(-26, 2, 3, PAPER),
    ),
    cat(40, 174, 0.64, { eyes: 'open', mouth: 'open', brows: 'sad', look: 2 }),
    cactus(290, 120, 0.8),
    sun(50, 34, 14),
  ),
  archer: stage(
    'green',
    0,
    cat(90, 168, 1.02, {
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [150, 100],
      left: [108, 108],
      hat:
        path('M10 24Q30 -14 92 14L80 26Z', SAGE) +
        curve('M20 16Q8 -8 -6 -6', RED, 4),
    }),
    curve('M146 52Q186 100 146 148', BARK, 6),
    line('M146 52L112 104L146 148', PAPER, 2),
    line('M112 104H190', WOOD, 4),
    tri(188, 97, 188, 111, 204, 104, SLATE),
    at(
      270,
      90,
      circle(0, 0, 34, PAPER) +
        circle(0, 0, 25, RED) +
        circle(0, 0, 16, PAPER) +
        circle(0, 0, 7, RED),
    ),
    line('M254 122L244 172M286 122L296 172', WOOD, 6),
  ),
  deer: stage(
    'green',
    0,
    pine(40, 160, 1.4),
    pine(290, 160, 1.5),
    at(
      170,
      168,
      line('M-34 -44V0M-20 -44V0M28 -44V0M42 -44V0', '#a5652f', 7) +
        path(
          'M-44 -54Q-40 -80 -10 -80H34Q54 -78 52 -54Q46 -36 0 -38Q-38 -38 -44 -54Z',
          '#c07f42',
        ) +
        path('M-44 -54Q-52 -90 -44 -106L-22 -96L-22 -70Z', '#c07f42') +
        path(
          'M-30 -126Q-20 -108 -36 -98L-70 -96Q-74 -106 -62 -110Q-54 -126 -30 -126Z',
          '#c07f42',
        ) +
        circle(-70, -101, 3.6, DARK) +
        circle(-50, -112, 3, DARK) +
        curve(
          'M-40 -124Q-54 -140 -46 -158M-48 -144L-62 -152M-30 -124Q-14 -138 -20 -158M-19 -144L-4 -152',
          '#7a4a2a',
          4,
        ) +
        circle(6, -66, 4, PAPER) +
        circle(22, -62, 4, PAPER) +
        circle(34, -70, 3, PAPER) +
        oval(54, -68, 6, 9, PAPER),
    ),
    cat(250, 176, 0.5, { mouth: 'open', look: -2 }),
    sun(230, 26, 11),
  ),
  sickle: stage(
    'gold',
    0,
    wide(120, 1200, '#dfb85f'),
    each(
      [210, 228, 246, 264, 282, 300],
      (x) =>
        line(`M${x} 176Q${x - 2} 120 ${x + 4} 90`, '#c99a3a', 3) +
        oval(x + 5, 84, 5, 14, '#e8b84f'),
    ),
    cat(90, 170, 1, {
      eyes: 'happy',
      mouth: 'smile',
      look: 2,
      right: [148, 110],
      hat: straw,
    }),
    line('M146 116L152 90', BARK, 9),
    path('M152 92Q140 40 190 40Q208 42 214 56Q170 46 162 90Z', SLATE),
    sun(280, 32, 13),
  ),
  mule: stage(
    'sand',
    0,
    path('M-1000 180Q160 110 1320 170V400H-1000Z', '#c9a27a'),
    at(170, 164, horse(0, 0, 1.2, '#8a6a52')),
    box(172, 92, 40, 26),
    sack(150, 92, 0.6),
    cat(50, 176, 0.66, {
      mouth: 'open',
      brows: 'angry',
      look: 2,
      right: [84, 126],
      hat: straw,
    }),
    sun(280, 30, 13),
  ),
  reed: stage(
    'green',
    0,
    wide(120, 1200, '#7fb2c9'),
    each(
      [
        [180, 30],
        [204, 14],
        [228, 36],
        [252, 20],
        [276, 40],
        [296, 24],
      ],
      ([x, y]) =>
        curve(`M${x} 176Q${x - 4} 100 ${x + 2} ${y + 30}`, SAGE, 4.5) +
        rect(x - 3, y, 10, 34, BARK, 5),
    ),
    each([190, 240, 286], (x) =>
      path(
        `M${x} 176Q${x - 14} 120 ${x - 24} 90Q${x + 4} 120 ${x + 6} 176Z`,
        '#7fae7a',
      ),
    ),
    cat(80, 126, 0.86, { mouth: 'smile', look: 2, shadow: false }),
    at(
      120,
      156,
      path('M-14 0Q-12 8 0 8Q14 8 16 -4Q6 0 0 -4Q-6 -14 -12 -10Z', '#f5cf6b'),
    ),
    line('M30 160h30M130 172h30', PAPER, 3),
  ),
  lily: stage(
    'mint',
    200,
    line('M212 172V90', SAGE, 6),
    leaf(212, 150, 1.6, 60),
    leaf(212, 140, 1.6, -60),
    at(
      212,
      80,
      path('M0 14Q-60 0 -58 -36Q-24 -34 0 14Q60 0 58 -36Q24 -34 0 14Z', PAPER) +
        path(
          'M0 14Q-34 -20 -20 -60Q2 -40 0 14Q34 -20 20 -60Q-2 -40 0 14Z',
          '#f4efe4',
        ) +
        path('M0 14Q-16 -24 0 -56Q16 -24 0 14Z', PAPER) +
        line('M0 8L-10 -26M0 8V-34M0 8L10 -26', GOLD, 2.6) +
        circle(-10, -28, 3.4, '#f0953f') +
        circle(0, -36, 3.4, '#f0953f') +
        circle(10, -28, 3.4, '#f0953f'),
    ),
    cat(70, 168, 0.98, { eyes: 'closed', mouth: 'smile', look: 2 }),
  ),
}
