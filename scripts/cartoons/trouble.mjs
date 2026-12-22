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
  room,
  FURS,
  head,
  cat,
  WHITE,
  GINGER,
  BROWN,
  GREY,
  coin,
  text,
  question,
  heart,
  star,
  hall,
  at,
  flip,
  drops,
  fish,
  yarn,
  tick,
  cross,
  arrow,
  bubble,
  thought,
  table,
  house,
  car,
  sign,
  sack,
  flower,
  fire,
  sun,
  mouse,
  crown,
  helmet,
  POLICE,
  SUIT,
} from './art.mjs'

/** Words about crime, rules and trouble. */
export const TROUBLE = {
  exclusive:
    room('#e6dcdc', '#c4b0b0') +
    rect(196, 22, 84, 136, '#8d4a50', 6) +
    rect(204, 30, 68, 128, '#743b41', 4) +
    star(238, 62, 2, '#f0bf5a') +
    circle(262, 104, 4, GOLD) +
    path('M184 158H292L312 190H164Z', RED) +
    cat(276, 168, 0.8, {
      ...GREY,
      ...SUIT,
      mouth: 'flat',
      brows: 'angry',
      look: -2,
    }) +
    cat(214, 170, 0.74, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      hat: crown,
    }) +
    each(
      [110, 172],
      (x) =>
        rect(x - 3, 118, 6, 52, GOLD) +
        circle(x, 116, 6, '#f0bf5a') +
        oval(x, 170, 12, 4, GOLD),
    ) +
    line('M110 124Q141 152 172 124', RED, 6) +
    cat(58, 170, 0.8, { brows: 'sad', mouth: 'sad', look: 2 }),
  discrimination:
    room('#eee6da', '#cdb798') +
    rect(214, 34, 74, 124, WOOD, 4) +
    rect(221, 41, 60, 117, '#5c4330', 2) +
    cat(250, 164, 0.7, { ...WHITE, eyes: 'happy', mouth: 'grin' }) +
    cat(174, 168, 0.92, {
      ...WHITE,
      ...SUIT,
      brows: 'angry',
      mouth: 'flat',
      look: -2,
      left: [122, 112],
      right: [212, 120],
    }) +
    cat(62, 170, 0.86, { brows: 'sad', mouth: 'sad', look: 2 }) +
    cross(62, 34, 1.3) +
    tick(250, 20, 1.1),
  betray:
    room('#ddd9e8', '#b3abc9') +
    circle(160, 84, 82, '#ccc6dc') +
    cat(72, 168, 0.92, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      right: [112, 124],
    }) +
    cat(156, 168, 0.98, {
      eyes: 'sly',
      mouth: 'smirk',
      left: [112, 124],
      right: [204, 140],
    }) +
    cat(262, 168, 0.94, {
      ...GREY,
      shirt: DARK,
      sleeve: '#2e3244',
      eyes: 'sly',
      mouth: 'smirk',
      look: -2,
      left: [222, 140],
    }) +
    line('M206 140H224M218 140V148M224 140V148', '#f0bf5a', 4) +
    circle(202, 140, 7, '#f0bf5a') +
    circle(202, 140, 3, NAVY) +
    heart(92, 34, 1.3) +
    line('M226 30l10 8M262 26v12', RED, 4),
  catastrophe:
    wide(-1000, 2320, '#6b4a55') +
    wide(148, 1200, '#4e3a48') +
    circle(204, 40, 60, '#8a5454') +
    path('M92 160L170 56H236L316 160Z', '#5a4552') +
    path('M170 56H236L222 78L210 66L200 88L188 70Z', '#e0793f') +
    path(
      'M196 76Q208 100 198 122Q192 142 204 160H222Q214 140 220 120Q226 98 212 74Z',
      '#f0953f',
    ) +
    path(
      'M176 54Q168 20 186 4Q190 22 202 14Q206 -4 216 -8Q216 14 230 16Q240 32 230 54Z',
      '#f5cf6b',
    ) +
    each(
      [
        [150, 34, 7],
        [262, 30, 8],
        [130, 74, 5],
        [286, 70, 6],
        [250, 8, 5],
      ],
      ([x, y, r]) => circle(x, y, r, '#f0953f'),
    ) +
    at(260, 168, house(0, 0, 0.7), 1, -16) +
    at(168, 172, house(0, 0, 0.62, PAPER, GOLD), 1, 14) +
    fire(284, 170, 0.8) +
    cat(62, 170, 0.92, {
      ...WHITE,
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [16, 84],
      right: [108, 84],
    }),
  equality:
    room('#e3e8f1', '#c5cfe0') +
    circle(160, 76, 78, '#d3dbe9') +
    rect(155, 28, 10, 132, SLATE, 3) +
    rect(126, 156, 68, 10, SLATE, 4) +
    circle(160, 28, 9, GOLD) +
    line('M68 44H252', SLATE, 7) +
    line(
      'M68 44L30 132M68 44L106 132M252 44L214 132M252 44L290 132',
      GOLD,
      2.5,
    ) +
    cat(68, 134, 0.74, { ...GREY, mouth: 'smile', shadow: false }) +
    cat(252, 134, 0.46, { mouth: 'grin', shadow: false }) +
    path(
      'M22 132H114Q104 150 68 150Q32 150 22 132ZM206 132H298Q288 150 252 150Q216 150 206 132Z',
      GOLD,
    ),
  corruption:
    room('#e6dcdc', '#c4b0b0') +
    hall(262, 154, 1.1) +
    cat(148, 168, 1.08, {
      ...GREY,
      ...SUIT,
      eyes: 'sly',
      mouth: 'smirk',
      left: [84, 128],
      right: [180, 118],
    }) +
    rect(36, 122, 72, 46, WOOD, 4) +
    rect(56, 126, 32, 6, BARK, 3) +
    heart(72, 150, 1.1, RED) +
    coin(84, 118, 8) +
    circle(86, 128, 6, '#8d95a8') +
    at(
      178,
      116,
      rect(-15, -9, 30, 18, SAGE, 2) + circle(0, 0, 5, '#cfe0d2'),
      1,
      -20,
    ) +
    at(
      186,
      124,
      rect(-15, -9, 30, 18, SAGE, 2) + circle(0, 0, 5, '#cfe0d2'),
      1,
      14,
    ) +
    coin(194, 154, 7) +
    coin(118, 162, 7) +
    coin(206, 168, 7),
  bribe:
    room('#dfe7ef', '#a2a9b9', 144) +
    car(70, 164, 1.9, GOLD) +
    move(
      'translate(48 78) scale(.42)',
      head(FURS.ginger, { eyes: 'sly', mouth: 'smirk', look: 2 }),
    ) +
    line('M92 114Q124 112 150 116', '#78698f', 9) +
    circle(152, 116, 6, '#d9925a') +
    at(
      172,
      112,
      rect(-20, -11, 40, 22, SAGE, 2) + circle(0, 0, 6, '#cfe0d2'),
      1,
      -8,
    ) +
    at(
      176,
      104,
      rect(-20, -11, 40, 22, '#6f9a7c', 2) + circle(0, 0, 6, '#cfe0d2'),
      1,
      8,
    ) +
    cat(250, 170, 1.05, {
      ...POLICE,
      eyes: 'open',
      look: -2,
      mouth: 'flat',
      left: [200, 110],
    }) +
    circle(262, 134, 5, '#f0bf5a') +
    rect(284, 134, 18, 24, PAPER, 2),
  fraud:
    room('#f1e5da', '#d8bfa8') +
    rect(28, 74, 8, 94, BARK) +
    rect(170, 74, 8, 94, BARK) +
    path('M18 40H188L198 74H8Z', MAUVE) +
    path('M52 40H86L80 74H42ZM120 40H154L164 74H126Z', PAPER) +
    cat(92, 166, 0.86, {
      ...GREY,
      eyes: 'sly',
      mouth: 'smirk',
      look: 2,
      right: [154, 106],
      shadow: false,
    }) +
    rect(20, 128, 168, 50, WOOD, 3) +
    rect(14, 122, 180, 9, BARK, 4) +
    path('M146 104L156 92H176L186 104L178 120H154Z', '#f0bf5a') +
    path('M168 92H176L186 104L178 120H170L175 108Z', SLATE) +
    drops([[152, 124, 0.7]], '#f0bf5a') +
    path('M34 104H54V122H34Z', SLATE) +
    path('M32 102H56V108Q50 116 46 108H32Z', '#f0bf5a') +
    line('M50 102L64 84', BARK, 4) +
    cat(262, 170, 0.92, { mouth: 'grin', look: -2, left: [208, 112] }) +
    coin(204, 106, 9) +
    coin(212, 92, 9) +
    circle(210, 114, 5.5, NAVY),
  conspiracy:
    room('#4a4560', '#363248') +
    circle(160, 78, 74, '#6a5f7c') +
    circle(160, 90, 44, '#8f7f8c') +
    each(
      [
        [62, 'grey', 2],
        [258, 'ginger', -2],
        [160, 'white', 0],
      ],
      ([x, fur, look]) =>
        path(
          `M${x - 46} 176Q${x - 60} 40 ${x} 28Q${x + 60} 40 ${x + 46} 176Z`,
          '#2a2738',
        ) +
        move(
          `translate(${x - 37} 52) scale(.74)`,
          head(FURS[fur], { eyes: 'sly', mouth: 'smirk', look }),
        ),
    ) +
    path('M36 148H284L304 200H16Z', BARK) +
    path('M96 154H224L236 178H84Z', '#ecd2a0') +
    line('M110 172L136 160L160 170L190 160', RED, 3) +
    cross(202, 164, 0.6) +
    rect(154, 130, 12, 26, PAPER, 2) +
    fire(160, 132, 0.36),
  surrender:
    wide(-1000, 2320, '#cfdcea') +
    wide(148, 1200, '#f1f5f9') +
    circle(94, 74, 66, '#dfe8f1') +
    cat(92, 166, 0.94, {
      brows: 'sad',
      mouth: 'open',
      look: 2,
      left: [44, 86],
      right: [146, 82],
      shadow: false,
    }) +
    line('M146 104V14', BARK, 5) +
    path('M146 14Q166 6 180 16T210 14V52Q196 58 180 50T146 52Z', PAPER) +
    circle(146, 82, 6, NAVY) +
    each(
      [
        [36, 160],
        [70, 164],
        [106, 162],
        [140, 164],
      ],
      ([x, y]) => circle(x, y, 19, '#dbe6f0'),
    ) +
    cat(286, 168, 0.8, {
      ...GINGER,
      mouth: 'smirk',
      eyes: 'sly',
      look: -2,
      left: [250, 110],
    }) +
    cat(230, 172, 0.72, { ...WHITE, eyes: 'sly', mouth: 'smirk', look: -2 }) +
    circle(248, 104, 10, PAPER) +
    each(
      [
        [60, 40, 7],
        [112, 28, 6],
      ],
      ([x, y, r]) => circle(x, y, r, PAPER),
    ),
  chaos:
    room('#f0e4e0', '#d8bdb5') +
    at(
      56,
      60,
      cat(0, 40, 0.6, {
        ...GINGER,
        eyes: 'happy',
        mouth: 'grin',
        left: [-30, -20],
        right: [30, -20],
        shadow: false,
      }),
      1,
      -30,
    ) +
    at(
      258,
      64,
      cat(0, 40, 0.6, {
        ...WHITE,
        eyes: 'happy',
        mouth: 'grin',
        left: [-30, -20],
        right: [30, -20],
        shadow: false,
      }),
      1,
      28,
    ) +
    cat(160, 170, 0.92, {
      brows: 'sad',
      mouth: 'open',
      left: [118, 84],
      right: [202, 84],
    }) +
    at(
      70,
      156,
      rect(-3, -34, 6, 34, BARK) + path('M-18 -34H18L10 -58H-10Z', GOLD),
      1,
      66,
    ) +
    at(262, 156, table(0, 0, 70, 34), 1, 160) +
    yarn(30, 156, 11, RED) +
    line('M40 162Q70 178 110 168T150 176', RED, 2.5) +
    each(
      [
        [110, 28, 20],
        [204, 24, -24],
        [226, 128, 40],
        [100, 124, -18],
        [20, 100, 12],
        [306, 120, 30],
      ],
      ([x, y, t]) =>
        at(
          x,
          y,
          rect(-9, -12, 18, 24, PAPER, 1) +
            text(-5, -6, [10, 7, 10], 5, '#c9cdd8', 2),
          1,
          t,
        ),
    ) +
    at(150, 24, path('M-11 -12H11L8 12H-8Z', TEAL), 1, 130) +
    drops(
      [
        [164, 40, 0.8],
        [140, 44, 0.7],
      ],
      CORAL,
    ) +
    fish(200, 60, 0.7, SKY, 40),
  conceal:
    room('#e9e4ef', '#cdc3d8') +
    circle(100, 84, 80, '#dcd4e5') +
    path('M36 132Q32 110 46 104H84Q98 110 94 132L84 160H46Z', MAUVE) +
    line('M52 106L62 122L54 134L68 150', '#5e5077', 3.5) +
    path('M70 104L76 116L84 104Z', '#dcd4e5') +
    cat(118, 168, 1.08, {
      eyes: 'open',
      mouth: 'smile',
      look: 2,
      left: [84, 136],
      right: [94, 144],
    }) +
    drops([
      [172, 46],
      [60, 46],
    ]) +
    cat(260, 168, 0.96, {
      ...GREY,
      brows: 'angry',
      mouth: 'flat',
      look: -2,
      right: [290, 136],
      left: [230, 136],
    }) +
    question(260, 26, RED),
  illusion:
    room('#d8d0c4', '#a8977c') +
    circle(196, 72, 86, '#f3e8c8') +
    path(
      'M150 142Q142 90 158 66L152 26L178 46Q196 40 214 46L240 24L236 66Q254 92 244 142Z',
      '#6b6070',
    ) +
    path('M168 74L188 82L170 90ZM224 74L204 82L222 90Z', '#f3e8c8') +
    path(
      'M168 106H226L218 118L210 107L202 118L194 107L186 118L178 107L172 116Z',
      '#f3e8c8',
    ) +
    path('M44 152H66L62 134H48Z', DARK) +
    path('M42 134H70L80 112H34Z', GOLD) +
    mouse(104, 164, 1.1) +
    line('M84 116L108 108M84 128L104 128', '#f3e8c8', 4) +
    cat(278, 170, 0.8, {
      brows: 'sad',
      mouth: 'open',
      look: -2,
      left: [246, 108],
      right: [310, 108],
    }),
  deprive:
    room('#dfebe9', '#b7cfcb') +
    circle(220, 84, 80, '#cfe0dd') +
    cat(92, 168, 0.78, {
      ...WHITE,
      eyes: 'cry',
      mouth: 'open',
      tears: true,
      right: [142, 112],
      left: [50, 112],
    }) +
    cat(228, 168, 1.1, {
      ...GREY,
      brows: 'angry',
      mouth: 'flat',
      look: -2,
      left: [172, 84],
      right: [264, 136],
    }) +
    path('M146 66H200Q198 90 173 90Q148 90 146 66Z', TEAL) +
    oval(173, 66, 27, 6, PAPER) +
    drops([[150, 100, 0.8]], PAPER) +
    circle(174, 90, 6, '#8d95a8') +
    arrow(136, 82, 136, 46, RED, 5) +
    rect(126, 164, 40, 4, '#8fb0aa', 2),
  prohibit:
    wide(-1000, 2320, '#dde8ee') +
    path('M-1000 124H172Q190 150 184 190H-1000Z', '#a9c19a') +
    wide(134, 1200, '#6f9fb8') +
    path('M-1000 124H172Q190 150 184 190H-1000Z', '#a9c19a') +
    fish(232, 152, 0.9, CORAL) +
    fish(280, 164, 0.9, GOLD) +
    line(
      'M206 140Q216 134 226 140T246 140M270 144Q280 138 290 144',
      '#cfe3ec',
      3.5,
    ) +
    sign(
      142,
      158,
      56,
      at(0, 0, fish(0, 6, 0.95, SKY) + line('M-20 -18Q10 -30 12 -4', DARK, 3)),
      40,
    ) +
    cat(58, 164, 0.98, {
      brows: 'sad',
      mouth: 'sad',
      look: 2,
      left: [24, 122],
    }) +
    line('M24 154V22', BARK, 4) +
    line('M24 22Q36 26 34 48', SLATE, 2) +
    circle(24, 122, 6, NAVY),
  violate:
    room('#dde8ee', '#a9c19a', 116) +
    sun(286, 30, 14) +
    each(
      [
        [24, 140],
        [60, 168],
        [190, 164],
        [298, 150],
        [150, 134],
      ],
      ([x, y]) => flower(x, y, 12, CREAM, 0.8),
    ) +
    sign(
      74,
      160,
      58,
      at(
        0,
        3,
        oval(0, 6, 9, 7, SLATE) +
          circle(-11, -3, 4, SLATE) +
          circle(-4, -10, 4, SLATE) +
          circle(5, -10, 4, SLATE) +
          circle(12, -3, 4, SLATE),
      ),
      38,
    ) +
    cat(206, 164, 1.05, {
      eyes: 'sly',
      mouth: 'smirk',
      kick: true,
      left: [164, 118],
      right: [252, 112],
    }) +
    flower(270, 160, 6, RED, 1.2) +
    line('M150 150H134M148 162H128', '#7fa172', 4),
  enforce:
    room('#dfe7ef', '#a2a9b9', 140) +
    line('M0 162H40M80 162H120M160 162H200', PAPER, 4) +
    rect(24, 20, 30, 74, DARK, 8) +
    rect(36, 94, 6, 60, SLATE) +
    circle(39, 34, 9, RED) +
    circle(39, 57, 9, '#6b6f80') +
    circle(39, 80, 9, '#6b6f80') +
    cat(132, 170, 1.05, {
      ...POLICE,
      brows: 'angry',
      mouth: 'open',
      look: 2,
      right: [198, 104],
      left: [96, 134],
    }) +
    circle(200, 103, 9, NAVY) +
    line('M210 90l7 -5M214 103h9M210 116l7 5', RED, 4) +
    rect(80, 120, 22, 28, PAPER, 2) +
    text(84, 126, [14, 10, 14], 7, '#c9cdd8', 3) +
    flip(270, car(270, 164, 1.4, GOLD)) +
    move(
      'translate(262 104) scale(.3)',
      head(FURS.ginger, { brows: 'sad', mouth: 'sad', look: -2 }),
    ),
  exempt:
    room('#f4ead2', '#e0cd9e') +
    each(
      [
        [30, GINGER],
        [84, GREY],
      ],
      ([x, look]) =>
        cat(x, 170, 0.8, {
          ...look,
          brows: 'sad',
          mouth: 'sad',
          look: 2,
          right: [x + 26, 126],
        }) + coin(x + 28, 122, 8),
    ) +
    rect(130, 74, 58, 92, TEAL, 4) +
    path('M122 76L130 56H188L196 76Z', RED) +
    rect(138, 84, 42, 34, '#dcebf2', 2) +
    move(
      'translate(142 84) scale(.34)',
      head(FURS.white, { eyes: 'happy', mouth: 'smile' }),
    ) +
    rect(134, 116, 50, 6, PAPER, 2) +
    coin(142, 136, 7) +
    coin(158, 142, 7) +
    line('M196 132L232 62', RED, 7) +
    line('M203 118L209 107M217 91L223 80', PAPER, 7) +
    rect(190, 128, 12, 40, SLATE, 3) +
    cat(262, 170, 0.62, {
      eyes: 'happy',
      mouth: 'grin',
      left: [240, 116],
      right: [284, 116],
      hat: crown,
    }) +
    tick(262, 54, 1.4) +
    arrow(292, 152, 312, 152, SAGE, 5),
  stereotype:
    room('#e4ebe0', '#c3d0bd') +
    thought(76, 46, 136, 78, 60, 98) +
    cat(48, 80, 0.42, {
      eyes: 'sly',
      mouth: 'grin',
      kick: true,
      look: 2,
      right: [72, 52],
      shadow: false,
    }) +
    mouse(112, 78, 0.8) +
    line('M80 60H90M80 70H88', SLATE, 3) +
    cat(56, 174, 0.62, { ...WHITE, brows: 'angry', mouth: 'flat', look: 2 }) +
    table(224, 170, 88, 32) +
    cat(174, 170, 0.86, { eyes: 'happy', mouth: 'smile', right: [208, 126] }) +
    mouse(284, 172, 1.7) +
    each(
      [
        [210, 136],
        [246, 136],
      ],
      ([x, y]) =>
        path(`M${x - 9} ${y - 14}H${x + 9}L${x + 6} ${y}H${x - 6}Z`, RED) +
        line(
          `M${x} ${y - 20}Q${x - 4} ${y - 26} ${x} ${y - 32}`,
          '#ffffffcc',
          3,
        ),
    ) +
    heart(228, 52, 1.5, RED),
  undermine:
    room('#e6dcdc', '#a98a6a', 118) +
    path(
      'M190 118V60H200V52H212V60H224V52H238V60H250V52H262V60H274V118Z',
      STONE,
    ) +
    rect(222, 88, 20, 30, SLATE, 8) +
    cat(232, 54, 0.36, {
      ...GREY,
      shirt: RED,
      sleeve: '#ae4d3e',
      eyes: 'closed',
      mouth: 'smile',
      hat: crown,
      shadow: false,
    }) +
    path(
      'M20 180V140Q30 122 60 128H250Q276 128 274 150Q270 166 240 164H120L112 180Z',
      '#6f5238',
    ) +
    move(
      'translate(150 126) scale(.42)',
      head(FURS.navy, { eyes: 'sly', mouth: 'smirk', look: 2 }),
    ) +
    oval(156, 164, 20, 5, TEAL) +
    line('M178 156L214 146', '#417475', 6) +
    circle(216, 146, 4, NAVY) +
    line('M210 156L236 136', BARK, 4) +
    path('M228 128Q246 130 248 146Q238 136 228 140Z', SLATE) +
    each(
      [
        [252, 124],
        [262, 134],
        [246, 116],
      ],
      ([x, y]) => circle(x, y, 3, '#6f5238'),
    ) +
    line('M206 118L212 104L204 92M262 118L256 106L264 94', SLATE, 3) +
    sack(60, 172, 0.7, '#8d6c4c'),
  contradict:
    room('#e4ebe0', '#c3d0bd') +
    cat(84, 170, 0.98, {
      mouth: 'open',
      brows: 'angry',
      look: 2,
      left: [24, 100],
    }) +
    cat(236, 170, 0.98, {
      ...WHITE,
      mouth: 'open',
      brows: 'angry',
      look: -2,
      right: [296, 100],
    }) +
    bubble(104, 30, 72, 44, 92, 62) +
    tick(104, 30, 1.6) +
    bubble(216, 30, 72, 44, 228, 62) +
    cross(216, 30, 1.6) +
    arrow(38, 78, 10, 78, SLATE, 5) +
    arrow(282, 78, 310, 78, SLATE, 5) +
    path('M164 64L150 96H160L154 122L174 88H163L172 64Z', '#f0bf5a'),
  distract:
    room('#efe7d8', '#d5c4a4') +
    circle(110, 84, 80, '#e5d9c3') +
    cat(110, 168, 1.05, {
      mouth: 'open',
      look: 3,
      left: [84, 132],
      right: [140, 132],
      shadow: false,
    }) +
    table(110, 172, 180, 36) +
    path(
      'M64 136Q86 124 110 134Q134 124 156 136V126Q134 114 110 124Q86 114 64 126Z',
      PAPER,
    ) +
    line('M110 124V134', STONE, 3) +
    rect(30, 126, 26, 10, RED, 2) +
    rect(34, 117, 24, 9, SAGE, 2) +
    cat(276, 170, 0.76, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      left: [238, 104],
    }) +
    line('M238 104L206 34', BARK, 4) +
    line('M206 34Q196 50 200 64', SLATE, 2) +
    at(
      200,
      72,
      path(
        'M0 0Q-18 -18 -20 -2Q-18 10 0 2Q-14 18 -4 18Q4 14 0 2Q4 14 10 14Q18 8 0 2Q18 8 20 -4Q16 -18 0 0Z',
        CORAL,
      ),
    ) +
    line('M176 62l-8 -4M180 84l-8 4', CORAL, 4),
  evacuate:
    room('#f0e4e0', '#c9b9b0') +
    rect(6, 14, 128, 150, '#c97a62', 3) +
    each(
      [
        [20, 28],
        [58, 28],
        [96, 28],
        [20, 72],
      ],
      ([x, y]) => rect(x, y, 24, 28, '#5c4330', 2),
    ) +
    fire(32, 56, 0.6) +
    fire(108, 56, 0.7) +
    rect(74, 90, 48, 74, '#4a3426', 2) +
    cat(100, 168, 0.56, {
      ...BROWN,
      brows: 'sad',
      mouth: 'open',
      look: 2,
      shadow: false,
    }) +
    cat(148, 172, 0.6, {
      ...GINGER,
      brows: 'sad',
      mouth: 'open',
      look: 2,
      kick: true,
    }) +
    cat(204, 172, 0.6, {
      ...WHITE,
      brows: 'sad',
      mouth: 'open',
      look: 2,
      kick: true,
    }) +
    cat(278, 170, 0.94, {
      mouth: 'open',
      look: -2,
      left: [240, 96],
      right: [308, 108],
      hat: helmet(RED),
    }) +
    arrow(168, 52, 222, 52, SAGE, 8),
}
