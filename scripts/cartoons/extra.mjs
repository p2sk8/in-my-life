import * as A from './art.mjs'

const { at, circle, each, leaf, line, oval, path, rect, tri } = A
const { BARK, CORAL, DARK, GOLD, NAVY, PAPER, RED, SAGE, SLATE, WOOD } = A

export const dotted = (d, color, w = 4) =>
  line(d, color, w).replace('fill', 'stroke-dasharray="2 9" fill')
export const ring = (x, y, r, color, w) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`
export const curve = (d, color, w = 5) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
export const note = (x, y, color = NAVY, size = 1) =>
  at(
    x,
    y,
    oval(-4, 8, 6, 4.5, color) + line('M1 7V-10Q8 -8 9 0', color, 3),
    size,
  )
export const palm = (x, y, size = 1) =>
  at(
    x,
    y,
    line('M0 0Q8 -40 0 -74', BARK, 8) +
      each([80, -80, 34, -34], (t) => leaf(0, -70, 1.4, t)),
    size,
  )
export const pine = (x, y, size = 1, fill = '#5f8a6c') =>
  at(
    x,
    y,
    rect(-4, -10, 8, 10, BARK) +
      path(
        'M-22 -10H22L10 -28H16L6 -44H10L0 -60L-10 -44H-6L-16 -28H-10Z',
        fill,
      ),
    size,
  )
export const sheep = (x, y, size = 1) =>
  at(
    x,
    y,
    line('M-11 0V14M11 0V14', DARK, 5) +
      circle(-12, -10, 13, PAPER) +
      circle(5, -17, 15, PAPER) +
      circle(17, -6, 12, PAPER) +
      circle(0, -3, 14, PAPER) +
      oval(-26, -14, 9, 10, DARK) +
      circle(-28, -15, 1.8, PAPER),
    size,
  )
export const pan = (x, y, size = 1) =>
  at(x, y, path('M-24 0H24L18 12H-18Z', DARK) + line('M24 4H52', DARK, 6), size)
export const horse = (x, y, size = 1, fill = '#7b5a48') =>
  at(
    x,
    y,
    line('M-28 -32L-32 0M-12 -30L-10 0M20 -30L20 0M34 -32L38 0', fill, 9) +
      oval(4, -42, 42, 20, fill) +
      path('M28 -46L46 -88Q56 -98 64 -88L84 -70Q82 -60 70 -64L54 -36Z', fill) +
      line('M32 -54L50 -92', '#4a2f22', 7) +
      circle(63, -80, 2.6, DARK) +
      line('M-38 -46Q-54 -38 -52 -16', '#4a2f22', 6),
    size,
  )
export const pig = (x, y, size = 1) =>
  at(
    x,
    y,
    line('M-26 -14V0M-10 -12V0M12 -12V0M26 -14V0', '#d98a80', 9) +
      oval(0, -30, 42, 24, '#f0b0a4') +
      circle(-38, -40, 20, '#f0b0a4') +
      tri(-52, -54, -40, -58, -52, -70, '#d98a80') +
      tri(-34, -58, -24, -54, -26, -70, '#d98a80') +
      oval(-46, -36, 9, 7, '#d98a80') +
      circle(-49, -36, 1.8, DARK) +
      circle(-43, -36, 1.8, DARK) +
      circle(-44, -48, 2.4, DARK) +
      circle(-32, -48, 2.4, DARK) +
      line('M42 -34q10 -8 6 -14t6 -4', '#d98a80', 4),
    size,
  )
export const hen = (x, y, size = 1, fill = PAPER) =>
  at(
    x,
    y,
    line('M-4 -8V4M8 -8V4', GOLD, 3.5) +
      path(
        'M-20 -8Q-32 -28 -14 -36L-12 -52Q-2 -62 8 -52L8 -38Q24 -30 34 -46Q42 -12 20 -6Z',
        fill,
      ) +
      path('M-8 -56Q-10 -66 -2 -62Q2 -70 6 -60Z', RED) +
      tri(-11, -50, -22, -46, -10, -44, GOLD) +
      circle(-3, -50, 2.2, DARK),
    size,
  )
export const plane = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    path(
      'M-60 -4Q-56 -14 -30 -14H44Q66 -12 70 2Q64 12 40 12H-30Q-54 10 -60 -4Z',
      PAPER,
    ) +
      path('M-4 2H26L-10 36H-24Z', RED) +
      path('M-56 -8L-70 -34H-56L-36 -12Z', RED) +
      each([-26, -10, 6, 22], (a) => circle(a, -3, 4, '#a9cbd8')) +
      path('M46 -8Q58 -6 62 0H46Z', '#a9cbd8'),
    size,
    turn,
  )
export const train = (x, y, size = 1, fill = RED) =>
  at(
    x,
    y,
    path('M-60 -6V-50H-18V-72H34V-6Z', fill) +
      rect(-50, -70, 12, 22, DARK) +
      rect(-8, -64, 32, 24, '#dcebf2', 2) +
      circle(-40, 0, 11, DARK) +
      circle(14, 0, 11, DARK) +
      circle(-14, 0, 9, DARK) +
      path('M-60 -6L-72 4H-52Z', GOLD),
    size,
  )
export const guitar = (x, y, size = 1, turn = 0) =>
  at(
    x,
    y,
    oval(0, 0, 24, 20, '#c98a4b') +
      oval(0, -28, 17, 15, '#c98a4b') +
      circle(0, -10, 7, DARK) +
      rect(-3.5, -96, 7, 82, BARK, 2) +
      rect(-6, -106, 12, 16, DARK, 2) +
      rect(-9, 4, 18, 4, BARK),
    size,
    turn,
  )
export const umbrellaUp = (x, y, size = 1, fill = RED) =>
  at(
    x,
    y,
    path(
      'M-50 0Q-46 -44 0 -46Q46 -44 50 0Q34 -10 17 0Q0 -10 -17 0Q-34 -10 -50 0Z',
      fill,
    ) + line('M0 -4V56', BARK, 4),
    size,
  )
export const straw =
  path('M20 24Q24 -2 50 -2Q76 -2 80 24Z', '#e6c680') +
  oval(50, 25, 48, 7, '#e6c680')
export const sofa = (x, y, size = 1, fill = CORAL) =>
  at(
    x,
    y,
    rect(-90, -86, 180, 60, fill, 14) +
      rect(-90, -46, 180, 38, '#d9786d', 10) +
      rect(-104, -60, 26, 56, '#cc7467', 9) +
      rect(78, -60, 26, 56, '#cc7467', 9) +
      line('M-86 -4V4M86 -4V4', WOOD, 7),
    size,
  )
export const bush = (x, y, size = 1, fill = SAGE) =>
  at(
    x,
    y,
    circle(-18, -12, 14, fill) +
      circle(0, -20, 18, fill) +
      circle(18, -12, 14, fill) +
      rect(-30, -12, 60, 12, fill, 6),
    size,
  )
export const building = (x, y, w, h, fill = SLATE, lit = '#dcebf2') =>
  rect(x - w / 2, y - h, w, h, fill, 2) +
  each(
    Array.from({ length: Math.floor((h - 20) / 22) }, (_, r) => r),
    (r) =>
      each(
        Array.from({ length: Math.floor((w - 8) / 18) }, (_, c) => c),
        (c) =>
          rect(x - w / 2 + 8 + c * 18, y - h + 10 + r * 22, 10, 13, lit, 1),
      ),
  )
export const flask = (x, y, s, c) =>
  at(
    x,
    y,
    path(
      'M-8 -52H8V-30L26 -4Q28 0 22 0H-22Q-28 0 -26 -4L-8 -30Z',
      '#ffffff99',
    ) +
      path('M-15 -20H15L26 -4Q28 0 22 0H-22Q-28 0 -26 -4Z', c) +
      rect(-11, -56, 22, 6, PAPER, 2),
    s,
  )
