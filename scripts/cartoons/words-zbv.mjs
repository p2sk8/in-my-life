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
  coin,
  heart,
  star,
  clock,
  tri,
  at,
  tick,
  cross,
  arrow,
  bubble,
  thought,
  table,
  house,
  tree,
  car,
  sun,
  moon,
  crown,
  glasses,
  DOCTOR,
  stage,
  dash,
  book,
  lens,
  mug,
  cloud,
  rain,
  horn,
  flower,
  suitcase,
  boat,
} from './art.mjs'
import { dotted, ring, curve, note, palm, plane, umbrellaUp } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZBV = {
  entity: stage(
    'mint',
    0,
    // Solid real 3D cube on a pedestal with shadow and green tick, beside a faded ghost outline crossed out.
    rect(128, 134, 82, 18, STONE, 4),
    oval(169, 134, 28, 6, '#00000022'),
    path('M138 78L169 62L200 78L169 94Z', '#7cc0c2'),
    path('M138 78L169 94V130L138 114Z', TEAL),
    path('M169 94L200 78V114L169 130Z', '#396d6e'),
    tick(169, 40, 1.1, SAGE),
    // Faint non-real dotted outline crossed out on the right
    dotted('M240 84H284V128H240Z', SLATE, 3),
    cross(262, 106, 0.85, RED),
    cat(66, 172, 0.9, { ...HAPPY, look: 3, right: [122, 106] }),
  ),
  tumor: stage(
    'rose',
    0,
    // Orderly grid of pale healthy cells on left while an irregular dark abnormal cell cluster bulges on right.
    rect(120, 26, 180, 122, '#f7e6e2', 10),
    each([0, 1, 2], (r) =>
      each(
        [0, 1, 2],
        (c) =>
          circle(144 + c * 28, 52 + r * 34, 11, '#a9cbd8') +
          circle(144 + c * 28, 52 + r * 34, 4, TEAL),
      ),
    ),
    // Irregular uncontrolled dark mass on the right
    circle(244, 82, 18, '#7c3952'),
    circle(266, 70, 15, '#99415c'),
    circle(268, 98, 17, '#6d2d46'),
    circle(248, 108, 14, '#8d3b54'),
    circle(232, 94, 13, '#99415c'),
    circle(254, 88, 5, CORAL),
    circle(270, 96, 4.5, CORAL),
    cat(62, 172, 0.88, {
      ...SAD,
      eyes: 'open',
      hat: glasses(DARK),
      look: 3,
      right: [112, 108],
    }),
    lens(220, 96, 0.8, 38),
  ),
  paradigm: stage(
    'lilac',
    0,
    // Cat looking through a big structured golden lens/framework grid at the world (sun, tree, house).
    house(262, 148, 0.72, PAPER, RED),
    tree(214, 148, 0.72, SAGE),
    sun(272, 42, 14),
    // Big golden conceptual frame/lens held between cat and world
    rect(144, 28, 40, 118, '#f6d65844', 8),
    `<rect x="144" y="28" width="40" height="118" rx="8" fill="none" stroke="${GOLD}" stroke-width="5"/>`,
    line('M164 28V146M144 68H184M144 108H184', GOLD, 2.5),
    cat(72, 172, 0.9, {
      ...HAPPY,
      hat: glasses(GOLD),
      look: 3,
      right: [138, 104],
    }),
  ),
  psychology: stage(
    'blue',
    0,
    // Glowing mind cloud with brain-swirl connected by arrows to happy and sad faces, studied by a cat.
    thought(198, 50, 128, 60, 130, 88, PAPER),
    // Stylized brain swirl inside thought cloud
    oval(188, 50, 18, 14, CORAL),
    oval(208, 50, 18, 14, CORAL),
    curve('M182 44Q190 50 182 56M214 44Q206 50 214 56', '#ae4d3e', 2.5),
    arrow(170, 80, 152, 102, TEAL, 3.5),
    arrow(226, 80, 244, 102, RED, 3.5),
    // Happy mask and sad mask below
    circle(144, 126, 18, GOLD),
    line('M136 122h4M148 122h4M136 132Q144 138 152 132', DARK, 2.6),
    circle(252, 126, 18, SKY),
    line('M244 122h4M256 122h4M244 134Q252 128 260 134', DARK, 2.6),
    cat(66, 172, 0.9, {
      eyes: 'open',
      mouth: 'smile',
      hat: glasses(DARK),
      look: 3,
      right: [118, 114],
    }),
  ),
  diagnostic: stage(
    'mint',
    0,
    // Doctor cat using a lens to find the exact broken gear/cause inside a car, with a ticked checklist.
    car(224, 152, 1.35, RED),
    // Open hood popup showing the red problem gear discovered
    circle(190, 90, 22, PAPER),
    ring(190, 90, 22, RED, 3.5),
    circle(190, 90, 9, RED),
    circle(190, 90, 3.5, PAPER),
    cat(76, 172, 0.9, {
      ...DOCTOR,
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [148, 106],
    }),
    lens(168, 94, 0.78, 44),
  ),
  continuity: stage(
    'sky',
    0,
    // Bright unbroken infinity ribbon loop floating cleanly above the walking cat.
    curve(
      'M46 58C46 18 116 18 160 58C204 98 274 98 274 58C274 18 204 18 160 58C116 98 46 98 46 58Z',
      GOLD,
      10,
    ),
    curve(
      'M46 58C46 18 116 18 160 58C204 98 274 98 274 58C274 18 204 18 160 58C116 98 46 98 46 58Z',
      RED,
      4,
    ),
    tri(152, 20, 168, 26, 156, 38, RED),
    cat(160, 174, 0.62, { ...HAPPY, look: 2 }),
  ),
  variability: stage(
    'blue',
    0,
    // Mean line with 5 dots scattered at widely varying heights above and below, with vertical distance bars.
    rect(16, 20, 200, 128, PAPER, 8),
    dotted('M28 84H204', SLATE, 3),
    each(
      [
        [46, 40, RED],
        [80, 122, CORAL],
        [114, 62, GOLD],
        [148, 134, RED],
        [182, 48, TEAL],
      ],
      ([x, y, c]) => line(`M${x} 84V${y}`, c, 3.5) + circle(x, y, 7, c),
    ),
    cat(268, 172, 0.88, {
      eyes: 'open',
      mouth: 'open',
      look: -3,
      left: [222, 112],
    }),
  ),
  notation: stage(
    'sand',
    0,
    // Parchment sheet showing musical staff notes on top and math sign symbols below, cat writing.
    rect(124, 18, 176, 132, PAPER, 6),
    // Top: music staff + notes
    each([40, 49, 58, 67], (y) => line(`M140 ${y}H284`, STONE, 2)),
    note(164, 52, NAVY, 0.9),
    note(206, 44, RED, 0.9),
    note(248, 56, TEAL, 0.9),
    // Bottom: math symbols (plus, minus, times, equals)
    line('M150 112H170M160 102V122', TEAL, 4.5),
    line('M186 112H206', CORAL, 4.5),
    line('M222 104L238 120M238 104L222 120', GOLD, 4.5),
    line('M254 107H274M254 117H274', NAVY, 4.5),
    cat(62, 172, 0.9, { ...HAPPY, look: 3, right: [120, 116] }),
  ),
  mathematical: stage(
    'green',
    0,
    // Chalkboard with right triangle, circle with radius, and plus/equals geometry symbols.
    rect(16, 18, 204, 122, WOOD, 5),
    rect(22, 24, 192, 110, '#3f6457', 2),
    // Right triangle with right-angle square
    line('M42 114H102L42 54Z', GOLD, 4),
    line('M42 102H54V114', GOLD, 2.5),
    // Circle with radius line
    ring(158, 64, 24, SKY, 4),
    line('M158 64H182', CORAL, 3.5),
    circle(158, 64, 3.5, PAPER),
    // Plus & equals bars below
    line('M128 112H144M136 104V120M156 108H172M156 116H172', PAPER, 3.5),
    cat(268, 174, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
      left: [222, 110],
    }),
  ),
  likelihood: stage(
    'gold',
    0,
    // Spinner wheel where 3/4 is bright sunny gold (high chance) and 1/4 is rainy grey!
    circle(204, 88, 56, '#f6d658'),
    path('M204 88V32A56 56 0 0 1 260 88Z', '#aeb9c8'),
    ring(204, 88, 56, BARK, 5),
    sun(180, 96, 14),
    cloud(228, 66, SLATE, 0.42),
    // Pointer arrow at top
    tri(196, 20, 212, 20, 204, 36, RED),
    circle(204, 88, 6, DARK),
    cat(72, 172, 0.92, { ...HAPPY, look: 3, right: [130, 108] }),
  ),
  comparable: stage(
    'mint',
    0,
    // Balanced scale with a red apple on one side and a golden pear on the other — level and similar!
    line('M192 48V148', BARK, 5),
    rect(166, 146, 52, 8, BARK, 3),
    line('M126 60H258', BARK, 5),
    // Left pan: red apple
    line('M126 60L110 98M126 60L142 98', SLATE, 2.5),
    path('M104 98H148Q126 116 104 98Z', GOLD),
    circle(126, 86, 12, RED),
    line('M126 74V68', BARK, 2.5),
    // Right pan: gold/green pear
    line('M258 60L242 98M258 60L274 98', SLATE, 2.5),
    path('M236 98H280Q258 116 236 98Z', GOLD),
    circle(258, 88, 11, SAGE),
    circle(258, 77, 7, SAGE),
    arrow(182, 40, 150, 40, RED, 3.5),
    arrow(202, 40, 234, 40, RED, 3.5),
    cat(60, 172, 0.88, { ...HAPPY, look: 3, right: [104, 118] }),
  ),
  magnitude: stage(
    'sky',
    0,
    // Tiny house on the left compared to a colossal planet/boulder with huge vertical height arrows!
    house(52, 150, 0.42, PAPER, RED),
    // Giant looming sphere/mountain filling the right side
    circle(224, 96, 68, TEAL),
    circle(204, 72, 18, '#6faeb0'),
    arrow(132, 78, 132, 28, RED, 5),
    arrow(132, 108, 132, 154, RED, 5),
    cat(94, 172, 0.68, { eyes: 'open', mouth: 'open', look: 3 }),
  ),
  inclusion: stage(
    'rose',
    0,
    // Warm dashed circle of 3 cats welcoming a 4th cat from the outside with an inward arrow and heart.
    dotted('M124 102A94 64 0 1 0 306 102A94 64 0 1 0 124 102', RED, 3.5),
    cat(170, 154, 0.62, { ...GINGER, ...HAPPY, shadow: false }),
    cat(224, 154, 0.62, { ...WHITE, ...HAPPY, shadow: false }),
    cat(274, 154, 0.62, { ...GREY, ...HAPPY, shadow: false }),
    heart(224, 52, 1.1, CORAL),
    // Navy cat stepping inside along the welcoming arrow
    arrow(90, 96, 134, 96, RED, 5.5),
    cat(54, 172, 0.8, { ...GRIN, look: 3, right: [98, 118] }),
  ),
  inference: stage(
    'blue',
    0,
    // Clues on left (wet umbrella + blue puddles) -> arrow -> cat's thought cloud deducing rain!
    rect(16, 48, 86, 86, PAPER, 8),
    umbrellaUp(59, 86, 0.58, RED),
    oval(42, 122, 14, 4, TEAR),
    oval(76, 124, 16, 4.5, TEAR),
    arrow(110, 90, 148, 90, NAVY, 5),
    cat(206, 172, 0.88, { ...HAPPY, hat: glasses(DARK), look: -2 }),
    thought(246, 44, 102, 56, 224, 86),
    cloud(246, 36, SLATE, 0.6),
    rain([
      [232, 50],
      [246, 52],
      [260, 50],
    ]),
  ),
  non: stage(
    'rose',
    0,
    // Huge bold red prohibition symbol (circle with diagonal slash) over a bright star, cat pointing.
    circle(206, 88, 52, PAPER),
    star(206, 88, 2.2, GOLD),
    ring(206, 88, 52, RED, 10),
    line('M170 52L242 124', RED, 10),
    cat(74, 172, 0.92, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 3,
      right: [130, 106],
    }),
  ),
  consciousness: stage(
    'gold',
    0,
    // Left dark sleep cloud with crescent moon -> arrow -> bright sun & wide-awake stretching cat!
    rect(16, 24, 84, 72, '#5e6b91', 10),
    moon(58, 58, 18),
    arrow(110, 60, 148, 60, RED, 5),
    sun(268, 42, 18),
    cat(206, 172, 0.96, {
      eyes: 'open',
      mouth: 'grin',
      left: [148, 106],
      right: [264, 106],
    }),
    star(158, 44, 0.8, GOLD),
    star(244, 78, 0.7, GOLD),
  ),
  disturbance: stage(
    'grey',
    0,
    // Navy cat covering its ears in annoyance behind its book table while megaphone blasts noise!
    cat(90, 170, 0.84, {
      eyes: 'cry',
      brows: 'angry',
      mouth: 'open',
      left: [52, 92],
      right: [128, 92],
    }),
    table(90, 174, 90, 32),
    book(90, 142, 0.58, TEAL),
    horn(266, 78, 1.35, 180),
    line('M222 56L198 44L206 62L182 54', RED, 4),
    line('M222 80L194 80L204 92L178 90', GOLD, 4),
    line('M222 104L198 116L206 102L182 112', RED, 4),
  ),
  validity: stage(
    'green',
    0,
    // Accurate ruler aligned squarely to both ends of a wooden block with a big green tick!
    rect(134, 48, 134, 42, WOOD, 5),
    rect(134, 98, 134, 22, GOLD, 3),
    each([148, 168, 188, 208, 228, 248], (x) =>
      line(`M${x} 98V110`, BARK, 2.5),
    ),
    dotted('M134 40V128M268 40V128', NAVY, 3),
    tick(201, 28, 1.25, SAGE),
    cat(66, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [122, 108],
    }),
  ),
  periodic: stage(
    'lilac',
    0,
    // Timeline board on right with 3 evenly spaced recurring peaks under a clock, cat on left.
    rect(112, 38, 192, 96, PAPER, 8),
    line('M124 108H292', SLATE, 3),
    curve(
      'M126 108Q142 108 152 68Q162 108 178 108H190Q206 108 216 68Q226 108 242 108H254Q270 108 280 68Q288 108 294 108',
      TEAL,
      4.5,
    ),
    each([152, 216, 280], (x) => star(x, 62, 0.7, GOLD)),
    clock(276, 24, 16),
    cat(58, 172, 0.86, { ...HAPPY, look: 3, right: [106, 114] }),
  ),
  modification: stage(
    'sand',
    0,
    // Small red car on left -> arrow -> same red car on right upgraded with a shiny gold roof rack!
    car(64, 114, 0.9, RED),
    arrow(110, 96, 146, 96, NAVY, 5),
    car(216, 114, 0.9, RED),
    // Small gold modification added on top of the car roof
    rect(198, 70, 36, 8, GOLD, 3),
    line('M204 78V84M228 78V84', GOLD, 3.5),
    star(216, 52, 0.9, GOLD),
    cat(274, 174, 0.74, { ...HAPPY, look: -3, left: [236, 122] }),
  ),
  initiate: stage(
    'mint',
    0,
    // Cat pressing a big glowing green PLAY-triangle button, making gears/lights start moving forward!
    rect(126, 76, 64, 64, DARK, 12),
    circle(158, 108, 24, SAGE),
    tri(150, 96, 150, 120, 172, 108, PAPER),
    arrow(198, 108, 246, 108, RED, 5),
    circle(270, 108, 18, GOLD),
    circle(270, 108, 6, PAPER),
    star(270, 68, 0.9, GOLD),
    cat(66, 172, 0.9, { ...GRIN, look: 3, right: [148, 108] }),
  ),
  autonomy: stage(
    'sky',
    0,
    // Snipped puppet strings floating away above while proud cat steers its own open teal boat!
    rect(118, 14, 84, 8, BARK, 3),
    line('M134 22V44M186 22V44', SLATE, 2.5),
    dash('M128 52l12 -6M180 52l12 -6', RED, 3),
    cat(160, 146, 0.66, {
      ...GRIN,
      left: [122, 108],
      right: [198, 108],
      shadow: false,
    }),
    path('M94 128H226L208 158H112Z', TEAL),
    rect(92, 124, 136, 7, GOLD, 3),
    star(64, 58, 1, GOLD),
    star(258, 52, 0.9, GOLD),
  ),
  inhibit: stage(
    'rose',
    0,
    // Row of bright teal balls rolling right, stopped cold by a heavy red barrier gate held down by cat.
    each([34, 62, 90, 118], (x) => circle(x, 128, 12, TEAL)),
    arrow(34, 96, 116, 96, TEAL, 4.5),
    // Tall heavy red barrier wall blocking them
    rect(142, 48, 18, 104, RED, 4),
    cross(151, 32, 0.85, RED),
    // Only one tiny slow dot past the barrier
    dotted('M174 128H210', SLATE, 3),
    cat(246, 172, 0.9, {
      eyes: 'open',
      mouth: 'flat',
      look: -3,
      left: [164, 106],
    }),
  ),
  consonant: stage(
    'blue',
    0,
    // Sharp percussive speech sounds: cat making crisp diamond/chevron clicks (distinct from vowel's open circles).
    cat(78, 172, 0.94, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [128, 122],
    }),
    // Crisp sharp diamond/chevron sound bursts
    path('M162 84L176 98L162 112L148 98Z', RED),
    path('M204 62L220 78L204 94L188 78Z', NAVY),
    path('M248 84L264 100L248 116L232 100Z', TEAL),
    path('M206 108L220 122L206 136L192 122Z', GOLD),
    line('M136 96L144 92L136 104', SLATE, 3),
  ),
  scenario: stage(
    'lilac',
    0,
    // Cat imagining a 3-step storyboard plan in a big thought strip: suitcase -> plane -> sunny palm!
    cat(58, 174, 0.78, { ...HAPPY, look: 2 }),
    thought(184, 64, 246, 84, 92, 116),
    // Panel 1: suitcase
    rect(72, 34, 64, 58, '#edf2f7', 5),
    suitcase(104, 82, 0.65, BARK),
    arrow(138, 64, 150, 64, RED, 3.5),
    // Panel 2: plane
    rect(152, 34, 64, 58, '#dcebf2', 5),
    plane(184, 62, 0.36, -12),
    arrow(218, 64, 230, 64, RED, 3.5),
    // Panel 3: palm beach
    rect(232, 34, 64, 58, '#fff4dc', 5),
    palm(264, 88, 0.52),
    sun(246, 48, 7),
  ),
  conditional: stage(
    'sand',
    0,
    // Branching decision diamond (rain cloud ?) leading to umbrella (top branch) or sun (bottom branch).
    // Diamond decision node
    path('M136 86L172 52L208 86L172 120Z', GOLD),
    cloud(172, 88, PAPER, 0.45),
    // Upper branch: tick -> umbrella
    arrow(204, 72, 244, 48, TEAL, 4),
    umbrellaUp(274, 56, 0.46, RED),
    tick(228, 44, 0.65, SAGE),
    // Lower branch: cross -> sun
    arrow(204, 100, 244, 124, RED, 4),
    sun(274, 126, 13),
    cross(228, 128, 0.55, RED),
    cat(64, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [120, 104],
    }),
  ),
  contrary: stage(
    'blue',
    0,
    // Two opposite scenes: left cat walking left under moon vs right cat walking right under sun!
    rect(-1000, -1000, 1160, 2320, '#96a5c7'),
    rect(-1000, 150, 1160, 1200, '#7282ab'),
    rect(160, -1000, 1160, 2320, '#f4ead2'),
    rect(160, 150, 1160, 1200, '#e0cd9e'),
    moon(48, 40, 16),
    arrow(128, 64, 56, 64, PAPER, 5),
    cat(80, 172, 0.84, { ...GREY, eyes: 'open', mouth: 'flat', look: -3 }),
    sun(272, 40, 16),
    arrow(192, 64, 264, 64, RED, 5),
    cat(240, 172, 0.84, { ...HAPPY, look: 3 }),
  ),
  discrete: stage(
    'mint',
    0,
    // Four distinctly separated colorful stepping blocks with wide clear gaps between them.
    each(
      [
        [38, RED],
        [106, GOLD],
        [174, TEAL],
        [242, MAUVE],
      ],
      ([x, c]) => rect(x, 122, 42, 30, c, 6),
    ),
    // Clear gap markers between blocks
    each([92, 160, 228], (x) => dotted(`M${x} 102V162`, SLATE, 2.5)),
    cat(127, 122, 0.68, { ...HAPPY, shadow: false }),
  ),
  morphological: stage(
    'green',
    0,
    // Cutaway structural forms of a spiral seashell and a branching tree root/leaf diagram studied by cat.
    rect(122, 22, 178, 124, PAPER, 8),
    // Left: spiral shell structure
    circle(168, 84, 30, '#f3d8b8'),
    curve(
      'M168 84m-4 0a4 4 0 1 1 8 0a10 10 0 1 1 -20 0a18 18 0 1 1 36 0',
      BARK,
      3.5,
    ),
    // Right: branching plant cross-section structure
    line('M254 128V46M254 96L230 74M254 80L278 58M254 114L276 96', SAGE, 4.5),
    each(
      [
        [230, 74],
        [278, 58],
        [276, 96],
        [254, 46],
      ],
      ([x, y]) => circle(x, y, 5, TEAL),
    ),
    cat(62, 172, 0.9, {
      eyes: 'open',
      mouth: 'smile',
      hat: glasses(DARK),
      look: 3,
      right: [116, 108],
    }),
  ),
  effectiveness: stage(
    'gold',
    0,
    // Cat's garden bursting with lush flowers + full 5-star gold meter and big green tick!
    flower(152, 152, 54, CORAL, 1.2),
    flower(196, 152, 66, RED, 1.3),
    flower(242, 152, 50, MAUVE, 1.2),
    // 5 full gold stars + tick across top
    each([0, 1, 2, 3, 4], (i) => star(136 + i * 28, 34, 0.85, GOLD)),
    tick(282, 34, 1.15, SAGE),
    cat(68, 172, 0.9, { ...GRIN, look: 3, right: [122, 110] }),
  ),
  logical: stage(
    'blue',
    0,
    // Clean visual deduction board: circle=gold, gold=star => circle=star with big green check!
    rect(118, 18, 184, 128, PAPER, 8),
    // Row 1: red circle = gold coin
    circle(148, 46, 10, RED),
    line('M168 43H182M168 49H182', SLATE, 3),
    coin(200, 46, 10),
    // Row 2: gold coin = star
    coin(148, 82, 10),
    line('M168 79H182M168 85H182', SLATE, 3),
    star(200, 82, 0.95, GOLD),
    // Conclusion divider + result: red circle = star!
    line('M134 102H232', NAVY, 2.5),
    circle(148, 122, 10, RED),
    line('M168 119H182M168 125H182', NAVY, 3.5),
    star(200, 122, 0.95, GOLD),
    tick(268, 82, 1.5, SAGE),
    cat(60, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [112, 108],
    }),
  ),
  calculus: stage(
    'lilac',
    0,
    // Smooth rising curve with shaded area underneath AND a bright red tangent slope line touching it!
    rect(16, 18, 200, 130, PAPER, 8),
    // Shaded integral area under curve
    path('M44 130Q110 124 186 44V130Z', '#7fa68a55'),
    line('M34 130H202M34 130V32', SLATE, 3.5),
    curve('M44 130Q110 124 186 44', NAVY, 4.5),
    // Tangent line touching the curve at (136, 86)
    line('M94 122L180 48', RED, 4),
    circle(136, 86, 6, GOLD),
    cat(268, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
      left: [222, 106],
    }),
  ),
  usage: stage(
    'sand',
    0,
    // Red mug high in the center branching to steaming tea (left) and pencil cup (right), cat cleanly below.
    mug(160, 78, 1.25, RED),
    arrow(128, 66, 94, 54, TEAL, 4),
    circle(56, 52, 32, PAPER),
    mug(56, 68, 0.85, RED),
    line('M50 44Q47 38 50 34M62 44Q59 38 62 34', SLATE, 2.5),
    arrow(192, 66, 226, 54, GOLD, 4),
    circle(264, 52, 32, PAPER),
    line('M256 50L248 30M266 50L268 28M272 50L280 32', GOLD, 4),
    mug(264, 68, 0.85, RED),
    cat(160, 174, 0.62, { ...HAPPY, left: [124, 138], right: [196, 138] }),
  ),
  longitudinal: stage(
    'sky',
    0,
    // Tall globe/sphere marked with bold red lines running strictly from top pole to bottom pole!
    circle(196, 88, 56, '#6fa6c4'),
    path('M196 32Q164 88 196 144M196 32Q228 88 196 144M196 32V144', 'none'),
    curve('M196 32Q164 88 196 144', RED, 4.5),
    curve('M196 32Q228 88 196 144', RED, 4.5),
    line('M196 32V144', RED, 4.5),
    // Tall vertical top-to-bottom arrows beside it
    arrow(272, 80, 272, 32, NAVY, 4.5),
    arrow(272, 96, 272, 144, NAVY, 4.5),
    cat(72, 172, 0.9, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [130, 108],
    }),
  ),
  neutral: stage(
    'grey',
    0,
    // Dial needle pointing straight up at grey center between red minus (left) and blue plus (right), calm flat cat.
    path('M112 104A68 68 0 0 1 248 104Z', PAPER),
    path('M112 104A68 68 0 0 1 146 46L180 104Z', CORAL),
    path('M214 46A68 68 0 0 1 248 104L180 104Z', SKY),
    // Minus on left, Plus on right
    line('M128 84H142', PAPER, 4),
    line('M218 84H232M225 77V91', PAPER, 4),
    // Needle pointing straight vertically to neutral center
    line('M180 104V46', DARK, 5),
    circle(180, 104, 7, DARK),
    cat(66, 172, 0.9, { eyes: 'open', mouth: 'flat', look: 2 }),
  ),
  marginal: stage(
    'sand',
    0,
    // Large white document page with a huge bold central block, and a tiny red dot squeezed on the very edge margin.
    rect(120, 20, 172, 130, PAPER, 5),
    rect(134, 34, 124, 102, '#e2e9f0', 4),
    rect(148, 52, 96, 12, NAVY, 3),
    rect(148, 74, 82, 10, TEAL, 3),
    rect(148, 94, 90, 10, TEAL, 3),
    // Tiny marginal dot squeezed into the narrow right margin
    dotted('M264 24V146', RED, 2),
    circle(278, 86, 6, RED),
    arrow(298, 48, 282, 76, RED, 4),
    cat(62, 172, 0.9, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [112, 114],
    }),
  ),
  characterization: stage(
    'rose',
    0,
    // Ginger cat on a stage described by three floating attribute badges (heart, crown, sun) around it.
    rect(134, 146, 140, 16, WOOD, 4),
    cat(204, 152, 0.78, { ...GINGER, ...HAPPY, shadow: false }),
    // Floating description badges around the ginger cat
    circle(138, 66, 20, PAPER),
    heart(138, 68, 0.95, CORAL),
    circle(204, 32, 20, PAPER),
    star(204, 32, 0.95, GOLD),
    circle(270, 66, 20, PAPER),
    sun(270, 66, 8),
    cat(58, 172, 0.86, { ...HAPPY, look: 3, right: [108, 112] }),
  ),
  ethical: stage(
    'blue',
    0,
    // Cat holding a found golden wallet choosing between good halo (tick, left) and sneaky horns (cross, right).
    cat(160, 172, 0.92, {
      eyes: 'open',
      mouth: 'flat',
      left: [130, 132],
      right: [190, 132],
    }),
    // Golden wallet held in front
    rect(146, 126, 28, 18, BARK, 3),
    coin(160, 126, 6),
    // Good option on left (golden halo + tick)
    thought(66, 56, 86, 58, 108, 92, PAPER),
    oval(66, 42, 18, 5, GOLD),
    tick(66, 66, 0.95, SAGE),
    // Wrong option on right (red horns + cross)
    thought(254, 56, 86, 58, 212, 92, PAPER),
    tri(238, 46, 246, 34, 252, 46, RED),
    tri(256, 46, 262, 34, 270, 46, RED),
    cross(254, 66, 0.85, RED),
  ),
  approximate: stage(
    'mint',
    0,
    // Archery target where a dart lands VERY CLOSE to (just beside) the gold center, with wavy ~ mark.
    circle(202, 88, 54, RED),
    circle(202, 88, 38, PAPER),
    circle(202, 88, 22, RED),
    circle(202, 88, 10, GOLD),
    // Dart landing slightly off-center (close, not exact)
    line('M220 78L272 52', BARK, 4.5),
    tri(262, 48, 276, 50, 270, 62, TEAL),
    circle(218, 79, 4, DARK),
    curve('M250 132Q262 122 274 132T298 132', NAVY, 4.5),
    cat(72, 172, 0.92, { ...HAPPY, look: 3, right: [128, 106] }),
  ),
  singular: stage(
    'gold',
    0,
    // One single spotlighted red apple on a pedestal with one bold gold dot above, crossed-out cluster in corner.
    rect(146, 120, 72, 34, WOOD, 4),
    circle(182, 100, 18, RED),
    line('M182 82L186 72', BARK, 3.5),
    star(182, 46, 1.1, GOLD),
    // Faded crossed-out group of 3 apples in top-right corner
    circle(262, 46, 9, '#d8a69e'),
    circle(282, 46, 9, '#d8a69e'),
    circle(272, 30, 9, '#d8a69e'),
    cross(272, 42, 1.2, RED),
    cat(70, 172, 0.92, { ...HAPPY, look: 3, right: [124, 96] }),
  ),
}
