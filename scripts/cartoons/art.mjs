/** The colors, the cat and the props of the cartoons. */
export const NAVY = '#163673'
export const CREAM = '#f7f1e6'
export const PAPER = '#fffdf8'
export const CORAL = '#e58a7b'
export const RED = '#c9604f'
export const TEAL = '#4f8a8b'
export const GOLD = '#d3a24c'
export const SAGE = '#7fa68a'
export const MAUVE = '#8f7fa8'
export const SKY = '#a9c3d6'
export const WOOD = '#b98a5a'
export const BARK = '#94683f'
export const STONE = '#cfd3dc'
export const SLATE = '#7d869c'
export const DARK = '#3d4256'
export const TEAR = '#6fa6c4'

export const n = (value) => Math.round(value * 100) / 100
export const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`
export const line = (d, color, width) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`
export const circle = (x, y, r, fill) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}"/>`
export const oval = (x, y, rx, ry, fill) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${ry}" fill="${fill}"/>`
export const rect = (x, y, w, h, fill, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
export const move = (transform, inside) =>
  `<g transform="${transform}">${inside}</g>`
export const each = (list, draw) => list.map(draw).join('')
export const both = (s) => s + move('translate(100 0) scale(-1 1)', s)
export const wide = (y, h, fill) => rect(-1000, y, 2320, h, fill)
export const shade = (x, y, rx) => oval(x, y, rx, 5, '#00000018')
export const room = (wall, floor, y = 150) =>
  wide(-1000, 2320, wall) + wide(y, 1200, floor)

export const FURS = {
  navy: [NAVY, CREAM],
  white: [CREAM, NAVY],
  ginger: ['#d9925a', '#4a2f22'],
  brown: ['#7b5a48', CREAM],
  grey: ['#8d95a8', '#26304a'],
}
export const HEAD =
  'M14 44L16 14Q17 8 23 11L38 22Q50 19 62 22L77 11Q83 8 84 14L86 44Q94 54 94 64C94 84 73 92 50 92C27 92 6 84 6 64Q6 54 14 44Z'

/** The head on its own, 100 wide. */
export function head(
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
export function cat(x, y, size, look = {}) {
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
export const WHITE = { fur: 'white', shirt: RED, sleeve: '#ae4d3e' }
export const GINGER = {
  fur: 'ginger',
  shirt: MAUVE,
  sleeve: '#78698f',
  trousers: SLATE,
}
export const BROWN = {
  fur: 'brown',
  shirt: SAGE,
  sleeve: '#698f74',
  trousers: SLATE,
}
export const GREY = {
  fur: 'grey',
  shirt: GOLD,
  sleeve: '#b98a38',
  trousers: DARK,
}

export const coin = (x, y, r = 10) =>
  circle(x, y, r, '#d99a2b') + circle(x, y, r * 0.6, '#f0bf5a')
export const stack = (x, y, count) =>
  Array.from({ length: count }, (_, i) =>
    rect(x - 13, y - 7 * (i + 1), 26, 6, i % 2 ? '#f0bf5a' : '#d99a2b', 3),
  ).join('')
export const text = (x, y, widths, gap = 11, color = '#c9cdd8', h = 4.5) =>
  each(widths, (w, i) => rect(x, y + i * gap, w, h, color, h / 2))
export const question = (x, y, color) =>
  line(
    `M${x - 7} ${y - 8}Q${x - 6} ${y - 17} ${x + 1} ${y - 17}Q${x + 9} ${y - 16} ${x + 7} ${y - 8}Q${x + 5} ${y - 3} ${x} ${y}V${y + 3}`,
    color,
    5,
  ) + circle(x, y + 12, 3.2, color)
export const cloud = (x, y, fill, size = 1) =>
  move(
    `translate(${x} ${y}) scale(${size})`,
    path(
      'M-34 12Q-46 10 -42 -4Q-38 -14 -26 -10Q-18 -28 2 -22Q20 -28 26 -12Q42 -14 42 2Q42 12 32 12Z',
      fill,
    ),
  )
export const heart = (x, y, size, fill = CORAL) =>
  move(
    `translate(${x} ${y}) scale(${size})`,
    path(
      'M0 10C-14 1 -12 -9 -6 -9Q-1 -9 0 -4Q1 -9 6 -9C12 -9 14 1 0 10Z',
      fill,
    ),
  )
export const star = (x, y, size, fill) =>
  move(
    `translate(${x} ${y}) scale(${size})`,
    path(
      'M0 -10L3 -3L10 -3L4.500 2L6.500 9L0 5L-6.500 9L-4.500 2L-10 -3L-3 -3Z',
      fill,
    ),
  )
/** A public building with columns. */
export const hall = (x, y, size = 1) =>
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
export const clock = (x, y, r = 18) =>
  circle(x, y, r, PAPER) +
  line(`M${x} ${y - r * 0.6}V${y}L${x + r * 0.45} ${y + r * 0.3}`, NAVY, 3)

export const tri = (x1, y1, x2, y2, x3, y3, fill) =>
  path(`M${x1} ${y1}L${x2} ${y2}L${x3} ${y3}Z`, fill)
export const at = (x, y, inside, size = 1, turn = 0) =>
  move(`translate(${x} ${y}) rotate(${turn}) scale(${size})`, inside)
/** The mirror image, around x. */
export const flip = (x, inside) =>
  move(`translate(${2 * x} 0) scale(-1 1)`, inside)
export const glow = (x, y, r, fill) => circle(x, y, r, fill)
export const drops = (points, fill = TEAR) =>
  each(points, ([x, y, s = 1]) =>
    at(x, y, path('M0 -8Q7 3 0 6Q-7 3 0 -8Z', fill), s),
  )
export const fish = (x, y, size = 1, fill = SKY, turn = 0) =>
  at(
    x,
    y,
    path('M10 0L24 -10V10Z', fill) +
      oval(0, 0, 17, 9.5, fill) +
      circle(-9, -2, 2, DARK) +
      line('M-2 -5Q2 0 -2 5', '#ffffff88', 2),
    size,
    turn,
  )
export const yarn = (x, y, r = 12, fill = CORAL) =>
  circle(x, y, r, fill) +
  at(
    x,
    y,
    line('M-9 -4Q0 -10 9 -2M-10 2Q0 -4 9 5M-6 8Q2 2 7 8', '#ffffff88', 1.6),
    r / 12,
  )
export const tick = (x, y, size = 1, color = SAGE) =>
  at(x, y, line('M-8 0L-2 7L9 -7', color, 5), size)
export const cross = (x, y, size = 1, color = RED) =>
  at(x, y, line('M-7 -7L7 7M7 -7L-7 7', color, 5), size)
/** An arrow of any direction. */
export const arrow = (x1, y1, x2, y2, color = RED, w = 5) => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const tip = (turn) =>
    `${n(x2 - w * 2.2 * Math.cos(a + turn))} ${n(y2 - w * 2.2 * Math.sin(a + turn))}`
  return line(
    `M${x1} ${y1}L${x2} ${y2}M${tip(0.65)}L${x2} ${y2}L${tip(-0.65)}`,
    color,
    w,
  )
}
/** A speech bubble around x, y with its tail at tx, ty. */
export const bubble = (x, y, w, h, tx, ty, fill = PAPER) => {
  const base = Math.max(x - w / 2 + 12, Math.min(x + w / 2 - 12, tx))
  const edge = ty > y ? y + h / 2 - 3 : y - h / 2 + 3
  return (
    rect(x - w / 2, y - h / 2, w, h, fill, Math.min(h / 2, 18)) +
    tri(base - 8, edge, base + 8, edge, tx, ty, fill)
  )
}
/** A thought bubble. */
export const thought = (x, y, w, h, tx, ty, fill = PAPER) =>
  rect(x - w / 2, y - h / 2, w, h, fill, h / 2.2) +
  circle(tx + (x - tx) * 0.3, ty + (y + h / 2 - ty) * 0.6, 5, fill) +
  circle(tx, ty, 3, fill)
export const table = (x, y, w, h, fill = WOOD) =>
  rect(x - w / 2 + 6, y - h, 9, h, BARK) +
  rect(x + w / 2 - 15, y - h, 9, h, BARK) +
  rect(x - w / 2, y - h, w, 9, fill, 4)
export const box = (x, y, w, h, fill = WOOD) =>
  rect(x - w / 2, y - h, w, h, fill, 3) +
  rect(x - 5, y - h, 10, h * 0.4, '#ffffff44')
export const house = (x, y, size = 1, wall = PAPER, roof = RED) =>
  at(
    x,
    y,
    rect(-24, -38, 48, 38, wall) +
      tri(-32, -37, 0, -66, 32, -37, roof) +
      rect(-6, -20, 13, 20, BARK, 1) +
      rect(-19, -30, 10, 10, SKY, 1) +
      rect(10, -30, 10, 10, SKY, 1),
    size,
  )
export const tree = (x, y, size = 1, fill = SAGE) =>
  at(
    x,
    y,
    rect(-4, -34, 8, 34, BARK, 2) +
      circle(0, -50, 22, fill) +
      circle(-14, -38, 14, fill) +
      circle(14, -38, 14, fill),
    size,
  )
export const car = (x, y, size = 1, fill = RED) =>
  at(
    x,
    y,
    path('M-36 -8V-22L-24 -24L-14 -40H14L26 -24L36 -20V-8Z', fill) +
      path('M-10 -36H-1V-25H-18ZM4 -36H12L20 -25H4Z', '#dcebf2') +
      circle(-20, -7, 8, DARK) +
      circle(20, -7, 8, DARK) +
      circle(-20, -7, 3, STONE) +
      circle(20, -7, 3, STONE),
    size,
  )
/** A round sign on a pole; `inside` is drawn around 0, 0. */
export const sign = (x, y, top, inside, r = 24) =>
  rect(x - 3, top, 6, y - top, SLATE) +
  circle(x, top, r, RED) +
  circle(x, top, r * 0.8, PAPER) +
  at(
    x,
    top,
    inside + line(`M${-r * 0.55} ${-r * 0.55}L${r * 0.55} ${r * 0.55}`, RED, 5),
  )
export const sack = (x, y, size = 1, fill = '#c79a55') =>
  at(
    x,
    y,
    path('M-8 -34Q-24 -20 -22 -6Q-20 0 0 0Q20 0 22 -6Q24 -20 8 -34Z', fill) +
      path('M-8 -34L-13 -44H13L8 -34Z', fill) +
      line('M-9 -34H9', BARK, 4) +
      circle(0, -16, 8, '#f0bf5a'),
    size,
  )
export const jar = (x, y, w, h) =>
  rect(x - w / 2, y - h, w, h, '#ffffff99', 6) +
  rect(x - w / 2 + 3, y - h - 5, w - 6, 7, SLATE, 3)
export const cake = (x, y, size = 1) =>
  at(
    x,
    y,
    rect(-26, -24, 52, 24, '#ecd2a0', 4) +
      path(
        'M-26 -14V-24Q-26 -30 -20 -30H20Q26 -30 26 -24V-14Q20 -8 14 -14T0 -14T-14 -14T-26 -14Z',
        CORAL,
      ) +
      circle(0, -34, 5.5, RED) +
      oval(0, 0, 34, 4, PAPER),
    size,
  )
export const flower = (x, y, h = 24, fill = CORAL, size = 1) =>
  line(`M${x} ${y}V${y - h}`, SAGE, 3.5 * size) +
  each([0, 72, 144, 216, 288], (a) =>
    circle(
      x + 5.5 * size * Math.sin((a * Math.PI) / 180),
      y - h - 5.5 * size * Math.cos((a * Math.PI) / 180),
      n(4.6 * size),
      fill,
    ),
  ) +
  circle(x, y - h, n(4 * size), '#f0bf5a')
export const trophy = (x, y, size = 1) =>
  at(
    x,
    y,
    line('M-14 -38Q-28 -36 -14 -22M14 -38Q28 -36 14 -22', GOLD, 4) +
      path('M-15 -42H15Q16 -16 0 -14Q-16 -16 -15 -42Z', '#f0bf5a') +
      rect(-3, -16, 6, 10, GOLD) +
      rect(-12, -7, 24, 7, BARK, 2),
    size,
  )
export const fire = (x, y, size = 1) =>
  at(
    x,
    y,
    path(
      'M-20 -14Q-24 -32 -10 -44Q-8 -34 -2 -34Q-6 -52 8 -62Q8 -46 18 -36Q26 -22 18 -8Q12 0 0 0Q-14 0 -20 -14Z',
      '#e0793f',
    ) + path('M-9 -8Q-10 -20 0 -30Q10 -20 9 -8Q6 0 0 0Q-6 0 -9 -8Z', '#f5cf6b'),
    size,
  )
export const rays = (x, y, r, color = GOLD, count = 10, w = 4, length = 9) =>
  line(
    Array.from({ length: count }, (_, i) => {
      const a = (i * 2 * Math.PI) / count - Math.PI / 2
      const [c, s] = [Math.cos(a), Math.sin(a)]
      return `M${n(x + r * c)} ${n(y + r * s)}L${n(x + (r + length) * c)} ${n(y + (r + length) * s)}`
    }).join(''),
    color,
    w,
  )
export const sun = (x, y, r = 16) =>
  circle(x, y, r, '#f0bf5a') + rays(x, y, r + 5, '#f0bf5a', 10, 4, 7)
export const rain = (points, color = '#6f93b8') =>
  line(
    each(points, ([x, y]) => `M${x} ${y}l-6 14`),
    color,
    3.5,
  )
export const mouse = (x, y, size = 1, fill = '#b3b9c8') =>
  at(
    x,
    y,
    line('M14 -6Q30 -4 28 -18', CORAL, 3) +
      oval(0, -12, 17, 12, fill) +
      circle(-9, -26, 8, fill) +
      circle(6, -27, 8, fill) +
      circle(-9, -26, 4.5, CORAL) +
      circle(6, -27, 4.5, CORAL) +
      circle(-8, -14, 2.4, DARK) +
      circle(2, -14, 2.4, DARK) +
      circle(-4, -9, 2, CORAL),
    size,
  )
/** Hats and glasses, drawn on the head of a cat (see `cat`). */
export const crown =
  path('M30 22L26 -4L40 8L50 -8L60 8L74 -4L70 22Q50 16 30 22Z', '#f0bf5a') +
  circle(50, 10, 3.6, RED)
export const helmet = (fill = '#f0bf5a') =>
  path('M18 30Q18 -4 50 -4Q82 -4 82 30Z', fill) +
  rect(10, 26, 80, 7, fill, 3.5) +
  rect(45, -6, 10, 30, '#ffffff66', 5)
export const glasses = (color = DARK) =>
  `<g fill="none" stroke="${color}" stroke-width="3.4"><circle cx="31" cy="57" r="15"/><circle cx="69" cy="57" r="15"/><path d="M46 55H54"/></g>`
export const policeHat =
  path('M16 24Q14 2 50 0Q86 2 84 24Z', '#2c4f94') +
  path('M22 22H78L84 32Q50 24 16 32Z', DARK) +
  star(50, 12, 0.8, '#f0bf5a')
export const topHat =
  rect(29, -20, 42, 36, DARK, 3) +
  rect(29, 4, 42, 8, RED) +
  rect(16, 12, 68, 8, DARK, 4)
export const chefHat =
  circle(34, 4, 14, PAPER) +
  circle(66, 4, 14, PAPER) +
  circle(50, -3, 17, PAPER) +
  rect(30, 6, 40, 17, PAPER, 2) +
  line('M32 20H68', STONE, 3)
export const POLICE = {
  shirt: '#2c4f94',
  sleeve: '#234079',
  trousers: DARK,
  hat: policeHat,
}
export const SUIT = {
  shirt: SLATE,
  sleeve: '#697289',
  trousers: DARK,
  front:
    path('M42 84L50 104L58 84Z', PAPER) +
    path('M47.500 90H52.500L54 106L50 111L46 106Z', RED),
}

/** Backgrounds: wall, floor and the circle behind the scene. */
const TONES = {
  blue: ['#dfe7ef', '#bccadb', '#cfdbe7'],
  sky: ['#dde8ee', '#b9cfae', '#cfdfe7'],
  green: ['#e4ebe0', '#c3d0bd', '#d5e0d0'],
  sand: ['#eee6da', '#cdb798', '#e3d7c4'],
  rose: ['#f0e4e0', '#d8bdb5', '#e8d3cd'],
  lilac: ['#e9e4ef', '#cdc3d8', '#dcd4e5'],
  gold: ['#f4ead2', '#e0cd9e', '#f0dcae'],
  mint: ['#dfebe9', '#b7cfcb', '#cfe0dd'],
  grey: ['#dfe3ea', '#bcc4d2', '#d2d8e2'],
  storm: ['#c3cedd', '#9fb0c6', '#b5c2d4'],
  night: ['#8f9cc4', '#6c7aa8', '#9eaad0'],
  snow: ['#cfdcea', '#f1f5f9', '#dfe8f1'],
}
/** A whole scene: background, a circle around `x`, then the parts. */
export const stage = (tone, x, ...parts) => {
  const [wall, floor, spot] = TONES[tone]
  return room(wall, floor) + (x ? circle(x, 84, 80, spot) : '') + parts.join('')
}
export const sea = (y, fill = '#6f9fb8') =>
  wide(y, 1200, fill) +
  line(
    `M-40 ${y + 12}Q-30 ${y + 5} -20 ${y + 12}` +
      Array.from({ length: 19 }, (_, i) => `T${i * 20} ${y + 12}`).join(''),
    '#cfe3ec',
    3.5,
  )
/** Short lines that show movement, sound or surprise. */
export const dash = (d, color = SLATE, w = 4) => line(d, color, w)
export const moon = (x, y, r = 16) =>
  circle(x, y, r, '#f3ecd0') +
  circle(x + r * 0.45, y - r * 0.2, r * 0.82, '#8f9cc4')
export const stars = (points, fill = CREAM) =>
  each(points, ([x, y]) => circle(x, y, 2.2, fill))
export const bed = (x, y, size = 1, cover = TEAL) =>
  at(
    x,
    y,
    rect(-62, -56, 8, 56, BARK, 3) +
      rect(54, -34, 8, 34, BARK, 3) +
      rect(-58, -26, 116, 16, WOOD, 3) +
      rect(-54, -38, 34, 14, PAPER, 6) +
      rect(-24, -38, 80, 20, cover, 6),
    size,
  )
export const door = (x, y, w = 50, h = 96, fill = WOOD) =>
  rect(x - w / 2 - 5, y - h - 5, w + 10, h + 5, BARK, 3) +
  rect(x - w / 2, y - h, w, h, fill, 2) +
  circle(x + w / 2 - 8, y - h * 0.45, 3.4, GOLD)
export const pane = (x, y, w = 60, h = 50, fill = '#a9cbd8') =>
  rect(x - w / 2 - 4, y - h / 2 - 4, w + 8, h + 8, PAPER, 3) +
  rect(x - w / 2, y - h / 2, w, h, fill) +
  line(
    `M${x} ${y - h / 2}V${y + h / 2}M${x - w / 2} ${y}H${x + w / 2}`,
    PAPER,
    4,
  )
export const boat = (x, y, size = 1, fill = RED, sail = PAPER) =>
  at(
    x,
    y,
    rect(-2, -66, 5, 52, BARK) +
      tri(5, -64, 5, -22, 36, -22, sail) +
      tri(-4, -56, -4, -22, -26, -22, sail) +
      path('M-44 -16H46L32 6H-30Z', fill),
    size,
  )
export const candle = (x, y, h = 26) =>
  rect(x - 5, y - h, 10, h, PAPER, 2) + fire(x, y - h - 1, 0.3)
export const lamp = (x, y, size = 1, fill = GOLD) =>
  at(
    x,
    y,
    rect(-12, -5, 24, 5, BARK, 2) +
      rect(-2.5, -36, 5, 32, BARK) +
      path('M-18 -32H18L10 -56H-10Z', fill),
    size,
  )
export const book = (x, y, size = 1, fill = RED) =>
  at(
    x,
    y,
    path(
      'M-34 -4V-26Q-16 -32 0 -24Q16 -32 34 -26V-4Q16 -10 0 -2Q-16 -10 -34 -4Z',
      fill,
    ) +
      path(
        'M-30 -8V-28Q-15 -34 0 -26Q15 -34 30 -28V-8Q15 -14 0 -6Q-15 -14 -30 -8Z',
        PAPER,
      ) +
      line(
        'M0 -26V-6M-24 -22Q-14 -25 -6 -21M-24 -15Q-14 -18 -6 -14M24 -22Q14 -25 6 -21M24 -15Q14 -18 6 -14',
        '#c9cdd8',
        2.4,
      ),
    size,
  )
export const closed = (x, y, w = 40, fill = RED) =>
  rect(x - w / 2, y - 10, w, 10, fill, 2) +
  rect(x - w / 2 + 4, y - 7, w - 4, 4, PAPER)
export const letter = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    rect(-22, -15, 44, 30, PAPER, 2) +
      line('M-21 -13L0 4L21 -13', STONE, 3) +
      circle(0, 3, 4, RED),
    size,
    turn,
  )
export const page = (x, y, w = 34, h = 44, turn = 0) =>
  at(
    x,
    y,
    rect(-w / 2, -h / 2, w, h, PAPER, 2) +
      text(
        -w / 2 + 5,
        -h / 2 + 7,
        [w - 10, w - 16, w - 10, w - 14],
        (h - 10) / 4,
        '#c9cdd8',
        3,
      ),
    1,
    turn,
  )
export const phone = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    rect(-9, -17, 18, 34, DARK, 4) + rect(-6.5, -13, 13, 24, '#dcebf2', 1),
    size,
    turn,
  )
export const screen = (x, y, size = 1, fill = '#dcebf2') =>
  at(
    x,
    y,
    rect(-34, -50, 68, 44, DARK, 4) +
      rect(-29, -45, 58, 34, fill, 1) +
      rect(-4, -8, 8, 6, SLATE) +
      rect(-16, -3, 32, 4, SLATE, 2),
    size,
  )
export const ladder = (x, y, h, turn = 0) =>
  at(
    x,
    y,
    line(`M-10 0V${-h}M10 0V${-h}`, WOOD, 5) +
      line(
        Array.from(
          { length: Math.floor(h / 15) - 0 },
          (_, i) => `M-10 ${-8 - i * 15}H10`,
        ).join(''),
        WOOD,
        4,
      ),
    1,
    turn,
  )
export const key = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    line('M6 0H26M20 0V8M26 0V8', '#f0bf5a', 4.5) +
      circle(0, 0, 8, '#f0bf5a') +
      circle(0, 0, 3.4, BARK),
    size,
    turn,
  )
export const lock = (x, y, size = 1, open = false) =>
  at(
    x,
    y,
    line(
      open
        ? 'M-9 -20V-30Q-9 -42 -20 -42Q-30 -42 -30 -32'
        : 'M-10 -20V-30Q-10 -42 0 -42Q10 -42 10 -30V-20',
      SLATE,
      5,
    ) +
      rect(-17, -24, 34, 26, GOLD, 4) +
      circle(0, -13, 4, DARK) +
      line('M0 -12V-5', DARK, 3),
    size,
  )
export const hammer = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    line('M0 0V-34', BARK, 5) + rect(-15, -44, 30, 13, SLATE, 3),
    size,
    turn,
  )
export const suitcase = (x, y, size = 1, fill = BARK) =>
  at(
    x,
    y,
    line('M-9 -36V-44H9V-36', DARK, 4) +
      rect(-26, -36, 52, 36, fill, 5) +
      rect(-17, -36, 5, 36, GOLD) +
      rect(12, -36, 5, 36, GOLD),
    size,
  )
export const bird = (x, y, size = 1, fill = SKY, wing = '#7fa3bd') =>
  at(
    x,
    y,
    tri(10, 2, 26, -6, 24, 8, fill) +
      oval(0, 0, 15, 11, fill) +
      circle(-10, -9, 8.5, fill) +
      tri(-18, -11, -26, -8, -18, -5, GOLD) +
      circle(-12, -11, 1.8, DARK) +
      path('M-2 -3Q12 -18 16 0Q6 8 -2 -3Z', wing),
    size,
  )
export const dog = (x, y, size = 1, look = {}) =>
  at(
    x,
    y,
    line('M34 -30Q48 -36 46 -50', WOOD, 7) +
      oval(10, -26, 30, 18, WOOD) +
      rect(-14, -20, 10, 20, WOOD, 4) +
      rect(26, -20, 10, 20, WOOD, 4) +
      circle(-20, -50, 20, WOOD) +
      path(
        'M-36 -62Q-50 -60 -46 -36Q-36 -36 -32 -50ZM-6 -64Q8 -60 6 -38Q-4 -38 -8 -50Z',
        BARK,
      ) +
      oval(-24, -42, 11, 8, CREAM) +
      oval(-27, -46, 4.5, 3, DARK) +
      (look.closed
        ? line('M-32 -55h7M-18 -55h7', DARK, 2.6)
        : circle(-29, -55, 2.8, DARK) + circle(-15, -55, 2.8, DARK)) +
      (look.angry
        ? line('M-34 -63L-26 -60M-10 -63L-18 -60', DARK, 3) +
          path('M-31 -40H-16L-19 -34L-22 -39L-25 -34L-28 -39Z', PAPER)
        : line('M-29 -39Q-24 -35 -19 -39', DARK, 2.4)),
    size,
  )
export const snake = (x, y, size = 1, fill = SAGE) =>
  at(
    x,
    y,
    line('M-34 0Q-20 -16 -6 -4T22 -6Q32 -16 24 -34', fill, 11) +
      oval(20, -40, 13, 9, fill) +
      circle(14, -43, 2, DARK) +
      circle(22, -43, 2, DARK) +
      line('M8 -38L-2 -36M-2 -36l-4 -3M-2 -36l-4 3', RED, 2),
    size,
  )
export const butterfly = (x, y, size = 1, fill = CORAL) =>
  at(
    x,
    y,
    path(
      'M0 0Q-18 -20 -20 -4Q-18 8 0 2Q-12 16 -4 17Q2 14 0 2Q2 14 6 17Q14 14 0 2Q18 8 20 -4Q18 -20 0 0Z',
      fill,
    ) + line('M0 -4V10M0 -4l-5 -8M0 -4l5 -8', DARK, 2.2),
    size,
  )
export const bee = (x, y, size = 1) =>
  at(
    x,
    y,
    oval(-3, -9, 7, 6, '#ffffffcc') +
      oval(6, -9, 7, 6, '#ffffffcc') +
      oval(0, 0, 13, 9, '#f0bf5a') +
      line('M-3 -8V8M4 -7V7', DARK, 3.5) +
      circle(-9, -2, 1.6, DARK) +
      tri(12, -2, 18, 0, 12, 2, DARK),
    size,
  )
export const mug = (x, y, size = 1, fill = RED) =>
  at(
    x,
    y,
    line('M10 -16Q22 -15 10 -4', fill, 4) + path('M-12 -20H12L10 0H-10Z', fill),
    size,
  )
export const steamUp = (x, y, color = '#ffffffcc') =>
  line(
    `M${x - 6} ${y}Q${x - 12} ${y - 8} ${x - 6} ${y - 15}T${x - 6} ${y - 28}M${x + 6} ${y - 3}Q${x} ${y - 11} ${x + 6} ${y - 18}`,
    color,
    3.5,
  )
export const bowl = (x, y, w = 40, fill = TEAL, inside = PAPER) =>
  path(
    `M${x - w / 2} ${y - w * 0.4}H${x + w / 2}Q${x + w * 0.42} ${y} ${x} ${y}Q${x - w * 0.42} ${y} ${x - w / 2} ${y - w * 0.4}Z`,
    fill,
  ) + oval(x, y - w * 0.4, w / 2, n(w * 0.1), inside)
export const plate = (x, y, w = 50) =>
  oval(x, y, w / 2, 4.5, PAPER) + oval(x, y - 1, w / 3, 2.4, STONE)
export const pot = (x, y, size = 1, fill = SLATE) =>
  at(
    x,
    y,
    path('M-32 -34H32V-10Q32 0 22 0H-22Q-32 0 -32 -10Z', fill) +
      oval(0, -34, 32, 5, '#e0a368') +
      line('M-32 -24H-42M32 -24H42', fill, 6),
    size,
  )
export const bottle = (x, y, size = 1, fill = SAGE) =>
  at(
    x,
    y,
    path('M-5 -44H5V-32Q13 -28 13 -18V0H-13V-18Q-13 -28 -5 -32Z', fill) +
      rect(-6, -48, 12, 6, BARK, 2) +
      rect(-13, -18, 26, 10, PAPER),
    size,
  )
export const milk = (x, y, size = 1) =>
  at(
    x,
    y,
    path('M-10 0V-24L-5 -32V-40H5V-32L10 -24V0Z', PAPER) +
      rect(-10, -18, 20, 9, SKY) +
      rect(-6, -43, 12, 5, SKY, 1),
    size,
  )
export const hourglass = (x, y, size = 1) =>
  at(
    x,
    y,
    path(
      'M-17 -54H17Q17 -36 3 -28Q17 -20 17 -4H-17Q-17 -20 -3 -28Q-17 -36 -17 -54Z',
      '#e8f1f4',
    ) +
      path(
        'M-11 -42H11Q8 -34 0 -29Q-8 -34 -11 -42ZM-15 -5Q-10 -15 0 -16Q10 -15 15 -5Z',
        GOLD,
      ) +
      rect(-21, -59, 42, 6, BARK, 2) +
      rect(-21, -5, 42, 6, BARK, 2),
    size,
  )
export const map = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    path('M-34 -20L-12 -26L12 -20L34 -26V20L12 26L-12 20L-34 26Z', '#ecd2a0') +
      line('M-24 10Q-12 -6 0 4T20 -8', RED, 3) +
      cross(24, -12, 0.55) +
      line('M-12 -26V20M12 -20V26', '#d3b27c', 2),
    size,
    turn,
  )
export const flag = (x, y, h = 50, fill = RED) =>
  line(`M${x} ${y}V${y - h}`, BARK, 4) +
  path(
    `M${x} ${y - h}Q${x + 14} ${y - h - 6} ${x + 26} ${y - h}T${x + 44} ${y - h}V${y - h + 24}Q${x + 34} ${y - h + 28} ${x + 24} ${y - h + 24}T${x} ${y - h + 24}Z`,
    fill,
  )
export const bomb = (x, y, r = 16) =>
  line(
    `M${x} ${y - r}Q${x + 4} ${y - r - 14} ${x + 14} ${y - r - 12}`,
    BARK,
    3,
  ) +
  circle(x, y, r, DARK) +
  circle(x - r * 0.35, y - r * 0.35, r * 0.25, SLATE) +
  star(x + 16, y - r - 12, 0.7, '#f0953f')
export const tombstone = (x, y, size = 1) =>
  at(
    x,
    y,
    path('M-22 0V-38Q-22 -58 0 -58Q22 -58 22 -38V0Z', '#a9afbd') +
      line('M0 -48V-24M-9 -40H9', SLATE, 4),
    size,
  )
export const cage = (x, y, w = 70, h = 70) =>
  rect(x - w / 2 - 3, y - h - 4, w + 6, 6, SLATE, 3) +
  rect(x - w / 2 - 3, y - 5, w + 6, 6, SLATE, 3) +
  line(
    Array.from(
      { length: 6 },
      (_, i) => `M${n(x - w / 2 + (i * w) / 5)} ${y - h}V${y - 3}`,
    ).join(''),
    SLATE,
    4,
  )
export const stairs = (x, y, count = 5, w = 26, h = 18, fill = STONE) =>
  each(
    Array.from({ length: count }, (_, i) => i),
    (i) =>
      rect(
        x + i * w,
        y - (i + 1) * h,
        w * (count - i),
        (i + 1) * h,
        i % 2 ? '#c3c8d4' : fill,
      ),
  )
export const bricks = (x, y, rows = 5, cols = 4, fill = '#c97a62') =>
  each(
    Array.from({ length: rows }, (_, r) => r),
    (r) =>
      each(
        Array.from({ length: cols }, (_, i) => i),
        (i) =>
          rect(
            x + i * 26 + (r % 2) * 10,
            y - (r + 1) * 15,
            24,
            13,
            r % 2 ? fill : RED,
            2,
          ),
      ),
  )
export const hill = (x, y, w, h, fill = SAGE, top = '') =>
  path(`M${x - w / 2} ${y}L${x} ${y - h}L${x + w / 2} ${y}Z`, fill) +
  (top
    ? path(
        `M${x} ${y - h}L${x + w * 0.14} ${y - h * 0.72}L${x + w * 0.04} ${y - h * 0.78}L${x - w * 0.05} ${y - h * 0.7}L${x - w * 0.14} ${y - h * 0.72}Z`,
        top,
      )
    : '')
export const cactus = (x, y, size = 1) =>
  at(x, y, line('M0 0V-60M0 -22H-18V-40M0 -30H18V-50', SAGE, 12), size)
export const leaf = (x, y, size = 1, turn = 0, fill = SAGE) =>
  at(
    x,
    y,
    path('M0 0Q-12 -14 0 -32Q12 -14 0 0Z', fill) +
      line('M0 4V-20', '#5f8a6c', 1.8),
    size,
    turn,
  )
export const rainbow = (x, y, r) =>
  each(
    [
      [0, RED],
      [1, GOLD],
      [2, SAGE],
      [3, SKY],
      [4, MAUVE],
    ],
    ([i, c]) =>
      line(
        `M${x - r + i * 8} ${y}A${r - i * 8} ${r - i * 8} 0 0 1 ${x + r - i * 8} ${y}`,
        c,
        8.5,
      ),
  )
export const balloon = (x, y, size = 1, fill = RED) =>
  at(
    x,
    y,
    line('M0 24Q-6 40 2 58', SLATE, 2) +
      oval(0, 0, 17, 21, fill) +
      tri(-4, 25, 4, 25, 0, 19, fill) +
      oval(-6, -8, 4, 6, '#ffffff66'),
    size,
  )
export const horn = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    path('M-14 -7L18 -20V20L-14 7Z', RED) +
      rect(-22, -8, 10, 16, PAPER, 3) +
      oval(18, 0, 5, 20, '#ae4d3e'),
    size,
    turn,
  )
export const mic = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    rect(-3.5, -2, 7, 26, DARK, 3) +
      circle(0, -8, 9, SLATE) +
      line('M-6 -10H6M-7 -5H7', STONE, 1.6),
    size,
    turn,
  )
export const lens = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    line('M0 16V38', BARK, 6) +
      circle(0, 0, 18, DARK) +
      circle(0, 0, 13, '#dcebf2'),
    size,
    turn,
  )
export const medal = (x, y, size = 1) =>
  at(
    x,
    y,
    path('M-10 -30H-2L4 -8H-4ZM10 -30H2L-4 -8H4Z', RED) +
      circle(0, 0, 11, '#d99a2b') +
      star(0, 0, 0.75, '#f7dc92'),
    size,
  )
export const gift = (x, y, size = 1, fill = RED) =>
  at(
    x,
    y,
    rect(-20, -30, 40, 30, fill, 3) +
      rect(-4, -30, 8, 30, '#f0bf5a') +
      rect(-23, -34, 46, 8, fill, 3) +
      rect(-4, -34, 8, 8, '#f0bf5a') +
      line(
        'M0 -35Q-16 -50 -18 -40Q-16 -33 0 -35Q16 -50 18 -40Q16 -33 0 -35',
        '#f0bf5a',
        3.6,
      ),
    size,
  )
export const sword = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    path('M-4 -10H4V-52L0 -60L-4 -52Z', '#a7b3c7') +
      rect(-12, -12, 24, 5, GOLD, 2) +
      rect(-2.5, -8, 5, 13, BARK, 2),
    size,
    turn,
  )
export const shieldUp = (x, y, size = 1, fill = TEAL) =>
  at(
    x,
    y,
    path('M-22 -26Q0 -20 22 -26V0Q20 20 0 30Q-20 20 -22 0Z', GOLD) +
      path('M-17 -20Q0 -15 17 -20V0Q15 15 0 24Q-15 15 -17 0Z', fill) +
      star(0, 0, 1, '#f0bf5a'),
    size,
  )
export const castle = (x, y, size = 1, fill = STONE) =>
  at(
    x,
    y,
    path(
      'M-44 0V-56H-36V-48H-28V-56H-20V-40H-12V-48H-4V-40H4V-48H12V-40H20V-56H28V-48H36V-56H44V0Z',
      fill,
    ) +
      path('M-9 0V-14Q0 -26 9 -14V0Z', BARK) +
      rect(-35, -34, 7, 12, SLATE, 3) +
      rect(28, -34, 7, 12, SLATE, 3),
    size,
  )
export const bill = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    rect(-18, -10, 36, 20, SAGE, 2) + circle(0, 0, 5.5, '#cfe0d2'),
    size,
    turn,
  )
export const bolt = (x, y, size = 1, fill = '#f0bf5a') =>
  at(x, y, path('M4 -28L-14 4H-2L-8 28L14 -6H3L12 -28Z', fill), size)
export const tornado = (x, y, size = 1, fill = SLATE) =>
  at(
    x,
    y,
    each(
      [
        [0, -84, 46],
        [6, -68, 38],
        [-2, -52, 30],
        [5, -37, 22],
        [0, -23, 14],
        [3, -10, 7],
      ],
      ([a, b, w], i) => oval(a, b, w, 8, i % 2 ? '#98a0b3' : fill),
    ),
    size,
  )
export const germ = (x, y, r = 14, fill = SAGE) =>
  line(
    Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4
      return `M${n(x + r * 0.8 * Math.cos(a))} ${n(y + r * 0.8 * Math.sin(a))}L${n(x + r * 1.4 * Math.cos(a))} ${n(y + r * 1.4 * Math.sin(a))}`
    }).join(''),
    fill,
    3.5,
  ) +
  circle(x, y, r, fill) +
  circle(x - r * 0.35, y - r * 0.1, r * 0.16, DARK) +
  circle(x + r * 0.35, y - r * 0.1, r * 0.16, DARK) +
  line(
    `M${n(x - r * 0.3)} ${n(y + r * 0.45)}Q${x} ${n(y + r * 0.2)} ${n(x + r * 0.3)} ${n(y + r * 0.45)}`,
    DARK,
    2,
  )
export const syringe = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    rect(-8, -18, 16, 32, '#dcebf2', 2) +
      rect(-8, -4, 16, 18, CORAL, 2) +
      line('M0 14V32', SLATE, 2.5) +
      line('M0 -18V-30M-8 -30H8M-12 -18H12', SLATE, 3.5),
    size,
    turn,
  )
export const thermometer = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    rect(-5, -40, 10, 44, PAPER, 5) +
      circle(0, 6, 9, PAPER) +
      circle(0, 6, 6, RED) +
      line('M0 4V-28', RED, 4),
    size,
    turn,
  )
export const rock = (x, y, size = 1, fill = SLATE) =>
  at(
    x,
    y,
    path('M-30 0Q-36 -20 -18 -32Q0 -44 18 -32Q36 -18 30 0Z', fill) +
      path('M-18 -32Q0 -44 14 -34Q2 -30 -4 -20Q-20 -18 -18 -32Z', '#a2a9b9'),
    size,
  )
export const robot = (x, y, size = 1) =>
  at(
    x,
    y,
    line('M0 -78V-90', SLATE, 3) +
      circle(0, -92, 4, RED) +
      rect(-24, -78, 48, 34, STONE, 7) +
      circle(-10, -62, 5, TEAL) +
      circle(10, -62, 5, TEAL) +
      line('M-8 -51H8', SLATE, 3) +
      rect(-19, -41, 38, 28, SLATE, 5) +
      circle(0, -28, 5, GOLD) +
      line('M-19 -34L-32 -20M19 -34L32 -20', STONE, 6) +
      rect(-14, -14, 9, 14, STONE, 2) +
      rect(5, -14, 9, 14, STONE, 2),
    size,
  )
export const ghost = (x, y, size = 1, fill = '#ffffffdd') =>
  at(
    x,
    y,
    path(
      'M-24 0V-36Q-24 -62 0 -62Q24 -62 24 -36V0L16 -8L8 0L0 -8L-8 0L-16 -8Z',
      fill,
    ) +
      circle(-8, -38, 3.6, DARK) +
      circle(8, -38, 3.6, DARK) +
      oval(0, -26, 4, 5, DARK),
    size,
  )
export const bandage = (x, y, turn = 0, size = 1) =>
  at(
    x,
    y,
    rect(-12, -5, 24, 10, '#ecd2b0', 5) + rect(-4, -5, 8, 10, '#dcb98e'),
    size,
    turn,
  )
/** Clothes and hats, drawn on a cat like `crown`. */
export const cap = (fill = RED) =>
  path('M18 28Q20 0 50 0Q80 0 82 28Z', fill) +
  path('M60 20H100Q102 30 92 30H60Z', '#ae4d3e')
export const DOCTOR = {
  shirt: PAPER,
  sleeve: '#e6e2d8',
  trousers: SKY,
  hat: rect(28, 6, 44, 18, PAPER, 5) + line('M50 9V21M44 15H56', RED, 4),
}
export const cape = (x, y, size = 1, fill = RED) =>
  at(x, y, path('M-14 -48L-44 0Q-20 12 10 -2L14 -48Z', fill), size)
