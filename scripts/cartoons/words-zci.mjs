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
  bill,
  heart,
  star,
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
  sun,
  crown,
  helmet,
  glasses,
  topHat,
  SUIT,
  stage,
  dash,
  door,
  pane,
  book,
  closed,
  letter,
  page,
  key,
  lock,
  suitcase,
  mug,
  bottle,
  hourglass,
  flower,
  leaf,
  mouse,
  bolt,
  shieldUp,
  cloud,
  rain,
  rock,
  cap,
  text,
  hill,
  hall,
  lens,
  bricks,
  castle,
  rainbow,
  boat,
  flag,
} from './art.mjs'
import { dotted, ring, curve, note, umbrellaUp } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCI = {
  negative: stage(
    'storm',
    0,
    // Dark rain cloud pouring on a wilted droopy flower while grumpy cat holds a downward red arrow and frowns!
    cloud(196, 36, DARK, 1.1),
    rain([
      [164, 58],
      [196, 62],
      [228, 58],
    ]),
    // Wilted droopy plant in a pot
    rect(176, 134, 34, 22, '#a86b5a', 3),
    curve('M193 134Q192 106 214 112', '#6f7c66', 4),
    circle(216, 118, 6, '#b07b72'),
    arrow(256, 64, 256, 134, RED, 6),
    cat(86, 172, 0.9, { ...SAD, brows: 'angry', eyes: 'open', look: 3 }),
  ),
  relative: stage(
    'blue',
    0,
    // Split comparison: our cat looks tiny beside a giant mountain (left) yet huge beside a tiny mouse (right)!
    // Left panel: cat looks tiny next to huge snow mountain
    rect(16, 20, 136, 144, PAPER, 10),
    hill(68, 152, 84, 112, '#7d9cb3', PAPER),
    cat(120, 154, 0.4, { ...HAPPY, look: -3, shadow: false }),
    // Right panel: the same cat looks huge next to a tiny mouse!
    rect(168, 20, 136, 144, PAPER, 10),
    cat(218, 156, 0.72, { ...HAPPY, look: 3, shadow: false }),
    mouse(274, 152, 0.65),
  ),
  alternative: stage(
    'green',
    0,
    // Straight path blocked by a giant boulder with red X, while a bright curved green alternate path loops safely around!
    house(266, 114, 0.82, PAPER, RED),
    // Blocked straight road
    line('M74 114H224', '#c9c2b2', 14),
    rock(168, 122, 0.9, SLATE),
    cross(168, 76, 1, RED),
    // Bright open curved alternate path going smoothly around below the boulder
    curve('M74 118Q168 176 236 118', SAGE, 10),
    arrow(136, 144, 198, 142, PAPER, 4),
    cat(62, 172, 0.76, { ...GRIN, look: 3, right: [104, 128] }),
  ),
  attitude: stage(
    'sand',
    0,
    // Two cats looking at the exact same half-filled glass of water: smiling cat sees sunshine, grumpy cat sees a storm cloud!
    table(160, 172, 112, 46, WOOD),
    // Half-filled water glass in center
    rect(144, 78, 32, 48, '#ffffffcc', 4),
    rect(146, 102, 28, 22, '#6fa6c4', 2),
    `<rect x="144" y="78" width="32" height="48" rx="4" fill="none" stroke="${SLATE}" stroke-width="3"/>`,
    // Optimistic cat on left
    cat(66, 172, 0.84, { ...GRIN, look: 3 }),
    thought(68, 42, 68, 44, 66, 78, PAPER),
    sun(68, 42, 11),
    // Pessimistic grumpy cat on right
    cat(254, 172, 0.84, {
      ...GREY,
      ...SAD,
      eyes: 'open',
      brows: 'angry',
      look: -3,
    }),
    thought(252, 42, 68, 44, 254, 78, PAPER),
    cloud(252, 46, SLATE, 0.52),
  ),
  truth: stage(
    'night',
    0,
    // Cat shining a bright golden flashlight beam at a spooky big wall shadow, revealing it's really just a tiny cute mouse!
    // Wall & spooky shadow on far right
    rect(236, 20, 72, 134, '#b8c3de', 4),
    path('M248 134Q244 74 272 56Q298 74 294 134Z', '#5e6b91'),
    circle(260, 52, 14, '#5e6b91'),
    circle(286, 52, 14, '#5e6b91'),
    // Bright flashlight beam cutting through the dark
    path('M114 114L228 66V152Z', '#fff2b866'),
    // Tiny cute mouse illuminated in the real light!
    mouse(184, 152, 1.05),
    // Flashlight in cat's paw
    rect(96, 108, 22, 12, RED, 3),
    cat(64, 172, 0.86, { ...GRIN, look: 3, right: [104, 114] }),
  ),
  intend: stage(
    'sky',
    0,
    // Cat standing ready by the front door holding a walking stick & backpack while picturing a sunny mountain camping trip!
    door(46, 152, 46, 98, WOOD),
    // Backpack behind cat + hiking staff
    rect(82, 116, 20, 28, RED, 5),
    cat(116, 172, 0.86, { ...HAPPY, look: 3, right: [152, 112] }),
    line('M152 96V168', BARK, 4),
    // Thought cloud of the planned mountain camp
    thought(234, 62, 124, 86, 154, 98, PAPER),
    hill(234, 94, 76, 48, '#7d9cb3', PAPER),
    tri(216, 94, 232, 74, 248, 94, GOLD),
    sun(268, 42, 9),
  ),
  respond: stage(
    'mint',
    0,
    // Cat seated behind a desk writing a neat reply letter right beside an opened incoming letter marked with a question!
    cat(154, 144, 0.8, { ...HAPPY, look: 3, right: [198, 120], shadow: false }),
    table(160, 172, 224, 46, WOOD),
    // Incoming question letter on left of desk
    letter(96, 112, 0.9, -8),
    bubble(96, 52, 54, 38, 96, 86, PAPER),
    line('M90 46Q91 40 97 40Q103 40 102 46Q101 50 97 52V54', RED, 3.5),
    circle(97, 60, 2.4, RED),
    // Reply page & pen on right of desk
    page(218, 110, 48, 32, 0),
    line('M204 108L224 94', NAVY, 4),
    curve('M128 38Q162 14 202 38', SAGE, 4.5),
    tri(194, 30, 208, 40, 192, 44, SAGE),
    tick(226, 48, 1.05, SAGE),
  ),
  federal: stage(
    'sand',
    0,
    // Central grand domed capitol hall at top linked by golden lines down to three smaller regional state halls below!
    hall(160, 88, 0.82),
    line('M160 88V104M66 104H254M66 104V118M160 104V118M254 104V118', GOLD, 4),
    house(66, 156, 0.72, PAPER, RED),
    house(160, 156, 0.72, PAPER, TEAL),
    house(254, 156, 0.72, PAPER, GOLD),
  ),
  status: stage(
    'gold',
    0,
    // Stepped 3-tier social/rank stand: crowned cat standing highest (gold), suited cat middle (teal), casual cat lower!
    rect(194, 88, 92, 68, GOLD, 5),
    rect(104, 114, 90, 42, TEAL, 5),
    rect(24, 134, 80, 22, STONE, 5),
    cat(240, 96, 0.64, { ...GRIN, hat: crown, shadow: false }),
    cat(149, 122, 0.6, { ...GINGER, ...SUIT, ...HAPPY, shadow: false }),
    cat(64, 140, 0.56, { ...GREY, ...HAPPY, shadow: false }),
  ),
  favor: stage(
    'rose',
    0,
    // Smiling navy cat happily carrying a heavy paper grocery bag for a grateful older grey cat with glasses and cane!
    cat(96, 172, 0.86, { ...GRIN, look: 3, right: [148, 124] }),
    // Heavy grocery bag carried by navy cat
    rect(136, 112, 34, 40, WOOD, 4),
    circle(146, 110, 7, RED),
    leaf(158, 110, 0.55, 20, SAGE),
    heart(166, 58, 1.1, CORAL),
    // Grateful older grey cat walking warmly beside it with walking cane
    cat(228, 172, 0.84, {
      ...GREY,
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
      left: [192, 134],
    }),
    line('M258 124V170M258 124Q266 116 270 124', BARK, 4),
  ),
  importance: stage(
    'blue',
    0,
    // Stone arch bridge built of grey blocks, with ONE glowing golden keystone right at the top center holding it all up!
    // Left and right grey arch blocks
    path('M28 152V106Q58 58 134 52V88Q86 92 72 152Z', SLATE),
    path('M292 152V106Q262 58 186 52V88Q234 92 248 152Z', SLATE),
    // Glowing golden keystone right at the arch crown!
    path('M136 44H184L176 92H144Z', GOLD),
    star(160, 68, 1.05, PAPER),
    star(114, 34, 0.75, GOLD),
    star(206, 34, 0.75, GOLD),
    cat(160, 172, 0.7, { ...GRIN }),
  ),
  grant: stage(
    'gold',
    0,
    // Kind crowned cat handing a shining golden key & ribboned scroll over a desk to an overjoyed young ginger cat!
    cat(82, 146, 0.78, {
      ...HAPPY,
      hat: crown,
      look: 3,
      right: [146, 118],
      shadow: false,
    }),
    table(116, 172, 134, 44, WOOD),
    key(154, 112, 0.95, 0),
    cat(236, 172, 0.84, { ...GINGER, ...GRIN, look: -3, left: [184, 118] }),
    star(164, 72, 0.9, GOLD),
    star(236, 48, 0.8, CORAL),
  ),
  sector: stage(
    'mint',
    0,
    // Big town pie-wheel divided cleanly into 3 job wedges: farm sprout, building tower, and medical cross — one popped out!
    // Main circle (2 wedges: blue building + red medical)
    circle(196, 94, 56, TEAL),
    path('M196 94L196 38A56 56 0 0 1 244 122Z', GOLD),
    // Pulled-out highlighted green farming sector wedge (top-left)
    path('M186 86L134 114A56 56 0 0 1 186 30Z', SAGE),
    // Icons inside each sector
    leaf(164, 78, 0.72, -18, PAPER),
    rect(214, 70, 18, 22, PAPER, 2),
    line('M188 122H208M198 112V132', PAPER, 5),
    cat(66, 172, 0.88, { ...HAPPY, look: 3, right: [122, 108] }),
  ),
  ensure: stage(
    'blue',
    0,
    // Careful cat testing a sturdy locked brass padlock on a garden gate with a protective green shield and tick!
    // Sturdy garden gate
    rect(146, 46, 134, 106, WOOD, 5),
    each([162, 192, 222, 252], (x) => rect(x, 54, 14, 90, BARK, 2)),
    lock(213, 122, 1.1, false),
    shieldUp(264, 54, 0.82, SAGE),
    tick(264, 54, 0.72, PAPER),
    cat(76, 172, 0.9, { ...HAPPY, look: 3, right: [164, 114] }),
  ),
  procedure: stage(
    'sky',
    0,
    // Clean 3-step handwashing poster on wall (soap -> water drops -> towel) while cat washes paws at sink below!
    rect(112, 18, 190, 64, PAPER, 8),
    // Step 1: pink soap bar + bubbles
    rect(128, 44, 28, 16, CORAL, 6),
    circle(154, 36, 4.5, SKY),
    arrow(164, 50, 178, 50, TEAL, 3.5),
    // Step 2: water drops
    path('M204 34Q214 52 204 60Q194 52 204 34Z', '#6fa6c4'),
    arrow(224, 50, 238, 50, TEAL, 3.5),
    // Step 3: clean folded towel
    rect(248, 36, 36, 28, GOLD, 4),
    line('M252 54H280', PAPER, 3),
    // Cat washing paws at sink below
    rect(152, 118, 84, 14, PAPER, 5),
    rect(186, 132, 16, 24, STONE),
    cat(86, 172, 0.82, { ...HAPPY, look: 3, right: [158, 114] }),
  ),
  reality: stage(
    'grey',
    0,
    // Cat sitting at a plain real desk looking out a rainy window while its dreamy floating fairy-castle thought bubble fades!
    pane(248, 66, 68, 54, '#a9c3d6'),
    rain([
      [232, 54],
      [254, 62],
      [268, 52],
    ]),
    cat(188, 146, 0.78, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      shadow: false,
    }),
    table(196, 172, 134, 44, WOOD),
    mug(226, 128, 0.75, TEAL),
    // Dreamy fantasy castle thought bubble on left (rainbow behind castle so both read clearly)
    thought(84, 58, 124, 82, 136, 98, '#f5effa'),
    rainbow(84, 86, 44),
    castle(84, 86, 0.72, '#a78ec4'),
  ),
  conflict: stage(
    'rose',
    0,
    // Two cats disagreeing sharply across a table: one wants snowy mountains, the other wants sunny beach, lightning between!
    cat(66, 172, 0.84, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: 3,
    }),
    bubble(74, 44, 82, 46, 70, 82, PAPER),
    hill(74, 60, 48, 30, '#7d9cb3', PAPER),
    cat(254, 172, 0.84, {
      ...GINGER,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: -3,
    }),
    bubble(246, 44, 82, 46, 250, 82, PAPER),
    sun(246, 44, 11),
    bolt(160, 74, 1.1, RED),
  ),
  entire: stage(
    'gold',
    0,
    // Whole uncut round golden pizza/pie sitting completely intact on a serving plate while a half-eaten slice is crossed out!
    // Whole intact round pie on left/center
    circle(188, 96, 52, '#d99a4e'),
    circle(188, 96, 43, '#f2cc78'),
    each(
      [
        [170, 78],
        [206, 76],
        [168, 112],
        [208, 112],
        [188, 96],
      ],
      ([x, y]) => circle(x, y, 7, RED),
    ),
    ring(188, 96, 58, SAGE, 4),
    // Tiny missing-slice comparison crossed out top-right
    path('M278 46L298 34A22 22 0 1 1 278 24Z', STONE),
    cross(278, 46, 0.9, RED),
    cat(66, 172, 0.88, { ...GRIN, look: 3, right: [122, 114] }),
  ),
  presence: stage(
    'mint',
    0,
    // Classroom with two wooden desks: left desk is empty & dim, right desk has our smiling cat glowing warmly in attendance!
    // Left empty dim desk
    rect(44, 114, 84, 10, '#b5bcc7', 3),
    rect(54, 124, 8, 30, '#9fa8b5'),
    rect(110, 124, 8, 30, '#9fa8b5'),
    // Right desk glowing warmly with the cat clearly present!
    circle(220, 96, 56, '#fff6d4'),
    cat(220, 146, 0.82, { ...GRIN, right: [264, 92], shadow: false }),
    rect(176, 114, 88, 10, WOOD, 3),
    rect(186, 124, 8, 30, BARK),
    rect(246, 124, 8, 30, BARK),
    tick(272, 48, 1.1, SAGE),
  ),
  category: stage(
    'sand',
    0,
    // Three neat sorting bins side by side: red fruit bin, blue books bin, gold toys bin — cat drops an apple in the fruit bin!
    // Bin 1: Fruit (red apples & pears)
    rect(112, 98, 56, 52, '#f7d9d4', 6),
    rect(112, 98, 56, 12, RED, 4),
    circle(128, 132, 9, RED),
    circle(152, 132, 9, SAGE),
    // Bin 2: Books
    rect(178, 98, 56, 52, '#d8e6f2', 6),
    rect(178, 98, 56, 12, NAVY, 4),
    closed(206, 140, 34, NAVY),
    closed(206, 130, 32, TEAL),
    // Bin 3: Balls / Toys
    rect(244, 98, 56, 52, '#f5e8c8', 6),
    rect(244, 98, 56, 12, GOLD, 4),
    circle(262, 132, 9, GOLD),
    tri(274, 140, 284, 122, 294, 140, TEAL),
    // Cat dropping a fresh red apple neatly into Bin 1
    circle(140, 74, 10, RED),
    leaf(144, 62, 0.35, 30, SAGE),
    arrow(140, 86, 140, 96, RED, 3),
    cat(58, 172, 0.86, { ...HAPPY, look: 3, right: [122, 82] }),
  ),
  requirement: stage(
    'blue',
    0,
    // Park entrance turnstile with a required ticket sign posted on the gate: cat holds up its golden ticket to enter!
    rect(192, 34, 104, 118, PAPER, 8),
    rect(206, 52, 76, 46, '#e6eef5', 4),
    // Ticket icon on entrance requirement sign
    rect(220, 66, 32, 18, GOLD, 3),
    tick(268, 74, 0.8, SAGE),
    // Gate bar blocking entry until ticket is shown
    rect(192, 116, 104, 10, RED, 3),
    // Cat holding matching golden ticket forward
    rect(142, 106, 30, 16, GOLD, 3),
    cat(86, 172, 0.9, { ...HAPPY, look: 3, right: [144, 114] }),
  ),
  confirm: stage(
    'mint',
    0,
    // Cat comparing a message card directly against an official golden stamped document and stamping a big green tick!
    rect(116, 36, 76, 94, PAPER, 6),
    circle(154, 72, 16, GOLD),
    text(130, 100, [48, 38], 10, STONE, 4),
    rect(208, 36, 76, 94, PAPER, 6),
    circle(246, 72, 16, GOLD),
    text(222, 100, [48, 38], 10, STONE, 4),
    tick(200, 128, 1.5, SAGE),
    cat(62, 172, 0.88, {
      ...GRIN,
      hat: glasses(DARK),
      look: 3,
      right: [118, 106],
    }),
  ),
  concept: stage(
    'lilac',
    0,
    // Cat sketching an imaginative unbuilt flying-bicycle concept inside a dotted thought cloud with a glowing bulb!
    cat(76, 172, 0.88, { ...HAPPY, look: 3, right: [124, 110] }),
    thought(212, 68, 152, 98, 128, 104, PAPER),
    // Dotted blueprint sketch of a winged bicycle inside the thought bubble
    ring(176, 86, 16, TEAL, 3.5),
    ring(244, 86, 16, TEAL, 3.5),
    line('M176 86L208 60L244 86M196 60H220', TEAL, 3.5),
    // Little wings sprouting on the concept bike!
    path('M206 58Q184 32 162 44Q180 58 206 58Z', GOLD),
    path('M214 58Q236 32 258 44Q240 58 214 58Z', GOLD),
    circle(152, 34, 9, '#f6d658'),
  ),
  reform: stage(
    'gold',
    0,
    // Broken crooked tilted balance scale on the left transforming via arrow into gleaming level balanced scales on the right!
    // Left: broken crooked scale
    rect(56, 76, 6, 74, SLATE, 2),
    line('M24 98L94 74', SLATE, 4.5),
    path('M14 114H34Q30 122 24 122Q18 122 14 114Z', SLATE),
    path('M84 90H104Q100 98 94 98Q88 98 84 90Z', SLATE),
    cross(59, 44, 0.9, RED),
    arrow(114, 96, 154, 96, SAGE, 5),
    // Right: shiny straight fair golden balance scale!
    rect(218, 66, 7, 84, BARK, 2),
    rect(200, 144, 44, 8, BARK, 2),
    line('M176 78H266', GOLD, 5),
    path('M164 106H188Q184 114 176 114Q168 114 164 106Z', GOLD),
    path('M254 106H278Q274 114 266 114Q258 114 254 106Z', GOLD),
    line(
      'M176 78L170 106M176 78L182 106M266 78L260 106M266 78L272 106',
      SLATE,
      2,
    ),
    star(221, 44, 1.1, GOLD),
    cat(142, 174, 0.56, { ...GRIN }),
  ),
  technique: stage(
    'rose',
    0,
    // Skilled artisan cat carefully shaping a graceful spinning clay vase on a potter's wheel with smooth motion arcs!
    // Spinning potter's wheel stand
    rect(188, 128, 18, 28, SLATE, 2),
    oval(197, 128, 48, 9, STONE),
    curve('M152 138Q197 148 242 138', TEAL, 3),
    // Graceful clay vase being shaped symmetrically
    path(
      'M182 126Q170 104 182 86Q188 74 182 64H212Q206 74 212 86Q224 104 212 126Z',
      '#c97a62',
    ),
    star(236, 66, 0.85, GOLD),
    cat(94, 172, 0.9, { ...HAPPY, look: 3, right: [172, 96] }),
  ),
  consequence: stage(
    'blue',
    0,
    // Chain of falling navy domino tiles: cat taps first domino on left, knocking over a row right into a red mug on right!
    at(
      126,
      130,
      rect(-7, -24, 14, 48, NAVY, 2) +
        circle(0, -10, 2.5, PAPER) +
        circle(0, 10, 2.5, PAPER),
      1,
      24,
    ),
    at(
      164,
      130,
      rect(-7, -24, 14, 48, NAVY, 2) +
        circle(0, -10, 2.5, PAPER) +
        circle(0, 10, 2.5, PAPER),
      1,
      42,
    ),
    at(
      204,
      134,
      rect(-7, -24, 14, 48, NAVY, 2) +
        circle(0, -10, 2.5, PAPER) +
        circle(0, 10, 2.5, PAPER),
      1,
      64,
    ),
    // Final domino hitting a red mug knocking it sideways with splash!
    at(254, 144, mug(0, 0, 1.05, RED), 1, 74),
    oval(276, 156, 18, 5, TEAR),
    cat(64, 172, 0.86, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [112, 114],
    }),
  ),
  circumstance: stage(
    'storm',
    0,
    // Cat pedaling a bicycle uphill while facing rain, gusty wind lines, and bumpy rocks all around its climb!
    cloud(224, 34, DARK, 1.05),
    rain([
      [188, 54],
      [216, 60],
      [244, 54],
    ]),
    curve('M216 84H284M228 98H292', '#8fa8bd', 3.5),
    // Steep uphill slope with bumpy rock
    path('M-10 176L330 116V200H-10Z', '#8a9c8a'),
    rock(248, 134, 0.52, SLATE),
    // Little bicycle wheels + cat riding uphill
    ring(108, 150, 16, DARK, 4),
    ring(166, 138, 16, DARK, 4),
    line('M108 150L138 130L166 138M138 130L128 118', RED, 4),
    cat(126, 134, 0.62, {
      ...SAD,
      eyes: 'open',
      look: 3,
      right: [158, 114],
      shadow: false,
    }),
  ),
  expression: stage(
    'sand',
    0,
    // Three framed portrait cards of our cat displaying distinct feelings (joy, surprise, tears) side by side!
    // Card 1: Joy
    rect(22, 34, 84, 108, PAPER, 8),
    cat(64, 134, 0.66, { ...GRIN, shadow: false }),
    // Card 2: Surprise
    rect(118, 34, 84, 108, PAPER, 8),
    cat(160, 134, 0.66, { eyes: 'open', mouth: 'open', shadow: false }),
    // Card 3: Sad tears
    rect(214, 34, 84, 108, PAPER, 8),
    cat(256, 134, 0.66, { ...SAD, eyes: 'cry', tears: true, shadow: false }),
  ),
  plus: stage(
    'sky',
    0,
    // Clear vertical temperature/number gauge with zero line across middle: above zero glows warm sunny gold with bold +!
    // Gauge bar
    rect(164, 24, 24, 128, PAPER, 12),
    // Upper half above zero filled warm gold-green (positive / greater than zero)
    rect(168, 30, 16, 60, SAGE, 8),
    // Lower half below zero pale icy blue
    rect(168, 90, 16, 56, '#b7d4e8', 4),
    // Bold zero horizon divider line
    line('M136 90H216', DARK, 4),
    circle(136, 90, 6, PAPER),
    ring(136, 90, 6, DARK, 3),
    // Bold green plus symbol in upper zone
    line('M226 56H262M244 38V74', SAGE, 7),
    sun(278, 36, 12),
    cat(72, 172, 0.9, { ...GRIN, look: 3, right: [128, 78] }),
  ),
  cultural: stage(
    'rose',
    0,
    // Two smiling cats in traditional festive outfits beneath glowing hanging red lanterns and curved pagoda eaves!
    // Traditional curved wooden eaves & red lanterns
    path('M36 42Q160 20 284 42L272 52H48Z', RED),
    line('M88 52V68M160 48V64M232 52V68', GOLD, 2.5),
    oval(88, 78, 12, 15, RED),
    oval(160, 74, 12, 15, GOLD),
    oval(232, 78, 12, 15, RED),
    // Two joyful cats celebrating together with music notes clearly above
    cat(114, 172, 0.84, {
      ...GRIN,
      shirt: RED,
      sleeve: '#ae4d3e',
      look: 3,
      right: [158, 128],
    }),
    cat(206, 172, 0.84, {
      ...GINGER,
      ...GRIN,
      shirt: GOLD,
      sleeve: '#b98a38',
      look: -3,
      left: [162, 128],
    }),
    note(160, 102, NAVY, 0.9),
  ),
  scheme: stage(
    'grey',
    0,
    // Sly grey cat in dark hat hunched secretly over a chalk blueprint mapping a sneaky dashed route to a cookie jar!
    // Secret blueprint board on desk
    table(196, 172, 174, 44, WOOD),
    rect(136, 62, 124, 66, NAVY, 5),
    // Sneaky dotted arrow around lock to cookie jar drawn on dark board
    dotted('M152 114Q178 74 226 84', GOLD, 3.5),
    tri(220, 78, 234, 84, 220, 90, GOLD),
    rect(230, 74, 20, 24, PAPER, 4),
    circle(240, 88, 5, GOLD),
    cat(76, 172, 0.88, {
      ...GREY,
      eyes: 'sly',
      mouth: 'smirk',
      hat: topHat,
      look: 3,
      right: [134, 114],
    }),
  ),
  brief: stage(
    'mint',
    0,
    // Two speech bubbles compared: a huge long rambling bubble (crossed out) vs a tiny crisp 2-line bubble by our cat!
    // Left: huge long speech bubble crossed out
    rect(22, 18, 134, 84, '#e4e8ee', 12),
    text(34, 30, [108, 96, 104, 88, 100, 74], 10, '#aeb6c4', 4),
    cross(142, 34, 0.9, RED),
    // Right: tiny crisp short speech bubble with green tick
    bubble(232, 54, 72, 36, 224, 92, PAPER),
    text(208, 46, [44, 28], 10, TEAL, 4.5),
    tick(282, 54, 0.95, SAGE),
    cat(218, 172, 0.82, { ...GRIN, look: -2 }),
    hourglass(124, 160, 0.72),
  ),
  initial: stage(
    'sky',
    0,
    // Running track with crisp white starting line and red start flag on the left where the cat crouches ready to begin!
    rect(-1000, 134, 2320, 44, '#c97a62'),
    line('M-20 156H340', PAPER, 3),
    // Bold starting line right under the cat's paws
    rect(108, 134, 10, 44, PAPER),
    flag(113, 134, 62, RED),
    arrow(136, 114, 198, 114, GOLD, 5),
    // Steps/milestones further down the track (greyed/later)
    rect(210, 134, 6, 44, '#ffffff66'),
    rect(280, 134, 6, 44, '#ffffff66'),
    cat(76, 166, 0.82, { ...GRIN, look: 3, right: [112, 128] }),
  ),
  suggestion: stage(
    'sand',
    0,
    // Puzzled ginger cat looking at a broken umbrella while helpful navy cat gently offers a lightbulb + raincoat idea!
    cat(246, 172, 0.84, { ...GINGER, ...SAD, eyes: 'open', look: -3 }),
    // Broken crooked umbrella beside ginger cat
    line('M196 154L214 114', BARK, 3.5),
    path('M186 112Q208 98 228 118Z', SLATE),
    // Friendly navy cat offering a gentle helpful idea bubble
    cat(74, 172, 0.86, { ...HAPPY, look: 3, right: [128, 116] }),
    bubble(144, 48, 104, 52, 106, 86, PAPER),
    circle(120, 46, 11, '#f6d658'),
    rect(116, 56, 8, 5, SLATE, 2),
    umbrellaUp(166, 50, 0.44, RED),
  ),
  critical: stage(
    'rose',
    0,
    // Brick dam holding back blue water with an urgent leaking crack and warning lines as hard-hat cat rushes with a plug!
    // Blue reservoir water on right
    rect(218, 44, 120, 114, '#5e95b8'),
    // Brick dam wall in middle
    bricks(146, 156, 7, 3, '#b87664'),
    // Urgent leaking crack & water spurting left
    line('M172 78L192 94L178 112L196 124', DARK, 4),
    curve('M174 96Q150 94 140 116', '#5e95b8', 5),
    // Bold exclamation warning lines above the crack
    dash('M184 22V38M162 28l8 12M206 28l-8 12', RED, 4.5),
    // Hard-hat cat rushing urgently with a solid stone repair block
    rect(108, 114, 30, 22, GOLD, 3),
    cat(66, 172, 0.86, {
      eyes: 'open',
      mouth: 'open',
      hat: helmet(GOLD),
      look: 3,
      kick: true,
      right: [112, 122],
    }),
  ),
  essential: stage(
    'green',
    0,
    // Open camping backpack being packed with vital necessities glowing gold (water bottle, warm bread, coat) while a tiny toy sits out!
    // Big open backpack in center
    rect(134, 72, 82, 82, TEAL, 14),
    rect(146, 108, 58, 34, '#3d7273', 6),
    // Essential items going INTO backpack with gold glow
    bottle(156, 68, 0.72, '#6fa6c4'),
    oval(196, 56, 18, 11, '#d99a4e'),
    arrow(175, 72, 175, 92, GOLD, 4),
    star(136, 36, 0.8, GOLD),
    star(216, 36, 0.8, GOLD),
    // Non-essential little ball crossed out on far right
    circle(268, 138, 14, CORAL),
    cross(268, 108, 0.85, SLATE),
    cat(66, 172, 0.88, { ...HAPPY, look: 3, right: [122, 108] }),
  ),
  engage: stage(
    'mint',
    0,
    // Lively community garden where three smiling cats actively plant and tend bright flowers together side by side!
    sun(276, 34, 14),
    cat(58, 172, 0.74, { ...GINGER, ...HAPPY, look: 3, right: [100, 134] }),
    cat(158, 172, 0.78, { ...GRIN, look: 3, right: [204, 132] }),
    cat(264, 172, 0.74, { ...WHITE, ...HAPPY, look: -3, left: [222, 134] }),
    // Garden bed & flowers drawn clearly in foreground between cats so every bloom shows!
    rect(82, 156, 156, 14, BARK, 5),
    flower(106, 156, 30, CORAL, 0.95),
    flower(214, 156, 32, GOLD, 1.0),
  ),
  obvious: stage(
    'gold',
    0,
    // Giant sparkling red apple sitting right in the dead center of a spotless open stage under huge golden rays — impossible to miss!
    // Huge bright golden spotlight cone from above
    path('M138 0H234L276 154H96Z', '#fff6cc'),
    // Enormous unmistakable red apple right in the middle
    circle(186, 116, 34, RED),
    line('M186 82L192 66', BARK, 5),
    leaf(204, 72, 0.85, 35, SAGE),
    star(134, 72, 0.95, GOLD),
    star(240, 74, 0.95, GOLD),
    cat(60, 172, 0.88, { ...GRIN, look: 3, right: [122, 116] }),
  ),
  consideration: stage(
    'blue',
    0,
    // Calm cat sitting thoughtfully under a tree weighing two options (a house and a boat) evenly on a balance scale in its mind!
    tree(44, 152, 1.15, SAGE),
    cat(96, 172, 0.86, { eyes: 'open', mouth: 'flat', look: 3 }),
    thought(218, 66, 144, 92, 134, 104, PAPER),
    // Mental balance scale inside thought cloud weighing house vs boat
    rect(215, 58, 6, 40, BARK, 2),
    line('M174 68H262', GOLD, 4),
    house(176, 66, 0.42, '#eef5fa', RED),
    boat(260, 68, 0.44, TEAL, PAPER),
  ),
  revenue: stage(
    'green',
    0,
    // Busy bakery shop window where happy customer hands bills across counter while coin stacks pile up neatly inside!
    // Bakery shop storefront counter
    rect(128, 34, 168, 118, PAPER, 8),
    path('M120 44H304L296 64H128Z', RED),
    // Cashier cat inside shop beside growing stacks of coins and bills
    cat(188, 124, 0.66, { ...GRIN, hat: cap(TEAL), look: -3, shadow: false }),
    rect(128, 112, 168, 40, WOOD, 4),
    stack(246, 112, 5),
    stack(276, 112, 3),
    // Customer cat handing green money bill across counter into the shop
    bill(118, 102, 0.95, -10),
    arrow(112, 82, 152, 82, SAGE, 4),
    cat(66, 172, 0.84, { ...GINGER, ...HAPPY, look: 3, right: [114, 106] }),
  ),
}
