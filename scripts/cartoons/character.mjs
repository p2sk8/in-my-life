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
  TEAR,
  path,
  line,
  circle,
  oval,
  rect,
  move,
  each,
  wide,
  shade,
  room,
  FURS,
  head,
  cat,
  WHITE,
  GINGER,
  GREY,
  coin,
  text,
  question,
  cloud,
  heart,
  star,
  at,
  drops,
  fish,
  yarn,
  arrow,
  bubble,
  thought,
  table,
  box,
  house,
  tree,
  car,
  sign,
  sack,
  jar,
  cake,
  flower,
  trophy,
  fire,
  rays,
  sun,
  rain,
  mouse,
  glasses,
  topHat,
  SUIT,
} from './art.mjs'

/** Words about people, and how they treat each other. */
export const CHARACTER = {
  hypocrite:
    room('#e4ebe0', '#c3d0bd') +
    circle(110, 84, 78, '#d5e0d0') +
    sign(248, 168, 62, at(0, 14, cake(0, 0, 0.75)), 40) +
    cat(110, 168, 1.05, {
      mouth: 'open',
      eyes: 'sly',
      look: 2,
      left: [52, 118],
      right: [196, 84],
    }) +
    cake(48, 118, 0.95) +
    circle(52, 120, 6.3, NAVY) +
    each(
      [
        [100, 128],
        [118, 134],
        [92, 138],
      ],
      ([x, y]) => circle(x, y, 2, CORAL),
    ),
  compensate:
    room('#f1e5da', '#d8bfa8') +
    circle(160, 80, 78, '#e8d6c5') +
    cat(74, 168, 0.98, {
      ...GINGER,
      brows: 'sad',
      mouth: 'smile',
      look: 2,
      right: [142, 110],
    }) +
    cat(252, 168, 0.98, { look: -2, mouth: 'open', left: [186, 118] }) +
    sack(160, 128, 1.1) +
    circle(143, 110, 5.8, '#d9925a') +
    path('M142 170L138 150L149 157L156 146L163 157L174 151L170 170Z', MAUVE) +
    path('M178 170L182 160L191 170ZM124 170L129 161L134 170Z', MAUVE) +
    coin(160, 40, 9) +
    coin(182, 54, 7) +
    coin(138, 54, 7),
  flee:
    room('#f4e0d2', '#c9b39c') +
    circle(60, 80, 80, '#f0cdb4') +
    fire(26, 158, 1.7) +
    fire(66, 160, 2.1) +
    fire(104, 160, 1.3) +
    at(
      176,
      168,
      cat(0, 0, 0.86, {
        brows: 'sad',
        mouth: 'open',
        kick: true,
        look: 2,
        left: [-34, -58],
        right: [38, -56],
        shadow: false,
      }),
      1,
      8,
    ) +
    at(
      262,
      168,
      cat(0, 0, 0.72, {
        ...WHITE,
        brows: 'sad',
        mouth: 'open',
        kick: true,
        look: 2,
        left: [-30, -48],
        right: [32, -48],
        shadow: false,
      }),
      1,
      8,
    ) +
    line('M118 96H136M112 114H130M120 132H134', BARK, 4),
  scoff:
    room('#e9e4ef', '#cdc3d8') +
    circle(246, 80, 74, '#dcd4e5') +
    line('M168 168L186 60L204 168', BARK, 6) +
    rect(144, 40, 84, 84, PAPER, 3) +
    circle(186, 80, 24, '#f0bf5a') +
    line(
      'M170 60L168 48L180 56M200 58L208 46L206 64M176 76V80M198 74V80M174 94Q190 86 198 96',
      DARK,
      4,
    ) +
    cat(270, 168, 0.86, {
      ...WHITE,
      brows: 'sad',
      mouth: 'sad',
      look: -1,
      left: [240, 128],
    }) +
    line('M240 128L222 118', BARK, 4) +
    cat(76, 168, 1.05, {
      eyes: 'happy',
      mouth: 'grin',
      left: [66, 132],
      right: [140, 96],
    }) +
    line('M18 40Q24 34 30 40T42 40M20 56Q26 50 32 56', MAUVE, 4),
  outsider:
    room('#dfe7ef', '#bccadb') +
    circle(226, 84, 84, '#cfdbe7') +
    cat(172, 160, 0.68, {
      ...WHITE,
      shirt: RED,
      eyes: 'happy',
      mouth: 'grin',
      right: [198, 134],
    }) +
    cat(224, 156, 0.68, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      left: [198, 134],
      right: [250, 134],
    }) +
    cat(276, 160, 0.68, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      left: [250, 134],
    }) +
    each([198, 224, 250], (x, i) =>
      at(x, 60 - (i % 2) * 14, heart(0, 0, 0.8)),
    ) +
    cat(50, 170, 0.78, { brows: 'sad', mouth: 'sad', look: 2 }) +
    line('M106 178V150M106 138V110M106 98V70', '#9fb0c6', 4),
  loyalty:
    room('#c3cedd', '#9fb0c6') +
    cloud(60, 26, '#8795ad') +
    cloud(250, 28, '#8795ad', 1.1) +
    rain([
      [30, 60],
      [54, 86],
      [24, 116],
      [88, 62],
      [106, 96],
      [94, 130],
      [290, 64],
      [304, 100],
      [286, 130],
      [262, 60],
    ]) +
    cat(214, 168, 0.82, {
      ...GINGER,
      eyes: 'closed',
      mouth: 'sad',
      left: [196, 148],
      right: [232, 148],
    }) +
    line('M160 116V44', BARK, 5) +
    at(
      184,
      0,
      path(
        'M-62 58Q-54 14 0 10Q54 14 62 58Q50 50 41 57Q31 50 20 57Q10 50 0 57Q-10 50 -20 57Q-31 50 -41 57Q-50 50 -62 58Z',
        RED,
      ),
    ) +
    cat(122, 170, 0.92, { look: 2, right: [160, 118] }) +
    drops([
      [84, 58],
      [94, 132, 0.8],
      [148, 146, 0.8],
    ]) +
    heart(184, 36, 1.2, CREAM),
  obedience:
    room('#e4ebe0', '#c3d0bd') +
    circle(70, 80, 72, '#d5e0d0') +
    cat(64, 168, 1.06, { ...GREY, mouth: 'open', look: 2, right: [122, 66] }) +
    each(
      [
        [164, {}],
        [224, WHITE],
        [284, GINGER],
      ],
      ([x, look]) =>
        cat(x, 170, 0.6, {
          ...look,
          look: -2,
          mouth: 'flat',
          right: [x + 29, 90],
        }),
    ) +
    bubble(170, 34, 56, 44, 116, 74) +
    arrow(170, 48, 170, 22, SLATE, 5),
  compel:
    room('#dfebe9', '#b7cfcb') +
    circle(214, 84, 80, '#cfe0dd') +
    path('M206 116H312V134Q312 166 282 166H236Q206 166 206 134Z', PAPER) +
    rect(200, 110, 118, 9, STONE, 4) +
    each(
      [
        [226, 104, 11],
        [246, 100, 14],
        [270, 102, 12],
        [290, 105, 9],
        [256, 82, 6],
        [284, 80, 5],
      ],
      ([x, y, r]) => circle(x, y, r, '#cfe3ec'),
    ) +
    cat(74, 168, 1.15, {
      ...GREY,
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      left: [118, 118],
      right: [126, 132],
    }) +
    at(
      162,
      168,
      cat(0, 0, 0.78, {
        brows: 'sad',
        mouth: 'open',
        look: -2,
        left: [-30, -52],
        right: [30, -52],
        shadow: false,
      }),
      1,
      -10,
    ) +
    line('M174 172H194M178 164H190', '#8fb0aa', 4),
  generous:
    room('#f4ead2', '#e0cd9e') +
    circle(160, 84, 82, '#f0dcae') +
    cat(92, 168, 1.05, {
      eyes: 'happy',
      mouth: 'grin',
      right: [160, 118],
      left: [52, 134],
    }) +
    fish(46, 130, 0.6) +
    fish(186, 112, 2, CORAL) +
    circle(160, 118, 6.3, NAVY) +
    cat(236, 170, 0.6, {
      ...WHITE,
      mouth: 'grin',
      look: -2,
      left: [212, 128],
    }) +
    cat(286, 170, 0.54, {
      ...GINGER,
      mouth: 'grin',
      look: -2,
      left: [262, 134],
      right: [306, 134],
    }) +
    heart(184, 58, 1.4, RED),
  greedy:
    room('#f1e5da', '#d8bfa8') +
    circle(120, 84, 82, '#e8d6c5') +
    cat(118, 156, 1.08, {
      eyes: 'sly',
      mouth: 'grin',
      left: [70, 124],
      right: [166, 124],
      shadow: false,
    }) +
    each(
      [
        [60, 158, SKY],
        [92, 164, CORAL],
        [126, 162, GOLD],
        [160, 165, SKY],
        [184, 158, CORAL],
        [76, 144, GOLD],
        [110, 148, SKY],
        [146, 146, CORAL],
        [170, 142, GOLD],
      ],
      ([x, y, c], i) => fish(x, y, 1.05, c, i % 2 ? 12 : -14),
    ) +
    circle(72, 126, 6.5, NAVY) +
    circle(165, 126, 6.5, NAVY) +
    cat(264, 170, 0.66, { ...WHITE, brows: 'sad', mouth: 'sad', look: -2 }) +
    path('M206 160H238Q236 174 222 174Q208 174 206 160Z', SLATE),
  jealous:
    room('#e3e6d2', '#c2c9a2') +
    circle(222, 84, 78, '#d6dbbd') +
    cat(190, 168, 0.84, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'grin',
      right: [226, 128],
    }) +
    cat(268, 168, 0.84, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'smile',
      left: [234, 128],
    }) +
    flower(230, 128, 30, RED, 1.3) +
    heart(230, 50, 1.4) +
    cat(64, 170, 1.02, {
      eyes: 'sly',
      brows: 'angry',
      mouth: 'sad',
      look: 2,
      left: [46, 136],
      right: [82, 136],
    }) +
    line(
      'M20 44Q14 36 20 28M36 38Q30 30 36 22M96 38Q90 30 96 22',
      '#8a9a55',
      4,
    ),
  stubborn:
    room('#eee6da', '#cdb798') +
    circle(88, 84, 80, '#e3d7c4') +
    cat(84, 170, 1.12, {
      eyes: 'closed',
      brows: 'angry',
      mouth: 'sad',
      left: [98, 128],
      right: [70, 132],
    }) +
    line('M112 134Q150 130 184 130L300 122', WOOD, 5) +
    at(
      214,
      168,
      cat(0, 0, 0.74, {
        ...WHITE,
        brows: 'angry',
        mouth: 'open',
        look: -2,
        left: [-26, -38],
        right: [8, -40],
        shadow: false,
      }),
      1,
      14,
    ) +
    at(
      276,
      168,
      cat(0, 0, 0.74, {
        ...GINGER,
        eyes: 'cry',
        mouth: 'open',
        left: [-26, -40],
        right: [8, -42],
        shadow: false,
      }),
      1,
      14,
    ) +
    drops([
      [238, 52],
      [300, 54, 0.9],
      [184, 74, 0.8],
    ]),
  brave:
    room('#d9d3e6', '#a9a0c0') +
    path(
      'M196 160Q180 120 206 96Q200 60 222 40L232 18L246 36Q262 30 276 38L292 20L298 46Q320 70 310 160Z',
      '#6b5f8c',
    ) +
    circle(236, 66, 12, '#f0bf5a') +
    circle(276, 66, 12, '#f0bf5a') +
    circle(233, 68, 5, DARK) +
    circle(273, 68, 5, DARK) +
    line('M222 48L246 56M290 48L268 56', '#4c4268', 6) +
    path(
      'M226 88H292L284 98L276 89L268 99L260 89L252 99L244 89L236 98Z',
      PAPER,
    ) +
    path('M204 112L180 104L186 116L172 118L190 128Z', '#6b5f8c') +
    path('M52 120L22 164Q40 170 66 160L82 124Z', RED) +
    cat(84, 170, 0.72, {
      brows: 'angry',
      mouth: 'smile',
      look: 2,
      right: [118, 128],
      left: [58, 146],
    }) +
    line('M112 134L122 124', BARK, 5) +
    line('M112 120L126 134', GOLD, 5) +
    path('M118 124L148 90L154 88L152 95L124 130Z', STONE),
  patience:
    wide(-1000, 2320, '#e3ecec') +
    circle(236, 60, 58, '#d2e0e0') +
    wide(120, 1200, '#8fb8c4') +
    path('M-1000 108H136Q150 140 142 190H-1000Z', '#a9c19a') +
    cat(80, 134, 0.96, {
      eyes: 'closed',
      mouth: 'smile',
      right: [122, 96],
      shadow: false,
    }) +
    line('M112 104L228 38', BARK, 4.5) +
    line('M228 38V132', SLATE, 1.8) +
    circle(228, 134, 5.5, RED) +
    oval(228, 140, 18, 3, '#cfe3ec') +
    line(
      'M126 96L150 114L178 66M136 90L150 114L164 74M150 114V82M134 100Q144 96 150 98T168 82',
      PAPER,
      1.8,
    ) +
    at(
      28,
      124,
      circle(0, -10, 10, WOOD) +
        circle(0, -10, 5, BARK) +
        path('M-14 0H18Q20 -12 14 -12Q12 -4 -14 0Z', '#e0c79a') +
        line('M14 -12L12 -18M17 -12L19 -18', '#e0c79a', 2),
    ) +
    sun(290, 30, 13),
  boast:
    room('#f4ead2', '#e0cd9e') +
    circle(108, 84, 82, '#f0dcae') +
    cat(104, 168, 1.12, {
      eyes: 'closed',
      mouth: 'grin',
      left: [94, 128],
      right: [172, 84],
    }) +
    trophy(176, 84, 1.25) +
    rays(176, 52, 38, GOLD, 9) +
    bubble(40, 28, 60, 36, 66, 62) +
    star(24, 28, 0.8, GOLD) +
    star(40, 28, 0.8, GOLD) +
    star(56, 28, 0.8, GOLD) +
    cat(240, 170, 0.62, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'flat',
      brows: 'sad',
    }) +
    cat(290, 170, 0.62, { ...GREY, eyes: 'sly', mouth: 'flat', look: -2 }),
  revenge:
    room('#e6dcdc', '#c4b0b0') +
    thought(64, 40, 108, 66, 86, 88) +
    cat(40, 68, 0.38, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      right: [62, 44],
      shadow: false,
    }) +
    drops([
      [66, 36, 0.8],
      [72, 46, 0.8],
      [66, 52, 0.7],
    ]) +
    cat(94, 68, 0.38, { eyes: 'cry', mouth: 'sad', shadow: false }) +
    cat(112, 170, 0.8, {
      eyes: 'sly',
      mouth: 'smirk',
      brows: 'angry',
      look: 2,
      right: [150, 118],
    }) +
    line('M150 118Q170 60 206 28', BARK, 3) +
    rect(204, 46, 74, 120, '#7a5a5a', 3) +
    rect(210, 52, 62, 114, '#5a4040', 2) +
    at(
      236,
      36,
      path('M-20 -20H20L15 12H-15Z', SLATE) + oval(0, -20, 20, 5, TEAR),
      1,
      -20,
    ) +
    cat(240, 168, 0.66, { ...WHITE, mouth: 'smile' }) +
    drops([
      [212, 60, 0.8],
      [220, 72, 0.6],
    ]),
  temptation:
    room('#f3e3de', '#dcbfb6') +
    circle(224, 84, 80, '#ecd5ce') +
    table(226, 168, 124, 48) +
    cake(226, 116, 1.7) +
    rays(226, 84, 56, GOLD, 12) +
    cat(82, 168, 1.06, {
      mouth: 'open',
      brows: 'sad',
      look: 2.5,
      left: [58, 134],
      right: [140, 126],
    }) +
    drops([
      [132, 48],
      [32, 52],
    ]) +
    drops([[92, 124, 0.7]]),
  forgive:
    room('#dde8ee', '#b9cfae') +
    circle(160, 82, 80, '#cfdfe7') +
    cat(112, 168, 1, { eyes: 'happy', mouth: 'smile', right: [178, 128] }) +
    cat(212, 168, 0.92, {
      ...WHITE,
      eyes: 'closed',
      brows: 'sad',
      mouth: 'sad',
      tears: true,
      left: [176, 130],
    }) +
    heart(164, 30, 1.8, RED) +
    at(280, 164, car(0, 0, 0.62), 1, 12) +
    circle(274, 163, 6, '#b9cfae') +
    circle(246, 170, 6, DARK) +
    circle(246, 170, 2.2, STONE) +
    line('M288 134l6 -8M298 140l9 -4', SLATE, 3),
  interrupt:
    room('#e4ebe0', '#c3d0bd') +
    cat(72, 170, 0.94, { mouth: 'flat', brows: 'sad', look: 2 }) +
    cat(156, 170, 0.8, { ...WHITE, mouth: 'flat', look: 1 }) +
    bubble(98, 32, 116, 44, 82, 62) +
    text(50, 20, [70, 58, 64], 10) +
    cat(256, 170, 1.05, {
      ...GINGER,
      mouth: 'grin',
      look: -2,
      left: [208, 104],
      right: [304, 104],
    }) +
    path(
      'M124 6L142 12L156 2L170 10H240L252 2L262 14L280 16L268 28L276 42L258 44L250 58L236 46H168L152 58L148 44L130 44L138 30Z',
      RED,
    ) +
    rect(166, 18, 74, 6, PAPER, 3) +
    rect(166, 31, 52, 6, PAPER, 3),
  exaggerate:
    room('#dfeaea', '#a9c19a') +
    circle(92, 88, 78, '#cfe0e0') +
    bubble(218, 50, 180, 86, 128, 98) +
    fish(214, 50, 3.4, CORAL) +
    cat(82, 168, 1.05, {
      mouth: 'grin',
      eyes: 'happy',
      left: [22, 92],
      right: [142, 98],
    }) +
    path('M176 140H228L222 170H182Z', SLATE) +
    oval(202, 140, 26, 5, '#9cc4d4') +
    fish(202, 137, 0.5, CORAL) +
    cat(282, 170, 0.6, { ...WHITE, eyes: 'sly', mouth: 'flat', look: -2 }),
  cooperate:
    room('#f4ead2', '#e0cd9e') +
    circle(140, 84, 82, '#f0dcae') +
    rect(206, 62, 120, 8, WOOD, 3) +
    jar(264, 62, 34, 28) +
    fish(264, 50, 0.6) +
    fish(264, 42, 0.5, CORAL) +
    cat(140, 172, 0.72, {
      ...GINGER,
      mouth: 'smile',
      eyes: 'happy',
      left: [122, 94],
      right: [158, 94],
    }) +
    cat(140, 94, 0.62, {
      mouth: 'grin',
      look: 2,
      right: [204, 46],
      shadow: false,
    }) +
    circle(122, 92, 4.5, '#d9925a') +
    circle(158, 92, 4.5, '#d9925a') +
    cat(56, 172, 0.7, { ...WHITE, mouth: 'grin', look: 2, right: [112, 146] }) +
    heart(56, 58, 1),
  fragile:
    room('#ebe4ee', '#cfc2d6') +
    circle(160, 84, 82, '#ded3e4') +
    cat(98, 168, 1.02, {
      mouth: 'flat',
      brows: 'sad',
      look: 2,
      left: [148, 150],
      right: [150, 142],
    }) +
    box(206, 152, 116, 96) +
    rect(148, 80, 116, 48, WOOD) +
    path(
      'M190 78H222Q222 104 208 106V122H218V127H194V122H204V106Q190 104 190 78Z',
      PAPER,
    ) +
    line('M208 80L203 88L210 93L205 100', RED, 3) +
    circle(150, 146, 6, NAVY) +
    circle(286, 160, 9, GOLD) +
    drops([
      [44, 56],
      [152, 44],
    ]) +
    line('M160 164H190M212 164H236', '#b5a5bf', 4),
  confess:
    room('#eee6da', '#cdb798') +
    circle(84, 84, 78, '#e3d7c4') +
    cat(84, 168, 1.02, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 2,
      tears: true,
      left: [66, 134],
      right: [140, 78],
    }) +
    table(176, 168, 74, 40) +
    jar(176, 128, 36, 40) +
    each(
      [
        [166, 124],
        [184, 125],
        [176, 121],
      ],
      ([x, y]) => circle(x, y, 2.4, BARK),
    ) +
    at(204, 124, rect(-14, -3, 28, 7, SLATE, 3), 1, 0) +
    each(
      [
        [132, 164],
        [146, 170],
        [122, 172],
        [70, 122],
        [96, 126],
      ],
      ([x, y]) => circle(x, y, 2.6, BARK),
    ) +
    cat(266, 168, 0.98, { ...GREY, look: -2, brows: 'sad', mouth: 'flat' }),
  mentor:
    room('#e4ebe0', '#c3d0bd') +
    circle(160, 84, 82, '#d5e0d0') +
    cat(78, 168, 1.05, {
      ...GREY,
      mouth: 'smile',
      look: 2,
      right: [150, 112],
      front: '',
      hat: glasses() + path('M38 88Q50 118 62 88Q50 94 38 88Z', PAPER),
    }) +
    cat(178, 170, 0.68, { mouth: 'grin', look: 2, right: [212, 118] }) +
    line('M226 170L252 34L278 170', BARK, 5) +
    rect(212, 40, 82, 80, PAPER, 3) +
    fish(254, 80, 1.3, CORAL) +
    line('M212 118L224 98', GOLD, 5),
  coincidence:
    room('#dfebe9', '#b7cfcb') +
    circle(160, 80, 82, '#cfe0dd') +
    cat(86, 170, 1, {
      shirt: RED,
      sleeve: '#ae4d3e',
      mouth: 'open',
      look: 2,
      left: [44, 128],
      hat: topHat,
    }) +
    cat(234, 170, 1, {
      ...WHITE,
      mouth: 'open',
      look: -2,
      right: [276, 128],
      hat: topHat,
    }) +
    each(
      [44, 276],
      (x) =>
        line(`M${x} 150V72`, BARK, 4) +
        path(
          `M${x - 34} 74Q${x - 28} 44 ${x} 42Q${x + 28} 44 ${x + 34} 74Q${x + 22} 66 ${x + 11} 73Q${x} 66 ${x - 11} 73Q${x - 22} 66 ${x - 34} 74Z`,
          GOLD,
        ),
    ) +
    circle(44, 128, 6, NAVY) +
    circle(276, 128, 6, CREAM) +
    line('M160 24V44M160 56V58', RED, 6) +
    line('M144 30l-8 -8M176 30l8 -8', RED, 4),
  inherit:
    room('#eee6da', '#cdb798') +
    rect(26, 10, 100, 106, GOLD, 4) +
    rect(34, 18, 84, 90, '#5c6484', 2) +
    move(
      'translate(46 32) scale(.6)',
      path('M6 126Q10 92 50 90Q90 92 94 126Z', DARK) +
        head(FURS.grey, { eyes: 'closed' }) +
        glasses(PAPER),
    ) +
    path('M94 18H118V46Z', DARK) +
    flower(40, 150, 20, CREAM) +
    flower(110, 150, 20, CREAM) +
    cat(180, 170, 0.8, {
      ...WHITE,
      ...SUIT,
      look: 2,
      mouth: 'smile',
      right: [220, 120],
    }) +
    line('M224 120H244M238 120V128M244 120V128', '#f0bf5a', 4) +
    circle(220, 120, 7, '#f0bf5a') +
    circle(220, 120, 3, CREAM) +
    cat(280, 170, 0.62, {
      brows: 'sad',
      mouth: 'smile',
      look: -2,
      left: [250, 126],
    }) +
    house(286, 74, 0.86) +
    rays(286, 50, 38, GOLD, 9, 3),
  deceive:
    room('#efe7d8', '#d5c4a4') +
    circle(214, 86, 80, '#e5d9c3') +
    path('M272 152V128Q272 106 294 106Q316 106 316 128V152Z', '#5c4330') +
    mouse(38, 168, 1.05) +
    mouse(86, 172, 1.05) +
    mouse(262, 170, 1.05) +
    cat(172, 170, 1.05, {
      shirt: '#b3b9c8',
      sleeve: '#98a0b3',
      trousers: '#b3b9c8',
      eyes: 'sly',
      mouth: 'smirk',
      look: -2,
      hat:
        circle(14, 8, 19, '#b3b9c8') +
        circle(86, 8, 19, '#b3b9c8') +
        circle(14, 8, 11, CORAL) +
        circle(86, 8, 11, CORAL) +
        line('M4 30Q50 6 96 30', '#b3b9c8', 7),
    }),
  skeptical:
    room('#e9e4ef', '#cdc3d8') +
    circle(90, 84, 78, '#dcd4e5') +
    cat(82, 168, 1.02, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'grin',
      right: [142, 100],
      left: [36, 98],
      hat: topHat,
    }) +
    at(
      146,
      98,
      path('M-7 -30H7V-18L16 0Q18 12 8 12H-8Q-18 12 -16 0L-7 -18Z', '#dcebf2') +
        path('M-14 -4H14L16 0Q18 12 8 12H-8Q-18 12 -16 0Z', '#8fc48a') +
        rect(-8, -36, 16, 8, BARK, 2),
    ) +
    star(176, 66, 0.9, GOLD) +
    star(122, 52, 0.7, GOLD) +
    star(176, 104, 0.6, GOLD) +
    cat(244, 168, 1.05, {
      eyes: 'sly',
      mouth: 'flat',
      look: -2,
      left: [226, 132],
      right: [262, 136],
      hat: line('M20 34L42 28', CREAM, 4.5) + line('M58 46L80 44', CREAM, 4.5),
    }) +
    question(292, 38, MAUVE),
  optimistic:
    room('#c9d3e0', '#a9b9ce') +
    cloud(60, 32, '#8795ad', 1.1) +
    cloud(130, 20, '#8795ad') +
    rain([
      [30, 62],
      [54, 80],
      [24, 110],
      [44, 134],
      [82, 60],
      [170, 50],
    ]) +
    thought(236, 58, 144, 92, 156, 86, '#fdf0cf') +
    sun(236, 44, 14) +
    path(
      'M168 90Q200 68 236 84T304 86Q304 104 270 104H196Q172 104 168 90Z',
      '#a9c19a',
    ) +
    flower(200, 92, 14, RED) +
    flower(272, 92, 14, CORAL) +
    cat(104, 170, 1.02, {
      eyes: 'happy',
      mouth: 'grin',
      left: [58, 124],
      right: [150, 124],
    }) +
    drops([
      [212, 150],
      [250, 140],
      [290, 152],
    ]),
  cautious:
    wide(-1000, 2320, '#cfdcea') +
    circle(210, 60, 56, '#dfe8f1') +
    wide(140, 1200, '#b9d5e3') +
    path('M-1000 128H120Q130 150 122 190H-1000Z', '#f4f7fa') +
    line(
      'M222 160L240 150L254 164L276 152M240 150L236 142M254 164L258 176M150 168L172 164',
      PAPER,
      3,
    ) +
    path(
      'M268 168Q270 154 292 154Q316 156 314 168Q300 178 286 176Q270 176 268 168Z',
      '#5d8fab',
    ) +
    tree(24, 130, 1.3, '#9db8ac') +
    cat(94, 140, 0.96, {
      brows: 'sad',
      mouth: 'flat',
      look: 2,
      kick: true,
      left: [56, 98],
      right: [150, 88],
      shadow: false,
    }) +
    line('M150 82L196 150', BARK, 5) +
    circle(150, 88, 6, NAVY) +
    drops([
      [146, 36],
      [48, 40],
    ]),
  gratitude:
    room('#f4ead2', '#e0cd9e') +
    circle(160, 82, 82, '#f0dcae') +
    cat(104, 168, 0.72, {
      eyes: 'happy',
      mouth: 'grin',
      right: [158, 118],
      left: [84, 136],
      front: line('M42 121V127', PAPER, 14),
    }) +
    flower(162, 122, 24, RED, 1.4) +
    flower(150, 124, 18, GOLD, 1.2) +
    flower(174, 124, 18, MAUVE, 1.2) +
    path('M146 116H178L166 142H158Z', PAPER) +
    circle(156, 128, 5, NAVY) +
    cat(228, 168, 1.05, {
      ...WHITE,
      shirt: PAPER,
      sleeve: '#e6e2d8',
      trousers: SKY,
      eyes: 'happy',
      mouth: 'smile',
      left: [204, 136],
      hat: rect(28, 6, 44, 18, PAPER, 5) + line('M50 9V21M44 15H56', RED, 4),
    }) +
    heart(126, 46, 1.2, RED) +
    heart(154, 28, 0.9) +
    heart(104, 24, 0.7),
  humiliate:
    room('#f0e4e0', '#d8bdb5') +
    path(
      'M-1000 -20H1320V18Q280 34 240 18Q200 34 160 18Q120 34 80 18Q40 34 0 18H-1000Z',
      RED,
    ) +
    path('M100 180L70 26H250L220 180Z', '#f6eedd') +
    rect(84, 146, 152, 40, WOOD, 3) +
    cat(160, 148, 0.86, {
      eyes: 'closed',
      brows: 'sad',
      mouth: 'sad',
      tears: true,
      left: [146, 122],
      right: [174, 122],
      shadow: false,
      hat:
        path(
          'M14 24Q4 0 28 -2Q38 -16 54 -8Q78 -12 80 6Q96 12 86 28Q82 44 74 30Q66 24 60 34Q52 44 44 28Q34 24 30 36Q20 42 14 24Z',
          PAPER,
        ) + circle(50, -10, 6, RED),
    }) +
    cat(38, 176, 0.72, {
      ...GINGER,
      eyes: 'happy',
      mouth: 'grin',
      right: [84, 122],
    }) +
    cat(284, 176, 0.72, {
      ...WHITE,
      eyes: 'happy',
      mouth: 'grin',
      left: [238, 122],
    }),
  reconcile:
    room('#ebe4ee', '#cfc2d6') +
    circle(160, 82, 82, '#ded3e4') +
    at(
      160,
      46,
      heart(0, 0, 3.2, RED) +
        line('M0 -14L-5 -4L5 6L-2 16L0 28', '#ded3e4', 3) +
        rect(-15, -3, 30, 9, '#ecd2b0', 4) +
        rect(-13, 11, 26, 8, '#ecd2b0', 4),
    ) +
    cat(88, 168, 1, { eyes: 'closed', mouth: 'smile', right: [160, 126] }) +
    cat(232, 168, 1, {
      ...GINGER,
      eyes: 'closed',
      mouth: 'smile',
      left: [160, 126],
    }),
  suspicious:
    room('#eee6da', '#cdb798') +
    circle(80, 84, 78, '#e3d7c4') +
    cat(78, 168, 1.02, {
      eyes: 'sly',
      brows: 'angry',
      mouth: 'flat',
      look: 2,
      right: [140, 100],
      hat:
        path('M20 26Q22 -4 50 -6Q78 -4 80 26Z', WOOD) +
        rect(8, 22, 84, 7, BARK, 3.5),
    }) +
    line('M140 104L146 92', BARK, 6) +
    `<circle cx="153" cy="76" r="17" fill="#ffffff88" stroke="${DARK}" stroke-width="5"/>` +
    line(
      'M200 126V78Q200 54 222 54Q244 54 244 78V126M211 126V62M222 126V54M233 126V62',
      GOLD,
      3,
    ) +
    rect(194, 124, 56, 8, GOLD, 3) +
    line('M222 54V44', GOLD, 3) +
    table(222, 168, 70, 36) +
    cat(286, 170, 0.76, { ...WHITE, eyes: 'closed', mouth: 'smirk' }) +
    path(
      'M300 104L318 92Q320 104 306 110ZM270 108L254 100Q256 112 266 114Z',
      '#6fa6c4',
    ) +
    path(
      'M236 148Q246 140 252 146Q246 154 236 148ZM196 170Q206 162 212 168Q206 176 196 170Z',
      '#6fa6c4',
    ),
  disguise:
    room('#eee6da', '#cdb798') +
    rect(26, 26, 92, 116, '#ecd2a0', 2) +
    rect(36, 38, 72, 66, PAPER, 1) +
    move(
      'translate(41 40) scale(.62)',
      head(FURS.navy, { eyes: 'sly', mouth: 'smirk' }),
    ) +
    rect(42, 114, 60, 7, RED, 3) +
    rect(52, 127, 40, 6, '#c79a55', 3) +
    circle(214, 84, 80, '#e3d7c4') +
    cat(212, 168, 1.1, {
      shirt: WOOD,
      sleeve: BARK,
      trousers: DARK,
      look: -2,
      mouth: 'flat',
      front:
        path('M40 84L50 98L60 84L64 116H36Z', '#d3aa7c') +
        rect(32, 104, 36, 5, BARK),
      hat:
        glasses() +
        path('M50 74Q36 66 24 78Q36 86 50 79Q64 86 76 78Q64 66 50 74Z', BARK) +
        path('M20 26Q22 -4 50 -6Q78 -4 80 26Z', SLATE) +
        rect(4, 22, 92, 8, DARK, 4),
    }) +
    question(294, 40, MAUVE),
  vulnerable:
    wide(-1000, 2320, '#5a6484') +
    circle(160, 60, 200, '#66719280') +
    wide(148, 1200, '#48526f') +
    circle(258, 30, 15, '#f3ecd0') +
    each(
      [
        [14, 1.9],
        [82, 1.5],
        [246, 1.6],
        [310, 2],
      ],
      ([x, s]) =>
        path(
          `M${x} ${150 - 84 * s}L${x + 26 * s} 156H${x - 26 * s}Z`,
          '#363f5a',
        ),
    ) +
    each(
      [
        [24, 112],
        [84, 126],
        [240, 122],
        [298, 106],
      ],
      ([x, y]) =>
        at(
          x,
          y,
          path('M-16 -6L-3 0Q-6 8 -13 5ZM16 -6L3 0Q6 8 13 5Z', '#f0bf5a'),
        ),
    ) +
    oval(160, 168, 62, 10, '#66719c') +
    cat(160, 168, 0.62, {
      ...WHITE,
      brows: 'sad',
      mouth: 'sad',
      left: [150, 146],
      right: [170, 146],
    }) +
    line('M128 112l-7 -4M126 124h-8M192 112l7 -4M194 124h8', CREAM, 3),
  overlook:
    room('#ebe4ee', '#cfc2d6') +
    circle(142, 84, 82, '#ded3e4') +
    cat(142, 168, 1.12, {
      brows: 'sad',
      mouth: 'flat',
      look: 3,
      left: [94, 120],
      right: [196, 122],
      hat: move(
        'translate(0 -42)',
        path(
          'M16 57A15 15 0 1 0 46 57A15 15 0 1 0 16 57ZM54 57A15 15 0 1 0 84 57A15 15 0 1 0 54 57Z',
          '#dcebf2',
        ) + glasses(RED),
      ),
    }) +
    question(56, 50, MAUVE) +
    question(228, 44, MAUVE) +
    table(262, 170, 96, 44) +
    rect(226, 98, 32, 28, TEAL, 2) +
    rect(264, 104, 12, 22, GOLD, 2) +
    rect(278, 96, 12, 30, RED, 2) +
    rect(240, 140, 40, 14, BARK, 2) +
    circle(260, 147, 2.5, GOLD),
  eager:
    room('#f4ead2', '#e0cd9e') +
    circle(110, 84, 80, '#f0dcae') +
    cat(106, 158, 1.05, {
      mouth: 'grin',
      look: 2.5,
      left: [46, 96],
      right: [164, 92],
      shadow: false,
    }) +
    shade(106, 172, 34) +
    line('M62 168l-6 6M150 168l6 6M30 72l-8 -6M26 90h-10', GOLD, 4) +
    star(40, 44, 0.9, GOLD) +
    star(160, 34, 0.9, GOLD) +
    cat(270, 170, 0.94, {
      ...WHITE,
      mouth: 'smile',
      eyes: 'happy',
      left: [222, 116],
    }) +
    box(206, 122, 44, 40, RED) +
    rect(202, 82, 9, 40, '#f0bf5a') +
    line(
      'M206 80Q190 66 188 76Q190 84 206 80Q222 66 224 76Q222 84 206 80',
      '#f0bf5a',
      4,
    ),
  provoke:
    room('#e4ebe0', '#c3d0bd') +
    circle(224, 84, 80, '#d5e0d0') +
    oval(236, 146, 70, 26, '#8d95a8') +
    line('M298 152Q320 150 312 130', '#8d95a8', 11) +
    move(
      'translate(146 68) scale(1.02)',
      head(FURS.grey, { eyes: 'sly', brows: 'angry', mouth: 'sad', look: -2 }),
    ) +
    oval(190, 168, 16, 7, '#8d95a8') +
    oval(224, 170, 16, 7, '#8d95a8') +
    cat(62, 168, 0.84, {
      eyes: 'sly',
      mouth: 'smirk',
      look: 2,
      right: [102, 118],
    }) +
    line('M92 122L156 108', BARK, 5) +
    line('M218 48l8 -12M232 56l13 -7M206 42v-14', RED, 5),
  astonish:
    room('#d9d3e6', '#a9a0c0') +
    circle(94, 78, 78, '#c8c0da') +
    cat(76, 168, 0.96, {
      ...GREY,
      shirt: DARK,
      sleeve: '#2e3244',
      trousers: DARK,
      eyes: 'happy',
      mouth: 'grin',
      left: [32, 104],
      right: [126, 128],
      hat: topHat,
    }) +
    line('M32 108L18 78', DARK, 4) +
    star(16, 70, 0.9, '#f5cf6b') +
    path('M124 124H176L170 164H130Z', DARK) +
    oval(150, 124, 34, 6, '#2e3244') +
    fish(150, 96, 1.2, CORAL, 90) +
    fish(130, 58, 1, GOLD, 50) +
    fish(172, 54, 1, SKY, 130) +
    star(150, 24, 1.2, '#f5cf6b') +
    star(108, 34, 0.8, '#f5cf6b') +
    star(196, 28, 0.8, '#f5cf6b') +
    cat(226, 172, 0.76, {
      mouth: 'open',
      look: -2,
      left: [200, 100],
      right: [254, 100],
    }) +
    cat(286, 172, 0.7, {
      ...WHITE,
      mouth: 'open',
      look: -2,
      left: [262, 108],
      right: [312, 108],
    }),
  cling:
    wide(-1000, 2320, '#cfdcea') +
    cloud(66, 150, PAPER, 0.9) +
    cloud(270, 160, PAPER, 1.1) +
    cloud(262, 36, PAPER, 0.7) +
    path('M-1000 -20H40Q60 60 44 200H-1000Z', BARK) +
    path('M40 40Q120 26 222 42L226 50Q130 44 44 62Z', BARK) +
    oval(214, 38, 16, 8, SAGE) +
    oval(232, 50, 14, 7, SAGE) +
    oval(100, 28, 14, 7, SAGE) +
    at(
      154,
      178,
      cat(0, 0, 0.94, {
        brows: 'sad',
        mouth: 'open',
        shadow: false,
        left: [-26, -132],
        right: [26, -134],
      }),
      1,
      6,
    ) +
    circle(141, 44, 6, NAVY) +
    circle(193, 49, 6, NAVY) +
    line('M92 104l-9 -5M92 120h-10M222 112l9 -5M222 128h10', SLATE, 4) +
    drops([
      [102, 78],
      [218, 84],
    ]),
  lure:
    room('#e4ebe0', '#b7c9a4') +
    tree(24, 150, 1.6) +
    cat(52, 168, 0.92, {
      eyes: 'sly',
      mouth: 'smirk',
      look: 2,
      right: [94, 120],
    }) +
    line('M90 124L182 24', BARK, 4.5) +
    line('M182 24V62', SLATE, 2) +
    fish(184, 74, 1.1, CORAL) +
    rays(184, 74, 28, GOLD, 8, 3, 6) +
    path('M120 164V120H188V164', '#5c4330') +
    line(
      'M120 164V112M137 164V112M154 164V112M171 164V112M188 164V112M116 112H192M116 165H192',
      SLATE,
      4,
    ) +
    cat(262, 170, 0.84, {
      ...WHITE,
      mouth: 'grin',
      look: -2,
      left: [222, 104],
    }) +
    heart(262, 38, 1.1) +
    line('M300 150H314M298 162H316', '#8fa77c', 4),
  obsession:
    room('#f0e4e0', '#d8bdb5') +
    each(
      [
        [42, 44],
        [278, 44],
      ],
      ([x, y]) =>
        rect(x - 28, y - 22, 56, 46, GOLD, 2) +
        rect(x - 23, y - 17, 46, 36, PAPER, 1) +
        yarn(x, y + 1, 12, RED),
    ) +
    cat(160, 168, 1.02, {
      eyes: 'happy',
      mouth: 'smile',
      left: [138, 132],
      right: [182, 132],
      shirt: RED,
      sleeve: '#ae4d3e',
      hat: yarn(50, 4, 15, RED),
    }) +
    yarn(160, 136, 19, RED) +
    circle(140, 136, 6, NAVY) +
    circle(180, 136, 6, NAVY) +
    each(
      [
        [22, 160, 16],
        [58, 164, 13],
        [40, 136, 13],
        [88, 166, 10],
        [232, 166, 11],
        [266, 160, 17],
        [300, 162, 14],
        [284, 132, 14],
      ],
      ([x, y, r]) => yarn(x, y, r, RED),
    ),
}
