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
  BROWN,
  GREY,
  coin,
  stack,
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
  box,
  house,
  tree,
  car,
  sun,
  moon,
  stars,
  glasses,
  SUIT,
  stage,
  dash,
  book,
  closed,
  page,
  suitcase,
  cake,
  mug,
  bottle,
  flower,
  leaf,
  bird,
  fish,
  dog,
  flag,
  balloon,
  lens,
  gift,
  cloud,
  text,
  hall,
  lamp,
  hill,
  stairs,
  sign,
  plate,
} from './art.mjs'
import { dotted, ring, curve, pine, sofa, building } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCJ = {
  enable: stage(
    'mint',
    0,
    // Helpful navy cat setting a smooth wooden ramp over tall steps so a smiling ginger cat on a scooter rolls easily up!
    stairs(198, 152, 3, 28, 16, STONE),
    // Smooth wooden ramp bridging the steps
    path('M112 152L254 104L260 112L118 158Z', WOOD),
    // Ginger cat rolling smoothly up the ramp on a red scooter
    circle(152, 134, 8, DARK),
    circle(194, 120, 8, DARK),
    line('M152 134L194 120M194 120L184 88', RED, 4),
    cat(164, 118, 0.56, {
      ...GINGER,
      ...GRIN,
      look: 3,
      right: [184, 92],
      shadow: false,
    }),
    cat(66, 172, 0.86, { ...HAPPY, look: 3, right: [116, 132] }),
    star(258, 72, 0.9, GOLD),
  ),
  conclude: stage(
    'sand',
    0,
    // Cat gently closing the final cover of a thick book with a red ribbon bookmark beside a golden checkered finish flag!
    table(196, 172, 164, 44, WOOD),
    // Closed finished thick book with red bookmark dangling out
    rect(136, 98, 76, 30, NAVY, 4),
    rect(144, 104, 68, 18, PAPER, 2),
    path('M176 122V146L182 140L188 146V122Z', RED),
    flag(236, 128, 68, GOLD),
    tick(256, 46, 1.1, SAGE),
    cat(66, 172, 0.88, { ...HAPPY, look: 3, right: [130, 110] }),
  ),
  vary: stage(
    'blue',
    0,
    // Chart card showing a playful wavy curve going high up and low down, matched with varied flower heights below!
    rect(116, 22, 182, 86, PAPER, 8),
    curve('M132 82Q156 30 180 68Q204 102 232 42Q258 84 282 54', TEAL, 5),
    circle(156, 44, 5, RED),
    circle(204, 88, 5, RED),
    circle(232, 42, 5, RED),
    // Three flowers of varying heights matching the changing graph
    flower(154, 152, 34, CORAL, 0.85),
    flower(204, 152, 16, GOLD, 0.72),
    flower(254, 152, 40, RED, 0.92),
    cat(62, 172, 0.88, { ...HAPPY, look: 3, right: [116, 108] }),
  ),
  environmental: stage(
    'green',
    0,
    // Glowing blue-green Earth globe circled by a pine tree, leafy vine, flying bird, and leaping fish!
    circle(160, 96, 52, '#5e95b8'),
    path('M132 76Q154 58 182 72Q188 94 166 108Q140 110 132 76Z', SAGE),
    path('M162 114Q186 108 198 124Q182 142 158 134Z', SAGE),
    pine(108, 150, 0.95, '#5f8a6c'),
    pine(216, 150, 0.88, SAGE),
    bird(98, 42, 0.9, SKY, '#6f9cb8'),
    fish(232, 62, 0.82, GOLD, -15),
    leaf(160, 42, 0.75, -30, SAGE),
    leaf(160, 42, 0.75, 30, SAGE),
    cat(62, 172, 0.72, { ...HAPPY, look: 3 }),
  ),
  usual: stage(
    'sand',
    0,
    // Row of four identical matching morning mugs lined up cleanly on a counter — cat calmly grabs its regular everyday mug!
    table(196, 172, 184, 44, WOOD),
    each(
      [136, 176, 216, 256],
      (x) =>
        mug(x, 128, 0.9, TEAL) +
        line(`M${x - 3} 98Q${x - 6} 92 ${x - 3} 86`, PAPER, 2.5),
    ),
    clock(268, 44, 20),
    cat(64, 172, 0.88, { ...HAPPY, look: 3, right: [122, 118] }),
  ),
  carefully: stage(
    'rose',
    0,
    // Focused cat tiptoeing slowly carrying a tall teetering stack of delicate teacups on a tray with bead of sweat!
    cat(136, 172, 0.88, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [204, 118],
    }),
    // Sweat drop showing intense careful concentration
    path('M98 76Q103 86 98 90Q93 86 98 76Z', TEAR),
    // Flat tray holding a tall delicate stack of 4 cups
    rect(182, 118, 62, 6, WOOD, 3),
    mug(213, 118, 0.76, PAPER),
    mug(215, 102, 0.72, CORAL),
    mug(211, 87, 0.68, PAPER),
    mug(214, 73, 0.64, TEAL),
    dash('M248 66l8 -4M180 74l-8 -4', SLATE, 2.8),
  ),
  oppose: stage(
    'gold',
    0,
    // Spirited tug-of-war between two determined cats pulling opposite ends of a taut rope across a red center marker!
    // Center marker line on ground
    line('M160 134V168', RED, 4),
    // Taut tug-of-war rope with red flag tied in center
    line('M66 126H254', WOOD, 6),
    tri(160, 126, 152, 144, 168, 144, RED),
    cat(66, 172, 0.84, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: 3,
      right: [108, 126],
    }),
    cat(254, 172, 0.84, {
      ...GINGER,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: -3,
      left: [212, 126],
    }),
    arrow(102, 56, 62, 56, NAVY, 4.5),
    arrow(218, 56, 258, 56, RED, 4.5),
  ),
  generate: stage(
    'sky',
    0,
    // Tall spinning wind turbine generating electricity along a wire to light up three glowing golden bulbs!
    // Wind turbine tower & 3 spinning blades
    rect(96, 62, 10, 90, PAPER, 3),
    circle(101, 62, 8, SLATE),
    at(101, 62, path('M-4 0L0 -44L4 0Z', PAPER), 1, 0),
    at(101, 62, path('M-4 0L0 -44L4 0Z', PAPER), 1, 120),
    at(101, 62, path('M-4 0L0 -44L4 0Z', PAPER), 1, 240),
    curve('M52 44Q68 38 80 46M46 60Q64 54 76 62', '#8ab4cc', 3),
    // Power wire running right to glowing golden lightbulbs
    curve('M106 138Q152 152 192 124H272', GOLD, 4),
    each(
      [204, 236, 268],
      (x) => circle(x, 106, 12, '#f6d658') + rect(x - 4, 117, 8, 6, SLATE, 2),
    ),
    star(236, 74, 0.9, GOLD),
    cat(152, 172, 0.68, { ...GRIN, look: 3 }),
  ),
  manner: stage(
    'lilac',
    0,
    // Two framed panels comparing table manners: neat polite tea sipping (left) vs splashing messy slurping (right)!
    rect(16, 20, 134, 144, PAPER, 10),
    rect(16, 20, 134, 10, SAGE, 5),
    cat(76, 152, 0.64, { ...HAPPY, look: 3, right: [110, 124], shadow: false }),
    mug(114, 130, 0.72, TEAL),
    heart(84, 48, 0.85, CORAL),
    rect(170, 20, 134, 144, PAPER, 10),
    rect(170, 20, 134, 10, CORAL, 5),
    cat(226, 152, 0.64, {
      ...GINGER,
      ...GRIN,
      look: 3,
      right: [262, 126],
      shadow: false,
    }),
    at(266, 128, mug(0, 0, 0.72, RED), 1, 40),
    circle(278, 106, 4, TEAR),
    circle(286, 118, 3.5, TEAR),
    circle(270, 100, 3, TEAR),
  ),
  occasion: stage(
    'rose',
    0,
    // Special date glowing gold on a wall calendar above a festive birthday cake, party balloons, and cheering cat!
    rect(128, 18, 76, 56, PAPER, 6),
    rect(128, 18, 76, 15, RED, 5),
    star(166, 52, 1.1, GOLD),
    balloon(52, 54, 0.85, CORAL),
    balloon(272, 52, 0.85, GOLD),
    table(168, 172, 114, 42, WOOD),
    cake(168, 130, 0.84),
    cat(82, 172, 0.84, { ...GRIN, look: 3, right: [122, 114] }),
    cat(248, 172, 0.78, { ...GINGER, ...GRIN, look: -3 }),
  ),
  familiar: stage(
    'green',
    0,
    // Friendly cat strolling down its cozy home lane waving warmly to a happy neighbor dog and cat who recognize it!
    house(56, 146, 0.84, PAPER, RED),
    cat(116, 172, 0.82, { ...GRIN, look: 3, right: [164, 116] }),
    heart(166, 72, 1.0, CORAL),
    dog(226, 166, 0.86),
    cat(274, 146, 0.56, { ...GINGER, ...HAPPY, look: -3, shadow: false }),
  ),
  affair: stage(
    'sand',
    0,
    // Dramatic messy scene of a shattered red teapot on the floor while two surprised cats gossip in exclamation bubbles!
    // Spilled broken teapot mess in center
    oval(160, 156, 36, 9, TEAR),
    at(154, 146, mug(0, 0, 0.9, RED), 1, 78),
    tri(174, 150, 184, 142, 188, 154, RED),
    cat(66, 172, 0.84, { ...GINGER, eyes: 'open', mouth: 'open', look: 3 }),
    bubble(84, 42, 62, 38, 74, 78, PAPER),
    line('M84 30V44', RED, 5),
    circle(84, 52, 3, RED),
    cat(254, 172, 0.84, { ...GREY, eyes: 'open', mouth: 'open', look: -3 }),
    bubble(236, 42, 62, 38, 246, 78, PAPER),
    line('M230 30V44M242 30V44', RED, 4.5),
    circle(230, 52, 2.6, RED),
    circle(242, 52, 2.6, RED),
  ),
  civil: stage(
    'sky',
    0,
    // Peaceful public town square before city hall where everyday citizen cats walk, chat, and greet each other politely!
    hall(160, 124, 0.92),
    tree(44, 148, 0.95, SAGE),
    tree(276, 148, 0.95, SAGE),
    cat(86, 172, 0.68, { ...HAPPY, look: 3, right: [122, 134] }),
    cat(154, 172, 0.68, { ...GINGER, ...HAPPY, look: -3, left: [126, 134] }),
    cat(228, 172, 0.68, { ...GREY, ...HAPPY, hat: glasses(DARK), look: -2 }),
  ),
  domestic: stage(
    'rose',
    0,
    // Cozy warm home living room with glowing lamp, sofa, teapot, and two cats relaxing comfortably indoors together!
    lamp(54, 150, 1.05, GOLD),
    sofa(184, 166, 0.88, TEAL),
    cat(152, 144, 0.66, { ...HAPPY, shadow: false }),
    cat(218, 144, 0.66, { ...GINGER, ...HAPPY, shadow: false }),
    mug(184, 138, 0.65, CORAL),
    heart(184, 48, 0.95, CORAL),
  ),
  belief: stage(
    'night',
    0,
    // Peaceful cat under a starry night sky holding a paw to its glowing heart while picturing a bright guiding star!
    moon(46, 36, 15),
    stars([
      [94, 30],
      [134, 46],
      [172, 24],
      [284, 36],
      [288, 96],
    ]),
    cat(94, 172, 0.88, { ...HAPPY, eyes: 'closed', look: 3 }),
    heart(94, 138, 0.85, CORAL),
    thought(214, 72, 112, 76, 138, 104, PAPER),
    star(214, 72, 1.8, GOLD),
  ),
  technical: stage(
    'blue',
    0,
    // Cat engineer wearing glasses working on a green electronic circuit board with glowing gold traces and gears!
    rect(126, 36, 168, 112, '#3d7d63', 8),
    // Circuit traces & chips on green board
    line('M146 62H186V86H226M146 118H198V96H268M226 62V86', GOLD, 4),
    rect(180, 74, 34, 34, DARK, 4),
    circle(146, 62, 5, GOLD),
    circle(146, 118, 5, GOLD),
    circle(268, 96, 5, GOLD),
    circle(254, 62, 12, GOLD),
    circle(254, 62, 5, '#3d7d63'),
    cat(64, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [122, 110],
    }),
  ),
  arrangement: stage(
    'sand',
    0,
    // Cat neatly setting plates, centerpiece flowers, and chairs around a party table while matching a wall plan!
    // Small wall seating plan diagram
    rect(164, 18, 72, 44, PAPER, 5),
    rect(182, 32, 36, 16, WOOD, 2),
    circle(172, 40, 4, TEAL),
    circle(228, 40, 4, TEAL),
    // Actual arranged table below
    table(196, 172, 156, 44, WOOD),
    plate(148, 126, 32),
    plate(244, 126, 32),
    rect(188, 110, 16, 18, TEAL, 3),
    flower(196, 110, 22, CORAL, 0.82),
    cat(66, 172, 0.88, { ...HAPPY, look: 3, right: [128, 118] }),
  ),
  acquire: stage(
    'gold',
    0,
    // Proud cat holding up a newly earned golden trophy/gem bag beside a wooden workbench and tools it worked with!
    table(216, 172, 134, 42, WOOD),
    // Earned coin stacks & gleaming gem acquired through effort
    stack(192, 130, 4),
    path('M232 114L246 98L260 114L246 130Z', TEAL),
    arrow(158, 86, 112, 86, SAGE, 5),
    star(246, 78, 0.9, GOLD),
    cat(76, 172, 0.9, { ...GRIN, look: 3, right: [134, 110] }),
  ),
  corporate: stage(
    'blue',
    0,
    // Tall gleaming glass office towers rising behind two suited cats carrying briefcases walking toward headquarters!
    building(98, 152, 68, 118, '#6e7f99', '#dcebf2'),
    building(174, 152, 76, 134, '#566882', '#eef6fa'),
    building(254, 152, 64, 102, '#7d8fa8', '#dcebf2'),
    cat(118, 172, 0.68, { ...SUIT, ...HAPPY, look: 3 }),
    suitcase(156, 168, 0.56, BARK),
    cat(218, 172, 0.68, { ...GINGER, ...SUIT, ...HAPPY, look: -3 }),
  ),
  representative: stage(
    'mint',
    0,
    // Big wooden crate brimming with red apples on right, with ONE spotlighted typical apple lifted out matching the whole crate!
    rect(152, 86, 138, 66, WOOD, 6),
    each(
      [
        [176, 110],
        [206, 110],
        [236, 110],
        [266, 110],
        [190, 134],
        [222, 134],
        [252, 134],
      ],
      ([x, y]) => circle(x, y, 12, RED),
    ),
    // Single typical representative apple spotlighted cleanly above
    circle(220, 44, 16, RED),
    leaf(225, 26, 0.45, 32, SAGE),
    ring(220, 44, 24, GOLD, 3.5),
    cat(68, 172, 0.88, { ...HAPPY, look: 3, right: [128, 104] }),
  ),
  capacity: stage(
    'sky',
    0,
    // Tall clear glass pitcher filled right to the top measuring line (full capacity) beside a little overflow cup!
    // Tall measuring glass pitcher
    rect(146, 36, 78, 116, '#ffffffbb', 8),
    rect(150, 48, 70, 100, '#6fa6c4', 4),
    `<rect x="146" y="36" width="78" height="116" rx="8" fill="none" stroke="${SLATE}" stroke-width="4"/>`,
    // Measuring scale ticks along pitcher side + red max line at top
    each([68, 92, 116, 138], (y) => line(`M146 ${y}H162`, DARK, 3)),
    line('M140 48H232', RED, 4),
    // Handle on right side of pitcher
    curve('M224 58Q248 58 248 92Q248 124 224 124', SLATE, 6),
    cat(72, 172, 0.9, { ...HAPPY, look: 3, right: [132, 92] }),
  ),
  assessment: stage(
    'sand',
    0,
    // Teacher cat in glasses grading a clay vase on a table while filling out a 4-star score card on a big clipboard!
    table(160, 172, 86, 44, WOOD),
    path('M148 128Q138 110 148 96H172Q182 110 172 128Z', '#c97a62'),
    // Big score card clipboard on right showing 3 filled gold stars + 1 grey star
    rect(218, 28, 84, 106, WOOD, 6),
    rect(226, 38, 68, 88, PAPER, 3),
    star(244, 62, 0.72, GOLD),
    star(268, 62, 0.72, GOLD),
    star(244, 88, 0.72, GOLD),
    star(268, 88, 0.72, STONE),
    text(236, 108, [48], 8, SAGE, 5),
    cat(66, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      hat: glasses(DARK),
      look: 3,
      right: [122, 110],
    }),
  ),
  regulation: stage(
    'grey',
    0,
    // Official red-yellow-green traffic signal & crisp crosswalk stripes on road while polite cats wait neatly at the red light!
    // Crosswalk stripes on road
    each([36, 96, 156, 216, 276], (x) => rect(x, 154, 34, 12, PAPER, 2)),
    // Tall traffic signal pole on right
    rect(244, 96, 8, 58, SLATE),
    rect(228, 22, 40, 82, DARK, 8),
    circle(248, 40, 10, RED),
    circle(248, 63, 9, '#6e6548'),
    circle(248, 86, 9, '#4c6152'),
    // Official circular sign beside light
    sign(182, 152, 82, car(0, 12, 0.42, DARK), 20),
    cat(76, 172, 0.84, { eyes: 'open', mouth: 'flat', look: 3 }),
    cat(134, 172, 0.72, { ...GINGER, eyes: 'open', mouth: 'flat', look: 3 }),
  ),
  description: stage(
    'lilac',
    0,
    // Talking cat describing a house with clear shape clues in its speech bubble while friend paints the matching house on an easel!
    cat(64, 172, 0.84, { ...HAPPY, look: 3, right: [112, 118] }),
    bubble(98, 44, 92, 46, 76, 82, PAPER),
    tri(66, 48, 80, 32, 94, 48, RED),
    rect(104, 36, 24, 18, SKY, 2),
    // Friend painting the described red-roofed house on an easel
    rect(164, 44, 68, 60, WOOD, 4),
    rect(170, 50, 56, 48, PAPER, 2),
    house(198, 94, 0.56, '#eef5fa', RED),
    line('M176 104L170 152M220 104L226 152', BARK, 4),
    cat(264, 172, 0.84, { ...GINGER, ...GRIN, look: -3, left: [222, 106] }),
  ),
  perspective: stage(
    'blue',
    0,
    // Classic cylinder seen from two opposite angles: left cat sees a round circle, right cat sees a flat square!
    // 3D-like cylinder resting on table in center
    table(160, 172, 110, 44, WOOD),
    rect(142, 92, 36, 34, TEAL, 2),
    oval(142, 109, 7, 17, '#73b2b3'),
    oval(178, 109, 7, 17, '#3d7273'),
    // Left cat sees the circular end
    cat(62, 172, 0.84, { ...HAPPY, look: 3 }),
    thought(68, 44, 68, 46, 64, 82, PAPER),
    circle(68, 44, 14, TEAL),
    // Right cat sees the rectangular side
    cat(258, 172, 0.84, { ...GINGER, ...HAPPY, look: -3 }),
    thought(252, 44, 68, 46, 256, 82, PAPER),
    rect(238, 32, 28, 24, TEAL, 2),
  ),
  error: stage(
    'rose',
    0,
    // Chalkboard showing 2 red apples + 1 red apple = a brown boot (obviously wrong!) with a big red X while cat looks puzzled!
    rect(114, 24, 186, 98, DARK, 8),
    rect(122, 32, 170, 82, '#3d5e54', 4),
    // 2 apples + 1 apple = silly boot (mistake!)
    circle(144, 72, 10, RED),
    line('M162 72H176M169 65V79', PAPER, 3.5),
    circle(194, 72, 10, RED),
    line('M212 68H226M212 78H226', PAPER, 3.5),
    // Wrong result: a fishbone/boot instead of 2 apples
    path('M240 56H256V76H268Q274 76 274 84H240Z', GOLD),
    cross(256, 72, 1.35, RED),
    cat(62, 172, 0.88, {
      ...SAD,
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [118, 112],
    }),
  ),
  assess: stage(
    'gold',
    0,
    // Careful appraiser cat using a magnifying lens to judge a sparkling red gem resting on a velvet pillow beside a scale!
    table(196, 172, 168, 44, WOOD),
    oval(172, 124, 28, 8, MAUVE),
    path('M160 112L172 96L184 112L172 124Z', RED),
    star(188, 92, 0.7, GOLD),
    lens(146, 96, 0.9, -28),
    // Little balance scale on right of table
    rect(240, 84, 5, 44, BARK),
    line('M220 92H264', GOLD, 3.5),
    circle(220, 106, 6, GOLD),
    circle(264, 106, 6, GOLD),
    cat(66, 172, 0.88, {
      eyes: 'open',
      mouth: 'flat',
      hat: glasses(DARK),
      look: 3,
      right: [130, 108],
    }),
  ),
  asset: stage(
    'mint',
    0,
    // Glowing green vault/portfolio displaying valuable owned assets: a sturdy house, delivery car, and tall coin stacks!
    rect(114, 24, 186, 126, PAPER, 10),
    `<rect x="114" y="24" width="186" height="126" rx="10" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
    house(162, 100, 0.78, '#eef5fa', TEAL),
    car(248, 94, 0.86, RED),
    stack(162, 142, 4),
    stack(248, 142, 5),
    star(206, 48, 1.0, GOLD),
    cat(60, 172, 0.88, { ...SUIT, ...GRIN, look: 3, right: [114, 114] }),
  ),
  leadership: stage(
    'sky',
    0,
    // Confident cat holding a bright red flag leading three smiling friends safely up a mountain ridge path!
    path('M-10 176L330 88V200H-10Z', '#8db097'),
    // Lead cat high up front holding flag & guiding others upward
    flag(254, 114, 62, RED),
    cat(226, 126, 0.74, { ...GRIN, look: -3, left: [188, 104], shadow: false }),
    // Two teammates following confidently up the slope behind
    cat(142, 146, 0.66, { ...GINGER, ...HAPPY, look: 3, shadow: false }),
    cat(68, 166, 0.64, { ...WHITE, ...HAPPY, look: 3, shadow: false }),
  ),
  commitment: stage(
    'gold',
    0,
    // Wall calendar high and centered showing green checkmarks for every day while two cats shake paws firmly below!
    rect(72, 14, 176, 68, PAPER, 8),
    rect(72, 14, 176, 16, TEAL, 6),
    each(
      [0, 1, 2, 3, 4],
      (i) =>
        rect(82 + i * 32, 38, 24, 34, '#eef5ef', 4) +
        tick(94 + i * 32, 55, 0.65, SAGE),
    ),
    cat(82, 174, 0.78, { ...GRIN, look: 3, right: [158, 136] }),
    cat(238, 174, 0.78, { ...GINGER, ...GRIN, look: -3, left: [162, 136] }),
    heart(160, 114, 0.9, CORAL),
  ),
  internal: stage(
    'blue',
    0,
    // Large clock case sliced open to clearly reveal the glowing golden gears and spring ticking INSIDE its interior!
    // Outer clock housing
    circle(200, 92, 58, NAVY),
    circle(200, 92, 48, '#eef3f7'),
    // Shining golden internal gears inside the clock
    circle(184, 84, 16, GOLD),
    circle(184, 84, 6, DARK),
    circle(216, 100, 14, CORAL),
    circle(216, 100, 5, DARK),
    circle(216, 72, 10, TEAL),
    circle(216, 72, 4, DARK),
    arrow(108, 92, 146, 92, RED, 5),
    cat(60, 172, 0.88, { ...HAPPY, look: 3, right: [110, 108] }),
  ),
  recommendation: stage(
    'rose',
    0,
    // Smiling older grey cat presenting a gold-bordered 3-star reference card above to a host cat while pointing to our cat!
    cat(58, 172, 0.78, { ...GRIN, ...SUIT, look: 3 }),
    cat(154, 172, 0.8, {
      ...GREY,
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [204, 114],
    }),
    // Gold-bordered 3-star recommendation letter cleanly above without overlapping ears
    rect(178, 22, 66, 48, '#fff8de', 6),
    `<rect x="178" y="22" width="66" height="48" rx="6" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`,
    star(195, 38, 0.62, GOLD),
    star(211, 38, 0.62, GOLD),
    star(227, 38, 0.62, GOLD),
    circle(211, 58, 6.5, RED),
    cat(266, 172, 0.8, { ...WHITE, ...HAPPY, look: -3, left: [226, 112] }),
  ),
  provision: stage(
    'sand',
    0,
    // Sturdy open supply crate packed neatly with travel food provisions (loaf of bread, water bottles, red apples) for a trip!
    // Open wooden supply crate
    rect(126, 86, 162, 68, WOOD, 5),
    rect(134, 94, 146, 52, '#d8b484', 3),
    // Essential supplies peeking richly out of the crate
    bottle(156, 96, 0.85, '#6fa6c4'),
    bottle(184, 96, 0.85, SAGE),
    oval(224, 86, 22, 12, '#d99a4e'),
    circle(262, 88, 11, RED),
    circle(244, 94, 10, RED),
    suitcase(274, 168, 0.62, BARK),
    cat(64, 172, 0.88, { ...HAPPY, look: 3, right: [122, 116] }),
  ),
  moral: stage(
    'lilac',
    0,
    // Cat finding a dropped brown wallet clearly visible beside it, weighing returning it (green tick) vs keeping it (red X)!
    cat(136, 172, 0.78, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [184, 146],
    }),
    // Dropped wallet clearly visible on floor to the right of the cat
    rect(198, 146, 36, 22, BARK, 4),
    rect(206, 140, 20, 9, SAGE, 2),
    circle(226, 157, 3, GOLD),
    // Left bubble: returning wallet kindly (right / green tick)
    thought(72, 48, 104, 62, 114, 96, PAPER),
    heart(54, 48, 0.9, CORAL),
    tick(94, 48, 1.15, SAGE),
    // Right bubble: keeping wallet selfishly (wrong / red X)
    thought(248, 48, 104, 62, 176, 96, PAPER),
    cloud(230, 52, SLATE, 0.46),
    cross(272, 48, 1.1, RED),
  ),
  insist: stage(
    'rose',
    0,
    // Determined cat leaning forward pounding a desk firmly with emphatic burst lines refusing to back down!
    table(160, 172, 146, 44, WOOD),
    rect(136, 112, 48, 16, RED, 3),
    dash('M160 94V80M136 98l-10 -10M184 98l10 -10', RED, 4.5),
    cat(76, 172, 0.88, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: 3,
      right: [134, 118],
    }),
    cat(246, 172, 0.84, { ...GINGER, ...SAD, eyes: 'open', look: -3 }),
  ),
  abuse: stage(
    'storm',
    0,
    // Non-graphic harmful mistreatment: angry grey cat stomping over a delicate potted flower while navy cat shields it with red X!
    // Tipped broken flower pot
    at(154, 152, rect(-12, -16, 24, 20, '#c97a62', 3), 1, 76),
    flower(176, 156, 16, CORAL, 0.78),
    // Angry mean grey cat kicking/stomping at the poor plant
    cat(232, 172, 0.84, {
      ...GREY,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: -3,
      left: [194, 134],
    }),
    // Bold red prohibition circle cleanly above without touching ears
    ring(176, 44, 22, RED, 5),
    line('M161 29L191 59', RED, 5),
    // Caring navy cat stepping forward protectively
    cat(74, 172, 0.86, { ...SAD, eyes: 'open', look: 3, right: [128, 128] }),
  ),
  session: stage(
    'mint',
    0,
    // Cozy study room with a big wall clock showing a shaded 1-hour time block while two cats study books together at a desk!
    // Wall clock with shaded green session wedge (12 o'clock to 3 o'clock)
    circle(160, 44, 28, PAPER),
    path('M160 44L160 16A28 28 0 0 1 188 44Z', SAGE),
    line('M160 22V44H182', NAVY, 3.5),
    ring(160, 44, 28, SLATE, 3),
    cat(86, 148, 0.76, { ...HAPPY, look: 3, shadow: false }),
    cat(234, 148, 0.76, { ...GINGER, ...HAPPY, look: -3, shadow: false }),
    table(160, 172, 224, 44, WOOD),
    book(126, 128, 0.86, RED),
    book(194, 128, 0.86, TEAL),
  ),
  guarantee: stage(
    'gold',
    0,
    // Official golden-bordered promise certificate with red wax seal ribbon & green tick handed alongside a bright gift box!
    rect(134, 26, 114, 96, '#fff8de', 8),
    `<rect x="134" y="26" width="114" height="96" rx="8" fill="none" stroke="${GOLD}" stroke-width="5"/>`,
    text(152, 46, [78, 62], 12, SLATE, 4.5),
    // Official red wax seal with gold ribbon tails
    path('M206 96L198 134L214 124L230 134L222 96Z', RED),
    circle(214, 92, 16, GOLD),
    tick(214, 92, 0.85, PAPER),
    gift(276, 152, 0.82, TEAL),
    cat(68, 172, 0.9, { ...SUIT, ...GRIN, look: 3, right: [130, 108] }),
  ),
  judgment: stage(
    'blue',
    0,
    // Wise cat judge wearing glasses seated behind a wooden bench with balanced scales and gavel weighing a thoughtful decision!
    cat(160, 142, 0.82, {
      ...SUIT,
      eyes: 'open',
      mouth: 'flat',
      hat: glasses(DARK),
      look: 0,
      right: [216, 116],
      shadow: false,
    }),
    table(160, 172, 228, 46, WOOD),
    // Balanced brass scales on left of judge's bench
    rect(88, 72, 5, 56, BARK),
    line('M66 82H114', GOLD, 4),
    path('M56 102H76Q72 110 66 110Q60 110 56 102Z', GOLD),
    path('M104 102H124Q120 110 114 110Q108 110 104 102Z', GOLD),
    line(
      'M66 82L61 102M66 82L71 102M114 82L109 102M114 82L119 102',
      SLATE,
      1.8,
    ),
    // Wooden gavel on right of bench
    line('M224 122L248 106', BARK, 5),
    rect(238, 96, 20, 12, BARK, 3),
    rect(210, 120, 34, 7, GOLD, 2),
  ),
  definition: stage(
    'sand',
    0,
    // Magnifying lens hovering over a dictionary card explaining a tree: clear tree picture on left and neat meaning bars on right!
    rect(112, 32, 186, 112, PAPER, 8),
    `<rect x="112" y="32" width="186" height="112" rx="8" fill="none" stroke="${TEAL}" stroke-width="4"/>`,
    tree(158, 126, 0.96, SAGE),
    line('M198 48V128', STONE, 2.5),
    text(212, 56, [72, 64, 70, 52], 14, SLATE, 5),
    lens(138, 62, 0.78, -32),
    cat(58, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [114, 112],
    }),
  ),
}
