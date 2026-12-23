import {
  NAVY,
  RED,
  TEAL,
  GOLD,
  MAUVE,
  WOOD,
  BARK,
  STONE,
  SLATE,
  DARK,
  n,
  path,
  line,
  circle,
  oval,
  rect,
  move,
  each,
  wide,
  head,
  cat,
  WHITE,
  GINGER,
  BROWN,
  GREY,
  coin,
  stack,
  cloud,
  heart,
  tri,
  at,
  drops,
  arrow,
  bubble,
  house,
  tree,
  sack,
  flower,
  fire,
  rays,
  rain,
  crown,
  helmet,
  stage,
  stars,
  mug,
  flag,
  castle,
  bolt,
} from './art.mjs'
import { ring } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }
const desk = (x, y, w) =>
  rect(x + 8, y, w - 16, 180 - y, WOOD) + rect(x, y - 9, w, 11, BARK, 2)
const face = (x, y, s, fur, look) =>
  at(x - 50 * s, y - 55 * s, head(fur, look), s)
const count = (n) => Array.from({ length: n }, (_, i) => i)
const NIGHT = [
  [20, 24],
  [60, 50],
  [104, 18],
  [180, 30],
  [240, 16],
  [296, 44],
  [140, 60],
]
const crescent = (x, y, r) =>
  path(
    `M${x + r * 0.4} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y + r * 0.3}A${r * 0.8} ${r * 0.8} 0 0 1 ${x + r * 0.4} ${y - r}Z`,
    GOLD,
  )
const wheat = (x, y, s = 1, t = 0) =>
  at(
    x,
    y,
    line('M0 0V-50', '#b98a3a', 3) +
      each(
        [0, 1, 2, 3],
        (i) =>
          oval(-5, -30 - i * 7, 4, 6, GOLD) + oval(5, -30 - i * 7, 4, 6, GOLD),
      ) +
      oval(0, -58, 4, 7, GOLD),
    s,
    t,
  )
const tent = (x, y, s, c = RED) =>
  at(x, y, tri(-40, 0, 40, 0, 0, -56, c) + tri(-12, 0, 12, 0, 0, -36, DARK), s)

export const WORDS_ZBB = {
  dread: stage(
    'night',
    0,
    cat(80, 174, 0.86, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [70, 138],
      right: [92, 138],
    }),
    rect(190, 30, 80, 132, BARK, 3),
    rect(198, 38, 64, 124, DARK, 2),
    circle(218, 84, 7, GOLD),
    circle(242, 84, 7, GOLD),
    circle(218, 84, 3, RED),
    circle(242, 84, 3, RED),
    path('M206 162L230 150L254 162Z', '#2b2f45'),
    drops([
      [52, 90],
      [110, 86],
    ]),
  ),
  rim: stage(
    'mint',
    0,
    mug(150, 150, 2.6, TEAL),
    `<ellipse cx="150" cy="99" rx="33" ry="6" fill="none" stroke="${RED}" stroke-width="6"/>`,
    arrow(260, 50, 194, 92, RED, 7),
    cat(270, 176, 0.68, HAPPY),
  ),
  seer: stage(
    'night',
    0,
    cat(160, 150, 0.92, {
      ...GREY,
      eyes: 'closed',
      mouth: 'smile',
      shadow: false,
      left: [120, 118],
      right: [200, 118],
    }),
    desk(80, 146, 160, '#75658e'),
    circle(160, 128, 25, '#a9cbd8'),
    circle(152, 120, 7, '#ffffffaa'),
    house(164, 142, 0.34),
    path('M142 146H178L184 154H136Z', GOLD),
    stars(NIGHT),
  ),
  tribute: stage(
    'gold',
    0,
    cat(250, 142, 0.86, {
      ...HAPPY,
      eyes: 'open',
      hat: crown,
      look: -2,
      shadow: false,
    }),
    rect(206, 142, 90, 32, RED),
    cat(96, 176, 0.8, {
      ...GREY,
      eyes: 'closed',
      hat: crown,
      look: 2,
      right: [138, 128],
    }),
    sack(160, 160, 0.9),
    coin(150, 112, 8),
    stack(190, 172, 3),
    arrow(120, 50, 190, 50, RED, 7),
  ),
  appall: stage(
    'rose',
    0,
    cat(160, 176, 1.12, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      left: [124, 120],
      right: [196, 120],
    }),
    rays(160, 80, 72, RED, 14, 5, 12),
  ),
  encamp: stage(
    'night',
    0,
    wide(136, 44, '#5b7a63'),
    tent(70, 150, 1.1),
    tent(160, 142, 0.9, TEAL),
    tent(250, 150, 1.1, GOLD),
    fire(160, 170, 0.8),
    crescent(270, 34, 14),
    cat(114, 176, 0.5, { ...HAPPY, look: 2 }),
    cat(208, 176, 0.5, { ...GREY, ...HAPPY, look: -2 }),
  ),
  horde: stage(
    'storm',
    0,
    each(count(7), (i) =>
      cat(30 + i * 44, 116, 0.46, {
        ...[GREY, GINGER, BROWN][i % 3],
        eyes: 'open',
        brows: 'angry',
        shadow: false,
      }),
    ),
    each(count(6), (i) =>
      cat(48 + i * 46, 146, 0.58, {
        ...[BROWN, GREY, GINGER][i % 3],
        eyes: 'open',
        brows: 'angry',
        mouth: 'open',
        shadow: false,
      }),
    ),
    each(count(5), (i) =>
      cat(38 + i * 62, 178, 0.72, {
        ...[GINGER, BROWN, GREY][i % 3],
        eyes: 'open',
        brows: 'angry',
        mouth: 'open',
      }),
    ),
    each(
      [20, 90, 160, 230, 296],
      (x) =>
        line(`M${x} 30V76`, BARK, 4) + tri(x - 5, 32, x + 5, 32, x, 16, STONE),
    ),
  ),
  midst: stage(
    'mint',
    0,
    each(count(10), (i) => {
      const a = (i / 10) * Math.PI * 2
      return tree(
        160 + Math.cos(a) * 118,
        112 + Math.sin(a) * 58,
        0.62,
        '#6f9a77',
      )
    }),
    cat(160, 134, 0.66, { ...HAPPY, eyes: 'open' }),
    ring(160, 100, 48, RED, 4),
  ),
  misery: stage(
    'storm',
    0,
    cat(160, 172, 0.98, {
      eyes: 'cry',
      brows: 'sad',
      mouth: 'flat',
      left: [146, 136],
      right: [174, 136],
    }),
    cloud(160, 34, SLATE, 1.4),
    rain([
      [120, 60],
      [150, 58],
      [190, 60],
      [104, 90],
      [220, 90],
      [96, 130],
      [230, 130],
    ]),
    oval(160, 172, 74, 7, '#6fa6c4'),
  ),
  plea: stage(
    'blue',
    0,
    cat(80, 166, 0.86, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [98, 116],
      right: [108, 116],
    }),
    oval(106, 116, 8, 9, NAVY),
    cat(240, 172, 1.06, {
      ...GREY,
      eyes: 'open',
      mouth: 'flat',
      look: -2,
      hat: crown,
    }),
    bubble(150, 40, 60, 40, 118, 84),
    heart(150, 40, 0.8, RED),
  ),
  uphold: stage(
    'gold',
    0,
    cat(160, 176, 1, {
      eyes: 'closed',
      brows: 'angry',
      mouth: 'smirk',
      left: [112, 66],
      right: [208, 66],
    }),
    rect(90, 50, 140, 14, STONE, 3),
    at(
      160,
      50,
      line('M0 0V-30M-34 -30H34', BARK, 5) +
        path('M-48 -16H-20Q-34 -4 -48 -16ZM20 -16H48Q34 -4 20 -16Z', GOLD) +
        line(
          'M-34 -30L-46 -16M-34 -30L-22 -16M34 -30L22 -16M34 -30L46 -16',
          BARK,
          2,
        ),
    ),
  ),
  adversary: stage(
    'storm',
    160,
    cat(70, 172, 1, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [120, 100],
    }),
    cat(250, 172, 1, {
      ...GINGER,
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: -2,
      left: [200, 100],
    }),
    line('M120 100L176 44M200 100L144 44', STONE, 7),
    line('M112 90L130 108M208 90L190 108', GOLD, 5),
    bolt(160, 30, 0.8),
  ),
  enthrone: stage(
    'rose',
    0,
    rect(120, 40, 80, 124, RED, 12),
    rect(114, 34, 92, 12, GOLD, 5),
    cat(160, 164, 0.86, {
      ...HAPPY,
      shadow: false,
      shirt: MAUVE,
      sleeve: '#75658e',
    }),
    at(160, 50, move('translate(-50 -10) scale(1)', crown), 0.75),
    cat(260, 172, 0.86, { ...GREY, ...HAPPY, look: -2, left: [190, 50] }),
    cat(56, 172, 0.8, { ...WHITE, ...HAPPY, look: 2, right: [92, 86] }),
    rect(90, 164, 140, 9, GOLD),
  ),
  tread: stage(
    'sand',
    0,
    path('M130 20H190L186 92Q240 98 252 126H122Z', BARK),
    rect(116, 126, 140, 12, DARK, 4),
    flower(90, 168, 26),
    flower(290, 168, 30, GOLD),
    oval(180, 160, 62, 7, '#b99b74'),
    arrow(80, 50, 80, 110, RED, 7),
    line('M160 40H186M158 56H186', '#5d3f26', 4),
  ),
  centurion: stage(
    'gold',
    0,
    each([200, 236, 272], (x) =>
      each([96, 134, 172], (y) =>
        cat(x, y, 0.4, {
          eyes: 'open',
          hat: helmet(SLATE),
          shadow: false,
          shirt: RED,
          sleeve: '#ae4d3e',
        }),
      ),
    ),
    cat(90, 172, 1.02, {
      eyes: 'open',
      mouth: 'smirk',
      look: 2,
      hat: helmet(GOLD),
      shirt: RED,
      sleeve: '#ae4d3e',
      right: [150, 80],
    }),
    path('M66 48Q90 20 118 48L112 56Q90 40 72 56Z', RED),
    line('M150 80V40', STONE, 7),
    line('M140 80H160', GOLD, 5),
  ),
  citadel: stage(
    'sky',
    0,
    path('M40 180Q60 110 110 104H220Q270 110 290 180Z', '#9d8f78'),
    castle(166, 108, 1.35),
    house(60, 172, 0.5),
    house(110, 174, 0.5),
    house(220, 174, 0.5),
    house(272, 172, 0.5),
    flag(166, 16, 14, RED),
  ),
}
