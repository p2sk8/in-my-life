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
  crown,
  glasses,
  topHat,
  POLICE,
  SUIT,
  DOCTOR,
  stage,
  dash,
  lens,
  bolt,
  bird,
  cake,
  trophy,
  cage,
  cactus,
  leaf,
  flower,
  germ,
  key,
  lock,
  flag,
  sack,
  thermometer,
  cloud,
  rain,
  fish,
  door,
  cap,
  wide,
} from './art.mjs'
import { dotted, ring, curve, umbrellaUp } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCA = {
  capitalist: stage(
    'gold',
    0,
    // Top-hatted suited cat holding a money sack beside tall stacks of coins and a factory/shop deed!
    stack(246, 154, 8),
    stack(278, 154, 6),
    sack(186, 152, 1.15, '#c79a55'),
    cat(96, 172, 0.94, {
      ...SUIT,
      ...GRIN,
      hat: topHat,
      look: 3,
      right: [158, 122],
    }),
    coin(212, 46, 11),
    star(254, 42, 0.9, GOLD),
  ),
  realistic: stage(
    'mint',
    0,
    // Easel painting of a lifelike red apple so convincing a real blue bird flies right over to peck it!
    line('M162 156L186 44L210 156', BARK, 5),
    rect(142, 34, 88, 76, WOOD, 4),
    rect(150, 42, 72, 60, PAPER, 2),
    circle(186, 76, 17, RED),
    circle(180, 68, 4, '#ffffff88'),
    line('M186 59L190 50', BARK, 3),
    leaf(193, 53, 0.55, 35, SAGE),
    bird(266, 66, 1.05, SKY, '#7fa3bd'),
    tick(186, 18, 0.9, SAGE),
    cat(70, 172, 0.9, { ...HAPPY, look: 3, right: [128, 108] }),
  ),
  initiation: stage(
    'lilac',
    0,
    // Elder crowned cat placing a gleaming golden medal onto a proud cat stepping through a ceremonial arch!
    path('M116 32H238V44H116ZM126 44V154H138V44ZM216 44V154H228V44Z', GOLD),
    cat(76, 172, 0.92, {
      ...GREY,
      ...HAPPY,
      hat: crown,
      look: 3,
      right: [148, 112],
    }),
    star(160, 108, 1.05, GOLD),
    cat(180, 172, 0.8, { ...GRIN, look: -3 }),
    star(178, 20, 0.9, GOLD),
  ),
  consultation: stage(
    'blue',
    0,
    // Two cats sitting at a desk with a chart between them exchanging thoughtful ? and tick bubbles!
    table(160, 168, 116, 46),
    rect(134, 114, 52, 10, PAPER, 2),
    cat(68, 172, 0.86, { ...HAPPY, look: 3, right: [118, 120] }),
    cat(252, 172, 0.86, {
      ...GINGER,
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
      left: [202, 120],
    }),
    bubble(108, 42, 62, 38, 92, 76, PAPER),
    line('M102 36Q103 30 109 30Q115 30 114 36Q113 40 109 43V45', NAVY, 3.5),
    circle(109, 52, 2.5, NAVY),
    bubble(212, 42, 62, 38, 228, 76, PAPER),
    tick(212, 42, 0.85, SAGE),
  ),
  freely: stage(
    'sky',
    0,
    // Open birdcage on left as a joyful sky-blue bird and leaping grinning cat soar freely under the sun!
    cage(66, 146, 56, 62),
    // Wide-open door swinging outward
    line('M94 96L114 114', SLATE, 4),
    bird(174, 48, 1.2, SKY, '#6f9cb8'),
    dash('M120 72Q138 56 154 54', PAPER, 3.5),
    sun(274, 38, 16),
    cat(226, 164, 0.82, {
      ...GRIN,
      kick: true,
      left: [176, 104],
      right: [276, 104],
    }),
  ),
  trivial: stage(
    'sand',
    0,
    // Huge shining golden trophy on left vs ONE tiny dull pebble on right that the cat waves off casually!
    trophy(76, 148, 1.7),
    star(46, 46, 0.9, GOLD),
    star(106, 48, 0.85, GOLD),
    // Tiny trivial pebble on right with red arrow pointing down to it
    circle(266, 148, 6.5, STONE),
    arrow(266, 102, 266, 134, RED, 4.5),
    cat(186, 172, 0.86, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [236, 130],
    }),
  ),
  stance: stage(
    'rose',
    0,
    // Navy cat standing firmly planted on a red podium holding up a bold clear green-tick opinion sign!
    rect(72, 136, 94, 22, RED, 4),
    cat(119, 142, 0.82, {
      eyes: 'open',
      mouth: 'smile',
      look: 2,
      right: [192, 92],
      shadow: false,
    }),
    // Bold public opinion placard held firmly aloft
    line('M192 92V148', BARK, 5),
    rect(164, 30, 58, 56, PAPER, 6),
    tick(193, 58, 1.25, SAGE),
    cat(272, 174, 0.62, { ...GREY, eyes: 'open', mouth: 'smile', look: -3 }),
  ),
  stabilize: stage(
    'mint',
    0,
    // Wild jagged red zigzag wave on left -> arrow -> straightening into a calm level teal line on right!
    rect(16, 20, 204, 126, PAPER, 8),
    line('M28 84L44 42L60 122L76 48L92 114L108 84', RED, 4.5),
    line('M108 84H204', TEAL, 5.5),
    tick(172, 54, 1, SAGE),
    cat(268, 172, 0.88, { ...HAPPY, look: -3, left: [222, 106] }),
  ),
  profound: stage(
    'night',
    0,
    // Deep ocean cross-section: tiny ripple on surface, huge glowing radiant library of stars deep underwater!
    wide(46, 1200, '#2e446b'),
    line('M-10 46Q40 38 90 46T190 46T290 46T340 46', '#9ec4d6', 4),
    // Deep glowing golden treasure of wisdom far below
    circle(206, 122, 44, '#f6d65833'),
    star(206, 122, 2.2, GOLD),
    star(166, 98, 0.8, SKY),
    star(248, 102, 0.8, SKY),
    arrow(136, 56, 136, 144, PAPER, 4.5),
    cat(66, 172, 0.88, { ...HAPPY, hat: glasses(PAPER), look: 3 }),
  ),
  whereby: stage(
    'gold',
    0,
    // Locked door -> glowing golden key bridge -> sunlit room raised cleanly above the smiling cat!
    door(54, 108, 44, 78, BARK),
    lock(54, 84, 0.58, false),
    arrow(88, 66, 132, 66, RED, 4.5),
    circle(160, 66, 22, '#fff7dc'),
    key(150, 66, 0.85, 0),
    arrow(188, 66, 224, 66, RED, 4.5),
    rect(236, 30, 56, 78, '#fff7dc', 3),
    `<rect x="236" y="30" width="56" height="78" rx="3" fill="none" stroke="${BARK}" stroke-width="5"/>`,
    sun(264, 64, 13),
    cat(160, 174, 0.56, { ...HAPPY, look: 3 }),
  ),
  proton: stage(
    'blue',
    0,
    // Atom nucleus zoomed in: bright red positive-charge spheres stamped with crisp white + signs!
    ring(204, 86, 52, SKY, 3),
    circle(188, 80, 16, RED),
    line('M181 80H195M188 73V87', PAPER, 3.5),
    circle(220, 80, 16, SLATE),
    circle(204, 104, 16, RED),
    line('M197 104H211M204 97V111', PAPER, 3.5),
    arrow(126, 66, 168, 76, RED, 5),
    cat(66, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [120, 106],
    }),
  ),
  phosphate: stage(
    'green',
    0,
    // White crystal fertilizer sack marked with a green leaf icon making a bright plant shoot up tall!
    sack(152, 150, 1.15, '#e8edf2'),
    leaf(152, 136, 0.72, 0, SAGE),
    // Sparkling crystals falling toward lush tall plant on right
    each(
      [
        [190, 116],
        [198, 126],
        [206, 118],
      ],
      ([x, y]) => circle(x, y, 3.5, PAPER),
    ),
    tree(252, 150, 1.35, SAGE),
    flower(238, 84, 8, GOLD, 0.75),
    flower(268, 92, 8, CORAL, 0.75),
    arrow(212, 102, 212, 54, SAGE, 5),
    cat(66, 172, 0.9, { ...HAPPY, look: 3, right: [122, 112] }),
  ),
  elimination: stage(
    'rose',
    0,
    // Cat on far left watching the 3rd circle get crossed out and tossed cleanly into the trash bin!
    cat(52, 172, 0.8, { eyes: 'open', mouth: 'flat', look: 3 }),
    each([116, 152, 224], (x) => circle(x, 126, 13, TEAL)),
    dotted('M175 126A13 13 0 1 0 201 126A13 13 0 1 0 175 126', SLATE, 3),
    curve('M188 108Q226 30 272 88', RED, 4.5),
    circle(224, 58, 13, CORAL),
    cross(224, 58, 0.8, RED),
    path('M258 104H298L292 152H264Z', SLATE),
    rect(254, 98, 48, 8, DARK, 3),
  ),
  trauma: stage(
    'storm',
    0,
    // Dark storm cloud with jagged lightning striking a cracked broken heart above a trembling crying cat!
    cloud(196, 42, '#5c667a', 1.15),
    bolt(196, 78, 0.85, RED),
    // Cracked broken coral heart
    path(
      'M186 134C166 122 168 102 180 102Q188 102 192 110L186 122L194 128Z',
      CORAL,
    ),
    path(
      'M202 134C222 122 220 102 208 102Q200 102 196 110L202 122L194 128Z',
      CORAL,
    ),
    cat(82, 172, 0.9, {
      ...SAD,
      eyes: 'cry',
      tears: true,
      left: [48, 126],
      right: [116, 126],
    }),
  ),
  communist: stage(
    'rose',
    0,
    // Red star banner & shared cake high above 3 equal cats in red caps!
    rect(122, 10, 76, 30, RED, 5),
    star(160, 25, 1, GOLD),
    cake(160, 78, 0.72),
    arrow(132, 72, 92, 92, GOLD, 3.5),
    arrow(188, 72, 228, 92, GOLD, 3.5),
    cat(62, 174, 0.6, { ...HAPPY, hat: cap(RED), look: 2 }),
    cat(160, 174, 0.6, { ...GINGER, ...HAPPY, hat: cap(RED) }),
    cat(258, 174, 0.6, { ...WHITE, ...HAPPY, hat: cap(RED), look: -2 }),
  ),
  viable: stage(
    'mint',
    0,
    // Healthy sprouting plant in a pot beside a checked sturdy blueprint bridge under a bright green tick!
    rect(128, 114, 48, 36, '#c97a62', 4),
    line('M152 114V68', SAGE, 5),
    leaf(152, 86, 0.9, -45, SAGE),
    leaf(152, 76, 0.9, 45, SAGE),
    flower(152, 68, 12, GOLD, 0.85),
    // Green tick badge approving viability
    circle(244, 88, 34, SAGE),
    tick(244, 88, 1.5, PAPER),
    cat(66, 172, 0.9, { ...GRIN, look: 3, right: [118, 114] }),
  ),
  presume: stage(
    'sand',
    0,
    // Closed wrapped mystery box on a table as smiling cat confidently assumes a cake is inside in its thought cloud!
    table(234, 168, 94, 46),
    box(234, 122, 54, 42, CORAL),
    rect(230, 80, 8, 42, GOLD),
    cat(82, 172, 0.9, { ...HAPPY, look: 3, right: [134, 118] }),
    thought(148, 44, 104, 58, 116, 84, PAPER),
    cake(138, 60, 0.72),
    line('M176 36Q177 28 184 28Q191 28 190 36Q189 41 184 44V47', SLATE, 3.5),
    circle(184, 54, 2.5, SLATE),
  ),
  rationality: stage(
    'blue',
    0,
    // Thought cloud displaying crisp neatly interlocking golden gears and a glowing prism/lightbulb!
    cat(72, 172, 0.92, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [122, 118],
    }),
    thought(210, 66, 168, 98, 126, 104, PAPER),
    circle(164, 66, 20, TEAL),
    circle(164, 66, 7, PAPER),
    circle(204, 82, 15, GOLD),
    circle(204, 82, 5.5, PAPER),
    circle(250, 56, 17, '#f6d658'),
    rect(244, 72, 12, 8, SLATE, 2),
    tick(256, 98, 0.85, SAGE),
  ),
  slavery: stage(
    'grey',
    0,
    // Respectful non-graphic scene: sad cat with dark iron chains dragging a heavy stone block under a stern shadow.
    rect(206, 104, 78, 48, SLATE, 5),
    line('M146 134H206', DARK, 5),
    ring(162, 134, 5, DARK, 3),
    ring(176, 134, 5, DARK, 3),
    ring(190, 134, 5, DARK, 3),
    cat(108, 172, 0.88, {
      ...SAD,
      eyes: 'cry',
      tears: true,
      look: 3,
      right: [148, 134],
    }),
    // Dark heavy shackle ring on wrist
    ring(148, 134, 7, DARK, 4),
  ),
  anthropology: stage(
    'sand',
    0,
    // Scholar cat studying an ancient clay vase, stone spearhead, and cave-art plaque on a museum table!
    table(206, 168, 162, 52),
    // Ancient terracotta pot
    path('M144 116Q134 94 146 82H164Q176 94 166 116Z', '#c97a62'),
    line('M142 96H168M144 104H166', '#f2d9b8', 2.5),
    // Cave art rock tablet
    rect(192, 68, 72, 48, '#d9c6a5', 6),
    circle(214, 84, 5, BARK),
    line('M214 89V104M206 94H222M214 104L208 112M214 104L220 112', BARK, 2.5),
    circle(244, 84, 5, BARK),
    line('M244 89V104M236 94H252M244 104L238 112M244 104L250 112', BARK, 2.5),
    cat(68, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [122, 108],
    }),
    lens(132, 96, 0.72, -30),
  ),
  sexuality: stage(
    'rose',
    0,
    // Clean standard biology Venus (♀) and Mars (♂) symbols drawn with shapes beneath a warm pink heart!
    heart(204, 34, 1.15, RED),
    // Venus symbol (coral)
    ring(162, 82, 22, CORAL, 6),
    line('M162 104V136M148 122H176', CORAL, 6),
    // Mars symbol (teal)
    ring(244, 96, 22, TEAL, 6),
    arrow(260, 80, 284, 56, TEAL, 6),
    cat(68, 172, 0.9, { ...HAPPY, look: 3, right: [122, 108] }),
  ),
  axiom: stage(
    'blue',
    0,
    // Massive solid golden cornerstone stamped with a green tick supporting stacked logic blocks above!
    rect(128, 102, 156, 48, GOLD, 6),
    tick(206, 126, 1.3, NAVY),
    // Pyramid of derived theorems resting squarely on top of the axiom foundation
    rect(148, 66, 52, 34, PAPER, 4),
    rect(212, 66, 52, 34, PAPER, 4),
    rect(180, 28, 52, 34, '#e6eef5', 4),
    star(206, 45, 0.8, RED),
    cat(66, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [122, 120],
    }),
  ),
  shortly: stage(
    'gold',
    0,
    // Clock showing minute hand just one tiny red wedge away from 12 o'clock with a brisk arrow to a gold star!
    circle(152, 84, 44, PAPER),
    path('M152 84L130 46A44 44 0 0 1 152 40Z', RED),
    ring(152, 84, 44, DARK, 4),
    line('M152 84V52M152 84L134 56', NAVY, 4),
    arrow(204, 84, 244, 84, RED, 5),
    star(274, 84, 1.6, GOLD),
    cat(64, 172, 0.9, { ...GRIN, look: 3, right: [110, 106] }),
  ),
  irrelevant: stage(
    'sand',
    0,
    // Neat white box full of red apples while ONE unrelated blue fish sits outside crossed out in red!
    rect(112, 24, 114, 120, PAPER, 8),
    circle(146, 58, 14, RED),
    circle(192, 58, 14, RED),
    circle(146, 108, 14, RED),
    circle(192, 108, 14, RED),
    // Unrelated blue fish way outside the topic box, crossed out
    fish(272, 86, 1.15, SKY),
    cross(272, 86, 1.6, RED),
    cat(58, 172, 0.88, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [106, 108],
    }),
  ),
  epidemiology: stage(
    'mint',
    0,
    // World map board with a green germ spreading along red arrows, examined closely by a doctor cat!
    rect(114, 20, 188, 124, PAPER, 8),
    path(
      'M130 62Q158 34 196 46Q210 68 184 82Q150 88 130 62ZM214 86Q248 68 282 90Q272 126 236 124Q212 110 214 86Z',
      '#cde0c8',
    ),
    germ(168, 62, 11, SAGE),
    arrow(182, 68, 224, 92, RED, 3.5),
    arrow(168, 76, 168, 108, RED, 3.5),
    circle(236, 98, 6, RED),
    circle(168, 118, 6, RED),
    cat(60, 172, 0.9, {
      ...DOCTOR,
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [112, 106],
    }),
    lens(130, 92, 0.72, -30),
  ),
  nonetheless: stage(
    'sky',
    0,
    // Heavy dark storm raincloud & red X on left, yet grinning cat marches cheerfully forward with bright umbrella!
    cloud(74, 44, '#5e6b82', 1.05),
    rain([
      [46, 68],
      [72, 72],
      [98, 68],
      [58, 102],
      [86, 104],
    ]),
    umbrellaUp(186, 80, 0.85, RED),
    cat(186, 172, 0.84, { ...GRIN, kick: true, look: 3 }),
    arrow(234, 86, 294, 86, SAGE, 6),
    sun(284, 34, 14),
  ),
  individually: stage(
    'lilac',
    0,
    // Three cats inside three separate framed individual boxes, each getting its own single red apple!
    each(
      [
        [56, {}],
        [160, GINGER],
        [264, WHITE],
      ],
      ([x, f]) =>
        rect(x - 42, 22, 84, 142, PAPER, 8) +
        circle(x, 48, 11, RED) +
        cat(x, 158, 0.64, { ...f, ...HAPPY, shadow: false }),
    ),
  ),
  trans: stage(
    'blue',
    0,
    // Bold red arrow piercing straight ACROSS a tall blue wall high above the watching cat!
    circle(48, 56, 20, GOLD),
    rect(148, 14, 24, 92, '#4f82b5', 6),
    arrow(76, 56, 232, 56, RED, 7),
    star(268, 56, 2.2, TEAL),
    cat(72, 174, 0.64, { ...HAPPY, look: 3 }),
  ),
  rehabilitation: stage(
    'mint',
    0,
    // 3-step recovery: bandaged cat on left -> guided step with doctor -> healthy jogging cat under sun on right!
    cat(48, 172, 0.66, { ...SAD, eyes: 'open', look: 3 }),
    line('M70 132L76 172M64 132H76', BARK, 4),
    arrow(90, 118, 116, 118, TEAL, 4),
    // Middle step: doctor helping cat walk
    cat(144, 172, 0.68, { ...DOCTOR, ...HAPPY, look: 3, right: [176, 134] }),
    cat(192, 172, 0.68, { ...HAPPY, look: 3, left: [176, 134] }),
    arrow(218, 118, 240, 118, SAGE, 4),
    // Right: healthy recovered cat jogging joyfully under bright sun!
    sun(276, 36, 15),
    cat(274, 172, 0.72, { ...GRIN, kick: true, look: 3 }),
  ),
  optimum: stage(
    'gold',
    0,
    // Smooth performance hill rising to ONE glowing golden summit peak with red flag & sparkling stars!
    rect(16, 20, 204, 128, PAPER, 8),
    line('M30 134H208', SLATE, 3),
    path('M36 134Q118 28 200 134Z', '#7fa68a66'),
    curve('M36 134Q118 28 200 134', TEAL, 4.5),
    // Exact optimum peak dot + star + flag
    circle(118, 81, 8, RED),
    star(118, 46, 1.3, GOLD),
    dotted('M118 81V134', RED, 2.5),
    cat(268, 172, 0.88, { ...GRIN, look: -3, left: [222, 104] }),
  ),
  paradox: stage(
    'lilac',
    0,
    // Two opposing red & teal arrows looping endlessly around a ? and ✓ together while puzzled cat watches!
    curve('M152 62A44 44 0 0 1 236 62', RED, 6),
    tri(228, 56, 240, 68, 242, 52, RED),
    curve('M236 108A44 44 0 0 1 152 108', TEAL, 6),
    tri(160, 114, 148, 102, 146, 118, TEAL),
    tick(174, 85, 0.9, SAGE),
    cross(216, 85, 0.85, RED),
    cat(68, 172, 0.9, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'flat',
      look: 3,
      right: [122, 108],
    }),
  ),
  fundamentally: stage(
    'sand',
    0,
    // Tall house resting on a bright glowing red bedrock foundation slab deep below, arrows pointing to base!
    house(206, 104, 1.1, PAPER, TEAL),
    // Deep highlighted bedrock foundation block
    rect(134, 104, 144, 46, RED, 6),
    rect(144, 114, 124, 26, CORAL, 4),
    arrow(108, 126, 130, 126, NAVY, 5),
    arrow(304, 126, 282, 126, NAVY, 5),
    cat(60, 172, 0.88, { ...HAPPY, look: 3, right: [108, 126] }),
  ),
  hepatitis: stage(
    'blue',
    0,
    // Medical body outline showing inflamed red liver organ + yellow-tinted feverish cat with red thermometer!
    oval(214, 104, 42, 48, '#f5e6b8'),
    circle(214, 42, 20, '#f5e6b8'),
    // Inflamed red liver wedge on right side of torso
    path('M192 92Q218 84 234 98Q218 118 190 108Z', RED),
    thermometer(278, 120, 1.15),
    cat(72, 172, 0.9, { ...SAD, eyes: 'cry', look: 3, right: [130, 108] }),
  ),
  ton: stage(
    'grey',
    0,
    // Colossal dark-iron weight block crushing a heavy spring scale way down to red max while cat gasps!
    rect(136, 138, 142, 14, SLATE, 4),
    // Giant trapezoid iron weight sitting heavily on the scale
    path('M146 138L164 48H250L268 138Z', DARK),
    rect(184, 30, 46, 18, SLATE, 6),
    rect(194, 36, 26, 12, '#dfe3ea', 3),
    arrow(207, 10, 207, 26, RED, 5),
    dash('M124 140l-10 -6M290 140l10 -6', RED, 3.5),
    cat(66, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      left: [28, 116],
      right: [112, 110],
    }),
  ),
  contradictory: stage(
    'rose',
    0,
    // Single signpost pole with opposing left/right signs (top green tick pointing left, bottom red X pointing right)!
    rect(200, 32, 10, 120, BARK, 3),
    // Top sign pointing left with green tick
    path('M136 52H224V82H136L118 67Z', PAPER),
    tick(172, 67, 0.85, SAGE),
    // Bottom sign pointing right with red cross
    path('M186 92H274L292 107L274 122H186Z', PAPER),
    cross(236, 107, 0.8, RED),
    cat(68, 172, 0.9, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'flat',
      look: 3,
      right: [120, 114],
    }),
  ),
  sensation: stage(
    'gold',
    0,
    // Cat gently touching a soft blue feather on left and a spiky green cactus on right with tingle waves!
    cat(160, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      left: [96, 108],
      right: [224, 108],
    }),
    // Soft feather on left
    at(
      72,
      92,
      path('M0 24Q-12 4 0 -18Q12 4 0 24Z', SKY) + line('M0 26V-14', PAPER, 2),
      1.1,
      -24,
    ),
    curve('M84 82Q96 74 102 84', TEAL, 3),
    // Spiky cactus on right
    cactus(248, 146, 0.95),
    dash('M226 84l10 -6M230 96h12M226 108l10 6', RED, 3),
  ),
  sustainable: stage(
    'green',
    0,
    // Bright green circular renewal cycle linking a tree, solar sun, and clean blue water drop harmoniously!
    ring(196, 88, 52, SAGE, 6),
    tri(196, 28, 210, 36, 196, 44, SAGE),
    tri(196, 132, 182, 140, 196, 148, SAGE),
    // Tree, sun, water drop arranged neatly inside/around the green cycle
    tree(196, 114, 0.85, SAGE),
    sun(146, 54, 12),
    circle(246, 54, 14, PAPER),
    path('M246 44Q253 56 246 61Q239 56 246 44Z', TEAR),
    cat(66, 172, 0.9, { ...HAPPY, look: 3, right: [122, 108] }),
  ),
  enforcement: stage(
    'blue',
    0,
    // Police cat blowing whistle beside a red stop octagon as a red car halts cleanly behind the white line!
    rect(144, 142, 8, 14, PAPER, 1),
    // Red stop sign on pole
    rect(145, 76, 6, 70, SLATE),
    path('M136 44H160L170 54V72L160 82H136L126 72V54Z', RED),
    rect(136, 60, 24, 6, PAPER, 2),
    car(238, 152, 1.15, RED),
    cat(76, 172, 0.9, {
      ...POLICE,
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [130, 106],
    }),
  ),
  cyclic: stage(
    'sky',
    0,
    // Four seasons (snowflake, pink flower, bright sun, orange leaf) linked in a continuous clockwise circle!
    ring(196, 86, 48, TEAL, 5),
    tri(196, 30, 208, 38, 196, 46, TEAL),
    tri(196, 126, 184, 134, 196, 142, TEAL),
    // Top: sun
    circle(196, 38, 16, PAPER),
    sun(196, 38, 8),
    // Right: orange autumn leaf
    circle(244, 86, 16, PAPER),
    leaf(244, 96, 0.65, 20, CORAL),
    // Bottom: winter snowflake
    circle(196, 134, 16, PAPER),
    line('M196 124V144M186 134H206M189 127L203 141M203 127L189 141', SKY, 2.5),
    // Left: spring pink flower
    circle(148, 86, 16, PAPER),
    flower(148, 94, 10, CORAL, 0.65),
    cat(66, 172, 0.9, { ...HAPPY, look: 3, right: [118, 106] }),
  ),
  potassium: stage(
    'gold',
    0,
    // Bright yellow banana bunch beside a soft silvery metal block and lush green farm sprout!
    // Yellow bananas
    curve('M134 114Q154 134 184 106', '#f2c94c', 12),
    curve('M140 124Q164 142 192 114', '#e8b638', 11),
    rect(182, 98, 8, 10, BARK, 2),
    // Silvery metal cube + sprouting farm leaf
    rect(218, 104, 48, 44, '#d8e0ea', 5),
    line('M280 148V108', SAGE, 4.5),
    leaf(280, 120, 0.8, -40, SAGE),
    leaf(280, 114, 0.8, 40, SAGE),
    cat(66, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [122, 114],
    }),
  ),
}
