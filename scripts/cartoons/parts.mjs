/** Moods, clothes and props that many cartoons share, on top of `art.mjs`. */
import * as A from './art.mjs'
import { curve, ring } from './extra.mjs'

const { at, circle, each, line, n, oval, path, rect, tri } = A
const { BARK, CORAL, DARK, GOLD, MAUVE, NAVY, PAPER, RED } = A
const { SAGE, SKY, SLATE, STONE, TEAL, WOOD } = A
const range = (count) => Array.from({ length: count }, (_, i) => i)

export const GRIN = { eyes: 'happy', mouth: 'grin' }
export const HAPPY = { eyes: 'happy' }
export const SAD = { brows: 'sad', mouth: 'sad' }
export const CROSS = { brows: 'angry', mouth: 'flat' }
export const RAGE = { brows: 'angry', mouth: 'open' }
export const SHOCK = { mouth: 'open' }
export const SCARED = { brows: 'sad', mouth: 'open' }
export const FLAT = { mouth: 'flat' }
export const SLY = { eyes: 'sly', mouth: 'smirk' }
export const CRY = { eyes: 'cry', mouth: 'sad', tears: true }
export const ASLEEP = { eyes: 'closed', mouth: 'flat' }

export const wear = (hat, shirt, sleeve = shirt) =>
  shirt ? { hat, shirt, sleeve } : { hat }
export const BOFFIN = { hat: A.glasses(GOLD) }
export const ROYAL = { hat: A.crown }
export const JUDGE = {
  shirt: DARK,
  sleeve: '#2c3042',
  trousers: DARK,
  front: path('M43 83H57L54 98H46Z', PAPER),
  hat:
    path('M14 34Q12 -4 50 -4Q88 -4 86 34Q78 22 50 20Q22 22 14 34Z', PAPER) +
    each([8, 92], (x) =>
      each(
        [36, 48, 60],
        (y) => circle(x, y, 7, PAPER) + circle(x, y, 3, STONE),
      ),
    ),
}
export const SOLDIER = {
  shirt: '#75835f',
  sleeve: '#65724f',
  trousers: '#5b6748',
  hat: A.helmet('#65724f'),
}
export const GRADUATE = {
  shirt: DARK,
  sleeve: '#2c3042',
  hat:
    path('M50 -6L98 10L50 26L2 10Z', DARK) +
    line('M88 12V30', GOLD, 3) +
    circle(88, 32, 4, GOLD),
}
export const WORKER = { hat: A.helmet(), shirt: '#e0914a', sleeve: '#c97c38' }

export const R = (x, y) => ({ right: [x, y] })
export const L = (x, y) => ({ left: [x, y] })
/** A cat on the floor; numbers after the looks are its size and its floor. */
export const puss = (x, ...looks) => {
  const [size = 0.88, y = 172] = looks.filter((l) => typeof l === 'number')
  const worn = looks.filter((l) => typeof l === 'object')
  return A.cat(x, y, size, Object.assign({ look: x < 160 ? 3 : -3 }, ...worn))
}
/** Only a head, with its middle at x, y. */
export const face = (x, y, size, ...looks) => {
  const look = Object.assign({ fur: 'navy' }, ...looks)
  return at(
    x - 50 * size,
    y - 55 * size,
    A.head(A.FURS[look.fur], look) + (look.hat ?? ''),
    size,
  )
}
export const crowd = (xs, y, size = 0.36, ...looks) =>
  each(xs, (x, i) =>
    face(
      x,
      y,
      size,
      { fur: ['ginger', 'white', 'grey', 'brown', 'navy'][i % 5] },
      ...looks,
    ),
  )

const WALLS = {
  blue: ['#dfe7ef', '#bccadb'],
  sky: ['#dde8ee', '#b9cfae'],
  green: ['#e4ebe0', '#c3d0bd'],
  sand: ['#eee6da', '#cdb798'],
  rose: ['#f0e4e0', '#d8bdb5'],
  lilac: ['#e9e4ef', '#cdc3d8'],
  gold: ['#f4ead2', '#e0cd9e'],
  mint: ['#dfebe9', '#b7cfcb'],
  grey: ['#dfe3ea', '#bcc4d2'],
  storm: ['#c3cedd', '#9fb0c6'],
  night: ['#8f9cc4', '#6c7aa8'],
  snow: ['#cfdcea', '#f1f5f9'],
}
/** Pictures side by side, each with its own background. */
export const bands = (tones, ...parts) => {
  const w = 320 / tones.length
  return (
    each(tones, (tone, i) => {
      const from = i === 0 ? -1000 : i * w
      const to = i === tones.length - 1 ? 1320 : (i + 1) * w
      const [wall, floor] = WALLS[tone]
      return (
        rect(n(from), -1000, n(to - from), 1150, wall) +
        rect(n(from), 150, n(to - from), 1200, floor)
      )
    }) +
    each(range(tones.length - 1), (i) =>
      rect(n((i + 1) * w - 2), -1000, 4, 2360, PAPER),
    ) +
    parts.join('')
  )
}

export const say = (x, y, w, h, tx, ty, ...inside) =>
  A.bubble(x, y, w, h, tx, ty) + at(x, y, inside.join(''))
export const think = (x, y, w, h, tx, ty, ...inside) =>
  A.thought(x, y, w, h, tx, ty) + at(x, y, inside.join(''))
export const plus = (x, y, size = 1, color = SAGE) =>
  at(x, y, line('M-8 0H8M0 -8V8', color, 5), size)
export const minus = (x, y, size = 1, color = RED) =>
  at(x, y, line('M-8 0H8', color, 5), size)
export const equals = (x, y, size = 1, color = SLATE) =>
  at(x, y, line('M-8 -4H8M-8 5H8', color, 4.5), size)
export const wow = (x, y, size = 1, color = RED) =>
  at(x, y, line('M0 -13V2', color, 5.5) + circle(0, 11, 3.4, color), size)
export const no = (x, y, r = 24) =>
  ring(x, y, r, RED, 6) +
  line(
    `M${n(x - r * 0.7)} ${n(y - r * 0.7)}L${n(x + r * 0.7)} ${n(y + r * 0.7)}`,
    RED,
    6,
  )
export const swear = (x, y, size = 1) =>
  at(
    x,
    y,
    A.bolt(-30, 0, 0.55, GOLD) +
      curve('M-12 4Q-16 -8 -6 -8Q4 -6 -2 2Q-8 4 -7 -2', RED, 3.5) +
      A.star(14, 0, 0.95, NAVY) +
      A.cross(34, 0, 0.8, RED),
    size,
  )
export const sparkle = (x, y, size = 1, fill = GOLD) =>
  at(
    x,
    y,
    path('M0 -12Q2 -2 12 0Q2 2 0 12Q-2 2 -12 0Q-2 -2 0 -12Z', fill),
    size,
  )
export const beam = (x, y, w, fill = '#fff6cf99') =>
  path(`M${x - 8} -20H${x + 8}L${x + w / 2} ${y}H${x - w / 2}Z`, fill) +
  oval(x, y, w / 2, 7, fill)
export const curtains = (fill = RED) =>
  path('M-1000 -20H78Q70 70 26 156H-1000Z', fill) +
  path('M1320 -20H242Q250 70 294 156H1320Z', fill) +
  line('M46 -10Q42 70 10 140M274 -10Q278 70 310 140', '#ae4d3e', 4)

/** Papers. These have x, y in their middle. */
export const doc = (x, y, size = 1, turn = 0, seal = RED) =>
  at(
    x,
    y,
    rect(-28, -37, 56, 74, PAPER, 3) +
      A.text(-20, -28, [26, 40, 40, 34], 9, '#c9cdd8', 4) +
      curve('M-20 20q4 -10 7 0t7 0t8 -2', NAVY, 2.5) +
      circle(15, 20, 8, seal) +
      circle(15, 20, 4, '#ffffff66'),
    size,
    turn,
  )
/** Rows with a mark each: 't' for a tick, 'x' for a cross, '' for none. */
export const list = (x, y, rows, size = 1) => {
  const h = rows.length * 17 + 12
  return at(
    x,
    y,
    rect(-34, -h / 2, 68, h, PAPER, 4) +
      each(rows, (mark, i) => {
        const row = -h / 2 + 15 + i * 17
        return (
          rect(-27, row - 2.5, 34, 5, '#c9cdd8', 2.5) +
          (mark === 't' ? A.tick(20, row, 0.7) : '') +
          (mark === 'x' ? A.cross(20, row, 0.7) : '') +
          (mark === '' ? ring(20, row, 5, STONE, 2) : '')
        )
      }),
    size,
  )
}
export const calendar = (x, y, size = 1, marked = [], crossed = []) =>
  at(
    x,
    y,
    rect(-32, -28, 64, 60, PAPER, 5) +
      path('M-32 -14V-23Q-32 -28 -27 -28H27Q32 -28 32 -23V-14Z', RED) +
      line('M-16 -33V-23M16 -33V-23', DARK, 4) +
      each(range(12), (i) => {
        const [a, b] = [-21 + (i % 4) * 14, -4 + Math.floor(i / 4) * 13]
        return (
          rect(a - 5, b - 5, 10, 10, marked.includes(i) ? GOLD : '#e3e6ed', 2) +
          (crossed.includes(i) ? A.cross(a, b, 0.5) : '')
        )
      }),
    size,
  )
export const idCard = (x, y, size = 1, turn = 0, fur = 'navy') =>
  at(
    x,
    y,
    rect(-38, -25, 76, 50, PAPER, 5) +
      rect(-38, -25, 76, 9, TEAL, 3) +
      rect(-32, -11, 28, 30, '#cfdbe7', 2) +
      face(-18, 5, 0.25, { fur }) +
      A.text(2, -8, [28, 22, 28], 10),
    size,
    turn,
  )
export const news = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    rect(-34, -42, 68, 84, PAPER, 2) +
      rect(-28, -36, 56, 9, DARK, 1) +
      rect(-28, -22, 27, 24, SKY, 1) +
      A.text(4, -21, [24, 24, 20], 9, '#c9cdd8', 4) +
      A.text(-28, 9, [56, 56, 44], 9, '#c9cdd8', 4),
    size,
    turn,
  )
/** A board with a line through points between 0 and 1. */
export const graph = (x, y, w, h, points, color = RED) => {
  const step = (w - 24) / (points.length - 1)
  const d = points
    .map((p, i) => {
      const to = `${n(x - w / 2 + 14 + i * step)} ${n(y + h / 2 - 14 - p * (h - 28))}`
      return (i ? 'L' : 'M') + to
    })
    .join('')
  return (
    rect(x - w / 2, y - h / 2, w, h, PAPER, 6) +
    line(
      `M${x - w / 2 + 9} ${y - h / 2 + 9}V${y + h / 2 - 9}H${x + w / 2 - 9}`,
      STONE,
      3,
    ) +
    line(d, color, 4.5)
  )
}
export const bars = (x, y, heights, fill = TEAL, w = 16, gap = 7) =>
  each(heights, (h, i) =>
    rect(
      x + i * (w + gap),
      y - h,
      w,
      h,
      Array.isArray(fill) ? fill[i] : fill,
      2,
    ),
  )
export const pie = (x, y, r, share, fill = RED, rest = STONE) => {
  const a = share * 2 * Math.PI
  return (
    circle(x, y, r, rest) +
    path(
      `M${x} ${y}V${y - r}A${r} ${r} 0 ${share > 0.5 ? 1 : 0} 1 ${n(x + r * Math.sin(a))} ${n(y - r * Math.cos(a))}Z`,
      fill,
    )
  )
}
export const board = (x, y, w, h, fill = PAPER) =>
  rect(x - w / 2 - 5, y - h / 2 - 5, w + 10, h + 10, WOOD, 5) +
  rect(x - w / 2, y - h / 2, w, h, fill, 2)

/** Small things, with x, y in their middle. */
export const apple = (x, y, size = 1, fill = RED) =>
  at(
    x,
    y,
    path(
      'M0 -8Q-14 -16 -16 0Q-15 16 -4 15Q0 13 4 15Q15 16 16 0Q14 -16 0 -8Z',
      fill,
    ) +
      line('M0 -8Q0 -14 3 -18', BARK, 3) +
      path('M3 -13Q10 -22 16 -16Q12 -9 3 -13Z', SAGE),
    size,
  )
export const gear = (x, y, r = 18, fill = SLATE, hole = PAPER) =>
  each(range(8), (i) =>
    at(x, y, rect(-r * 0.2, -r * 1.28, r * 0.4, r * 0.5, fill, 1.5), 1, i * 45),
  ) +
  circle(x, y, r, fill) +
  circle(x, y, n(r * 0.38), hole)
export const bulb = (x, y, size = 1, lit = true) =>
  at(
    x,
    y,
    path(
      'M-8 12Q-8 6 -13 1A17 17 0 1 1 13 1Q8 6 8 12Z',
      lit ? '#f5cf6b' : STONE,
    ) +
      rect(-8, 13, 16, 9, SLATE, 3) +
      line('M-5 -8L0 -1L5 -8', lit ? '#c98a2b' : SLATE, 2.4) +
      (lit ? A.rays(0, -9, 24, GOLD, 9, 3, 7) : ''),
    size,
  )
export const globe = (x, y, r = 34) =>
  circle(x, y, r, '#7fb0cc') +
  at(
    x,
    y,
    path(
      'M-24 -14Q-14 -30 2 -26Q6 -14 -6 -10Q-8 2 -18 0Q-26 -4 -24 -14Z',
      SAGE,
    ) +
      path('M4 0Q18 -10 27 0Q26 14 14 24Q4 18 4 0Z', SAGE) +
      path('M-18 12Q-8 8 -6 18Q-6 26 -12 26Q-20 22 -18 12Z', SAGE),
    r / 34,
  )
export const target = (x, y, r = 34) =>
  circle(x, y, r, RED) +
  circle(x, y, n(r * 0.76), PAPER) +
  circle(x, y, n(r * 0.5), RED) +
  circle(x, y, n(r * 0.22), '#f0bf5a')
export const dice = (x, y, size = 1, turn = 0, dots = 5) =>
  at(
    x,
    y,
    rect(-15, -15, 30, 30, PAPER, 6) +
      each(
        {
          1: [[0, 0]],
          2: [
            [-7, -7],
            [7, 7],
          ],
          3: [
            [-7, -7],
            [0, 0],
            [7, 7],
          ],
          5: [
            [-7, -7],
            [0, 0],
            [7, 7],
            [7, -7],
            [-7, 7],
          ],
          6: [
            [-7, -8],
            [-7, 0],
            [-7, 8],
            [7, -8],
            [7, 0],
            [7, 8],
          ],
        }[dots],
        ([a, b]) => circle(a, b, 3, RED),
      ),
    size,
    turn,
  )
export const puzzle = (x, y, size = 1, fill = TEAL, turn = 0) =>
  at(
    x,
    y,
    path(
      'M-18 -18H-6Q-10 -30 0 -30Q10 -30 6 -18H18V-6Q30 -10 30 0Q30 10 18 6V18H-18V6Q-7 9 -7 0Q-7 -9 -18 -6Z',
      fill,
    ),
    size,
    turn,
  )
export const tag = (x, y, size = 1, fill = GOLD, inside = A.coin(4, 0, 9)) =>
  at(
    x,
    y,
    path('M-30 0L-16 -17H28Q32 -17 32 -13V13Q32 17 28 17H-16Z', fill) +
      circle(-17, 0, 4, PAPER) +
      curve('M-17 0Q-34 -8 -36 -24', BARK, 2.5) +
      inside,
    size,
  )
export const pencil = (x, y, size = 1, turn = 35) =>
  at(
    x,
    y,
    rect(-5, -46, 10, 36, GOLD) +
      rect(-5, -52, 10, 8, CORAL, 2) +
      tri(-5, -10, 5, -10, 0, 2, '#ecd2a0') +
      tri(-2, -3, 2, -3, 0, 2, DARK),
    size,
    turn,
  )
/** A dial; its needle goes from 0 on the left to 1 on the right. */
export const gauge = (x, y, r, value) => {
  const a = Math.PI * (1 - value)
  return (
    path(`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Z`, PAPER) +
    each([SAGE, GOLD, RED], (fill, i) => {
      const [from, to] = [Math.PI * (1 - i / 3), Math.PI * (1 - (i + 1) / 3)]
      const s = r * 0.82
      return `<path d="M${n(x + s * Math.cos(from))} ${n(y - s * Math.sin(from))}A${n(s)} ${n(s)} 0 0 1 ${n(x + s * Math.cos(to))} ${n(y - s * Math.sin(to))}" fill="none" stroke="${fill}" stroke-width="${n(r * 0.2)}" stroke-linecap="butt"/>`
    }) +
    line(
      `M${x} ${y}L${n(x + r * 0.62 * Math.cos(a))} ${n(y - r * 0.62 * Math.sin(a))}`,
      DARK,
      4,
    ) +
    circle(x, y, 5, DARK)
  )
}
export const chain = (x1, x2, y, color = SLATE) =>
  each(range(Math.floor((x2 - x1) / 13) + 1), (i) =>
    i % 2
      ? line(`M${x1 + i * 13 - 5} ${y}H${x1 + i * 13 + 5}`, color, 4)
      : `<ellipse cx="${x1 + i * 13}" cy="${y}" rx="8" ry="5" fill="none" stroke="${color}" stroke-width="3.5"/>`,
  )

/** Bigger things, standing on y. */
export const gavel = (x, y, size = 1) =>
  at(
    x,
    y,
    rect(-24, -9, 48, 9, BARK, 3) +
      at(
        2,
        -30,
        rect(-20, -11, 40, 22, WOOD, 4) +
          rect(-13, -11, 5, 22, GOLD) +
          rect(8, -11, 5, 22, GOLD) +
          rect(-3.5, 10, 7, 40, BARK, 3),
        1,
        -62,
      ),
    size,
  )
/** Scales; `lean` goes down on the right. What is on them stands on 0, 0. */
export const scales = (x, y, size = 1, lean = 0, left = '', right = '') => {
  const side = (sx, drop, load) =>
    line(`M${sx} ${-84 + drop}l-16 34M${sx} ${-84 + drop}l16 34`, SLATE, 2) +
    at(sx, -50 + drop, load) +
    path(
      `M${sx - 20} ${-50 + drop}H${sx + 20}Q${sx + 14} ${-38 + drop} ${sx} ${-38 + drop}Q${sx - 14} ${-38 + drop} ${sx - 20} ${-50 + drop}Z`,
      GOLD,
    )
  return at(
    x,
    y,
    rect(-3, -90, 6, 88, BARK, 2) +
      rect(-22, -7, 44, 7, BARK, 3) +
      line(`M-44 ${-84 - lean}L44 ${-84 + lean}`, GOLD, 5) +
      circle(0, -88, 5, GOLD) +
      side(-44, -lean, left) +
      side(44, lean, right),
    size,
  )
}
export const podium = (x, y, size = 1, fill = WOOD) =>
  at(
    x,
    y,
    path('M-24 -50H24L18 0H-18Z', fill) +
      rect(-29, -56, 58, 9, BARK, 3) +
      A.star(0, -26, 0.9, '#f0bf5a') +
      line('M-10 -56Q-12 -66 -4 -70', DARK, 3) +
      circle(-3, -71, 4, DARK),
    size,
  )
export const shop = (x, y, size = 1, fill = RED, wall = PAPER) =>
  at(
    x,
    y,
    rect(-42, -62, 84, 62, wall, 2) +
      rect(-34, -36, 36, 24, '#a9cbd8', 2) +
      rect(12, -38, 20, 38, BARK, 2) +
      each(range(6), (i) =>
        path(
          `M${-48 + i * 16} -72H${-32 + i * 16}V-52Q${-40 + i * 16} -42 ${-48 + i * 16} -52Z`,
          i % 2 ? PAPER : fill,
        ),
      ) +
      rect(-48, -78, 96, 8, BARK, 2),
    size,
  )
export const factory = (x, y, size = 1, fill = SLATE) =>
  at(
    x,
    y,
    each([30, 14], (a, i) => rect(a, -88 + i * 10, 11, 60, BARK, 1)) +
      A.cloud(48, -98, '#ffffffbb', 0.4) +
      path('M-46 0V-52L-22 -40V-52L2 -40V-52L48 -38V0Z', fill) +
      each([-36, -14, 8, 30], (a) => rect(a, -26, 12, 12, '#f5dc8f', 1)),
    size,
  )
export const truck = (x, y, size = 1, fill = TEAL, cab = RED) =>
  at(
    x,
    y,
    rect(-50, -50, 64, 42, fill, 3) +
      path('M17 -8V-38H36L48 -22V-8Z', cab) +
      path('M23 -33H34L42 -22H23Z', '#dcebf2') +
      each(
        [-34, 0, 33],
        (a) => circle(a, -7, 8, DARK) + circle(a, -7, 3, STONE),
      ),
    size,
  )
export const ship = (x, y, size = 1, fill = RED) =>
  at(
    x,
    y,
    each(
      [
        [-30, -34, TEAL],
        [-10, -34, GOLD],
        [10, -34, MAUVE],
        [-30, -49, CORAL],
        [-10, -49, SAGE],
      ],
      ([a, b, c]) => rect(a, b, 18, 13, c, 1),
    ) +
      rect(34, -58, 18, 38, PAPER, 2) +
      rect(37, -53, 12, 7, SKY) +
      path('M-60 -20H62L50 4H-46Z', fill),
    size,
  )
export const tank = (x, y, size = 1) =>
  at(
    x,
    y,
    line('M10 -40H56', '#65724f', 7) +
      path('M-20 -30L-12 -50H14L22 -30Z', '#65724f') +
      rect(-38, -32, 76, 18, '#75835f', 5) +
      rect(-44, -17, 88, 17, DARK, 8.5) +
      each([-30, -10, 10, 30], (a) => circle(a, -8.5, 5, SLATE)),
    size,
  )
export const capitol = (x, y, size = 1) =>
  at(
    x,
    y,
    rect(-60, -36, 120, 36, PAPER, 1) +
      each(range(9), (i) => rect(-54 + i * 12.8, -30, 5, 26, '#d8c9a8')) +
      rect(-26, -50, 52, 15, '#efe6d2') +
      path('M-22 -50Q-22 -82 0 -84Q22 -82 22 -50Z', '#d8c9a8') +
      rect(-3, -94, 6, 12, '#efe6d2') +
      A.flag(0, -92, 18, RED) +
      rect(-66, -5, 132, 6, '#efe6d2', 1),
    size,
  )
/** Rows of a parliament, seen from the front. */
export const seats = (x, y, size = 1, fills = [RED, TEAL]) =>
  at(
    x,
    y,
    each([28, 44, 60], (r, k) =>
      each(range(7 + k * 3), (i) => {
        const count = 7 + k * 3
        const a = Math.PI * (1 - i / (count - 1))
        const fill = fills[Math.floor((i / count) * fills.length)]
        return circle(r * Math.cos(a), -r * Math.sin(a), 5, fill)
      }),
    ),
    size,
  )
export const ballotBox = (x, y, size = 1, fill = TEAL) =>
  at(
    x,
    y,
    rect(-13, -72, 26, 32, PAPER, 2) +
      A.tick(0, -60, 0.7) +
      rect(-30, -44, 60, 44, fill, 4) +
      rect(-34, -49, 68, 8, NAVY, 3) +
      A.star(0, -20, 1, '#f0bf5a'),
    size,
  )
export const laptop = (x, y, size = 1, ...inside) =>
  at(
    x,
    y,
    rect(-36, -54, 72, 48, DARK, 4) +
      rect(-31, -49, 62, 38, '#dcebf2', 1) +
      at(0, -30, inside.join('')) +
      path('M-46 0L-38 -7H38L46 0Z', SLATE),
    size,
  )
export const tv = (x, y, w, h, ...inside) =>
  rect(x - w / 2 - 6, y - h / 2 - 6, w + 12, h + 12, DARK, 7) +
  rect(x - w / 2, y - h / 2, w, h, '#cfe3ec', 2) +
  at(x, y, inside.join(''))
export const barrel = (x, y, size = 1, fill = TEAL) =>
  at(
    x,
    y,
    rect(-17, -46, 34, 46, fill, 5) +
      line('M-18 -34H18M-18 -13H18', '#00000033', 4) +
      oval(0, -44, 17, 4, '#00000022'),
    size,
  )
export const chair = (x, y, size = 1, fill = BARK) =>
  at(
    x,
    y,
    rect(-17, -62, 6, 62, fill, 2) +
      rect(-17, -28, 36, 7, fill, 2) +
      rect(12, -24, 6, 24, fill, 2) +
      rect(-17, -58, 9, 24, '#a87a4c', 3),
    size,
  )
export const throne = (x, y, size = 1) =>
  at(
    x,
    y,
    path('M-32 0V-84L-20 -96L0 -84L20 -96L32 -84V0Z', GOLD) +
      rect(-22, -76, 44, 60, RED, 5) +
      rect(-38, -40, 12, 40, '#b98a38', 3) +
      rect(26, -40, 12, 40, '#b98a38', 3),
    size,
  )
export const sprout = (x, y, size = 1) =>
  at(
    x,
    y,
    line('M0 0V-26', '#5f8a6c', 4) +
      A.leaf(0, -16, 0.8, 60) +
      A.leaf(0, -22, 0.8, -55),
    size,
  )
export const planter = (x, y, size = 1, fill = CORAL) =>
  at(
    x,
    y,
    path('M-16 -22H16L12 0H-12Z', fill) + rect(-19, -26, 38, 7, fill, 3),
    size,
  )
/** A signpost with boards to the left and to the right. */
export const signpost = (x, y, size = 1, left = WOOD, right = GOLD) =>
  at(
    x,
    y,
    rect(-3.5, -98, 7, 98, BARK, 2) +
      path('M6 -90H-36L-48 -79L-36 -68H6Z', left) +
      path('M-6 -62H36L48 -51L36 -40H-6Z', right),
    size,
  )
export const road = (y = 150, h = 60) =>
  A.wide(y, h, '#8a92a6') +
  line(
    range(24)
      .map((i) => `M${-80 + i * 22} ${y + 16}h11`)
      .join(''),
    PAPER,
    3.5,
  )
export const magnet = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    `<path d="M-14 22V0A14 14 0 0 1 14 0V22" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="butt"/>` +
      rect(-20, 16, 12, 9, PAPER) +
      rect(8, 16, 12, 9, PAPER),
    size,
    turn,
  )
export const fence = (x, y, count, h = 34, fill = WOOD) =>
  rect(x, y - h * 0.72, count * 16, 5, fill) +
  rect(x, y - h * 0.34, count * 16, 5, fill) +
  each(range(count), (i) =>
    path(`M${x + 3 + i * 16} ${y}V${y - h + 5}l5 -6l5 6V${y}Z`, fill),
  )
export const basket = (x, y, size = 1, inside = '') =>
  at(
    x,
    y,
    curve('M-24 -26Q0 -64 24 -26', BARK, 4) +
      inside +
      path('M-28 -28H28L21 0H-21Z', WOOD) +
      line('M-25 -18H25M-23 -9H23', BARK, 2.5),
    size,
  )
export const gate = (x, y, size = 1, open = false) =>
  at(
    x,
    y,
    rect(-46, -60, 9, 60, BARK, 2) +
      rect(37, -60, 9, 60, BARK, 2) +
      (open
        ? path('M-37 -52L-22 -44V6L-37 0ZM37 -52L22 -44V6L37 0Z', WOOD)
        : rect(-36, -50, 35, 48, WOOD) +
          rect(1, -50, 35, 48, WOOD) +
          line('M-32 -46L-5 -6M32 -46L5 -6', BARK, 4)),
    size,
  )
export const bin = (x, y, size = 1) =>
  at(
    x,
    y,
    path('M-19 -40H19L15 0H-15Z', SLATE) +
      rect(-23, -46, 46, 7, DARK, 3) +
      line('M-7 -32L-6 -8M7 -32L6 -8', STONE, 3),
    size,
  )
export const bike = (x, y, size = 1, fill = RED) =>
  at(
    x,
    y,
    ring(-26, -16, 16, DARK, 4) +
      ring(26, -16, 16, DARK, 4) +
      line(
        'M-26 -16L-10 -40H16L26 -16M-10 -40L0 -16H-26M0 -16L16 -40M16 -40L13 -50H22M-14 -46H-4',
        fill,
        4,
      ),
    size,
  )
/** A desk that hides the legs of the cat drawn before it; y is its top. */
export const bench = (x, y, w, fill = BARK, top = WOOD) =>
  rect(x - w / 2 + 6, y, w - 12, 220 - y, fill) +
  rect(x - w / 2, y - 6, w, 10, top, 3)
/** A moon for any background; `moon` only fits the night. */
export const crescent = (x, y, r = 15, fill = '#f0bf5a') =>
  at(
    x,
    y,
    path('M3 -15A15 15 0 1 0 15 5A12.500 12.500 0 0 1 3 -15Z', fill),
    r / 15,
  )
