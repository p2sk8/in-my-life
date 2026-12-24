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
  tree,
  sun,
  crown,
  glasses,
  SUIT,
  stage,
  sea,
  dash,
  book,
  bolt,
  fish,
  mug,
  bird,
  butterfly,
  bee,
  flower,
  leaf,
  bowl,
  cloud,
  rain,
  fire,
  flag,
  cape,
  shieldUp,
  castle,
  milk,
  bottle,
  trophy,
} from './art.mjs'
import { dotted, ring, curve, flask, note, umbrellaUp } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCB = {
  reactive: stage(
    'rose',
    0,
    // Tiny drop falling into a lab flask causing an immediate foamy explosion of bubbles while cat leaps amazed!
    flask(206, 148, 1.2, GOLD),
    path('M206 54Q211 64 206 68Q201 64 206 54Z', RED),
    // Energetic fizzy burst shooting out the top of the flask
    circle(196, 70, 10, CORAL),
    circle(218, 66, 12, GOLD),
    circle(208, 42, 9, CORAL),
    circle(236, 48, 8, RED),
    circle(176, 52, 8, GOLD),
    star(244, 28, 0.85, RED),
    cat(76, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      left: [36, 108],
      right: [122, 102],
    }),
  ),
  genetically: stage(
    'mint',
    0,
    // DNA double helix flowing from a ginger parent cat into a tiny matching ginger kitten!
    cat(66, 172, 0.92, { ...GINGER, ...HAPPY, look: 3 }),
    curve('M118 68Q142 38 166 68T214 68', NAVY, 4),
    curve('M118 92Q142 122 166 92T214 92', CORAL, 4),
    each([132, 152, 178, 198], (x) => line(`M${x} 64V96`, TEAL, 3)),
    arrow(136, 118, 196, 118, RED, 4.5),
    cat(254, 172, 0.62, { ...GINGER, ...GRIN, look: -3 }),
  ),
  realism: stage(
    'sky',
    0,
    // Crossed-out dreamy floating castle bubble on left vs cat calmly standing with umbrella in real rain (ticked)!
    thought(72, 46, 86, 54, 110, 86, PAPER),
    castle(72, 66, 0.44, MAUVE),
    cross(72, 46, 1.35, RED),
    // Real rainy day accepted calmly with umbrella + green tick
    cloud(224, 34, SLATE, 0.72),
    rain([
      [204, 52],
      [224, 54],
      [244, 52],
    ]),
    umbrellaUp(224, 90, 0.8, TEAL),
    cat(224, 172, 0.8, { ...HAPPY, look: -2 }),
    tick(282, 54, 1.15, SAGE),
  ),
  deliberately: stage(
    'sand',
    0,
    // Cat in glasses moving one chess piece slowly and thoughtfully along a dotted path beside a calm clock!
    rect(120, 128, 168, 24, WOOD, 4),
    each([0, 1, 2, 3], (i) =>
      rect(128 + i * 38, 128, 38, 12, i % 2 ? DARK : PAPER),
    ),
    circle(147, 118, 10, NAVY),
    dotted('M147 104Q188 46 226 104', RED, 3.5),
    circle(226, 118, 10, '#7c96b8'),
    clock(266, 46, 22),
    cat(64, 172, 0.9, {
      eyes: 'open',
      mouth: 'flat',
      hat: glasses(DARK),
      look: 3,
      right: [138, 106],
    }),
  ),
  chemotherapy: stage(
    'blue',
    0,
    // IV drip stand feeding glowing teal medicine drops down to zap dark purple abnormal cells!
    line('M148 152V28H176', SLATE, 5),
    rect(164, 34, 24, 38, '#dcebf2', 6),
    rect(166, 48, 20, 22, TEAL, 4),
    curve('M176 72Q176 112 226 112', TEAL, 4),
    // Abnormal dark purple cells being zapped/cleared by the chemical drops
    circle(250, 104, 15, '#7c3952'),
    circle(268, 116, 13, '#8d3b54'),
    cross(258, 108, 1.3, GOLD),
    star(258, 66, 0.95, TEAL),
    cat(72, 172, 0.88, { ...HAPPY, look: 3, right: [128, 110] }),
  ),
  directive: stage(
    'gold',
    0,
    // Crowned authority cat high on left handing down a red-sealed order scroll along a bold arrow to cat below!
    rect(24, 96, 86, 56, WOOD, 4),
    cat(67, 102, 0.64, {
      ...SUIT,
      hat: crown,
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [118, 66],
      shadow: false,
    }),
    // Stamped official order scroll with downward arrow
    rect(128, 34, 58, 48, PAPER, 4),
    rect(138, 46, 38, 5, NAVY, 2),
    rect(138, 58, 28, 5, NAVY, 2),
    circle(172, 70, 7, RED),
    arrow(188, 68, 224, 102, RED, 5),
    cat(254, 172, 0.78, { ...GINGER, ...HAPPY, look: -3, left: [212, 122] }),
  ),
  globalization: stage(
    'sky',
    0,
    // Central Earth globe ringed by 4 identical little red shops popping up across all sides!
    circle(160, 88, 52, '#5e95b8'),
    path(
      'M130 68Q152 46 184 56Q192 78 170 90Q142 96 130 68ZM164 102Q190 92 204 110Q192 132 168 128Z',
      SAGE,
    ),
    // Identical tiny shops connected around the globe
    house(160, 44, 0.36, PAPER, RED),
    house(242, 92, 0.36, PAPER, RED),
    house(78, 92, 0.36, PAPER, RED),
    house(160, 152, 0.36, PAPER, RED),
    dotted('M88 76A76 58 0 1 0 232 76', GOLD, 3),
    cat(284, 174, 0.6, { ...HAPPY, look: -3 }),
  ),
  portfolio: stage(
    'sand',
    0,
    // Open brown leather folder displaying 3 neatly organized financial assets: house, gold coins, rising chart!
    rect(114, 30, 190, 118, BARK, 8),
    rect(122, 38, 174, 102, PAPER, 4),
    // Asset 1: house
    rect(130, 48, 48, 82, '#eef4f8', 5),
    house(154, 114, 0.62, PAPER, RED),
    // Asset 2: gold coin stack
    rect(185, 48, 48, 82, '#fdf6e4', 5),
    stack(209, 118, 6),
    // Asset 3: rising green stock chart
    rect(240, 48, 48, 82, '#edf7ee', 5),
    line('M248 112L260 96L270 102L282 72', SAGE, 4),
    cat(58, 172, 0.88, { ...SUIT, ...HAPPY, look: 3, right: [110, 108] }),
  ),
  lifestyle: stage(
    'mint',
    0,
    // Smiling cat in center surrounded by 3 daily-life bubbles: coffee/book, sunny plant, and cozy house!
    cat(160, 172, 0.88, { ...HAPPY }),
    circle(64, 62, 30, PAPER),
    mug(64, 74, 0.9, CORAL),
    circle(160, 38, 28, PAPER),
    flower(160, 56, 22, GOLD, 0.95),
    circle(256, 62, 30, PAPER),
    house(256, 80, 0.65, PAPER, TEAL),
  ),
  economically: stage(
    'green',
    0,
    // Wasteful stack of 6 coins crossed out (left) vs just ONE single coin earning the gold star high above cat!
    stack(64, 96, 6),
    cross(64, 72, 1.3, RED),
    arrow(102, 74, 146, 74, NAVY, 4.5),
    coin(178, 74, 14),
    arrow(202, 74, 228, 74, SAGE, 4.5),
    star(258, 74, 1.5, GOLD),
    tick(258, 30, 1.1, SAGE),
    cat(178, 174, 0.56, { ...GRIN }),
  ),
  critically: stage(
    'rose',
    0,
    // Flashing red emergency siren + vital monitor showing sharp red warning spike and exclamation mark!
    // Red flashing siren lamp on top
    path('M176 54Q176 22 204 22Q232 22 232 54Z', RED),
    rect(168, 52, 72, 10, DARK, 3),
    dash('M162 24l-12 -8M246 24l12 -8M204 8v10', RED, 4),
    // Vital monitor below showing sharp critical spike
    rect(138, 74, 134, 72, DARK, 8),
    line('M148 112H176L190 88L206 134L220 112H262', RED, 4.5),
    cat(70, 172, 0.9, {
      ...SAD,
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [128, 108],
    }),
  ),
  prejudice: stage(
    'grey',
    0,
    // Angry grey cat slamming a red wall against a friendly ginger cat offering a heart/flower, marked with red X!
    cat(66, 172, 0.86, { ...GINGER, ...HAPPY, look: 3, right: [124, 124] }),
    flower(130, 130, 22, CORAL, 0.95),
    // Unfair red wall slammed between them
    rect(156, 52, 16, 102, RED, 4),
    cross(164, 34, 1, RED),
    cat(246, 172, 0.88, {
      ...GREY,
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: -3,
      left: [176, 106],
    }),
  ),
  anti: stage(
    'blue',
    0,
    // Cat holding a sturdy teal shield firmly pushing back against an incoming red arrow/bolt!
    cat(82, 172, 0.9, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 3,
      right: [148, 108],
    }),
    shieldUp(164, 106, 1.25, TEAL),
    arrow(294, 106, 206, 106, RED, 7),
    bolt(206, 62, 0.7, GOLD),
  ),
  domination: stage(
    'gold',
    0,
    // Giant gleaming crown resting on top of a whole Earth globe while a crowned cat holds a tall scepter!
    circle(206, 104, 48, '#5e95b8'),
    path('M178 86Q200 66 228 78Q234 98 214 110Q188 114 178 86Z', SAGE),
    // Giant gold crown dominating the top of the globe
    path('M172 60L166 24L188 40L206 18L224 40L246 24L240 60Z', GOLD),
    circle(206, 44, 5, RED),
    cat(74, 172, 0.92, {
      ...SUIT,
      eyes: 'sly',
      mouth: 'smirk',
      hat: crown,
      look: 3,
      right: [132, 108],
    }),
  ),
  innate: stage(
    'gold',
    0,
    // Newborn yellow chick just stepping out of a cracked eggshell and ALREADY singing bright music notes!
    path(
      'M162 146Q150 116 174 114L184 124L196 112L210 124Q226 122 216 146Z',
      PAPER,
    ),
    bird(188, 102, 1.05, '#f6d658', GOLD),
    note(226, 72, RED, 0.95),
    note(248, 56, TEAL, 0.85),
    heart(152, 62, 1, CORAL),
    cat(70, 172, 0.9, { ...HAPPY, look: 3, right: [124, 114] }),
  ),
  dioxide: stage(
    'blue',
    0,
    // Crisp linear O=C=O ball-and-stick molecule (two red oxygen spheres double-bonded to one dark center sphere)!
    line('M152 80H264M152 92H264', SLATE, 4.5),
    circle(144, 86, 22, RED),
    circle(208, 86, 18, DARK),
    circle(272, 86, 22, RED),
    // Little highlight arrows pointing at the TWO red oxygen atoms
    arrow(144, 34, 144, 56, RED, 4),
    arrow(272, 34, 272, 56, RED, 4),
    cat(64, 172, 0.88, { ...HAPPY, hat: glasses(DARK), look: 3 }),
  ),
  confound: stage(
    'lilac',
    0,
    // Baffled cat surrounded by swirling question marks and tilted floating shapes, utterly confused!
    cat(160, 172, 0.94, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      left: [108, 114],
      right: [212, 114],
    }),
    // Swirling floating question marks around its head
    line('M76 58Q78 46 88 46Q98 46 96 58Q94 64 88 68V72', RED, 4.5),
    circle(88, 82, 3.2, RED),
    line('M224 46Q226 34 236 34Q246 34 244 46Q242 52 236 56V60', TEAL, 4.5),
    circle(236, 70, 3.2, TEAL),
    curve('M140 34Q160 12 180 34T160 44', MAUVE, 3.5),
  ),
  competent: stage(
    'mint',
    0,
    // Confident cat holding a ticked star diploma beside a completed neat task and 3 gold stars!
    rect(136, 26, 134, 116, PAPER, 8),
    each(
      [52, 78, 104],
      (y) => tick(160, y, 0.75, SAGE) + rect(180, y - 4, 70, 8, STONE, 3),
    ),
    star(248, 118, 1.15, GOLD),
    cat(70, 172, 0.92, { ...GRIN, look: 3, right: [130, 106] }),
  ),
  degrade: stage(
    'grey',
    0,
    // Tall shiny golden pillar on left -> downward red arrow -> crumbled small grey rubble pile on right!
    rect(128, 36, 36, 114, GOLD, 4),
    arrow(176, 66, 214, 108, RED, 5),
    rect(226, 138, 22, 12, STONE, 2),
    rect(252, 138, 24, 12, SLATE, 2),
    at(246, 128, rect(-11, -6, 22, 12, STONE, 2), 1, -24),
    cat(66, 172, 0.9, { ...SAD, eyes: 'open', look: 3, right: [120, 112] }),
  ),
  bodily: stage(
    'rose',
    0,
    // Strong navy cat physically lifting a big wooden crate cleanly above its ears using its whole body!
    box(160, 62, 82, 46, WOOD),
    cat(160, 172, 0.8, {
      ...GRIN,
      left: [120, 62],
      right: [200, 62],
    }),
    dash('M86 42l-10 -6M234 42l10 -6M86 62h-12M234 62h12', GOLD, 4),
  ),
  niche: stage(
    'sand',
    0,
    // Thick brick wall with a cozy arched recessed alcove perfectly fitting ONE special gleaming gold trophy!
    rect(118, 22, 180, 130, '#c9886e', 6),
    // Recessed arched niche alcove
    path('M166 152V78A42 42 0 0 1 250 78V152Z', '#f6ecd8'),
    trophy(208, 144, 1.35),
    star(208, 56, 0.85, GOLD),
    cat(64, 172, 0.9, { ...HAPPY, look: 3, right: [126, 108] }),
  ),
  affirm: stage(
    'green',
    0,
    // Ginger cat sharing a star idea bubble while navy cat enthusiastically raises its paw with a huge green tick!
    cat(66, 172, 0.86, { ...GINGER, ...HAPPY, look: 3 }),
    bubble(108, 42, 72, 42, 86, 78, PAPER),
    star(108, 42, 1.15, GOLD),
    cat(236, 172, 0.92, { ...GRIN, look: -3, left: [176, 86] }),
    circle(184, 52, 26, SAGE),
    tick(184, 52, 1.15, PAPER),
  ),
  afterward: stage(
    'mint',
    0,
    // Clean horizontal timeline with navy milestone flag in middle and glowing green dot & arrow AFTER it!
    line('M28 96H292', SLATE, 5),
    flag(128, 96, 56, NAVY),
    circle(128, 96, 8, NAVY),
    // Highlighted "afterward" position clearly to the right of the flag
    circle(228, 96, 14, SAGE),
    arrow(228, 40, 228, 74, RED, 5),
    cat(58, 172, 0.84, { ...HAPPY, look: 3 }),
  ),
  processor: stage(
    'gold',
    0,
    // Raw wheat -> sleek teal processor machine -> sliced bread loaf raised cleanly above the smiling cat!
    line('M36 96V42M52 96V46', GOLD, 4),
    oval(36, 38, 6, 12, GOLD),
    oval(52, 42, 6, 12, GOLD),
    arrow(68, 66, 102, 66, RED, 4.5),
    rect(108, 30, 82, 72, TEAL, 8),
    circle(149, 66, 17, PAPER),
    circle(149, 66, 7, TEAL),
    arrow(196, 66, 228, 66, RED, 4.5),
    path('M236 88V62Q236 46 264 46Q292 46 292 62V88Z', '#d99a54'),
    line('M252 56V88M272 56V88', '#b97b38', 2.5),
    cat(149, 174, 0.54, { ...HAPPY, look: 3 }),
  ),
  goodness: stage(
    'green',
    0,
    // Wholesome bowl of colorful fruits/milk radiating golden rays and a bright green heart!
    bowl(198, 148, 108, TEAL, PAPER),
    circle(172, 102, 12, RED),
    circle(198, 98, 13, GOLD),
    circle(224, 102, 12, SAGE),
    milk(274, 148, 0.95),
    heart(198, 50, 1.45, SAGE),
    star(150, 56, 0.8, GOLD),
    star(246, 56, 0.8, GOLD),
    cat(68, 172, 0.92, { ...GRIN, look: 3, right: [126, 114] }),
  ),
  comply: stage(
    'blue',
    0,
    // Clear rule sign showing a red hat/star rule with green tick; smiling cat happily obeys wearing matching cap!
    rect(198, 30, 88, 76, PAPER, 8),
    star(242, 68, 1.35, GOLD),
    line('M242 106V152', BARK, 6),
    cat(96, 172, 0.92, { ...HAPPY, look: 3, right: [148, 114] }),
    star(96, 144, 0.8, GOLD),
    tick(162, 54, 1.25, SAGE),
  ),
  supposedly: stage(
    'lilac',
    0,
    // Ginger cat telling a tall tale (giant fish!) in a bubble while navy cat gives a skeptical side-eye and ?!
    cat(70, 172, 0.84, { ...GINGER, ...GRIN, look: 3 }),
    bubble(120, 44, 104, 48, 90, 82, PAPER),
    fish(120, 44, 1.4, SKY),
    cat(246, 172, 0.88, { eyes: 'sly', mouth: 'flat', look: -3 }),
    line('M238 42Q240 32 248 32Q256 32 254 42Q252 48 248 51V54', SLATE, 4),
    circle(248, 63, 3, SLATE),
  ),
  gut: stage(
    'blue',
    0,
    // High-contrast body silhouette on blue background showing coiled coral digestive gut loops clearly!
    oval(208, 104, 46, 52, '#f5dfd8'),
    circle(208, 38, 20, '#f5dfd8'),
    curve('M186 104H230Q236 112 228 118H188Q180 124 188 132H228', CORAL, 9),
    arrow(120, 118, 172, 118, RED, 5),
    cat(66, 172, 0.9, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [118, 118],
    }),
  ),
  sub: stage(
    'sky',
    0,
    // Blue ocean surface with a bright yellow submarine diving cleanly UNDER the waves, red arrow pointing under!
    sea(72),
    // Bright yellow submarine underwater
    oval(196, 128, 52, 22, GOLD),
    rect(184, 96, 24, 16, GOLD, 4),
    line('M196 96V82H208', DARK, 4),
    circle(174, 128, 6, SKY),
    circle(196, 128, 6, SKY),
    circle(218, 128, 6, SKY),
    arrow(112, 56, 112, 120, RED, 5.5),
    cat(54, 172, 0.72, { ...HAPPY, look: 3 }),
  ),
  chloride: stage(
    'storm',
    0,
    // Concrete chemistry: flask billowing yellow-green chlorine gas + silver metal cube -> salt shaker pouring crystals!
    // Yellow-green chlorine gas flask
    flask(50, 96, 0.85, '#9ed16b'),
    circle(50, 36, 11, '#b5e082'),
    circle(64, 28, 8, '#b5e082'),
    line('M86 72H104M95 63V81', PAPER, 4.5),
    // Silver metal block
    rect(114, 54, 36, 36, '#dce3ec', 5),
    rect(120, 60, 24, 24, '#eef3f8', 3),
    arrow(160, 72, 198, 72, RED, 5.5),
    // Everyday salt shaker pouring white crystals (classic chloride salt!)
    at(
      238,
      62,
      rect(-15, -24, 30, 44, PAPER, 5) + rect(-12, -34, 24, 12, DARK, 4),
      1,
      -135,
    ),
    each(
      [
        [264, 96],
        [274, 108],
        [258, 112],
        [270, 122],
        [282, 118],
      ],
      ([x, y]) => circle(x, y, 3, PAPER),
    ),
    oval(270, 134, 26, 6, PAPER),
    cat(136, 174, 0.58, { ...HAPPY, hat: glasses(DARK), look: 3 }),
  ),
  sensible: stage(
    'blue',
    0,
    // Dark rainclouds above: cat sensibly picks a sturdy red umbrella (ticked) over silly sunglasses (crossed)!
    cloud(160, 32, SLATE, 0.85),
    rain([
      [134, 48],
      [160, 52],
      [186, 48],
    ]),
    cat(76, 172, 0.9, { ...HAPPY, look: 3, right: [148, 114] }),
    umbrellaUp(176, 104, 0.75, RED),
    tick(176, 62, 0.9, SAGE),
    // Crossed-out sunglasses on far right
    circle(264, 112, 14, DARK),
    circle(292, 112, 14, DARK),
    line('M278 112H278', DARK, 4),
    cross(278, 112, 1.35, RED),
  ),
  precipitate: stage(
    'sky',
    0,
    // Cat nudging one tiny snowball at top of a slope triggering a huge rapid avalanche down the mountain!
    path('M24 58L298 154H24Z', '#c9d7e6'),
    cat(46, 62, 0.46, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [72, 54],
      shadow: false,
    }),
    // Tiny snowball -> growing rapidly into huge avalanche down the slope
    circle(82, 66, 7, PAPER),
    arrow(102, 72, 152, 92, RED, 4.5),
    circle(174, 102, 18, PAPER),
    circle(236, 126, 32, PAPER),
    dash('M264 98l12 -6M270 116h14', RED, 3.5),
  ),
  industrialization: stage(
    'grey',
    0,
    // Green tree cleanly on left -> high arrow -> bustling brick factories with smokestacks, cat watching below arrow!
    tree(42, 146, 0.85, SAGE),
    arrow(72, 82, 118, 82, RED, 5),
    rect(136, 94, 154, 58, '#c97a62', 4),
    tri(136, 94, 168, 70, 168, 94, '#b0644e'),
    tri(168, 94, 200, 70, 200, 94, '#b0644e'),
    rect(218, 44, 18, 50, SLATE, 2),
    rect(254, 52, 18, 42, SLATE, 2),
    cloud(236, 26, STONE, 0.45),
    cloud(274, 34, STONE, 0.4),
    each([154, 188, 222, 256], (x) => rect(x, 114, 18, 18, GOLD, 2)),
    cat(94, 174, 0.56, { eyes: 'open', mouth: 'open', look: 3 }),
  ),
  conduction: stage(
    'rose',
    0,
    // Bright fire heating the left end of a metal rod as glowing heat travels rightward along red arrows!
    fire(54, 146, 0.95),
    // Metal rod transitioning from glowing hot red on left to warm orange/slate on right
    rect(68, 92, 64, 18, RED, 4),
    rect(130, 92, 66, 18, CORAL, 2),
    rect(194, 92, 66, 18, SLATE, 4),
    arrow(86, 68, 226, 68, RED, 5.5),
    cat(264, 172, 0.84, {
      eyes: 'open',
      mouth: 'open',
      look: -3,
      left: [232, 108],
    }),
  ),
  facet: stage(
    'lilac',
    0,
    // Large sparkling faceted gem with ONE flat triangular facet highlighted bright red under a pointing arrow!
    path('M162 42H250L282 78L206 146L130 78Z', '#a9d6e5'),
    path('M162 42L184 78H228L250 42Z', '#d6f0f8'),
    path('M184 78L206 146L228 78Z', '#7cc0c2'),
    // One single highlighted coral-red facet!
    path('M130 78L184 78L206 146Z', CORAL),
    arrow(112, 128, 160, 108, RED, 5),
    cat(62, 172, 0.9, { ...HAPPY, look: 3, right: [110, 128] }),
  ),
  incumbent: stage(
    'sand',
    0,
    // Suited cat already sitting comfortably behind an official gold-badged desk while a challenger waits outside!
    table(154, 168, 126, 52, WOOD),
    rect(134, 128, 40, 16, GOLD, 3),
    cat(154, 126, 0.78, { ...SUIT, ...HAPPY, hat: crown, shadow: false }),
    // Challenger standing on the right looking toward the office
    cat(266, 172, 0.78, { ...GINGER, eyes: 'open', mouth: 'flat', look: -3 }),
  ),
  biodiversity: stage(
    'green',
    0,
    // Lush vibrant habitat bursting with many different lifeforms: tree, flower, butterfly, bird, bee, fish, cat!
    tree(56, 150, 1.15, SAGE),
    flower(122, 150, 34, CORAL, 1),
    butterfly(146, 56, 1.05, MAUVE),
    bird(236, 48, 1, SKY, '#6f9cb8'),
    bee(196, 86, 0.95),
    oval(236, 148, 56, 16, '#6fa6c4'),
    fish(236, 148, 0.8, GOLD),
    cat(166, 174, 0.68, { ...GRIN, look: 2 }),
  ),
  credibility: stage(
    'blue',
    0,
    // Cat at a podium beneath a gleaming trusted teal shield stamped with a gold star and green ticks!
    rect(122, 118, 64, 52, WOOD, 4),
    cat(154, 124, 0.72, { ...SUIT, ...HAPPY, shadow: false }),
    shieldUp(248, 76, 1.25, TEAL),
    tick(224, 134, 0.75, SAGE),
    tick(248, 134, 0.75, SAGE),
    tick(272, 134, 0.75, SAGE),
    cat(58, 174, 0.68, { ...GINGER, ...HAPPY, look: 3 }),
  ),
  super: stage(
    'sky',
    0,
    // Joyful caped navy cat soaring upward through dazzling gold stars and a glowing rainbow arc!
    curve('M24 148A136 116 0 0 1 296 148', CORAL, 7),
    curve('M38 148A122 102 0 0 1 282 148', GOLD, 7),
    curve('M52 148A108 88 0 0 1 268 148', TEAL, 7),
    cape(156, 126, 1.15, RED),
    cat(166, 136, 0.86, {
      ...GRIN,
      kick: true,
      left: [122, 68],
      right: [222, 54],
      shadow: false,
    }),
    star(66, 42, 1.15, GOLD),
    star(254, 38, 1.2, GOLD),
    star(274, 96, 0.85, GOLD),
  ),
  liable: stage(
    'rose',
    0,
    // Shattered vase on floor beside guilty ginger cat, bold red arrow & judge gavel pointing to its coin bill!
    // Broken vase shards on floor
    tri(138, 152, 152, 134, 162, 152, TEAL),
    tri(164, 152, 174, 140, 184, 152, TEAL),
    cat(240, 172, 0.88, {
      ...GINGER,
      ...SAD,
      eyes: 'open',
      look: -3,
      left: [192, 124],
    }),
    stack(192, 152, 4),
    // Stern suited cat holding gavel pointing straight at the ginger cat
    cat(72, 172, 0.88, {
      ...SUIT,
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [126, 98],
    }),
    arrow(136, 92, 198, 92, RED, 5),
  ),
}
