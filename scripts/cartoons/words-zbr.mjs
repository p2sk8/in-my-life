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
  SLATE,
  DARK,
  TEAR,
  path,
  line,
  circle,
  oval,
  rect,
  each,
  cat,
  WHITE,
  GINGER,
  GREY,
  star,
  tri,
  at,
  tick,
  arrow,
  bubble,
  thought,
  table,
  box,
  house,
  tree,
  stage,
  wide,
  dash,
  book,
  phone,
  ladder,
  bird,
  question,
  hammer,
  lamp,
  yarn,
  hill,
  cloud,
  heart,
  mouse,
  shade,
  mug,
} from './art.mjs'
import { dotted, ring, pine } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const apple = (x, y, r = 11) =>
  circle(x, y, r, RED) +
  line(`M${x} ${y - r + 2}l2 -6`, BARK, 2.6) +
  at(x + 5, y - r - 1, path('M0 0Q6 -8 12 -3Q6 2 0 0Z', SAGE))
/** A round cookie with a bite-shaped piece missing on its right. */
const cookie = (x, y, r) =>
  at(
    x,
    y,
    path(
      `M${r * 0.7} ${-r * 0.7}A${r} ${r} 0 1 0 ${r * 0.8} ${r * 0.6}L${r * 0.42} ${r * 0.28}L${r * 0.62} ${0}L${r * 0.36} ${-r * 0.3}Z`,
      '#d9a35f',
    ) +
      each(
        [
          [-0.4, -0.4],
          [-0.1, 0.35],
          [-0.55, 0.25],
          [0.05, -0.15],
          [0.15, 0.65],
        ],
        ([a, b]) => circle(a * r, b * r, r * 0.11, '#6b4430'),
      ),
  )
const bear = (x, y, size = 1, fill = '#b98a5a', look = {}) =>
  at(
    x,
    y,
    circle(-15, -60, 8, fill) +
      circle(15, -60, 8, fill) +
      oval(0, -20, 19, 22, fill) +
      circle(0, -48, 17, fill) +
      oval(0, -42, 8, 6, '#ecd2b0') +
      circle(0, -45, 2.6, DARK) +
      circle(-7, -52, 2.4, DARK) +
      (look.button
        ? circle(7, -52, 3.2, SKY) + line('M5 -54L9 -50', DARK, 1.2)
        : circle(7, -52, 2.4, DARK)) +
      oval(-17, -6, 8, 7, fill) +
      oval(17, -6, 8, 7, fill) +
      (look.patch ? rect(4, -26, 10, 10, MAUVE, 2) : '') +
      (look.bow ? path('M0 -30L-10 -36V-24ZM0 -30L10 -36V-24Z', RED) : ''),
    size,
  )

export const WORDS_ZBR = {
  few: stage(
    'sand',
    0,
    cat(66, 172, 0.92, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'sad',
      look: 3,
      right: [120, 104],
    }),
    // A big bowl with only three apples left in it.
    oval(205, 90, 82, 16, '#a8794a'),
    apple(165, 88),
    apple(212, 86),
    apple(250, 90),
    path('M123 90Q205 112 287 90Q280 150 205 152Q130 150 123 90Z', '#c9965e'),
    line('M140 116Q205 132 270 116', '#ffffff55', 4),
  ),
  bit: stage(
    'rose',
    0,
    cat(116, 172, 0.92, {
      ...HAPPY,
      look: 3,
      left: [68, 126],
      right: [176, 124],
    }),
    cookie(46, 114, 28),
    // The small piece broken off the cookie, held out to a mouse.
    path('M170 116L184 114L188 126L176 132L168 125Z', '#d9a35f'),
    circle(178, 122, 2.5, '#6b4430'),
    mouse(244, 172, 1.25),
    dash('M218 112l-6 -8M228 106l-1 -10M240 108l4 -8', SLATE, 3),
  ),
  onto: stage(
    'lilac',
    0,
    table(215, 150, 130, 56),
    cat(222, 94, 0.66, { ...HAPPY, eyes: 'open', mouth: 'grin', look: -2 }),
    dotted('M58 146Q86 4 172 64', RED, 5),
    arrow(160, 54, 176, 68, RED, 5),
    each([34, 56], (x) => oval(x, 160, 6, 3, '#00000022')),
  ),
  answer: stage(
    'green',
    0,
    // A sum on the board: three dots and two dots make how many?
    rect(14, 16, 168, 86, WOOD, 4),
    rect(20, 22, 156, 74, '#3f6457', 2),
    each([36, 50, 64], (x) => circle(x, 59, 5.5, PAPER)),
    line('M80 59H96M88 51V67', PAPER, 4),
    each([110, 124], (x) => circle(x, 59, 5.5, PAPER)),
    line('M138 54H152M138 64H152', PAPER, 4),
    question(165, 55, GOLD),
    cat(254, 174, 0.92, {
      eyes: 'open',
      mouth: 'grin',
      look: -2,
      right: [298, 62],
    }),
    // Speech bubble clear of the cat's body, pointing toward its mouth.
    rect(112, 118, 92, 36, PAPER, 18),
    tri(200, 128, 200, 144, 218, 130, PAPER),
    each([130, 144, 158, 172, 186], (x) => circle(x, 136, 5, NAVY)),
  ),
  care: stage(
    'mint',
    100,
    cat(96, 172, 0.96, {
      eyes: 'happy',
      mouth: 'smile',
      look: 3,
      right: [168, 94],
    }),
    // A baby bird in a box, fed with a clear dropper.
    box(236, 156, 88, 38, WOOD),
    path('M193 120Q236 106 279 120V126H193Z', '#e9d9c2'),
    bird(236, 110, 0.95, '#cfd6e2', '#aab4c6'),
    tri(210, 101, 216, 94, 220, 103, GOLD),
    // Dropper held by the paw, angled toward the chick's beak.
    at(
      176,
      86,
      rect(-5.5, -18, 11, 16, RED, 5) +
        rect(-6.5, -4, 13, 4, DARK, 2) +
        path('M-4 0H4L2 24H-2Z', '#7fa6bd') +
        line('M-1 2V18', PAPER, 1.8),
      1,
      -46,
    ),
    path('M199 98Q203 105 199 107Q195 105 199 98Z', TEAR),
    heart(166, 42, 1.2),
  ),
  support: stage(
    'sky',
    0,
    tree(262, 150, 2.1),
    apple(240, 58, 8),
    apple(286, 74, 8),
    apple(268, 40, 8),
    ladder(190, 150, 120, 14),
    cat(199, 80, 0.52, {
      ...GINGER,
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [236, 60],
      left: [192, 68],
      shadow: false,
    }),
    cat(112, 172, 0.95, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      left: [176, 128],
      right: [188, 104],
    }),
  ),
  ignore: stage(
    'blue',
    0,
    // Ginger cat waving and calling out on the left.
    cat(72, 172, 0.9, {
      ...GINGER,
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 3,
      right: [118, 66],
    }),
    bubble(142, 46, 56, 32, 112, 74),
    line('M128 40V52M142 36V56M156 40V52', RED, 4),
    dash('M124 94l12 -4M126 106h13M124 118l12 4', SLATE, 3.5),
    // Navy cat looking away at a book, paying no attention at all.
    cat(226, 172, 0.92, {
      eyes: 'open',
      mouth: 'flat',
      look: 4,
      left: [262, 146],
      right: [298, 142],
    }),
    book(280, 148, 0.78, TEAL),
    circle(260, 142, 5.5, NAVY),
    circle(300, 142, 5.5, NAVY),
  ),
  expect: stage(
    'blue',
    0,
    // Ginger cat walking along staring at a phone, unaware of the banana peel.
    cat(68, 172, 0.84, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'smile',
      look: 3,
      left: [108, 134],
      right: [118, 132],
    }),
    phone(116, 126, 0.95, 12),
    // Large, clear banana peel right ahead on the floor.
    at(
      172,
      166,
      path('M-24 2Q-22 -14 -4 -14Q-6 -4 -12 2Z', '#e8b638') +
        path('M24 2Q22 -14 4 -14Q6 -4 12 2Z', '#e8b638') +
        path('M-16 4Q-8 -20 0 -22Q8 -20 16 4Q0 -2 -16 4Z', '#f6d658') +
        rect(-3, -27, 6, 7, BARK, 2),
    ),
    dash('M126 156H144', SLATE, 3),
    // Navy cat watching in alarm, imagining the slip before it happens.
    cat(266, 172, 0.82, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: -3,
      left: [224, 138],
      right: [302, 138],
    }),
    thought(196, 44, 114, 62, 244, 88),
    at(
      196,
      46,
      at(
        -2,
        6,
        cat(0, 0, 0.28, {
          ...GINGER,
          eyes: 'cry',
          mouth: 'open',
          shadow: false,
        }),
        1,
        -60,
      ) +
        at(
          26,
          18,
          path('M-10 2Q-9 -6 -2 -6Q-3 -2 -5 2Z', '#e8b638') +
            path('M10 2Q9 -6 2 -6Q3 -2 5 2Z', '#e8b638') +
            path('M-7 2Q0 -9 7 2Z', '#f6d658'),
        ) +
        star(-34, -14, 0.65, GOLD) +
        star(26, -12, 0.6, GOLD),
    ),
  ),
  random: stage(
    'lilac',
    0,
    cat(86, 172, 0.98, {
      eyes: 'closed',
      mouth: 'smile',
      right: [198, 50],
    }),
    // Open jar of mixed balls; lid sits beside it, one ball pulled blindly.
    rect(174, 60, 96, 92, '#ffffff99', 6),
    each(
      [
        [188, 140, RED],
        [210, 142, SKY],
        [234, 141, GOLD],
        [256, 140, SAGE],
        [198, 120, MAUVE],
        [222, 121, CORAL],
        [246, 120, TEAL],
        [188, 100, GOLD],
        [210, 100, SAGE],
        [234, 102, RED],
        [258, 100, SKY],
        [222, 80, MAUVE],
        [246, 80, CORAL],
        [200, 80, TEAL],
      ],
      ([x, y, c]) => circle(x, y, 10, c),
    ),
    rect(174, 60, 96, 92, '#ffffff33', 6),
    rect(178, 56, 88, 5, '#cfd8e4', 2),
    // Lid resting on the floor to the right of the jar.
    rect(278, 148, 34, 7, SLATE, 3),
    circle(198, 42, 10, RED),
    dash('M180 28l6 6M198 20v8M216 28l-6 6', SLATE, 3),
  ),
  alongside:
    // Top-down view of two boats moving side by side in the same direction.
    wide(-1000, 2320, '#6f9fb8') +
    each(
      [
        [24, 24],
        [270, 20],
        [18, 92],
        [282, 92],
        [26, 166],
        [272, 164],
      ],
      ([x, y]) =>
        line(`M${x} ${y}Q${x + 12} ${y - 5} ${x + 24} ${y}`, '#9ec4d6', 3),
    ) +
    // Parallel wakes trailing behind both boats.
    dash('M24 44H100M14 58H92M24 124H100M14 138H92', '#d7ebf4', 4) +
    // Top boat (red hull, ginger cat).
    path('M102 32H214Q254 32 268 52Q254 72 214 72H102Q94 52 102 32Z', RED) +
    path('M112 39H208Q238 39 250 52Q238 65 208 65H112Z', '#f3e5d0') +
    rect(188, 40, 28, 24, PAPER, 4) +
    rect(196, 45, 12, 14, SKY, 2) +
    cat(148, 66, 0.44, {
      ...GINGER,
      ...HAPPY,
      look: 2,
      right: [170, 48],
      shadow: false,
    }) +
    // Bottom boat right alongside it (gold hull, navy cat).
    path(
      'M102 110H214Q254 110 268 130Q254 150 214 150H102Q94 130 102 110Z',
      GOLD,
    ) +
    path('M112 117H208Q238 117 250 130Q238 143 208 143H112Z', '#f7edd6') +
    rect(188, 118, 28, 24, PAPER, 4) +
    rect(196, 123, 12, 14, SKY, 2) +
    cat(148, 144, 0.44, {
      ...HAPPY,
      look: 2,
      right: [170, 126],
      shadow: false,
    }) +
    // Matching direction arrow on the right showing both moving together.
    arrow(276, 52, 304, 52, PAPER, 4) +
    arrow(276, 130, 304, 130, PAPER, 4),
  doubt: stage(
    'sky',
    0,
    // Two cliffs and an old rope bridge with planks missing.
    path('M-1000 112H118L112 180H-1000Z', '#9aa48a'),
    path('M1320 112H232L238 180H1320Z', '#9aa48a'),
    path('M118 112H232L238 180H112Z', '#5b6678'),
    line('M118 108Q175 132 232 108', BARK, 3),
    line('M118 96Q175 120 232 96', BARK, 2.5),
    each(
      [
        [126, 0],
        [138, 4],
        [176, 0],
        [212, -6],
        [224, 0],
      ],
      ([x, t]) => {
        const y = 108 + (24 * (x - 118) * (232 - x)) / 3249 / 1.3
        return at(x, y, rect(-5, -2, 10, 6, WOOD, 1), 1, t)
      },
    ),
    at(158, 122, rect(-5, 0, 10, 18, WOOD, 1), 1, 12),
    cat(56, 116, 0.76, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'flat',
      look: 3,
      right: [96, 98],
    }),
    question(104, 34, SLATE),
  ),
  remote: stage(
    'sky',
    0,
    cloud(56, 38, PAPER, 0.7),
    hill(232, 152, 260, 132, '#8f9cb3', PAPER),
    // A tiny hut on the top, far from the small town and cat below.
    at(
      232,
      22,
      rect(-8, -10, 16, 10, BARK) + tri(-10, -9, 0, -18, 10, -9, RED),
    ),
    cloud(280, 72, PAPER, 0.85),
    cloud(172, 90, PAPER, 0.6),
    each([16, 32, 48], (x) => house(x, 150, 0.22)),
    pine(64, 150, 0.3),
    cat(88, 156, 0.42, { eyes: 'open', mouth: 'flat', look: 3 }),
    dotted('M110 144Q154 134 176 112T222 38', '#ffffffcc', 3),
  ),
  neglect: stage(
    'grey',
    0,
    // A dried-up plant, dust and a web while the cat stays absorbed in its phone.
    line('M0 0L44 36M0 18L30 0M0 36L48 8', '#ffffffaa', 1.8),
    rect(46, 114, 46, 36, '#c97a62', 4),
    rect(42, 108, 54, 8, '#b56a54', 3),
    line('M69 108Q62 76 76 58Q94 50 104 76', '#8f754c', 4),
    path('M104 76Q118 82 110 96Q100 88 104 76Z', '#a88a54'),
    path('M66 84Q48 88 50 102Q62 94 66 84Z', '#a88a54'),
    path('M102 150Q112 140 120 150Z', '#a88a54'),
    path('M24 150Q34 142 42 150Z', '#8f754c'),
    each([116, 138, 294], (x) => oval(x, 156, 7, 2.5, '#00000018')),
    cat(206, 172, 0.94, {
      eyes: 'happy',
      mouth: 'smile',
      look: 3,
      left: [248, 136],
      right: [272, 136],
    }),
    phone(262, 128, 1.05, 8),
    dash('M278 112l10 -6M282 126h10M278 140l10 6', PAPER, 3),
  ),
  stuff: stage(
    'sand',
    0,
    // A box full of all kinds of things.
    lamp(192, 98, 0.8, MAUVE),
    at(
      260,
      104,
      line('M0 0L-6 -44', DARK, 4) + line('M-6 -44Q-14 -52 -18 -44', RED, 4),
      1,
      20,
    ),
    book(236, 104, 0.7, TEAL),
    yarn(268, 102, 12, CORAL),
    circle(210, 106, 12, SKY),
    line('M204 98l12 16M200 106l18 -4', '#ffffff88', 2),
    at(
      286,
      98,
      rect(-4, -36, 8, 36, WOOD, 2) + rect(-12, -44, 24, 12, RED, 4),
      1,
      24,
    ),
    box(236, 154, 110, 54, '#c79a55'),
    tri(181, 100, 166, 88, 181, 112, '#b0864a'),
    tri(291, 100, 306, 88, 291, 112, '#b0864a'),
    mug(158, 160, 0.85, RED),
    yarn(298, 154, 11, SAGE),
    cat(78, 172, 0.96, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      left: [44, 128],
      right: [136, 110],
    }),
  ),
  reaction: stage(
    'rose',
    0,
    cat(78, 172, 0.86, {
      ...GINGER,
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [124, 92],
    }),
    // A balloon that just burst, and a cat that jumps with fright.
    at(
      140,
      62,
      path(
        'M0 -26L7 -10L24 -16L14 -2L28 8L10 10L12 28L0 14L-12 28L-10 10L-28 8L-14 -2L-24 -16L-7 -10Z',
        '#f0bf5a',
      ) + circle(0, 0, 9, RED),
    ),
    line('M126 92L136 74', SLATE, 2.5),
    each(
      [
        [112, 36, 30],
        [170, 44, -20],
        [168, 84, 50],
      ],
      ([x, y, t]) => at(x, y, path('M-5 -3L5 -4L3 4L-4 3Z', RED), 1, t),
    ),
    shade(240, 172, 34),
    cat(240, 132, 0.82, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      left: [200, 46],
      right: [280, 46],
      shadow: false,
    }),
    dash('M196 70l-12 -6M198 86h-14M284 70l12 -6M282 86h14', SLATE, 3.5),
    dash('M222 146v12M240 146v14M258 146v12', SLATE, 3),
  ),
  attachment: stage(
    'rose',
    218,
    cat(74, 172, 0.92, {
      ...WHITE,
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [138, 116],
    }),
    bear(148, 134, 0.62, '#d9925a', { bow: true }),
    // The kitten holds its old, patched bear tight below its happy face.
    cat(224, 172, 0.78, {
      eyes: 'happy',
      mouth: 'smile',
      left: [206, 146],
      right: [242, 146],
    }),
    bear(224, 172, 0.54, '#a07a5a', { patch: true, button: true }),
    each([208, 240], (x) => circle(x, 150, 4.8, NAVY)),
    heart(272, 66, 1),
    heart(256, 44, 0.7),
  ),
  satisfaction: stage(
    'green',
    0,
    cat(88, 172, 0.98, {
      eyes: 'happy',
      mouth: 'smile',
      left: [52, 132],
      right: [124, 132],
    }),
    hammer(136, 168, 0.8, 80),
    // The bird house the cat has just made, with a bird already in it.
    rect(226, 92, 8, 60, BARK),
    rect(200, 50, 60, 46, WOOD, 3),
    tri(192, 52, 230, 20, 268, 52, RED),
    circle(230, 70, 10, DARK),
    rect(222, 84, 16, 4, BARK, 2),
    bird(236, 76, 0.55),
    star(176, 30, 0.8, GOLD),
    star(290, 46, 0.9, GOLD),
    star(280, 104, 0.6, GOLD),
  ),
  excess: stage(
    'blue',
    0,
    // A suitcase with far too many clothes in it, and a cat sitting on it.
    path('M136 108Q130 98 124 104L128 116Z', CORAL),
    path('M248 108Q262 96 268 106L254 118Z', TEAL),
    path('M150 104Q152 92 162 94L164 106Z', SKY),
    path('M224 104Q232 90 240 98L234 108Z', GOLD),
    rect(120, 110, 150, 54, BARK, 8),
    rect(120, 104, 150, 12, '#a87b52', 6),
    rect(156, 104, 10, 60, GOLD),
    rect(226, 104, 10, 60, GOLD),
    path('M120 118Q104 124 110 136L122 132Z', MAUVE),
    path('M270 120Q290 126 284 140L268 134Z', SAGE),
    cat(196, 112, 0.66, {
      eyes: 'cry',
      mouth: 'flat',
      left: [168, 102],
      right: [224, 102],
      shadow: false,
    }),
    dash('M132 72l8 6M126 88h10M260 72l-8 6M266 88h-10', SLATE, 3),
    each(
      [
        [56, 160, SKY],
        [58, 148, CORAL],
        [54, 136, GOLD],
        [57, 124, SAGE],
        [55, 112, MAUVE],
      ],
      ([x, y, c]) => rect(x - 26, y - 12, 52, 12, c, 3),
    ),
  ),
  maintenance: stage(
    'grey',
    0,
    // A bicycle that is checked and given oil.
    ring(182, 128, 25, DARK, 6),
    ring(272, 128, 25, DARK, 6),
    circle(182, 128, 4, SLATE),
    circle(272, 128, 4, SLATE),
    line(
      'M182 128L208 88H258L272 128M208 88L222 128H272M222 128L258 88',
      TEAL,
      6,
    ),
    line('M208 88L204 76M196 74H214M258 88L252 70L268 66', DARK, 5),
    circle(222, 128, 8, SLATE),
    line('M222 120L272 122M222 136L272 134', '#5b6275', 2.5),
    cat(78, 172, 0.94, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [152, 90],
    }),
    // Oil can held clear of the wheel, spout pointing down to the chain/gear.
    at(
      174,
      86,
      line('M-14 -4Q-22 -4 -22 4Q-22 10 -14 10', '#b98a38', 3.5) +
        path('M-13 12L-10 -6Q0 -14 10 -6L13 12Z', GOLD) +
        line('M10 -1L36 4', SLATE, 3.5),
      1,
      40,
    ),
    path('M205 113Q209 120 205 122Q201 120 205 113Z', DARK),
    path('M214 121Q217 127 214 129Q211 127 214 121Z', DARK),
    // Checklist on the wall.
    rect(272, 14, 36, 46, PAPER, 3),
    rect(283, 10, 14, 8, SLATE, 2),
    each(
      [26, 38, 50],
      (y) => tick(280, y, 0.45) + rect(288, y - 2, 14, 4, '#c9cdd8', 2),
    ),
  ),
  please: stage(
    'gold',
    94,
    // Navy cat with pleading brows and paws pressed together clearly below its chin.
    cat(94, 172, 0.96, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'smile',
      look: 3,
      left: [86, 144],
      right: [106, 144],
    }),
    // Clasped paws drawn clearly on top of the chest.
    circle(90, 143, 6.2, NAVY),
    circle(102, 143, 6.2, NAVY),
    line('M96 138V148', '#2a5299', 1.8),
    heart(146, 52, 0.9),
    // Grey cat holding an ice cream cone clearly between them.
    cat(246, 172, 0.92, {
      ...GREY,
      eyes: 'open',
      mouth: 'smile',
      look: -3,
      left: [194, 114],
    }),
    tri(184, 104, 202, 104, 193, 132, '#d9a35f'),
    circle(193, 98, 10.5, '#f3c7d0'),
    circle(193, 86, 8.5, PAPER),
  ),
}
