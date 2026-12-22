/**
 * Draws the cartoons of the vocabulary words, with the cat of the logo:
 *
 *   node scripts/draw-cartoons.mjs
 *
 * To add a word, add its scene to SCENES and its description to
 * `src/components/vocabulary/cartoons.ts`.
 *
 * Style: flat shapes without outlines, soft backgrounds. The main cat is
 * always navy with a teal jumper; the others have another fur. No words in a
 * picture, as it is the hint on the front of a flashcard. The canvas is 320 by
 * 180; the background goes on past the sides, for wide screens.
 */
import { mkdirSync, writeFileSync } from 'node:fs'

const OUT = new URL('../src/components/vocabulary/cartoons/', import.meta.url)
const NAVY = '#163673'
const CREAM = '#f7f1e6'
const PAPER = '#fffdf8'
const CORAL = '#e58a7b'
const RED = '#c9604f'
const TEAL = '#4f8a8b'
const GOLD = '#d3a24c'
const SAGE = '#7fa68a'
const MAUVE = '#8f7fa8'
const SKY = '#a9c3d6'
const WOOD = '#b98a5a'
const BARK = '#94683f'
const STONE = '#cfd3dc'
const SLATE = '#7d869c'
const DARK = '#3d4256'
const TEAR = '#6fa6c4'

const n = (value) => Math.round(value * 100) / 100
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`
const line = (d, color, width) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`
const circle = (x, y, r, fill) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}"/>`
const oval = (x, y, rx, ry, fill) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${ry}" fill="${fill}"/>`
const rect = (x, y, w, h, fill, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const move = (transform, inside) => `<g transform="${transform}">${inside}</g>`
const each = (list, draw) => list.map(draw).join('')
const both = (s) => s + move('translate(100 0) scale(-1 1)', s)
const wide = (y, h, fill) => rect(-1000, y, 2320, h, fill)
const shade = (x, y, rx) => oval(x, y, rx, 5, '#00000018')
const room = (wall, floor, y = 150) =>
  wide(-1000, 2320, wall) + wide(y, 1200, floor)

const FURS = {
  navy: [NAVY, CREAM],
  white: [CREAM, NAVY],
  ginger: ['#d9925a', '#4a2f22'],
  brown: ['#7b5a48', CREAM],
  grey: ['#8d95a8', '#26304a'],
}
const HEAD =
  'M14 44L16 14Q17 8 23 11L38 22Q50 19 62 22L77 11Q83 8 84 14L86 44Q94 54 94 64C94 84 73 92 50 92C27 92 6 84 6 64Q6 54 14 44Z'

/** The head on its own, 100 wide. */
function head(
  [fur, ink],
  { eyes = 'open', brows, mouth = 'smile', look = 0, tears },
) {
  return (
    path(HEAD, fur) +
    both(path('M20 34L21 18L33 27Z', CORAL)) +
    {
      open: each(
        [31, 69],
        (x) =>
          oval(x, 56, 10, 12, ink === CREAM ? CREAM : PAPER) +
          circle(x + 0.5 + look, 58, 8, ink === CREAM ? fur : ink) +
          circle(x - 2.5 + look, 54, 3.2, PAPER) +
          circle(x + 3 + look, 62, 1.6, PAPER),
      ),
      closed: both(line('M21 56Q31 66 41 56', ink, 3.8)),
      happy: both(line('M21 60Q31 48 41 60', ink, 3.8)),
      cry: both(line('M22 51L36 56L23 62', ink, 4)),
      sly:
        both(
          path(
            'M20 49L42 56Q42 69 31 68Q20 66 20 49Z',
            ink === CREAM ? CREAM : PAPER,
          ),
        ) +
        each(
          [33, 67],
          (x) =>
            circle(x, 60, 5, ink === CREAM ? fur : ink) +
            circle(x - 1.5, 58, 1.8, PAPER),
        ),
    }[eyes] +
    (brows
      ? both(
          line({ sad: 'M20 41L33 36', angry: 'M18 41L40 49' }[brows], ink, 3.8),
        )
      : '') +
    both(oval(18, 71, 6.5, 4, CORAL)) +
    path(
      'M50 72.4C44.400 68.900 44.400 64.700 47.200 64.700Q49.300 64.700 50 66.800Q50.700 64.700 52.800 64.700C55.600 64.700 55.600 68.900 50 72.400Z',
      CORAL,
    ) +
    {
      smile: line('M41 77Q50 85 59 77', ink, 3.2),
      sad: line('M43 82Q50 76 57 82', ink, 3.2),
      flat: line('M43 80H57', ink, 3.2),
      smirk: line('M39 76Q54 87 64 73', ink, 3.2),
      open: oval(50, 80, 6, 5.5, '#8d3b3b'),
      grin:
        path('M40 76H60Q59 88 50 88Q41 88 40 76Z', '#8d3b3b') +
        path('M45 85Q50 81 55 85Q53 88 50 88Q47 88 45 85Z', CORAL),
    }[mouth] +
    (tears ? both(path('M25 65Q32 78 25 82Q18 78 25 65Z', TEAR)) : '')
  )
}

/** A cat with its feet at x, y. `left` and `right` are where its paws go. */
function cat(x, y, size, look = {}) {
  const {
    fur = 'navy',
    shirt = TEAL,
    sleeve = '#417475',
    trousers = GOLD,
    left,
    right,
    pockets,
    kick,
    front = '',
    hat = '',
    shadow = true,
  } = look
  const colors = FURS[fur]
  const [coat] = colors
  const local = ([px, py]) => [50 + (px - x) / size, 132 + (py - y) / size]
  const arm = (side, paw) => {
    const [px, py] = paw ? local(paw) : [50 + side * 31, 115]
    const from = 50 + side * 17
    const cx = (from + px) / 2 + (paw ? 0 : side * 6)
    const cy = (93 + py) / 2 + (paw ? 7 : -4)
    return (
      line(`M${from} 93Q${n(cx)} ${n(cy)} ${n(px)} ${n(py)}`, sleeve, 9.5) +
      circle(px, py, 6, coat)
    )
  }
  return (
    (shadow ? shade(x, y, 42 * size) : '') +
    move(
      `translate(${n(x - 50 * size)} ${n(y - 132 * size)}) scale(${size})`,
      line('M36 116Q4 126 6 104Q7 96 0 94', coat, 7) +
        line('M42 112V126', trousers, 13) +
        oval(39, 130, 10, 4.5, coat) +
        (kick
          ? line('M58 111L98 106', trousers, 13) + oval(103, 101, 6, 11, coat)
          : line('M58 112V126', trousers, 13) + oval(61, 130, 10, 4.5, coat)) +
        (pockets ? both(path('M33 107L13 113L17 127L34 119Z', PAPER)) : '') +
        path('M34 82H66L71 113Q50 118 29 113Z', shirt) +
        front +
        arm(-1, left) +
        arm(1, right) +
        head(colors, look) +
        hat,
    )
  )
}
const WHITE = { fur: 'white', shirt: RED, sleeve: '#ae4d3e' }
const GINGER = {
  fur: 'ginger',
  shirt: MAUVE,
  sleeve: '#78698f',
  trousers: SLATE,
}
const BROWN = { fur: 'brown', shirt: SAGE, sleeve: '#698f74', trousers: SLATE }
const GREY = { fur: 'grey', shirt: GOLD, sleeve: '#b98a38', trousers: DARK }

const coin = (x, y, r = 10) =>
  circle(x, y, r, '#d99a2b') + circle(x, y, r * 0.6, '#f0bf5a')
const stack = (x, y, count) =>
  Array.from({ length: count }, (_, i) =>
    rect(x - 13, y - 7 * (i + 1), 26, 6, i % 2 ? '#f0bf5a' : '#d99a2b', 3),
  ).join('')
const text = (x, y, widths, gap = 11, color = '#c9cdd8', h = 4.5) =>
  each(widths, (w, i) => rect(x, y + i * gap, w, h, color, h / 2))
const question = (x, y, color) =>
  line(
    `M${x - 7} ${y - 8}Q${x - 6} ${y - 17} ${x + 1} ${y - 17}Q${x + 9} ${y - 16} ${x + 7} ${y - 8}Q${x + 5} ${y - 3} ${x} ${y}V${y + 3}`,
    color,
    5,
  ) + circle(x, y + 12, 3.2, color)
const cloud = (x, y, fill, size = 1) =>
  move(
    `translate(${x} ${y}) scale(${size})`,
    path(
      'M-34 12Q-46 10 -42 -4Q-38 -14 -26 -10Q-18 -28 2 -22Q20 -28 26 -12Q42 -14 42 2Q42 12 32 12Z',
      fill,
    ),
  )
const heart = (x, y, size, fill = CORAL) =>
  move(
    `translate(${x} ${y}) scale(${size})`,
    path(
      'M0 10C-14 1 -12 -9 -6 -9Q-1 -9 0 -4Q1 -9 6 -9C12 -9 14 1 0 10Z',
      fill,
    ),
  )
const star = (x, y, size, fill) =>
  move(
    `translate(${x} ${y}) scale(${size})`,
    path(
      'M0 -10L3 -3L10 -3L4.500 2L6.500 9L0 5L-6.500 9L-4.500 2L-10 -3L-3 -3Z',
      fill,
    ),
  )
/** A public building with columns. */
const hall = (x, y, size = 1) =>
  move(
    `translate(${x} ${y}) scale(${size})`,
    rect(-38, -44, 76, 38, '#d8c9a8') +
      each([-34, -15, 5, 24], (c) => rect(c, -44, 10, 38, PAPER)) +
      rect(-46, -8, 92, 8, '#efe6d2', 2) +
      path('M-46 -43H46L0 -72Z', '#efe6d2') +
      circle(0, -54, 5, GOLD) +
      line('M0 -70V-92', SLATE, 2.5) +
      path('M0 -92L20 -86L0 -80Z', RED),
  )
const clock = (x, y, r = 18) =>
  circle(x, y, r, PAPER) +
  line(`M${x} ${y - r * 0.6}V${y}L${x + r * 0.45} ${y + r * 0.3}`, NAVY, 3)

const SCENES = {
  legislation:
    room('#e3e8f1', '#c5cfe0') +
    circle(160, 70, 78, '#d3dbe9') +
    rect(116, 8, 88, 60, PAPER, 4) +
    text(126, 18, [66, 54, 66, 34]) +
    line('M172 52l8 8l15 -18', SAGE, 6) +
    cat(48, 168, 0.72, { right: [86, 76], mouth: 'grin' }) +
    cat(122, 168, 0.72, { ...WHITE, right: [160, 78] }) +
    cat(196, 168, 0.72, { ...GINGER, right: [234, 76], mouth: 'grin' }) +
    cat(270, 168, 0.72, { ...BROWN, right: [307, 78] }) +
    rect(8, 146, 304, 60, WOOD, 5) +
    rect(8, 146, 304, 8, BARK, 4),
  cope:
    room('#c3cedd', '#9fb0c6') +
    cloud(66, 36, '#8795ad') +
    cloud(262, 34, '#8795ad', 1.05) +
    path('M286 46L270 76H282L272 104L300 68H288L298 46Z', '#f0c866') +
    line(
      'M34 66l-7 16M60 66l-7 16M46 98l-7 16M72 104l-7 16M26 120l-7 16M250 66l-7 16M256 108l-7 16M236 128l-7 16M284 122l-7 16',
      '#6f93b8',
      4,
    ) +
    line('M190 112V44', BARK, 5) +
    path(
      'M78 62Q88 10 156 8Q224 10 234 62Q221 52 208 60Q195 51 182 60Q169 51 156 60Q143 51 130 60Q117 51 104 60Q91 52 78 62Z',
      RED,
    ) +
    path(
      'M130 60Q134 22 156 8Q178 22 182 60Q169 51 156 60Q143 51 130 60Z',
      '#d97a68',
    ) +
    cat(144, 170, 0.86, { eyes: 'closed', right: [190, 116] }),
  agenda:
    room('#e4ebe0', '#c3d0bd') +
    circle(216, 88, 82, '#d5e0d0') +
    rect(158, 14, 112, 146, WOOD, 8) +
    rect(167, 28, 94, 122, PAPER, 3) +
    rect(192, 8, 44, 16, SLATE, 6) +
    each(
      [42, 68, 94, 120],
      (y, i) =>
        rect(177, y, 15, 15, i < 2 ? SAGE : STONE, 3) +
        (i < 2 ? line(`M181 ${y + 8}l3 3l5 -7`, PAPER, 2.6) : '') +
        rect(200, y + 5, [50, 38, 50, 30][i], 5, '#c9cdd8', 2.5),
    ) +
    clock(296, 36, 17) +
    cat(88, 166, 1.04, { mouth: 'grin', look: 1.5, right: [162, 104] }),
  welfare:
    room('#d9e2da', '#bccabb') +
    hall(52, 152, 1.08) +
    cat(116, 168, 0.76, { look: 1.5, left: [152, 146], right: [154, 132] }) +
    cat(236, 168, 0.76, {
      ...GINGER,
      shirt: '#a79d8a',
      sleeve: '#90866f',
      mouth: 'grin',
      look: -1.5,
      left: [198, 134],
      front: rect(54, 98, 11, 10, RED, 1),
    }) +
    cat(289, 170, 0.48, {
      ...GINGER,
      shirt: SKY,
      sleeve: '#8fadc4',
      eyes: 'happy',
      mouth: 'grin',
      left: [269, 146],
      right: [309, 146],
    }) +
    circle(166, 113, 8, RED) +
    path('M176 122L181 94Q187 90 191 95V122Z', GOLD) +
    rect(150, 118, 50, 32, WOOD, 3) +
    heart(175, 134, 0.9, CREAM),
  radical:
    room('#dde8ee', '#b9cfae') +
    each(
      [34, 92, 250, 304],
      (x) =>
        rect(x - 20, 104, 40, 50, STONE) +
        path(`M${x - 26} 105L${x} 80L${x + 26} 105Z`, '#a2a9b9') +
        rect(x - 6, 130, 12, 24, '#8d95a8') +
        rect(x - 14, 112, 9, 10, PAPER) +
        rect(x + 5, 112, 9, 10, PAPER),
    ) +
    move(
      'translate(172 156)',
      path(
        'M-16 0L-36 -44L-14 -76L-40 -116Q0 -150 36 -118L42 -70L18 -44L24 0Z',
        MAUVE,
      ) +
        path('M-36 -44L-14 -76L42 -70L18 -44Z', GOLD) +
        path('M-40 -116Q0 -150 36 -118L16 -104Z', RED) +
        line('M36 -118Q52 -130 47 -140', RED, 4) +
        circle(47, -142, 6, GOLD) +
        circle(6, -89, 11, '#dcebf2') +
        circle(-10, -26, 8, '#dcebf2') +
        path('M2 0V-18Q9 -27 16 -18V0Z', CREAM),
    ) +
    line('M112 26l8 8M106 50h10M236 58h10', GOLD, 4) +
    cat(118, 174, 0.48, {
      mouth: 'open',
      look: 2,
      left: [98, 144],
      right: [139, 144],
    }),
  venture:
    wide(-1000, 2320, '#f3e5d8') +
    circle(160, 80, 72, '#eed8c6') +
    wide(148, 1200, '#6f9fb8') +
    path('M-1000 104H72L60 190H-1000Z', '#a9c19a') +
    path('M1320 104H250L262 190H1320Z', '#a9c19a') +
    line('M66 105Q160 120 256 105', BARK, 5) +
    path('M96 162Q100 138 120 134Q116 150 126 162Z', SLATE) +
    path('M178 164Q182 144 200 140Q196 154 206 164Z', SLATE) +
    line(
      'M78 164Q88 156 98 164T118 164T138 164T158 164T178 164T198 164T218 164T238 164',
      '#dcebf2',
      4,
    ) +
    cat(148, 113, 0.72, {
      mouth: 'grin',
      brows: 'sad',
      look: 2,
      left: [108, 94],
      right: [188, 94],
      shadow: false,
    }) +
    line('M84 94H212', WOOD, 5) +
    circle(108, 94, 4.5, NAVY) +
    circle(188, 94, 4.5, NAVY) +
    path('M264 106V84Q264 68 284 68Q304 68 304 84V106Z', BARK) +
    rect(264, 85, 40, 4, '#6f4c2c') +
    rect(279, 81, 10, 12, '#f0bf5a', 2) +
    coin(258, 98, 7) +
    line('M270 58l-6 -8M284 54V42M298 58l6 -8', GOLD, 4),
  tendency:
    room('#ebe4ee', '#cfc2d6') +
    cat(118, 170, 0.98, {
      eyes: 'sly',
      mouth: 'smirk',
      right: [204, 112],
      shadow: false,
    }) +
    rect(22, 134, 186, 11, WOOD, 4) +
    path('M36 145H48V174H36ZM182 145H194V174H182Z', BARK) +
    move(
      'translate(46 120)',
      path('M-11 -15H11L8 14H-8Z', GOLD) + line('M11 -8Q22 -6 10 5', GOLD, 4),
    ) +
    move(
      'translate(232 100) rotate(32)',
      path('M-11 -15H11L8 14H-8Z', RED) + line('M11 -8Q22 -6 10 5', RED, 4),
    ) +
    line('M222 70v12M238 66v12', '#b5a5bf', 4) +
    each(
      [
        [232, 164, SAGE],
        [268, 170, GOLD],
        [300, 162, TEAL],
      ],
      ([x, y, color]) =>
        path(
          `M${x - 17} ${y}L${x - 12} ${y - 19}L${x - 5} ${y - 11}L${x - 1} ${y}ZM${x + 2} ${y}L${x + 7} ${y - 15}L${x + 15} ${y - 8}L${x + 14} ${y}Z`,
          color,
        ),
    ),
  deficit:
    room('#f4e6df', '#d9bfb2') +
    circle(236, 84, 74, '#ead5cb') +
    path(
      'M200 14Q200 8 206 8H268Q274 8 274 14V160L261.700 152L249.300 160L237 152L224.700 160L212.300 152L200 160Z',
      PAPER,
    ) +
    text(212, 24, [50, 34, 50, 34, 50], 14, '#d9bfb2', 5) +
    rect(212, 110, 50, 14, RED, 7) +
    cat(92, 165, 1.12, { brows: 'sad', mouth: 'sad', pockets: true }) +
    path('M154 34Q162 46 154 50Q146 46 154 34Z', TEAR) +
    shade(164, 166, 24) +
    coin(152, 156) +
    coin(176, 160),
  expenditure:
    room('#e2ebe8', '#bfd1cb') +
    circle(160, 88, 84, '#d2e0dc') +
    cat(160, 172, 0.88, {
      brows: 'sad',
      mouth: 'open',
      left: [138, 146],
      right: [182, 146],
    }) +
    rect(138, 134, 44, 28, BARK, 5) +
    rect(138, 134, 44, 8, '#7a5230', 4) +
    circle(174, 150, 3.5, GOLD) +
    each(
      [
        [88, 100, -20],
        [104, 44, -8],
        [214, 46, 14],
        [232, 104, 22],
      ],
      ([x, y, turn]) =>
        move(
          `translate(${x} ${y}) rotate(${turn})`,
          rect(-17, -10, 34, 20, SAGE, 2) + circle(0, 0, 5.5, '#cfe0d2'),
        ),
    ) +
    coin(82, 70, 8) +
    coin(236, 74, 8) +
    path('M16 44L42 20L68 44Z', RED) +
    rect(24, 44, 36, 30, PAPER) +
    rect(37, 54, 11, 20, TEAL) +
    path('M256 34H302L296 60H263Z', TEAL) +
    line('M247 26H254L264 70H296', DARK, 3.5) +
    circle(268, 77, 5, DARK) +
    circle(290, 77, 5, DARK) +
    path('M264 34Q268 14 278 34M280 34Q288 10 294 34', GOLD) +
    path('M244 150L252 132H280L292 144H306V160H244Z', RED) +
    path('M256 136H265V145H252ZM269 136H278L286 145H269Z', '#dcebf2') +
    circle(259, 161, 7, DARK) +
    circle(292, 161, 7, DARK) +
    rect(20, 128, 40, 34, GOLD, 3) +
    line('M31 128Q40 110 49 128', '#a87c32', 4),
  whilst:
    room('#f3e3de', '#dcbfb6') +
    circle(108, 84, 80, '#ecd5ce') +
    clock(284, 36, 20) +
    path(
      'M20 38Q20 20 41 20Q62 20 62 38Q62 53 46 53L56 66L35 54Q20 53 20 38Z',
      PAPER,
    ) +
    each([32, 41, 50], (x) => circle(x, 37, 3, NAVY)) +
    cat(122, 170, 1.02, { mouth: 'grin', left: [70, 108], right: [196, 106] }) +
    move(
      'translate(66 96) rotate(-10)',
      rect(-8, -17, 16, 31, DARK, 4) + rect(-5, -12, 10, 19, '#dcebf2', 1.5),
    ) +
    rect(172, 142, 116, 60, PAPER, 4) +
    each([188, 208, 228], (x) => circle(x, 156, 4.5, RED)) +
    line('M197 104L212 124', BARK, 6) +
    path('M180 114H252V134Q252 142 244 142H188Q180 142 180 134Z', SLATE) +
    rect(250, 118, 30, 7, DARK, 3.5) +
    oval(216, 114, 36, 5.5, '#e0a368') +
    circle(196, 106, 6, NAVY) +
    line('M226 100Q219 90 226 80T226 62M244 102Q238 94 244 86', PAPER, 4.5),
  allege:
    room('#f0e4e0', '#d8bdb5') +
    circle(86, 84, 78, '#e8d3cd') +
    cat(82, 166, 1.02, {
      ...GINGER,
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [158, 100],
    }) +
    line('M160 100L172 99', '#d9925a', 6) +
    cat(262, 168, 0.8, {
      brows: 'sad',
      mouth: 'open',
      look: -2,
      left: [229, 134],
      right: [295, 134],
    }) +
    question(262, 40, NAVY) +
    line('M190 146Q184 130 174 124', SAGE, 4) +
    circle(172, 122, 6.5, CORAL) +
    path('M176 168L171 146L182 154L190 142L197 154L208 148L203 168Z', MAUVE) +
    path('M212 168L215 156L226 163L223 168ZM160 168L162 159L170 168Z', MAUVE),
  inquiry:
    room('#dfe7ef', '#bccadb') +
    circle(236, 88, 74, '#cfdbe7') +
    cat(240, 170, 0.92, {
      ...WHITE,
      mouth: 'smile',
      look: -1.5,
      shadow: false,
    }) +
    rect(182, 132, 118, 60, WOOD, 5) +
    rect(182, 132, 118, 8, BARK, 4) +
    circle(241, 158, 12, NAVY) +
    line('M241 157V163', CREAM, 4.5) +
    circle(241, 151, 2.6, CREAM) +
    cat(86, 168, 1, { mouth: 'open', look: 2, right: [152, 120] }) +
    path(
      'M138 34Q138 8 164 8Q190 8 190 34Q190 58 166 58L144 72L149 54Q138 48 138 34Z',
      PAPER,
    ) +
    question(164, 33, RED),
  amendment:
    room('#e9e4ef', '#cdc3d8', 156) +
    circle(124, 86, 80, '#dcd4e5') +
    move(
      'translate(116 88) rotate(-4)',
      path('M-58 -76H42L58 -60V76H-58Z', PAPER) +
        path('M42 -76V-60H58Z', '#d9d3e2') +
        text(-44, -56, [78, 88], 13) +
        rect(-44, -28, 88, 4.5, '#c9cdd8', 2) +
        line('M-50 -30Q-22 -18 0 -27T50 -24', RED, 5) +
        rect(-44, -8, 80, 6, TEAL, 3) +
        rect(-44, 6, 54, 6, TEAL, 3) +
        text(-44, 28, [88, 66], 13) +
        circle(40, 58, 9, RED),
    ) +
    cat(264, 170, 1, { look: -2, left: [186, 62] }) +
    move(
      'translate(132 90)',
      path('M0 0L8 -14L15 -2Z', '#ecd2b0') +
        path('M0 0L3 -5L5.500 -0.600Z', NAVY) +
        path('M8 -14L70 -44L77 -32L15 -2Z', GOLD) +
        path('M70 -44L78 -48Q84 -50 88 -44Q90 -38 85 -36L77 -32Z', CORAL),
    ) +
    circle(186, 62, 6, NAVY),
  racial:
    room('#f4ead2', '#e0cd9e') +
    circle(160, 74, 72, '#f0dcae') +
    cat(46, 168, 0.76, { eyes: 'happy', mouth: 'grin', right: [84, 146] }) +
    cat(122, 168, 0.76, { ...WHITE, left: [84, 146], right: [160, 146] }) +
    cat(198, 168, 0.76, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'grin',
      left: [160, 146],
      right: [236, 146],
    }) +
    cat(274, 168, 0.76, { ...BROWN, left: [236, 146] }) +
    heart(160, 38, 1.7, RED),
  sanction:
    wide(-1000, 2320, '#dfe9ee') +
    wide(130, 1200, '#6f9fb8') +
    path('M1320 98H266Q252 134 244 190H1320Z', '#a9c19a') +
    rect(280, 68, 28, 30, PAPER) +
    path('M273 70L294 50L315 70Z', RED) +
    cat(116, 118, 0.6, { brows: 'sad', mouth: 'sad', look: 2, shadow: false }) +
    rect(18, 88, 28, 26, GOLD) +
    rect(48, 88, 28, 26, SAGE) +
    rect(33, 60, 28, 26, MAUVE) +
    path('M4 112H148L130 150H24Z', RED) +
    line(
      'M-30 154Q-20 146 -10 154T10 154T30 154T50 154T70 154T90 154T110 154T130 154T150 154',
      '#dcebf2',
      4.5,
    ) +
    rect(160, 96, 13, 66, SLATE, 4) +
    each([0, 1, 2, 3, 4], (i) =>
      rect(173 + i * 15, 104, 15, 15, i % 2 ? PAPER : RED),
    ) +
    rect(248, 92, 13, 62, SLATE, 4) +
    rect(207, 74, 6, 32, SLATE) +
    circle(210, 50, 29, PAPER) +
    circle(210, 50, 25, RED) +
    rect(195, 45, 30, 10, PAPER, 2),
  attorney:
    room('#eee6da', '#cdb798') +
    circle(82, 88, 80, '#e3d7c4') +
    cat(240, 142, 0.86, {
      ...GREY,
      shirt: DARK,
      sleeve: '#2e3244',
      mouth: 'flat',
      look: -2,
      left: [204, 100],
      shadow: false,
    }) +
    move(
      'translate(196 92) rotate(-14)',
      line('M4 2L20 12', BARK, 5) + rect(-13, -9, 26, 16, BARK, 4),
    ) +
    circle(205, 100, 5, '#8d95a8') +
    rect(188, 112, 116, 80, WOOD, 4) +
    rect(182, 108, 128, 9, BARK, 4) +
    line('M246 128V162M228 133H264M236 163H256', CREAM, 3.5) +
    path('M218 148H238Q228 160 218 148ZM254 148H274Q264 160 254 148Z', GOLD) +
    line(
      'M228 133L220 148M228 133L236 148M264 133L256 148M264 133L272 148',
      CREAM,
      1.8,
    ) +
    cat(88, 168, 1.06, {
      shirt: SLATE,
      sleeve: '#697289',
      trousers: DARK,
      mouth: 'open',
      look: 2,
      left: [44, 146],
      right: [150, 84],
      front:
        path('M42 90L50 108L58 90Z', PAPER) +
        path('M47.500 92H52.500L54 106L50 111L46 106Z', RED),
    }) +
    rect(22, 146, 40, 26, BARK, 4) +
    line('M35 146V140H49V146', BARK, 4) +
    rect(38, 155, 8, 7, GOLD, 1),
  brochure:
    room('#dfebe9', '#b7cfcb') +
    circle(214, 86, 84, '#cfe0dd') +
    path('M122 32L180 18V138L122 152Z', '#9cc4d4') +
    path('M180 18L238 32V152L180 138Z', PAPER) +
    path('M238 32L296 18V138L238 152Z', '#f0dcae') +
    circle(142, 52, 9, GOLD) +
    path('M122 122Q150 104 180 120V138L122 152Z', '#ecd2a0') +
    line('M155 122Q151 100 158 82', BARK, 5) +
    path(
      'M158 82Q142 70 134 84Q147 78 158 82Q150 64 161 60Q162 72 158 82Q172 70 178 84Q168 78 158 82Z',
      SAGE,
    ) +
    line(
      'M191 44L226 52M191 57L216 63M191 108L226 116M191 121L214 126',
      '#c9cdd8',
      4.5,
    ) +
    path('M191 70L227 78V98L191 90Z', RED) +
    path('M248 122L267 78L287 113Z', TEAL) +
    path('M260 94L267 78L274 90L268 88Z', PAPER) +
    line('M252 54L282 47', GOLD, 5) +
    cat(70, 168, 1, { mouth: 'grin', look: 2, right: [126, 122] }),
  clerk:
    room('#f1e5da', '#d8bfa8') +
    rect(14, 46, 152, 7, WOOD, 3) +
    rect(24, 20, 18, 26, RED, 2) +
    rect(46, 26, 14, 20, SAGE, 2) +
    rect(64, 16, 16, 30, TEAL, 2) +
    rect(138, 22, 18, 24, GOLD, 2) +
    cat(118, 163, 0.96, {
      mouth: 'grin',
      look: 2,
      shadow: false,
      front: path('M38 92H62L67 114H33Z', CREAM),
    }) +
    rect(14, 134, 194, 60, WOOD, 4) +
    rect(8, 128, 206, 9, BARK, 4) +
    path('M24 128V100H70V128Z', SLATE) +
    path('M31 100L37 80H61L66 100Z', '#a2a9b9') +
    rect(39, 85, 20, 9, '#cfe0d2', 1.5) +
    each(
      [35, 47, 59],
      (x) => circle(x, 110, 3.2, CREAM) + circle(x, 119, 3.2, CREAM),
    ) +
    rect(172, 98, 28, 30, GOLD, 3) +
    line('M179 98Q186 84 193 98', '#a87c32', 3.5) +
    cat(262, 170, 0.98, { ...GINGER, look: -2, left: [204, 112] }),
  fiscal:
    room('#e3e8f1', '#c2cce0') +
    circle(92, 80, 80, '#d3dbe9') +
    hall(82, 156, 1.46) +
    stack(168, 166, 4) +
    stack(196, 166, 8) +
    coin(176, 104, 8) +
    coin(204, 78, 9) +
    coin(180, 58, 8) +
    cat(262, 170, 0.98, { look: -1.5, left: [242, 146], right: [282, 146] }) +
    rect(243, 128, 38, 42, DARK, 5) +
    rect(248, 133, 28, 10, '#cfe0d2', 2) +
    each(
      [254, 262, 270],
      (x) =>
        circle(x, 150, 2.8, CREAM) +
        circle(x, 157, 2.8, CREAM) +
        circle(x, 164, 2.8, x === 270 ? RED : CREAM),
    ),
  mitigate:
    room('#dde8ee', '#b9cfae') +
    circle(140, 72, 66, '#cfdfe7') +
    line('M22 164L52 16M54 164L84 16', WOOD, 6) +
    line('M29 134h30M35 106h30M41 78h30M47 50h30', WOOD, 5) +
    line('M112 12v14M140 6v14M168 10v14', PAPER, 5) +
    move(
      'rotate(68 140 74)',
      cat(140, 122, 0.72, {
        ...WHITE,
        eyes: 'open',
        brows: 'sad',
        mouth: 'open',
        left: [100, 72],
        right: [180, 72],
        shadow: false,
      }),
    ) +
    shade(144, 168, 64) +
    rect(86, 132, 118, 34, PAPER, 14) +
    each([106, 126, 146, 166, 184], (x) => rect(x - 3, 132, 6, 34, SKY)) +
    cat(258, 168, 0.96, { look: -2, brows: 'sad', left: [204, 146] }),
  predominantly:
    wide(-1000, 2320, '#f1e8d8') +
    each(
      Array.from({ length: 15 }, (_, i) => i),
      (i) =>
        move(
          `translate(${8 + (i % 5) * 62} ${4 + Math.floor(i / 5) * 58}) scale(.56)`,
          head(FURS[i === 8 ? 'ginger' : 'navy'], {
            eyes: i === 8 ? 'open' : i % 4 === 1 ? 'happy' : 'open',
            mouth: i === 8 ? 'open' : 'smile',
          }),
        ),
    ),
  recession:
    room('#d9dfe8', '#b4bfcf') +
    cloud(78, 24, '#9aa5b8', 0.95) +
    rect(20, 80, 110, 82, '#f3e9d6') +
    path('M14 54H136L146 86H4Z', RED) +
    path('M40 54H62L56 86H28ZM88 54H110L122 86H94Z', PAPER) +
    rect(32, 100, 40, 32, '#93a2b5', 2) +
    line('M34 102L70 130M70 102L34 130', WOOD, 6) +
    rect(86, 100, 32, 62, BARK, 2) +
    circle(111, 132, 2.8, GOLD) +
    cat(176, 170, 0.86, { brows: 'sad', mouth: 'sad', pockets: true }) +
    line('M214 22L236 50L252 38L276 82L288 72L302 116', RED, 8) +
    path('M286 114L306 140L316 108Z', RED) +
    stack(238, 168, 4) +
    stack(268, 168, 2) +
    stack(298, 168, 1),
  regime:
    room('#e6dcdc', '#c4b0b0') +
    each(
      [36, 284],
      (x) =>
        rect(x - 20, 4, 40, 4, BARK) +
        path(`M${x - 17} 8H${x + 17}V92L${x} 80L${x - 17} 92Z`, '#8d4a50') +
        star(x, 42, 1.1, GOLD),
    ) +
    path('M126 112Q124 76 146 72H174Q196 76 194 112Z', RED) +
    cat(160, 116, 0.76, {
      fur: 'grey',
      shirt: '#8d4a50',
      sleeve: '#743b41',
      trousers: DARK,
      brows: 'angry',
      eyes: 'sly',
      mouth: 'flat',
      shadow: false,
      hat:
        path(
          'M30 22L26 -4L40 8L50 -8L60 8L74 -4L70 22Q50 16 30 22Z',
          '#f0bf5a',
        ) + circle(50, 10, 3.6, RED),
    }) +
    rect(108, 114, 104, 9, '#8f8a90', 3) +
    path('M116 123H204V158H116Z', '#aaa4aa') +
    each(
      [
        [26, 'white'],
        [74, 'navy'],
        [246, 'brown'],
        [294, 'white'],
      ],
      ([x, fur]) =>
        cat(x, 174, 0.5, {
          fur,
          shirt: SLATE,
          sleeve: '#697289',
          trousers: DARK,
          eyes: 'closed',
          brows: 'sad',
          mouth: 'flat',
        }),
    ),
  rhetoric:
    room('#e9e4ef', '#cdc3d8') +
    circle(72, 84, 76, '#dcd4e5') +
    cat(74, 158, 0.98, {
      mouth: 'grin',
      look: 1.5,
      left: [20, 76],
      right: [130, 80],
      shadow: false,
    }) +
    path('M38 128H110L102 176H46Z', WOOD) +
    rect(32, 122, 84, 9, BARK, 4) +
    star(74, 152, 1.1, GOLD) +
    path(
      'M146 40Q146 10 184 10H266Q304 10 304 38Q304 66 266 66H176L138 74L152 56Q146 50 146 40Z',
      PAPER,
    ) +
    heart(176, 38, 1.3) +
    star(212, 38, 1.4, GOLD) +
    line('M236 40Q245 26 254 40T272 40T290 36', MAUVE, 5) +
    each(
      [
        [160, WHITE],
        [218, GINGER],
        [276, BROWN],
      ],
      ([x, look]) =>
        cat(x, 172, 0.62, {
          ...look,
          eyes: 'happy',
          mouth: 'grin',
          left: [x - 6, 156],
          right: [x + 6, 156],
        }),
    ),
  sediment:
    room('#efe7d8', '#d5c4a4') +
    circle(214, 86, 82, '#e5d9c3') +
    cat(76, 168, 0.98, { mouth: 'open', look: 2.5, right: [146, 124] }) +
    path('M160 22H268V146Q268 164 250 164H178Q160 164 160 146Z', '#e8f1f4') +
    rect(160, 48, 108, 64, '#a9cbd8') +
    path('M160 108Q187 100 214 108T268 106V132H160Z', '#e3c48c') +
    path('M160 126Q187 118 214 126T268 124V148H160Z', '#b98a5a') +
    path(
      'M160 142Q187 134 214 142T268 140V146Q268 164 250 164H178Q160 164 160 146Z',
      '#7a5a40',
    ) +
    each(
      [
        [178, 155, 5],
        [204, 154, 6],
        [232, 156, 5],
        [252, 153, 5],
      ],
      ([x, y, r]) => circle(x, y, r, '#a9a296'),
    ) +
    each(
      [
        [176, 62],
        [198, 76],
        [222, 60],
        [250, 72],
        [184, 92],
        [212, 94],
        [240, 92],
      ],
      ([x, y]) => circle(x, y, 3, '#94683f'),
    ) +
    rect(152, 14, 124, 11, SLATE, 5) +
    rect(169, 34, 6, 60, '#ffffffaa', 3) +
    line('M296 60V104M286 94L296 105L306 94', BARK, 6),
  spite:
    room('#dfeaea', '#ecd6a6', 130) +
    circle(212, 46, 24, '#f3dfb0') +
    wide(104, 26, '#9fc4c6') +
    path('M174 165V132H183V124H191V132H198V124H206V165Z', '#c79a55') +
    path('M126 165Q134 146 150 151Q162 143 178 165Z', '#c79a55') +
    move(
      'translate(-10 0) rotate(26 176 104)',
      path('M163 118V92H169V97H174V92H180V97H185V118Z', '#b98a45'),
    ) +
    move('rotate(20 150 84)', rect(146, 80, 8, 8, '#c79a55')) +
    move('rotate(50 189 89)', rect(186, 86, 7, 7, '#c79a55')) +
    circle(194, 108, 3, '#c79a55') +
    cat(76, 165, 1.05, {
      eyes: 'sly',
      brows: 'angry',
      mouth: 'smirk',
      kick: true,
      left: [50, 146],
      right: [126, 116],
    }) +
    cat(272, 167, 0.74, {
      ...WHITE,
      eyes: 'cry',
      mouth: 'open',
      tears: true,
      left: [238, 130],
      right: [306, 130],
    }),
}

mkdirSync(OUT, { recursive: true })
for (const [word, scene] of Object.entries(SCENES)) {
  writeFileSync(
    new URL(`${word}.svg`, OUT),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><g stroke-linecap="round" stroke-linejoin="round">${scene}</g></svg>\n`,
  )
}
console.log(`Drew ${Object.keys(SCENES).length} cartoons`)
