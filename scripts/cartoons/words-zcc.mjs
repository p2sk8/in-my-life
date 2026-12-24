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
  sun,
  crown,
  glasses,
  SUIT,
  stage,
  dash,
  book,
  lens,
  bolt,
  mug,
  cake,
  trophy,
  flower,
  leaf,
  gift,
  flag,
  key,
  mouse,
  robot,
  phone,
  pot,
  cloud,
  rain,
  door,
  sack,
  hammer,
  rock,
} from './art.mjs'
import { dotted, ring, curve, flask, note } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCC = {
  technically: stage(
    'blue',
    0,
    // Cat in glasses inspecting precise caliper measurement ticks on a golden gear with a green check!
    circle(206, 86, 36, GOLD),
    circle(206, 86, 14, PAPER),
    // Precision red caliper jaws hugging the exact width of the gear
    line('M168 38V134M244 38V134M168 42H244', RED, 4.5),
    each([180, 196, 212, 228], (x) => line(`M${x} 42V50`, RED, 2.5)),
    tick(274, 48, 1.1, SAGE),
    cat(68, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [128, 108],
    }),
    lens(146, 98, 0.78, 40),
  ),
  connotation: stage(
    'rose',
    0,
    // A red rose in the center radiating dotted associations to warm thoughts: heart, star, smiling sun!
    circle(160, 88, 30, PAPER),
    flower(160, 106, 26, RED, 1.15),
    dotted('M128 74L84 52', CORAL, 3),
    dotted('M192 74L236 52', GOLD, 3),
    circle(64, 44, 24, PAPER),
    heart(64, 46, 1.05, CORAL),
    circle(256, 44, 24, PAPER),
    star(256, 44, 1.15, GOLD),
    cat(66, 172, 0.8, { ...HAPPY, look: 3 }),
  ),
  flesh: stage(
    'mint',
    0,
    // Unmistakable sliced watermelon wedge showing green outer rind, white rim, and thick soft juicy pink flesh under a red arrow!
    // Green outer rind arc
    path('M130 98A74 74 0 0 0 278 98Z', SAGE),
    // Thin white inner rind
    path('M138 98A66 66 0 0 0 270 98Z', PAPER),
    // Thick soft juicy coral-pink inner fruit flesh
    path('M144 98A60 60 0 0 0 264 98Z', '#f07d85'),
    // Tiny dark watermelon seeds
    each(
      [
        [176, 116],
        [204, 128],
        [232, 116],
        [190, 108],
        [218, 108],
      ],
      ([x, y]) => oval(x, y, 2.5, 4.2, DARK),
    ),
    // Red arrow pointing squarely at the soft pink flesh
    arrow(204, 34, 204, 88, RED, 5.5),
    cat(66, 172, 0.9, { ...HAPPY, look: 3, right: [122, 112] }),
  ),
  industrialize: stage(
    'sand',
    0,
    // Clear hand work (cat crafting 1 box with hammer clearly in open air) -> arrow -> brick factory conveyor outputting 4 boxes!
    table(84, 152, 54, 32, WOOD),
    box(86, 120, 22, 20, GOLD),
    cat(34, 154, 0.58, {
      ...HAPPY,
      look: 3,
      right: [70, 96],
      shadow: false,
    }),
    hammer(86, 106, 0.68, -28),
    arrow(114, 92, 148, 92, RED, 5.5),
    rect(158, 72, 146, 62, '#c97a62', 4),
    tri(158, 72, 192, 50, 192, 72, '#b0644e'),
    tri(192, 72, 226, 50, 226, 72, '#b0644e'),
    rect(246, 36, 16, 36, SLATE, 2),
    rect(274, 42, 16, 30, SLATE, 2),
    cloud(264, 20, STONE, 0.4),
    cloud(292, 26, STONE, 0.35),
    rect(158, 134, 146, 12, DARK, 4),
    each([176, 208, 240, 272], (x) => box(x, 134, 22, 20, GOLD)),
  ),
  naked: stage(
    'rose',
    0,
    // Cute bare navy cat (wearing no shirt/trousers — solid navy fur!) blushing shyly beside its folded clothes!
    cat(116, 172, 0.94, {
      eyes: 'happy',
      mouth: 'open',
      shirt: NAVY,
      sleeve: NAVY,
      trousers: NAVY,
      look: 3,
      right: [176, 126],
    }),
    // Folded teal shirt & gold trousers resting neatly on a stool
    table(234, 168, 86, 46, WOOD),
    rect(206, 106, 56, 16, GOLD, 4),
    rect(208, 90, 52, 16, TEAL, 4),
    star(172, 64, 0.8, CORAL),
  ),
  indifference: stage(
    'grey',
    0,
    // Exciting cake, trophy, and fireworks bursting on right while bored flat-mouthed cat turns away yawning!
    trophy(212, 150, 1.05),
    cake(274, 150, 0.85),
    star(244, 44, 1.3, RED),
    star(282, 62, 0.9, GOLD),
    star(200, 62, 0.9, TEAL),
    cat(82, 172, 0.94, { eyes: 'closed', mouth: 'flat', look: -3 }),
  ),
  micro: stage(
    'green',
    0,
    // Tiny speck on green circuit board zoomed way in by a giant magnifying lens showing a tiny gold microchip!
    rect(120, 96, 178, 54, '#3f6e5a', 6),
    line('M136 124H280M176 106V142M244 106V142', '#75b898', 3),
    circle(208, 124, 5, GOLD),
    // Giant zoomed-in bubble showing microscopic gold chip
    circle(208, 54, 38, PAPER),
    ring(208, 54, 38, DARK, 4),
    rect(192, 38, 32, 32, DARK, 4),
    rect(199, 45, 18, 18, GOLD, 2),
    line('M182 46H192M182 62H192M224 46H234M224 62H234', SLATE, 3),
    dotted('M204 118L176 74M212 118L240 74', RED, 2.5),
    cat(66, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [124, 108],
    }),
  ),
  solute: stage(
    'blue',
    0,
    // Spoon pouring sparkling gold crystals into a blue beaker of water where they dissolve into swirling dots!
    rect(152, 56, 102, 94, '#e6f2f8', 8),
    rect(156, 84, 94, 62, '#8ac2dc', 5),
    // Spoon tilting above pouring golden crystals highlighted by red arrow
    line('M224 30L282 20', SLATE, 5),
    oval(216, 32, 14, 7, SLATE),
    each(
      [
        [206, 48],
        [212, 60],
        [202, 70],
        [214, 78],
      ],
      ([x, y]) => circle(x, y, 3.8, GOLD),
    ),
    // Dissolved swirling gold dots spreading through the liquid
    each(
      [
        [176, 106],
        [196, 118],
        [220, 104],
        [234, 128],
        [186, 134],
        [210, 132],
      ],
      ([x, y]) => circle(x, y, 3.2, '#f6d658'),
    ),
    arrow(138, 58, 194, 58, RED, 5),
    cat(68, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [124, 106],
    }),
  ),
  dissection: stage(
    'mint',
    0,
    // Clean biology tray: silver scissors carefully cutting open a big green fruit/seed to inspect neat inner parts!
    rect(126, 98, 168, 52, '#d8e3ec', 6),
    // Left half & right half of cut fruit/pod showing neat inner seed chambers
    path('M196 140A34 34 0 0 1 196 72Z', SAGE),
    circle(184, 106, 7, GOLD),
    path('M216 72A34 34 0 0 1 216 140Z', SAGE),
    circle(228, 106, 7, GOLD),
    // Scissors cutting cleanly down the middle
    line('M206 36L206 70', SLATE, 4),
    ring(196, 28, 8, RED, 3.5),
    ring(216, 28, 8, RED, 3.5),
    cat(66, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [122, 110],
    }),
  ),
  censor: stage(
    'grey',
    0,
    // Open page where heavy solid black redaction bars block out lines beneath a stern cat holding a black marker!
    rect(134, 24, 136, 124, PAPER, 5),
    rect(150, 44, 104, 7, STONE, 3),
    // Heavy black censored bars covering lines
    rect(148, 62, 108, 14, DARK, 2),
    rect(150, 86, 86, 7, STONE, 3),
    rect(148, 104, 108, 14, DARK, 2),
    cross(268, 36, 0.95, RED),
    cat(68, 172, 0.9, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 3,
      right: [144, 108],
    }),
  ),
  portrayal: stage(
    'lilac',
    0,
    // Plain ginger cat in center flanked by TWO framed portraits of it: crowned hero (left) vs silly clown (right)!
    rect(16, 20, 76, 82, WOOD, 5),
    rect(22, 26, 64, 70, '#fdf5dc', 3),
    cat(54, 92, 0.44, { ...GINGER, ...GRIN, hat: crown, shadow: false }),
    rect(228, 20, 76, 82, WOOD, 5),
    rect(234, 26, 64, 70, '#eef4f8', 3),
    cat(266, 92, 0.44, {
      ...GINGER,
      eyes: 'open',
      mouth: 'open',
      hat: tri(32, 24, 50, -8, 68, 24, RED),
      shadow: false,
    }),
    // Real plain ginger cat in the center between both portrayals
    cat(160, 172, 0.86, { ...GINGER, eyes: 'open', mouth: 'smile' }),
    arrow(124, 82, 98, 66, NAVY, 4),
    arrow(196, 82, 222, 66, NAVY, 4),
  ),
  uplift: stage(
    'gold',
    0,
    // Clear mood lift: navy cat warmly cheering up a ginger cat rising up from a grey cloud into bright sunshine (zero overlap)!
    cloud(148, 148, STONE, 0.72),
    // Clean upward lifting arrow positioned strictly between the two cats, zero overlap
    arrow(156, 124, 156, 56, RED, 6),
    heart(116, 42, 1.1, CORAL),
    sun(282, 34, 16),
    // Happy lifted ginger cat floating high in the sunny upper-right space
    cat(228, 118, 0.68, {
      ...GINGER,
      ...GRIN,
      left: [192, 84],
      right: [264, 84],
      shadow: false,
    }),
    star(274, 92, 0.85, GOLD),
    cat(64, 172, 0.86, { ...HAPPY, look: 3, right: [118, 114] }),
  ),
  nicely: stage(
    'rose',
    0,
    // Polite smiling navy cat presenting a neat wrapped gift & pink flower to a delighted white cat under hearts!
    cat(82, 172, 0.88, { ...HAPPY, look: 3, right: [148, 122] }),
    gift(160, 148, 0.8, TEAL),
    heart(160, 48, 1.35, CORAL),
    star(122, 56, 0.75, GOLD),
    star(198, 56, 0.75, GOLD),
    cat(238, 172, 0.88, { ...WHITE, ...GRIN, look: -3, left: [176, 122] }),
  ),
  watershed: stage(
    'sky',
    0,
    // Split timeline across a bright red dividing ridge: dark rainy past (left) turning into sunny golden future (right)!
    rect(-1000, -1000, 1160, 2320, '#9aa8bd'),
    rect(-1000, 150, 1160, 1200, '#78869e'),
    rect(160, -1000, 1160, 2320, '#f4ead2'),
    rect(160, 150, 1160, 1200, '#b9cfae'),
    cloud(72, 42, '#5e6b82', 0.85),
    rain([
      [52, 62],
      [74, 66],
      [96, 62],
    ]),
    sun(252, 40, 17),
    flower(268, 150, 44, CORAL, 1.1),
    // Bold red vertical watershed turning-point line + star
    line('M160 12V162', RED, 6),
    star(160, 34, 1.3, GOLD),
    cat(160, 174, 0.72, { ...GRIN, look: 3 }),
  ),
  oxidize: stage(
    'sand',
    0,
    // Shiny silver key/nail on left -> water drops & red oxygen dots -> crusty orange-brown rusted key on right!
    // Shiny silver nail
    rect(34, 68, 66, 14, '#d8e0ea', 4),
    rect(26, 60, 14, 30, '#bfc9d6', 3),
    // Arrow with oxygen bubbles above
    arrow(112, 75, 168, 75, RED, 5),
    circle(132, 46, 7, RED),
    circle(148, 46, 7, RED),
    // Crusty rusty orange-brown nail on right
    rect(188, 68, 66, 14, '#b85d38', 4),
    rect(180, 60, 14, 30, '#994828', 3),
    circle(206, 68, 5, '#d97848'),
    circle(232, 80, 6, '#994828'),
    circle(244, 68, 4.5, '#d97848'),
    cat(140, 174, 0.68, { eyes: 'open', mouth: 'open', look: 3 }),
  ),
  phenomenal: stage(
    'night',
    0,
    // Dazzling glowing shooting comet & aurora ribbons sweeping across a starry night sky as cat gasps in awe!
    curve('M24 68Q108 18 192 54T308 32', '#6ee0c8', 8),
    curve('M24 88Q114 38 202 74T308 52', '#a892f0', 6),
    // Bright blazing shooting star comet
    line('M160 72L244 38', '#f6d65866', 12),
    star(248, 36, 2.2, '#f6d658'),
    each(
      [
        [56, 30],
        [116, 24],
        [284, 88],
        [188, 96],
      ],
      ([x, y]) => star(x, y, 0.6, PAPER),
    ),
    cat(88, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      left: [48, 114],
      right: [130, 108],
    }),
  ),
  multinational: stage(
    'blue',
    0,
    // Earth globe surrounded by 4 distinct colored national flags waving together around it!
    circle(160, 92, 42, '#5e95b8'),
    path('M138 76Q154 60 176 68Q182 86 164 96Q144 98 138 76Z', SAGE),
    // Four distinct colorful flags around the globe
    flag(44, 94, 48, RED),
    flag(96, 56, 40, GOLD),
    flag(192, 56, 40, SAGE),
    flag(240, 94, 48, MAUVE),
    cat(66, 174, 0.62, { ...HAPPY, look: 2 }),
    cat(254, 174, 0.62, { ...GINGER, ...HAPPY, look: -2 }),
  ),
  specialty: stage(
    'gold',
    0,
    // Three faded grey skills on a shelf while ONE spotlighted gleaming red pot shines brightly above the cat!
    circle(52, 58, 22, '#e6e0d4'),
    hammer(52, 74, 0.55, 0),
    circle(116, 58, 22, '#e6e0d4'),
    book(116, 68, 0.42, STONE),
    circle(266, 58, 22, '#e6e0d4'),
    note(266, 58, STONE, 0.9),
    // Highlighted spotlighted specialty badge!
    circle(192, 58, 34, PAPER),
    ring(192, 58, 34, RED, 5),
    pot(192, 74, 0.55, RED),
    star(224, 28, 0.9, GOLD),
    cat(192, 174, 0.72, { ...GRIN, look: 2 }),
  ),
  socialize: stage(
    'rose',
    0,
    // Festive bunting flags across the top as 3 varied cats mingle happily holding mugs at a party!
    curve('M16 18Q160 54 304 18', SLATE, 3),
    tri(56, 26, 74, 30, 62, 46, RED),
    tri(116, 34, 134, 36, 124, 54, GOLD),
    tri(186, 36, 204, 34, 196, 54, TEAL),
    tri(246, 30, 264, 26, 258, 46, MAUVE),
    cat(66, 172, 0.78, { ...HAPPY, look: 3, right: [108, 124] }),
    mug(112, 128, 0.65, RED),
    cat(160, 172, 0.78, {
      ...GINGER,
      ...GRIN,
      left: [124, 124],
      right: [196, 124],
    }),
    cat(254, 172, 0.78, { ...WHITE, ...HAPPY, look: -3, left: [212, 124] }),
    mug(208, 128, 0.65, TEAL),
  ),
  enormously: stage(
    'gold',
    0,
    // Tiny little red bar on left next to an ABSURDLY gigantic towering gold bar shooting straight up!
    rect(126, 136, 26, 16, RED, 3),
    rect(176, 14, 78, 138, GOLD, 6),
    arrow(276, 128, 276, 20, RED, 6),
    star(215, 44, 1.3, PAPER),
    cat(66, 172, 0.88, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      left: [30, 114],
      right: [108, 108],
    }),
  ),
  sometime: stage(
    'lilac',
    0,
    // Forward timeline arrow high above the watching cat with floating clock and red question mark!
    arrow(36, 76, 286, 76, NAVY, 5.5),
    circle(52, 76, 9, TEAL),
    clock(196, 36, 22),
    line('M232 28Q234 18 242 18Q250 18 248 28Q246 34 242 37V40', RED, 4),
    circle(242, 49, 3, RED),
    dotted('M196 60V76', RED, 3),
    cat(86, 174, 0.62, { eyes: 'open', mouth: 'smile', look: 3 }),
  ),
  syllabus: stage(
    'green',
    0,
    // Weekly course schedule sheet on a board showing 3 ordered course rows: book -> flask -> star!
    rect(122, 18, 176, 132, PAPER, 8),
    rect(122, 18, 176, 24, TEAL, 8),
    rect(122, 32, 176, 10, TEAL),
    // Row 1: book
    book(154, 74, 0.45, RED),
    rect(182, 60, 96, 8, STONE, 3),
    // Row 2: flask
    flask(154, 110, 0.48, GOLD),
    rect(182, 94, 84, 8, STONE, 3),
    // Row 3: star exam
    star(154, 132, 0.75, GOLD),
    rect(182, 128, 72, 8, STONE, 3),
    cat(62, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [116, 108],
    }),
  ),
  factorial: stage(
    'blue',
    0,
    // Chalkboard showing 3 dots x 2 dots x 1 dot = bold golden exclamation mark (!)!
    rect(16, 20, 204, 116, WOOD, 5),
    rect(22, 26, 192, 104, '#3f6457', 2),
    // 3 dots
    circle(42, 66, 5, SKY),
    circle(56, 66, 5, SKY),
    circle(49, 80, 5, SKY),
    // x
    line('M70 68L82 80M82 68L70 80', PAPER, 3.5),
    // 2 dots
    circle(96, 74, 5, GOLD),
    circle(110, 74, 5, GOLD),
    // x
    line('M124 68L136 80M136 68L124 80', PAPER, 3.5),
    // 1 dot
    circle(150, 74, 5, CORAL),
    // Bold golden ! on right
    rect(178, 48, 12, 36, '#f6d658', 5),
    circle(184, 98, 6.5, '#f6d658'),
    cat(268, 174, 0.86, {
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
      left: [222, 110],
    }),
  ),
  descriptor: stage(
    'sand',
    0,
    // Brown wooden box with a big crisp attached white hang-tag describing it with color & star icons!
    box(236, 152, 86, 72, WOOD),
    line('M194 98L164 82', BARK, 3.5),
    // Oversized hanging label tag attached to the box
    path('M112 58H166L178 78L166 98H112Z', PAPER),
    circle(164, 78, 4, BARK),
    star(132, 78, 0.75, GOLD),
    circle(150, 78, 6, TEAL),
    cat(64, 172, 0.9, { ...HAPPY, look: 3, right: [110, 96] }),
  ),
  scripture: stage(
    'gold',
    0,
    // Gleaming ornate gold-bound sacred book open on a wooden stand radiating soft warm golden light rays!
    path('M196 14L126 116H266Z', '#f6d65844'),
    rect(188, 112, 16, 40, BARK, 3),
    rect(164, 146, 64, 10, BARK, 3),
    book(196, 118, 1.5, GOLD),
    star(196, 46, 1.2, GOLD),
    cat(68, 172, 0.9, { ...HAPPY, look: 3, right: [126, 108] }),
  ),
  whoever: stage(
    'mint',
    0,
    // Open welcoming door with golden star above and 3 varied cats walking in freely — any person at all!
    door(262, 150, 48, 92, WOOD),
    rect(244, 64, 36, 84, '#fff7dc', 2),
    star(262, 34, 1.1, GOLD),
    arrow(182, 92, 224, 92, RED, 5),
    cat(48, 172, 0.64, { ...HAPPY, look: 3 }),
    cat(104, 172, 0.64, { ...GINGER, ...HAPPY, look: 3 }),
    cat(160, 172, 0.64, { ...WHITE, ...HAPPY, look: 3 }),
  ),
  whichever: stage(
    'rose',
    0,
    // Three colorful gift boxes (red, gold, teal) on a table with triple choice arrows & green tick!
    table(196, 168, 172, 46, WOOD),
    gift(140, 122, 0.75, RED),
    gift(196, 122, 0.75, GOLD),
    gift(252, 122, 0.75, TEAL),
    // Triple branching choice arrows from top star
    arrow(196, 48, 144, 74, NAVY, 3.5),
    arrow(196, 48, 196, 74, NAVY, 3.5),
    arrow(196, 48, 248, 74, NAVY, 3.5),
    tick(196, 26, 1, SAGE),
    cat(62, 172, 0.88, { ...GRIN, look: 3, right: [114, 114] }),
  ),
  postgraduate: stage(
    'blue',
    0,
    // Cat ALREADY wearing a black graduation mortarboard cap stepping up an arrow to advanced books & star!
    cat(76, 172, 0.88, {
      ...HAPPY,
      hat:
        path('M50 -10L86 6L50 22L14 6Z', DARK) +
        rect(30, 12, 40, 12, DARK, 2) +
        line('M86 6V26', GOLD, 3),
      look: 3,
      right: [128, 108],
    }),
    arrow(136, 98, 176, 78, RED, 5),
    // Advanced research stack + shining medal on right
    rect(194, 122, 92, 16, NAVY, 3),
    rect(198, 106, 84, 16, TEAL, 3),
    rect(202, 90, 76, 16, RED, 3),
    star(240, 56, 1.4, GOLD),
  ),
  semi: stage(
    'sand',
    0,
    // Bright circle cleanly sliced down the middle by a dashed line — ONLY the left half is filled red!
    dotted('M206 24V152', NAVY, 3.5),
    path('M206 34A54 54 0 0 0 206 142Z', RED),
    dotted('M206 34A54 54 0 0 1 206 142', SLATE, 3.5),
    cat(72, 172, 0.9, { ...HAPPY, look: 3, right: [130, 106] }),
  ),
  multi: stage(
    'lilac',
    0,
    // One single grey circle on left -> arrow -> joyful cluster of FIVE colorful stars/circles on right!
    circle(52, 86, 16, STONE),
    arrow(80, 86, 120, 86, RED, 5),
    circle(162, 56, 15, RED),
    circle(204, 48, 15, GOLD),
    circle(244, 68, 15, TEAL),
    circle(176, 102, 15, CORAL),
    circle(220, 104, 15, MAUVE),
    cat(278, 172, 0.78, { ...GRIN, look: -3, left: [238, 114] }),
  ),
  volition: stage(
    'mint',
    0,
    // Fork in the road (left grey road vs right sunny road to a star); cat with lightbulb chooses right freely!
    path('M138 152L160 106L182 152Z', STONE),
    line('M160 106L84 62', STONE, 10),
    line('M160 106L238 62', GOLD, 10),
    star(262, 48, 1.4, GOLD),
    arrow(176, 94, 224, 68, RED, 5),
    circle(72, 34, 14, '#f6d658'),
    rect(67, 46, 10, 6, SLATE, 2),
    cat(72, 172, 0.88, { ...GRIN, look: 3, right: [128, 108] }),
  ),
  terribly: stage(
    'storm',
    0,
    // Fierce dark thundercloud pouring heavy rain & lightning on a broken collapsed umbrella over a drenched crying cat!
    cloud(172, 36, '#4f5a70', 1.25),
    bolt(136, 72, 0.75, GOLD),
    bolt(212, 72, 0.75, GOLD),
    rain([
      [104, 68],
      [160, 74],
      [228, 68],
      [260, 96],
    ]),
    // Collapsed broken red umbrella flipped inside out
    path('M124 88Q172 118 220 88', RED),
    line('M172 98V148', BARK, 4),
    cat(172, 172, 0.84, { ...SAD, eyes: 'cry', tears: true }),
  ),
  unintelligible: stage(
    'grey',
    0,
    // Ginger cat speaking a bubble of chaotic tangled red scribbles neatly inside the bubble!
    cat(66, 172, 0.86, { ...GINGER, eyes: 'open', mouth: 'open', look: 3 }),
    bubble(118, 46, 98, 48, 86, 82, PAPER),
    line('M82 52L94 34L104 56L116 32L126 56L138 34L150 52', RED, 3.5),
    line('M86 38L146 48M94 56L138 34', TEAL, 2.5),
    cat(248, 172, 0.88, { ...SAD, eyes: 'open', look: -3 }),
    circle(248, 42, 16, '#f6d658'),
    cross(248, 42, 1.2, RED),
  ),
  circa: stage(
    'sand',
    0,
    // Ancient clay pottery jar beside a timeline bracket with wavy ≈ around an approximate shaded date band!
    path('M216 146Q198 112 216 92H248Q266 112 248 146Z', '#c97a62'),
    rect(218, 82, 28, 12, '#b56a54', 3),
    // Timeline with shaded fuzzy approximate period + wavy ≈
    line('M114 48H292', SLATE, 4),
    rect(164, 38, 76, 20, '#f6d65877', 6),
    curve('M182 44Q192 36 202 44T222 44', RED, 4),
    curve('M182 54Q192 46 202 54T222 54', RED, 4),
    cat(66, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [120, 108],
    }),
  ),
  sponsorship: stage(
    'gold',
    0,
    // Suited company cat handing a gold sack of coins to a grinning runner cat wearing its matching gold star jersey!
    cat(72, 172, 0.88, { ...SUIT, ...HAPPY, look: 3, right: [134, 118] }),
    sack(152, 134, 0.82, '#c79a55'),
    arrow(124, 68, 198, 68, RED, 5),
    cat(242, 172, 0.88, {
      ...GINGER,
      ...GRIN,
      kick: true,
      look: -3,
      left: [182, 120],
    }),
    star(242, 146, 0.85, GOLD),
    star(72, 146, 0.75, GOLD),
  ),
  incredibly: stage(
    'rose',
    0,
    // Tiny grey mouse effortlessly lifting a colossal heavy boulder high overhead as navy cat's jaw drops under !
    rock(222, 102, 1.45, SLATE),
    mouse(222, 152, 1.35),
    rect(152, 24, 10, 32, RED, 4),
    circle(157, 66, 5.5, RED),
    star(268, 36, 0.9, GOLD),
    cat(74, 172, 0.92, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      left: [34, 112],
      right: [122, 104],
    }),
  ),
  neo: stage(
    'sky',
    0,
    // Old faded grey classical house on left -> arrow -> gleaming bright modern geometric teal house with stars!
    house(56, 148, 0.82, '#dcd8cf', SLATE),
    arrow(102, 98, 144, 98, RED, 5.5),
    // Sleek new modern teal/glass building sparkling with stars
    rect(162, 72, 82, 78, TEAL, 6),
    rect(172, 84, 28, 34, '#dcebf2', 3),
    rect(208, 84, 26, 66, '#dcebf2', 3),
    star(160, 56, 1, GOLD),
    star(252, 62, 1.1, GOLD),
    cat(284, 174, 0.68, { ...GRIN, look: -3 }),
  ),
  tech: stage(
    'blue',
    0,
    // Cat in glasses beside a glowing smartphone, microchip, and smiling robot!
    robot(252, 154, 0.92),
    phone(164, 106, 1.15, -8),
    rect(144, 34, 36, 36, DARK, 5),
    rect(152, 42, 20, 20, GOLD, 2),
    line('M134 44H144M134 60H144M180 44H190M180 60H190', TEAL, 3),
    cat(72, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [126, 112],
    }),
  ),
  descendent: stage(
    'mint',
    0,
    // 3-generation family tree: elder grey cat on top -> navy parent in middle -> tiny kitten at bottom under arrow!
    cat(160, 62, 0.44, {
      ...GREY,
      ...HAPPY,
      hat: glasses(DARK),
      shadow: false,
    }),
    line('M160 66V82', BARK, 3.5),
    cat(160, 120, 0.44, { ...HAPPY, shadow: false }),
    line('M160 124V138', BARK, 3.5),
    cat(160, 174, 0.42, { ...GINGER, ...GRIN, shadow: false }),
    // Highlight arrow pointing directly at the youngest descendent at the bottom
    arrow(248, 154, 194, 154, RED, 5.5),
    star(262, 154, 1, GOLD),
  ),
}
