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
  each,
  cat,
  WHITE,
  GINGER,
  BROWN,
  GREY,
  heart,
  star,
  clock,
  tri,
  at,
  tick,
  arrow,
  bubble,
  thought,
  table,
  tree,
  sun,
  crown,
  glasses,
  SUIT,
  stage,
  sea,
  dash,
  book,
  lens,
  gift,
  bolt,
  mug,
  hourglass,
  tombstone,
  candle,
  flag,
  flower,
  leaf,
  cloud,
  rain,
  horn,
  move,
  shade,
  pot,
  cake,
  door,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  note,
  palm,
  guitar,
  flask,
  umbrellaUp,
} from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZBS = {
  repertoire: stage(
    'gold',
    160,
    // Navy cat surrounded by a semicircle of distinct skills/talents.
    cat(160, 172, 0.94, { ...GRIN, left: [110, 120], right: [210, 120] }),
    // Music (guitar + note)
    circle(52, 114, 24, PAPER),
    guitar(52, 124, 0.28, -22),
    note(66, 102, TEAL, 0.65),
    // Painting (palette + brush)
    circle(94, 48, 24, PAPER),
    oval(92, 50, 14, 10, WOOD),
    circle(86, 48, 3, RED),
    circle(94, 45, 3, SKY),
    circle(100, 50, 3, GOLD),
    line('M94 56L108 38', BARK, 3),
    // Cooking (bright red pot with steam so it pops clearly on the badge)
    circle(226, 48, 24, PAPER),
    pot(226, 61, 0.38, RED),
    line('M220 42Q217 37 220 33M232 42Q229 37 232 33', SLATE, 2.2),
    // Juggling (three bright balls)
    circle(268, 114, 24, PAPER),
    circle(258, 118, 6.5, RED),
    circle(268, 102, 6.5, GOLD),
    circle(278, 118, 6.5, TEAL),
    dotted('M254 110Q268 88 282 110', SLATE, 2),
  ),
  parameter: stage(
    'blue',
    0,
    // Dashed limit frame with bold red boundary posts and arrows.
    rect(72, 32, 176, 116, '#ffffff88', 6),
    dotted('M72 32H248V148H72Z', RED, 3.5),
    line('M72 22V158M248 22V158', RED, 5),
    arrow(136, 20, 78, 20, NAVY, 4),
    arrow(184, 20, 242, 20, NAVY, 4),
    arrow(48, 80, 48, 36, NAVY, 4),
    arrow(48, 100, 48, 144, NAVY, 4),
    cat(160, 148, 0.84, {
      eyes: 'open',
      mouth: 'smile',
      left: [110, 104],
      right: [210, 104],
    }),
  ),
  aspect: stage(
    'lilac',
    0,
    // A faceted cube with one brightly highlighted face inspected by a cat.
    path('M186 44L250 22L302 48L238 70Z', '#b9c8df'),
    path('M186 44L238 70V140L186 114Z', GOLD),
    path('M238 70L302 48V118L238 140Z', '#8a9bb8'),
    line('M186 44L238 70V140L186 114Z', RED, 4),
    arrow(126, 62, 176, 82, RED, 5),
    cat(76, 172, 0.94, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [138, 116],
    }),
    lens(156, 100, 0.9, -35),
  ),
  dynamic: stage(
    'rose',
    160,
    // Swirling motion arcs and spinning gears around an energetic leaping cat.
    curve('M28 118Q64 40 156 26', GOLD, 5),
    tri(150, 18, 168, 26, 152, 36, GOLD),
    curve('M292 70Q268 148 186 154', TEAL, 5),
    tri(194, 144, 176, 154, 194, 162, TEAL),
    dash('M34 62H74M24 84H68M244 44H284M256 124H296', CORAL, 4),
    shade(164, 170, 36),
    cat(164, 138, 0.86, {
      ...GRIN,
      kick: true,
      left: [108, 72],
      right: [222, 66],
      shadow: false,
    }),
    star(254, 46, 0.9, GOLD),
    star(64, 132, 0.8, GOLD),
  ),
  domain: stage(
    'mint',
    0,
    // Three distinct fields of knowledge, with one highlighted as a domain.
    oval(70, 128, 52, 30, '#d0dfcf'),
    book(70, 132, 0.65, MAUVE),
    oval(252, 128, 52, 30, '#dfd4d0'),
    note(248, 124, CORAL, 1.3),
    note(268, 116, RED, 1),
    // Highlighted science domain in the center with fence/ring and flag.
    oval(162, 116, 70, 42, '#f7ecc8'),
    `<ellipse cx="162" cy="116" rx="70" ry="42" fill="none" stroke="${RED}" stroke-width="5"/>`,
    flask(194, 134, 0.72, TEAL),
    flag(210, 114, 44, RED),
    cat(142, 140, 0.76, { ...HAPPY, look: 2, shadow: false }),
  ),
  denote: stage(
    'sand',
    0,
    // A symbol card on the left denoting the real sun in the sky on the right.
    rect(20, 18, 86, 82, PAPER, 8),
    ring(63, 59, 15, GOLD, 4),
    line(
      'M63 34V40M63 78V84M38 59H44M82 59H88M45 41L49 45M77 73L81 77M81 41L77 45M49 73L45 77',
      GOLD,
      3.5,
    ),
    arrow(118, 59, 184, 59, RED, 6),
    rect(198, 14, 102, 92, '#a9cbd8', 10),
    sun(249, 52, 18),
    cloud(224, 84, PAPER, 0.5),
    cloud(274, 88, PAPER, 0.45),
    cat(150, 174, 0.62, { ...HAPPY, look: -2, left: [108, 118] }),
  ),
  authority: stage(
    'gold',
    0,
    // Crowned cat on a high bench holding a gavel while three cats look up.
    rect(114, 96, 92, 56, WOOD, 4),
    rect(106, 90, 108, 10, BARK, 3),
    cat(160, 102, 0.66, {
      ...SUIT,
      hat: crown,
      eyes: 'open',
      mouth: 'flat',
      right: [204, 62],
      shadow: false,
    }),
    // Gavel raised in right paw
    at(
      210,
      56,
      line('M0 10V-14', BARK, 4) + rect(-10, -20, 20, 10, BARK, 3),
      1,
      25,
    ),
    cat(48, 174, 0.64, { ...GINGER, eyes: 'open', mouth: 'flat', look: 3 }),
    cat(92, 174, 0.62, { ...WHITE, eyes: 'open', mouth: 'flat', look: 3 }),
    cat(268, 174, 0.64, { ...GREY, eyes: 'open', mouth: 'flat', look: -3 }),
  ),
  semantic: stage(
    'lilac',
    0,
    // One word-bar bubble branching into two totally different meanings (flying bat vs baseball bat).
    rect(122, 18, 76, 30, PAPER, 14),
    rect(136, 30, 48, 6, NAVY, 3),
    arrow(128, 48, 86, 68, RED, 4),
    arrow(192, 48, 234, 68, TEAL, 4),
    // Left meaning: flying bat
    circle(64, 104, 34, PAPER),
    at(
      64,
      104,
      path(
        'M0 -2Q-12 -18 -26 -4Q-16 0 -14 10Q-6 2 0 6Q6 2 14 10Q16 0 26 -4Q12 -18 0 -2Z',
        DARK,
      ) +
        circle(-4, -2, 1.8, GOLD) +
        circle(4, -2, 1.8, GOLD),
    ),
    // Right meaning: wooden baseball bat + ball
    circle(256, 104, 34, PAPER),
    at(
      256,
      104,
      path('M-18 16L10 -18Q16 -22 18 -14L-12 20Z', WOOD) +
        circle(14, 14, 7, RED),
    ),
    cat(160, 174, 0.82, {
      ...HAPPY,
      eyes: 'open',
      left: [116, 134],
      right: [204, 134],
    }),
  ),
  par: stage(
    'green',
    0,
    // Bar chart with a dashed standard ("usual") line highlighted by a tick.
    rect(24, 24, 194, 124, PAPER, 8),
    each(
      [
        [44, 64, TEAL],
        [78, 64, TEAL],
        [112, 44, STONE],
        [146, 64, TEAL],
        [180, 82, STONE],
      ],
      ([x, h, c]) => rect(x, 136 - h, 22, h, c, 3),
    ),
    dotted('M30 72H214', RED, 4),
    tick(226, 72, 1, SAGE),
    cat(272, 172, 0.86, {
      ...HAPPY,
      look: -3,
      left: [224, 104],
    }),
  ),
  matrix: stage(
    'blue',
    0,
    // Bold square brackets holding a neat 3x3 grid of colored cells.
    line('M60 28H44V146H60M204 28H220V146H204', DARK, 6),
    each([0, 1, 2], (r) =>
      each([0, 1, 2], (c) =>
        rect(
          68 + c * 46,
          40 + r * 34,
          34,
          24,
          [TEAL, GOLD, CORAL, SKY, MAUVE, SAGE, RED, WOOD, NAVY][r * 3 + c],
          5,
        ),
      ),
    ),
    cat(274, 172, 0.84, {
      eyes: 'open',
      mouth: 'smile',
      look: -3,
      left: [232, 114],
    }),
  ),
  linear: stage(
    'mint',
    0,
    // Axes with dots falling strictly on one straight red line, plus ruler.
    rect(26, 20, 186, 130, PAPER, 8),
    line('M44 134H198M44 134V32', SLATE, 3.5),
    line('M48 128L192 40', RED, 5),
    each(
      [
        [64, 118],
        [96, 98],
        [128, 79],
        [160, 59],
        [184, 45],
      ],
      ([x, y]) => circle(x, y, 5.5, NAVY),
    ),
    // Wooden ruler parallel below the line
    at(
      134,
      104,
      rect(-52, -7, 104, 14, GOLD, 2) +
        line('M-40 -7V-1M-20 -7V-1M0 -7V-1M20 -7V-1M40 -7V-1', BARK, 2),
      1,
      -31,
    ),
    cat(266, 172, 0.88, { ...HAPPY, look: -3, left: [220, 112] }),
  ),
  cognitive: stage(
    'lilac',
    0,
    // Navy cat thinking with lightbulb, interlocking gears, and open book inside thought cloud.
    cat(82, 172, 0.94, {
      eyes: 'open',
      mouth: 'smile',
      look: 2,
      right: [128, 128],
    }),
    thought(210, 68, 172, 104, 126, 104),
    // Glowing lightbulb
    circle(164, 58, 16, '#f6d658'),
    rect(157, 72, 14, 9, SLATE, 2),
    // Gear
    circle(220, 56, 14, TEAL),
    circle(220, 56, 6, PAPER),
    each([0, 60, 120, 180, 240, 300], (a) =>
      at(
        220 + 15 * Math.cos((a * Math.PI) / 180),
        56 + 15 * Math.sin((a * Math.PI) / 180),
        rect(-3, -3, 6, 6, TEAL, 1),
        1,
        a,
      ),
    ),
    // Small gear
    circle(254, 74, 10, CORAL),
    circle(254, 74, 4, PAPER),
    // Mini open book
    book(204, 104, 0.55, RED),
  ),
  correlation: stage(
    'blue',
    0,
    // Scatter plot with paired dots inside a rising oval band and trend line.
    rect(22, 18, 190, 132, PAPER, 8),
    line('M42 134H198M42 134V32', SLATE, 3.5),
    at(120, 84, oval(0, 0, 76, 22, '#e6eef5'), 1, -30),
    line('M52 124L188 44', RED, 3.5),
    each(
      [
        [58, 118],
        [72, 120],
        [80, 102],
        [96, 106],
        [104, 88],
        [120, 92],
        [130, 74],
        [148, 76],
        [158, 56],
        [176, 54],
      ],
      ([x, y]) => circle(x, y, 4.5, TEAL),
    ),
    cat(266, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      look: -3,
      left: [222, 114],
    }),
    lens(212, 104, 0.8, 30),
  ),
  linguistic: stage(
    'sand',
    0,
    // Two cats exchanging speech bubbles with distinct script-like glyph shapes around a globe.
    circle(160, 62, 30, '#6fa6c4'),
    path(
      'M140 50Q152 38 168 44Q170 58 156 64Q142 66 140 50ZM166 72Q178 66 184 78Q176 88 164 84Z',
      SAGE,
    ),
    cat(70, 172, 0.86, { ...HAPPY, look: 3, right: [112, 126] }),
    bubble(74, 52, 74, 38, 76, 86),
    // Abstract speech glyphs (not real letters)
    circle(52, 52, 5, RED),
    line('M64 46Q70 58 76 46M84 56L92 46L98 56', RED, 3.2),
    cat(250, 172, 0.86, { ...GINGER, ...HAPPY, look: -3, left: [208, 126] }),
    bubble(246, 52, 74, 38, 244, 86),
    line('M220 48H236M228 42V58M246 56Q256 42 266 56', TEAL, 3.2),
    circle(272, 52, 4, TEAL),
  ),
  induce: stage(
    'rose',
    0,
    // Ginger cat persuading navy cat with a tempting cake bubble, causing it to step in through a door.
    cat(58, 172, 0.86, { ...GINGER, ...HAPPY, look: 3, right: [108, 118] }),
    bubble(96, 40, 82, 44, 80, 76),
    cake(96, 54, 0.6),
    // Resulting action: navy cat eagerly stepping forward to open the door
    door(272, 152, 48, 92, WOOD),
    star(272, 40, 0.9, GOLD),
    cat(196, 172, 0.82, {
      ...GRIN,
      kick: true,
      look: 3,
      right: [246, 114],
    }),
    // Bold persuasive arrow drawn cleanly above between the bubble and navy cat
    curve('M138 56Q166 40 184 62', RED, 5),
    tri(174, 58, 188, 66, 186, 50, RED),
  ),
  discourse: stage(
    'mint',
    0,
    // Two cats sitting face to face at a cafe table exchanging back-and-forth speech bubbles.
    table(160, 166, 94, 48),
    mug(136, 118, 0.7, RED),
    mug(184, 118, 0.7, TEAL),
    cat(68, 172, 0.86, { ...HAPPY, look: 3 }),
    cat(252, 172, 0.86, { ...BROWN, ...HAPPY, look: -3 }),
    bubble(108, 30, 84, 30, 88, 66),
    rect(78, 24, 46, 5, TEAL, 2.5),
    rect(78, 34, 60, 5, TEAL, 2.5),
    bubble(212, 48, 84, 30, 232, 76),
    rect(182, 42, 56, 5, CORAL, 2.5),
    rect(182, 52, 40, 5, CORAL, 2.5),
  ),
  finite: stage(
    'sand',
    0,
    // Hourglass running out beside a bounded bar with red end walls.
    hourglass(226, 152, 1.35),
    // Bounded segment with hard stop walls on both ends
    line('M36 40V76M148 40V76', RED, 6),
    rect(42, 52, 100, 12, TEAL, 4),
    cat(92, 172, 0.88, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'flat',
      look: 3,
      right: [148, 122],
    }),
  ),
  receptor: stage(
    'blue',
    0,
    // Radio waves hitting a dish/cup sensor and lighting up a bright gold bulb.
    curve('M34 54Q52 84 34 114', TEAL, 4),
    curve('M54 62Q68 84 54 106', TEAL, 4),
    curve('M74 70Q84 84 74 98', TEAL, 4),
    // Receiver dish
    path('M118 46Q86 84 118 122Q104 84 118 46Z', SLATE),
    line('M108 84H128', DARK, 4),
    circle(130, 84, 5, RED),
    line('M102 84V146', BARK, 6),
    rect(86, 146, 32, 8, BARK, 3),
    // Wire from receiver to glowing bulb
    curve('M108 128Q152 146 184 114', DARK, 4),
    circle(194, 88, 22, '#f6d65844'),
    circle(194, 88, 14, '#f6d658'),
    rect(188, 100, 12, 12, SLATE, 2),
    cat(264, 172, 0.86, { ...HAPPY, look: -3, left: [222, 118] }),
  ),
  developmental: stage(
    'green',
    0,
    // Four growth stages left to right: seed -> sprout -> sapling -> full tree.
    oval(28, 146, 8, 5, BARK),
    arrow(44, 134, 62, 134, RED, 3.5),
    line('M82 150V124', SAGE, 4),
    leaf(82, 126, 0.65, -40),
    leaf(82, 126, 0.65, 40),
    arrow(102, 124, 120, 124, RED, 3.5),
    tree(148, 150, 0.72, SAGE),
    arrow(178, 114, 196, 114, RED, 3.5),
    tree(238, 150, 1.5, SAGE),
    circle(226, 68, 6, RED),
    circle(254, 76, 6, RED),
    circle(240, 50, 6, RED),
    cat(292, 174, 0.5, { ...HAPPY, look: -3 }),
  ),
  spatial: stage(
    'lilac',
    0,
    // 3D cube with x/y/z spatial arrows floating beside navy cat.
    arrow(196, 116, 196, 26, RED, 4),
    arrow(196, 116, 294, 116, TEAL, 4),
    arrow(196, 116, 142, 154, GOLD, 4),
    // Floating 3D isometric cube in the center of the axes
    path('M206 60L242 44L276 60L240 76Z', '#f4d98c'),
    path('M206 60L240 76V110L206 94Z', CORAL),
    path('M240 76L276 60V94L240 110Z', TEAL),
    cat(74, 172, 0.9, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [128, 114],
    }),
  ),
  coefficient: stage(
    'green',
    0,
    // Chalkboard showing highlighted multiplier (3 dots in gold ring) x mystery box.
    rect(16, 20, 206, 110, WOOD, 5),
    rect(22, 26, 194, 98, '#3f6457', 2),
    // Highlighted multiplier group
    circle(72, 75, 28, '#f6d65833'),
    ring(72, 75, 28, '#f6d658', 4),
    each([56, 72, 88], (x) => circle(x, 75, 6, '#f6d658')),
    // Multiplication x
    line('M114 66L132 84M132 66L114 84', PAPER, 4.5),
    // Mystery variable box
    rect(148, 53, 46, 44, TEAL, 6),
    circle(171, 75, 10, PAPER),
    arrow(72, 160, 72, 112, RED, 5),
    cat(270, 174, 0.86, { ...HAPPY, look: -3, left: [226, 112] }),
  ),
  translation: stage(
    'sky',
    0,
    // Left bubble with geometric shapes -> arrow -> right bubble with different shapes.
    bubble(66, 52, 92, 46, 86, 94, PAPER),
    tri(40, 62, 50, 42, 60, 62, RED),
    circle(76, 52, 9, GOLD),
    rect(92, 43, 14, 18, TEAL, 2),
    arrow(124, 52, 196, 52, NAVY, 6),
    bubble(254, 52, 92, 46, 234, 94, '#fff2dc'),
    star(232, 52, 0.9, RED),
    heart(256, 54, 0.9, CORAL),
    circle(280, 52, 8, MAUVE),
    cat(160, 174, 0.9, { ...HAPPY, left: [120, 134], right: [200, 134] }),
    book(160, 152, 0.72, TEAL),
  ),
  lexical: stage(
    'sand',
    0,
    // Large open dictionary with word bars and a magnifying lens held by the cat.
    book(212, 146, 1.75, NAVY),
    // Highlighted word entry bar on the left page
    rect(162, 106, 42, 10, '#f6d658', 3),
    rect(166, 109, 34, 4, NAVY, 2),
    cat(66, 172, 0.9, { ...HAPPY, look: 3, right: [130, 122] }),
    lens(156, 102, 0.85, 50),
  ),
  variance: stage(
    'blue',
    0,
    // Narrow tall curve on left vs wide flat spread curve on right with spread arrow.
    rect(18, 22, 200, 126, PAPER, 8),
    line('M30 128H206', SLATE, 3),
    // Narrow bell curve
    path('M42 128Q58 128 66 44Q74 128 90 128Z', '#7fa68a88'),
    line('M42 128Q58 128 66 44Q74 128 90 128', SAGE, 3.5),
    // Wide spread bell curve
    path('M102 128Q134 74 154 74Q174 74 206 128Z', '#e58a7b88'),
    line('M102 128Q134 74 154 74Q174 74 206 128', RED, 3.5),
    arrow(150, 140, 104, 140, RED, 3.5),
    arrow(158, 140, 204, 140, RED, 3.5),
    cat(268, 172, 0.86, {
      eyes: 'open',
      mouth: 'open',
      look: -3,
      left: [224, 124],
    }),
  ),
  empirical: stage(
    'mint',
    0,
    // Cat in glasses observing a bubbling flask experiment and ticking notes.
    table(208, 166, 142, 54),
    // Clear glass flask with tinted body so neck and bubbles stand out
    at(
      180,
      112,
      path(
        'M-8 -52H8V-30L26 -4Q28 0 22 0H-22Q-28 0 -26 -4L-8 -30Z',
        '#c5dce6',
      ) +
        path('M-15 -20H15L26 -4Q28 0 22 0H-22Q-28 0 -26 -4Z', CORAL) +
        rect(-11, -56, 22, 6, SLATE, 2),
      0.95,
    ),
    circle(180, 50, 4, CORAL),
    circle(188, 38, 3, CORAL),
    // Clipboard with green ticks on the table
    rect(228, 62, 40, 48, PAPER, 3),
    rect(240, 58, 16, 7, SLATE, 2),
    each(
      [76, 88, 100],
      (y) => tick(238, y, 0.45) + rect(248, y - 2, 14, 4, STONE, 2),
    ),
    cat(72, 172, 0.92, {
      eyes: 'open',
      mouth: 'smile',
      hat: glasses(DARK),
      look: 3,
      right: [124, 104],
    }),
    lens(146, 86, 0.78, 42),
  ),
  statistical: stage(
    'blue',
    0,
    // Board with bar chart, pie chart, and rising line graph together.
    rect(16, 16, 208, 126, PAPER, 8),
    // Mini bar chart (top-left)
    rect(30, 56, 12, 24, TEAL, 2),
    rect(46, 42, 12, 38, GOLD, 2),
    rect(62, 50, 12, 30, CORAL, 2),
    rect(78, 32, 12, 48, NAVY, 2),
    // Pie chart (top-right)
    circle(164, 54, 24, SKY),
    path('M164 54V30A24 24 0 0 1 186 64Z', CORAL),
    path('M164 54L186 64A24 24 0 0 1 154 76Z', GOLD),
    // Line graph (bottom)
    line('M32 126L72 110L114 118L156 96L204 88', RED, 4),
    each(
      [
        [32, 126],
        [72, 110],
        [114, 118],
        [156, 96],
        [204, 88],
      ],
      ([x, y]) => circle(x, y, 4, NAVY),
    ),
    cat(272, 174, 0.86, { ...HAPPY, look: -3, left: [228, 112] }),
  ),
  vowel: stage(
    'rose',
    0,
    // Navy cat singing with wide-open mouth, 5 colorful open sound rings floating out.
    cat(82, 172, 0.96, {
      eyes: 'happy',
      mouth: 'open',
      look: 3,
      right: [132, 122],
    }),
    // Five smooth open resonant vocal rings (representing the 5 open vowel sounds, no text)
    ring(162, 108, 13, RED, 5),
    ring(198, 86, 15, GOLD, 5),
    ring(236, 70, 17, TEAL, 5),
    ring(272, 92, 15, MAUVE, 5),
    ring(240, 126, 14, CORAL, 5),
    curve('M140 120Q160 112 148 102', SLATE, 3),
  ),
  regression: stage(
    'storm',
    0,
    // Steps rising to the right, with a big red curved arrow going BACKWARD down them.
    each([0, 1, 2, 3], (i) =>
      rect(
        52 + i * 58,
        156 - (i + 1) * 19,
        58,
        (i + 1) * 19,
        i % 2 ? '#b8c3d4' : STONE,
      ),
    ),
    curve('M254 44Q154 6 82 88', RED, 6),
    tri(74, 76, 76, 100, 96, 90, RED),
    cat(196, 99, 0.56, {
      ...SAD,
      eyes: 'open',
      look: -3,
      left: [168, 80],
      shadow: false,
    }),
  ),
  correlate: stage(
    'sky',
    0,
    // Two paired event cards (raincloud <-> umbrella) linked by a bold double-headed arrow.
    rect(16, 16, 92, 82, PAPER, 8),
    cloud(62, 44, SLATE, 0.7),
    rain([
      [46, 62],
      [62, 64],
      [78, 62],
    ]),
    arrow(152, 57, 116, 57, RED, 5),
    arrow(168, 57, 204, 57, RED, 5),
    rect(212, 16, 92, 82, PAPER, 8),
    umbrellaUp(258, 58, 0.58, RED),
    cat(160, 174, 0.72, { ...HAPPY, left: [120, 128], right: [200, 128] }),
  ),
  mortality: stage(
    'night',
    0,
    // Quiet dusk scene: low burning candle, falling flower petals, and a distant stone marker.
    tombstone(246, 152, 1.15),
    flower(166, 152, 26, CORAL, 0.9),
    // Fallen petals
    oval(184, 154, 6, 3, CORAL),
    oval(198, 158, 5, 2.6, CORAL),
    // Short candle nearly burned down
    candle(140, 152, 14),
    cat(76, 172, 0.9, { ...SAD, eyes: 'open', look: 3 }),
  ),
  temporal: stage(
    'gold',
    0,
    // Clock, calendar page, and hourglass above a clean unbroken arrow of time.
    clock(76, 48, 24),
    rect(136, 24, 48, 46, PAPER, 4),
    rect(136, 24, 48, 12, RED, 4),
    each([0, 1, 2], (r) =>
      each([0, 1, 2], (c) => rect(144 + c * 13, 42 + r * 8, 7, 4.5, STONE, 1)),
    ),
    hourglass(242, 76, 0.8),
    arrow(40, 92, 280, 92, NAVY, 5),
    cat(160, 174, 0.6, { eyes: 'open', mouth: 'smile', look: 2 }),
  ),
  behavioral: stage(
    'sand',
    0,
    // Three taller panels so the action icons sit high above the cats' heads with zero overlap.
    rect(14, 14, 62, 114, PAPER, 6),
    heart(45, 32, 0.72, CORAL),
    cat(45, 118, 0.42, { ...GINGER, ...HAPPY, shadow: false }),
    rect(84, 14, 62, 114, PAPER, 6),
    bolt(115, 32, 0.42, GOLD),
    cat(115, 118, 0.42, {
      ...WHITE,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      shadow: false,
    }),
    rect(154, 14, 62, 114, PAPER, 6),
    gift(185, 44, 0.4, TEAL),
    cat(185, 118, 0.42, { ...BROWN, ...HAPPY, shadow: false }),
    // Observing cat in glasses holding a clipboard
    cat(268, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      hat: glasses(DARK),
      look: -3,
      left: [224, 128],
    }),
    rect(206, 108, 30, 36, PAPER, 3),
    rect(215, 104, 12, 6, SLATE, 2),
    tick(216, 120, 0.4),
    tick(216, 132, 0.4),
  ),
  sensitivity: stage(
    'rose',
    0,
    // Tiny falling feather touching a sensor pad, making a huge meter needle swing all the way to red.
    rect(134, 138, 56, 14, SLATE, 4),
    // Delicate feather touching the pad
    at(
      154,
      112,
      path('M0 24Q-10 4 0 -16Q10 4 0 24Z', SKY) + line('M0 26V-14', PAPER, 2),
      1,
      -20,
    ),
    // Big gauge above jumping all the way to red
    path('M170 86A52 52 0 0 1 274 86Z', PAPER),
    path('M248 42A52 52 0 0 1 274 86L222 86Z', CORAL),
    line('M222 86L264 56', RED, 5),
    circle(222, 86, 7, DARK),
    dash('M272 44l10 -6M278 58h12M276 72l10 6', RED, 3.5),
    cat(72, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      left: [32, 114],
      right: [112, 104],
    }),
  ),
  similarity: stage(
    'mint',
    0,
    // Two nearly identical navy cats side by side (one has a small red bow/star pin), wavy equals between them.
    cat(82, 172, 0.94, { ...HAPPY, look: 2 }),
    cat(238, 172, 0.94, { ...HAPPY, look: -2 }),
    star(252, 146, 0.55, GOLD),
    // Wavy approximately-equal symbol between them
    curve('M140 78Q150 68 160 78T180 78', RED, 5),
    curve('M140 96Q150 86 160 96T180 96', RED, 5),
  ),
  optimal: stage(
    'blue',
    0,
    // Three podium choices on cool blue background so the golden top peak pops.
    rect(34, 134, 52, 20, STONE, 3),
    star(60, 116, 0.7, SLATE),
    rect(104, 112, 52, 42, '#c9a679', 3),
    star(120, 94, 0.7, GOLD),
    star(140, 94, 0.7, GOLD),
    // Best peak podium
    rect(176, 80, 62, 74, GOLD, 4),
    circle(207, 48, 24, '#f6d65855'),
    at(187, 44, move('scale(0.42)', crown)),
    tick(207, 116, 1.3, NAVY),
    cat(278, 174, 0.82, { ...GRIN, look: -3, left: [236, 116] }),
  ),
  explicit: stage(
    'blue',
    0,
    // Vague dotted bubble with ? -> arrow -> bright spotlight revealing a crystal-clear ticked board.
    circle(56, 86, 30, '#cfd8e4'),
    dotted('M34 86A22 22 0 1 0 78 86A22 22 0 1 0 34 86', SLATE, 3),
    line('M51 78Q52 72 57 72Q63 72 62 78Q61 82 57 84V86', SLATE, 3.5),
    circle(57, 94, 2.4, SLATE),
    arrow(96, 86, 132, 86, NAVY, 5),
    // Bright spotlight source and beam on clear diagram
    rect(178, 8, 20, 10, DARK, 3),
    path('M188 18L134 150H242Z', '#f6d65866'),
    rect(146, 44, 84, 78, PAPER, 6),
    rect(158, 58, 42, 7, NAVY, 3),
    rect(158, 74, 60, 7, TEAL, 3),
    rect(158, 90, 48, 7, NAVY, 3),
    tick(216, 108, 0.9, SAGE),
    cat(274, 172, 0.86, { ...HAPPY, look: -3, left: [230, 108] }),
  ),
  mutation: stage(
    'lilac',
    0,
    // Horizontal DNA double helix with uniform teal rungs except one bright red mutated rung.
    each([0, 1, 2, 3, 4, 5, 6], (i) => {
      const x = 44 + i * 38
      const mut = i === 3
      return (
        line(`M${x} 48V104`, mut ? RED : TEAL, mut ? 8 : 5) +
        (mut ? star(x, 76, 1.2, GOLD) : '')
      )
    }),
    curve('M24 52Q62 24 100 52T176 52T252 52T302 52', NAVY, 5),
    curve('M24 100Q62 128 100 100T176 100T252 100T302 100', MAUVE, 5),
    cat(86, 174, 0.72, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [128, 128],
    }),
    lens(156, 76, 0.9, -40),
  ),
  colonial: stage(
    'sky',
    0,
    sea(132),
    // Large crowned ship arriving at a distant palm island and planting its matching flag.
    path('M16 104H142L126 142H32Z', BARK),
    rect(72, 32, 6, 72, BARK),
    tri(78, 36, 78, 94, 124, 94, PAPER),
    tri(72, 44, 72, 94, 34, 94, PAPER),
    flag(75, 44, 24, RED),
    cat(56, 106, 0.42, {
      ...SUIT,
      hat: crown,
      eyes: 'open',
      look: 3,
      shadow: false,
    }),
    // Tropical island with matching red flag planted clearly beside the local cat
    oval(246, 138, 68, 22, '#e3c07f'),
    palm(282, 132, 0.85),
    flag(194, 134, 52, RED),
    cat(254, 138, 0.42, {
      ...BROWN,
      ...SAD,
      eyes: 'open',
      look: -3,
      shadow: false,
    }),
  ),
  phonological: stage(
    'mint',
    0,
    // Cat speaking sound waves that travel as an acoustic waveform across the scene.
    cat(72, 172, 0.9, { eyes: 'open', mouth: 'open', look: 3 }),
    curve('M120 96Q132 108 120 120', RED, 4),
    curve('M134 88Q150 108 134 128', RED, 4),
    // Acoustic waveform bars
    each([18, 34, 54, 26, 62, 40, 22, 48, 30, 16], (h, i) =>
      rect(160 + i * 14, 108 - h / 2, 8, h, i % 2 ? TEAL : NAVY, 4),
    ),
    dash('M160 56H296', SLATE, 2.5),
  ),
  onset: stage(
    'green',
    0,
    // Starting line with green start flag, horn blast, and cat launching forward cleanly past it.
    rect(34, 146, 276, 12, '#a7b6a1', 2),
    rect(64, 140, 10, 24, PAPER, 1),
    flag(68, 142, 62, SAGE),
    cat(168, 164, 0.84, {
      ...GRIN,
      kick: true,
      look: 3,
      left: [128, 118],
      right: [216, 114],
    }),
    horn(42, 46, 0.8, -18),
    dash('M76 32l12 -6M78 46h14M76 60l12 6', GOLD, 4),
    arrow(212, 86, 290, 86, RED, 6),
  ),
}
