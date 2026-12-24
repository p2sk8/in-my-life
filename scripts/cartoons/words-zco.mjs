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
  POLICE,
  SUIT,
  stage,
  dash,
  book,
  closed,
  page,
  key,
  cake,
  mug,
  flower,
  leaf,
  butterfly,
  trophy,
  flag,
  lens,
  medal,
  fire,
  cloud,
  rain,
  boat,
  cap,
  text,
  hill,
  hall,
  castle,
  mouse,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  note,
  guitar,
  flask,
  umbrellaUp,
} from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCO = {
  humor: stage(
    'gold',
    0,
    // Silly cat wearing a bright red clown nose & party hat juggling balls while ginger cat laughs joyfully with happy tears!
    cat(82, 172, 0.88, {
      ...GRIN,
      hat: tri(28, 22, 50, -14, 72, 22, CORAL) + circle(50, -14, 6, GOLD),
      look: 3,
      right: [134, 108],
    }),
    circle(82, 118, 6, RED),
    circle(136, 78, 8, TEAL),
    circle(152, 62, 8, GOLD),
    cat(228, 172, 0.88, {
      ...GINGER,
      ...GRIN,
      eyes: 'happy',
      tears: true,
      look: -3,
    }),
    dash('M228 36V48M206 44l8 8M250 44l-8 8', RED, 3.5),
  ),
  limitation: stage(
    'rose',
    0,
    // Giant wide block being trimmed down inside a smaller dashed red cap box with inward shrinking arrows while cat measures!
    // Outer oversized faded area
    rect(118, 42, 178, 108, '#e6d8d4', 8),
    // Smaller dashed red allowed boundary inside
    rect(152, 68, 110, 82, PAPER, 6),
    `<rect x="152" y="68" width="110" height="82" rx="6" fill="none" stroke="${RED}" stroke-width="4" stroke-dasharray="6 6"/>`,
    arrow(122, 108, 148, 108, RED, 4.5),
    arrow(292, 108, 266, 108, RED, 4.5),
    arrow(207, 36, 207, 64, RED, 4.5),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [112, 110] }),
  ),
  indication: stage(
    'sky',
    0,
    // Smoke curling gently up from a cozy cabin chimney across hills signaling someone is warmly inside while cat points!
    hill(218, 152, 176, 58, '#8db097'),
    house(218, 122, 0.78, PAPER, RED),
    rect(232, 74, 10, 20, BARK, 2),
    // Rising curling white smoke puffs cleanly inside frame with gold highlight ring
    circle(238, 60, 6.5, PAPER),
    circle(246, 48, 8.5, PAPER),
    circle(256, 36, 10, PAPER),
    ring(248, 48, 25, GOLD, 3.5),
    cat(72, 172, 0.88, { ...HAPPY, look: 3, right: [134, 98] }),
  ),
  stability: stage(
    'sand',
    0,
    // Wide solid stone pyramid standing rock-steady as strong wind lines blow past (beside a tiny tipping narrow stick)!
    curve('M22 44H106M34 62H118', '#9eb8c7', 4),
    // Massive wide sturdy rock-steady pyramid in center
    tri(108, 152, 186, 46, 264, 152, '#a3abbc'),
    tri(144, 152, 186, 92, 228, 152, '#8b94a8'),
    tick(186, 28, 1.0, SAGE),
    // Tiny wobbly leaning tower on far right for contrast
    at(282, 134, rect(-5, -24, 10, 48, CORAL, 2), 1, 24),
    cat(62, 172, 0.84, { ...GRIN, look: 3 }),
  ),
  compose: stage(
    'lilac',
    0,
    // Smiling cat composer writing musical notes with a feather pen onto a bright sheet of music staff lines!
    rect(112, 26, 188, 96, PAPER, 8),
    each([48, 62, 76, 90, 104], (y) => line(`M124 ${y}H288`, STONE, 2)),
    note(148, 76, NAVY, 1.0),
    note(184, 62, RED, 1.0),
    note(220, 84, TEAL, 1.0),
    note(256, 56, GOLD, 1.0),
    // Feather quill held in cat's paw composing music
    line('M108 118L134 92', BARK, 3.5),
    path('M118 106Q108 76 128 66Q130 90 120 106Z', CORAL),
    cat(64, 172, 0.88, { ...GRIN, look: 3, right: [112, 114] }),
  ),
  carbon: stage(
    'grey',
    0,
    // Pure visual carbon forms: dark lump of coal, gleaming diamond crystal, and green living leaf all linked to a 6-dot atomic ring!
    // Central 6-dot dark atomic ring (purely visual, no letter C!)
    ring(196, 86, 22, DARK, 3.5),
    circle(196, 86, 8, DARK),
    each([0, 60, 120, 180, 240, 300], (a) =>
      circle(
        196 + 22 * Math.cos((a * Math.PI) / 180),
        86 + 22 * Math.sin((a * Math.PI) / 180),
        4,
        RED,
      ),
    ),
    // Three forms of carbon linked cleanly around it: coal (bottom-left), high-contrast diamond (top-right), living leaf (bottom-right)
    path('M116 146L124 124L148 122L156 146Z', DARK),
    path('M248 44L264 24L280 44L264 64Z', '#5e95b8'),
    path('M254 44L264 32L274 44L264 56Z', '#bfe8ff'),
    leaf(264, 148, 1.1, 18, SAGE),
    dotted('M152 126L176 102M246 54L218 72M250 126L216 102', GOLD, 3),
    cat(58, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [114, 108],
    }),
  ),
  regulate: stage(
    'blue',
    0,
    // Uniformed cat traffic officer holding up a crisp red stop paddle while two cars stop politely in an orderly row!
    cat(76, 172, 0.88, {
      ...POLICE,
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [134, 96],
    }),
    // Round red stop paddle held firmly upright
    line('M134 96V128', BARK, 4),
    circle(134, 80, 16, RED),
    rect(123, 77, 22, 6, PAPER, 2),
    // Two neatly halted cars waiting politely in order
    car(206, 152, 0.92, GOLD),
    car(284, 152, 0.92, TEAL),
  ),
  cooperation: stage(
    'green',
    0,
    // Three joyful cats working in perfect teamwork lifting and carrying one long wooden log cleanly in front together!
    cat(72, 172, 0.8, { ...GRIN, look: 3, left: [50, 134], right: [96, 134] }),
    cat(160, 172, 0.8, {
      ...GINGER,
      ...GRIN,
      left: [138, 134],
      right: [182, 134],
    }),
    cat(248, 172, 0.8, {
      ...WHITE,
      ...GRIN,
      look: -3,
      left: [226, 134],
      right: [270, 134],
    }),
    // Long wooden timber carried clearly across their paws in front!
    rect(34, 126, 252, 15, WOOD, 6),
    circle(52, 134, 5, NAVY),
    circle(94, 134, 5, NAVY),
    circle(140, 134, 5, '#d9925a'),
    circle(180, 134, 5, '#d9925a'),
    circle(228, 134, 5, PAPER),
    circle(268, 134, 5, PAPER),
    heart(160, 44, 1.15, CORAL),
  ),
  composition: stage(
    'rose',
    0,
    // Framed artistic still-life painting combining a vase, flower, and apple arranged together beside the real objects on a table!
    // Framed painting showing the unified composition
    rect(112, 22, 92, 74, WOOD, 5),
    rect(120, 30, 76, 58, PAPER, 2),
    rect(144, 66, 16, 18, TEAL, 3),
    flower(152, 66, 20, CORAL, 0.72),
    circle(176, 76, 8, RED),
    // Real separate parts arranged on table on right
    table(256, 172, 96, 44, WOOD),
    rect(232, 110, 16, 18, TEAL, 3),
    flower(240, 110, 22, CORAL, 0.8),
    circle(272, 120, 9, RED),
    cat(62, 172, 0.88, { ...GRIN, look: 3, right: [116, 108] }),
  ),
  stimulate: stage(
    'gold',
    0,
    // Sleepy cat waking wide-eyed and energized with golden sparks and bounce lines after smelling a hot steaming coffee mug!
    table(82, 172, 76, 42, WOOD),
    mug(82, 128, 1.05, RED),
    curve('M76 98Q72 86 78 76M90 98Q86 86 92 76', CORAL, 3),
    arrow(112, 92, 152, 92, GOLD, 4.5),
    // Energized thrilled cat bouncing up with bright stars!
    cat(218, 156, 0.88, {
      ...GRIN,
      eyes: 'open',
      left: [164, 94],
      right: [272, 94],
    }),
    star(172, 46, 0.95, GOLD),
    star(264, 46, 0.95, CORAL),
    dash('M218 28V42M194 36l8 8M242 36l-8 8', RED, 3.5),
  ),
  narrative: stage(
    'night',
    0,
    // Cozy story evening: older cat reading an open storybook while a swirling cloud above unfolds a castle & sailboat tale!
    cat(72, 172, 0.84, {
      ...GREY,
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [120, 126],
    }),
    book(126, 134, 0.85, RED),
    cat(254, 172, 0.72, { ...GINGER, ...GRIN, look: -3 }),
    // Flowing story cloud unfolding above the book
    thought(188, 56, 168, 76, 134, 98, '#fff8e8'),
    castle(144, 82, 0.56, '#a78ec4'),
    boat(226, 82, 0.62, RED, SKY),
    star(188, 36, 0.75, GOLD),
  ),
  pro: stage(
    'blue',
    0,
    // Skilled professional musician cat performing smoothly on a spotlighted stage beside a golden trophy and coin earnings!
    rect(82, 140, 168, 18, BARK, 4),
    cat(160, 146, 0.84, { ...SUIT, ...GRIN, right: [204, 108], shadow: false }),
    guitar(206, 134, 0.76, 20),
    trophy(66, 152, 0.82),
    stack(268, 152, 5),
    star(114, 42, 0.9, GOLD),
    star(212, 38, 0.9, GOLD),
  ),
  motivation: stage(
    'mint',
    0,
    // Eager runner cat springing off with a warm glowing heart inside and a bright thought bubble of a shining gold trophy!
    cat(88, 172, 0.88, { ...GRIN, look: 3, kick: true, right: [136, 114] }),
    heart(88, 136, 0.85, CORAL),
    thought(228, 62, 114, 82, 136, 98, PAPER),
    trophy(228, 86, 1.15),
    star(194, 40, 0.8, GOLD),
    star(262, 40, 0.8, GOLD),
  ),
  nowhere: stage(
    'sand',
    0,
    // Vast completely empty desert dunes stretching endlessly with a blank double-arrow signpost and '?' while cat looks puzzled!
    path('M-10 156Q86 122 184 152Q256 132 330 156V200H-10Z', '#e0c48e'),
    // Empty blank crossroads signpost pointing into nothingness
    rect(218, 62, 8, 90, BARK, 2),
    path('M176 74H248L260 84L248 94H176Z', WOOD),
    path('M264 102H192L180 112L192 122H264Z', WOOD),
    line('M216 32Q217 24 224 24Q231 24 230 32Q229 37 224 40V42', SLATE, 4),
    circle(224, 50, 2.8, SLATE),
    cat(86, 172, 0.86, { ...SAD, eyes: 'open', look: 3, right: [134, 122] }),
  ),
  complexity: stage(
    'grey',
    0,
    // Huge intricate machine packed with interlocking gears, zigzag springs, crisscrossing pipes, and dials while cat marvels!
    rect(112, 22, 190, 128, SLATE, 8),
    rect(120, 30, 174, 112, '#eef3f7', 4),
    // Tangled complex system of gears, pipes, and springs
    line('M134 48H206V86H152V124H276', TEAL, 4.5),
    line('M276 48H236V116H188V62', CORAL, 4),
    circle(158, 66, 16, GOLD),
    circle(158, 66, 6, DARK),
    circle(226, 72, 14, NAVY),
    circle(226, 72, 5, PAPER),
    circle(262, 108, 16, SAGE),
    circle(262, 108, 6, DARK),
    line('M134 106L142 98L150 114L158 98L166 114L174 106', RED, 3),
    cat(58, 172, 0.86, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [108, 110],
    }),
  ),
  liability: stage(
    'rose',
    0,
    // Worried cat with turned-out empty pockets facing a heavy red-marked debt bill & coin stack owed to a waiting bank cat!
    cat(72, 172, 0.84, { ...SAD, eyes: 'open', pockets: true, look: 3 }),
    table(184, 172, 134, 44, WOOD),
    // Heavy debt bill & coins arrow pointing toward creditor cat
    page(160, 114, 38, 28, 0),
    rect(148, 106, 24, 6, RED, 2),
    stack(206, 128, 4),
    arrow(132, 68, 214, 68, RED, 4.5),
    cat(268, 172, 0.82, {
      ...GREY,
      ...SUIT,
      eyes: 'open',
      mouth: 'flat',
      look: -3,
    }),
  ),
  implementation: stage(
    'mint',
    0,
    // Green bike-lane sign blueprint at top-left -> arrow down -> cat joyfully riding a real bicycle along a real green lane!
    rect(16, 16, 86, 56, NAVY, 6),
    ring(46, 52, 10, '#bfe8ff', 2.5),
    ring(76, 52, 10, '#bfe8ff', 2.5),
    line('M46 52L60 36L76 52', '#bfe8ff', 2.5),
    curve('M108 44Q138 48 148 88', SAGE, 4.5),
    tri(140, 82, 150, 96, 156, 80, SAGE),
    // Real painted green bike lane & happy cyclist cat cleanly to the right of arrow!
    rect(-1000, 144, 2320, 36, '#7fa68a'),
    dotted('M-20 162H340', PAPER, 3.5),
    ring(176, 144, 18, DARK, 4),
    ring(244, 144, 18, DARK, 4),
    line('M176 144L208 122L244 144M208 122L198 108', RED, 4),
    cat(198, 126, 0.68, { ...GRIN, look: 3, right: [232, 108], shadow: false }),
  ),
  bias: stage(
    'sand',
    0,
    // Two identical red apples on a balance scale, yet an unfair sneaky cat pushes down one side with a heart favoring it!
    rect(157, 56, 6, 96, BARK, 2),
    rect(138, 146, 44, 8, BARK, 2),
    // Heavily tilted unfair beam!
    line('M94 98L226 62', GOLD, 5),
    // Left pan pushed down unfairly by sneaky grey cat (with heart)
    path('M76 122H112Q106 132 94 132Q82 132 76 122Z', GOLD),
    line('M94 98L84 122M94 98L104 122', SLATE, 2),
    circle(94, 114, 10, RED),
    heart(94, 72, 0.85, CORAL),
    // Right pan identical apple tilted high up unfairly
    path('M208 86H244Q238 96 226 96Q214 96 208 86Z', GOLD),
    line('M226 62L216 86M226 62L236 86', SLATE, 2),
    circle(226, 78, 10, RED),
    cat(52, 172, 0.78, {
      ...GREY,
      eyes: 'sly',
      mouth: 'smirk',
      look: 3,
      right: [94, 124],
    }),
    cat(268, 172, 0.78, { ...SAD, eyes: 'open', look: -3 }),
  ),
  continuous: stage(
    'sky',
    0,
    // Unbroken endless smooth blue river ribbon flowing seamlessly edge to edge across the entire canvas with zero breaks!
    path(
      'M-20 96Q60 56 140 96T300 96L340 96V128L300 128Q220 168 140 128T-20 128Z',
      '#5e95b8',
    ),
    curve('M-10 112Q60 72 140 112Q220 152 330 112', PAPER, 3.5),
    arrow(68, 62, 116, 62, RED, 4),
    arrow(204, 62, 252, 62, RED, 4),
    cat(160, 174, 0.68, { ...HAPPY }),
  ),
  guideline: stage(
    'green',
    0,
    // Neat park trail lined cleanly on both sides with wooden guide posts and crisp white dashed centerline guiding happy hikers!
    path('M44 176Q160 126 286 114L312 136Q194 152 134 184Z', '#dcd2be'),
    dotted('M88 176Q176 138 292 124', PAPER, 4),
    // Helpful guide posts along the path
    each(
      [
        [126, 134],
        [194, 116],
        [262, 102],
      ],
      ([x, y]) => rect(x, y, 8, 22, BARK, 2) + circle(x + 4, y, 5, GOLD),
    ),
    cat(76, 172, 0.84, { ...GRIN, look: 3, kick: true }),
  ),
  biological: stage(
    'mint',
    0,
    // Living nature showcase: magnifying circle revealing green leaf, fluttering butterfly, sprouting seed, and DNA helix!
    rect(112, 22, 188, 126, PAPER, 10),
    `<rect x="112" y="22" width="188" height="126" rx="10" fill="none" stroke="${SAGE}" stroke-width="4"/>`,
    // DNA swirl + butterfly + green leaf + sprout cell
    curve('M136 42Q156 64 136 86Q116 108 136 130', TEAL, 3.5),
    curve('M156 42Q136 64 156 86Q176 108 156 130', RED, 3.5),
    butterfly(216, 60, 1.0, CORAL),
    leaf(268, 114, 1.15, 18, SAGE),
    circle(206, 116, 16, '#cfe6d4'),
    circle(206, 116, 6, SAGE),
    cat(58, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [112, 108],
    }),
  ),
  determination: stage(
    'storm',
    0,
    // Gritty focused cat climbing steadily up a steep rocky slope against wind and rain toward a glowing summit flag!
    cloud(84, 30, DARK, 0.9),
    rain([
      [56, 52],
      [84, 58],
      [112, 52],
    ]),
    curve('M186 48H254M196 64H264', '#9eb8c7', 3.5),
    path('M-10 176L330 82V200H-10Z', '#7d9cb3'),
    flag(274, 96, 48, RED),
    cat(146, 142, 0.78, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 3,
      kick: true,
      right: [194, 104],
      shadow: false,
    }),
  ),
  logic: stage(
    'blue',
    0,
    // Neat cause-and-effect chalkboard chain: rain cloud -> open umbrella -> happy dry cat, while glasses cat nods smartly!
    rect(108, 26, 194, 102, DARK, 8),
    rect(116, 34, 178, 86, '#34574e', 4),
    // Step 1: Rain cloud
    cloud(144, 68, '#b8c8d8', 0.45),
    rain(
      [
        [138, 82],
        [150, 82],
      ],
      '#86bed9',
    ),
    arrow(168, 76, 184, 76, GOLD, 3.5),
    // Step 2: Umbrella
    umbrellaUp(208, 74, 0.42, RED),
    arrow(232, 76, 248, 76, GOLD, 3.5),
    // Step 3: Dry green checkmark!
    tick(270, 76, 1.05, SAGE),
    cat(58, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [108, 108],
    }),
  ),
  controversial: stage(
    'rose',
    0,
    // Bold abstract geometric statue on a pedestal in center dividing friends: cheering heart on left vs angry red X on right!
    // Modern abstract statue on pedestal in center
    rect(134, 118, 52, 36, STONE, 3),
    tri(144, 118, 160, 72, 176, 118, GOLD),
    circle(160, 68, 10, TEAL),
    // Left supporter cheering with heart
    cat(62, 172, 0.82, { ...GRIN, look: 3 }),
    bubble(66, 42, 62, 40, 62, 80, PAPER),
    heart(66, 42, 0.95, CORAL),
    // Right critic glaring with bold red X
    cat(258, 172, 0.82, {
      ...GREY,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: -3,
    }),
    bubble(254, 42, 62, 40, 258, 80, PAPER),
    cross(254, 42, 1.0, RED),
  ),
  revise: stage(
    'sand',
    0,
    // Cat using a red editing pencil to cross out a messy crooked line on a page and replace it with a neat green line!
    rect(118, 22, 174, 128, PAPER, 8),
    text(138, 40, [118], 12, STONE, 5),
    // Old messy squiggle crossed out in red
    curve('M138 70Q154 58 170 74Q186 86 204 66', STONE, 4),
    line('M134 70H214', RED, 3.5),
    // Clean revised green line written neatly below with star!
    rect(138, 96, 122, 7, SAGE, 3.5),
    tick(274, 98, 0.72, SAGE),
    text(138, 120, [104], 12, STONE, 5),
    // Red pencil held in cat's paw
    line('M108 112L142 96', RED, 6),
    cat(62, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [114, 110],
    }),
  ),
  genuine: stage(
    'mint',
    0,
    // Appraiser cat inspecting two gems on a counter: real sparkling blue diamond shines with green tick vs fake pasted card (red X)!
    table(196, 172, 178, 44, WOOD),
    // Left: genuine sparkling diamond with green tick & stars
    path('M138 110L156 88L174 110L156 128Z', '#5e95b8'),
    path('M146 110L156 96L166 110L156 122Z', '#bfe8ff'),
    star(136, 86, 0.75, GOLD),
    star(176, 86, 0.75, GOLD),
    tick(156, 56, 1.15, SAGE),
    // Right: cheap taped cardboard fake diamond crossed out!
    rect(222, 92, 46, 36, '#d8c5a0', 3),
    path('M232 110L245 96L258 110L245 124Z', STONE),
    cross(245, 56, 1.05, RED),
    cat(62, 172, 0.88, {
      ...GRIN,
      hat: glasses(DARK),
      look: 3,
      right: [120, 108],
    }),
  ),
  reckon: stage(
    'gold',
    0,
    // Thoughtful cat looking at a tall jar packed with colorful marbles, estimating the count in a thought bubble!
    // Big clear jar stuffed with red & gold marbles
    rect(206, 52, 74, 100, '#ffffffcc', 10),
    rect(214, 44, 58, 10, BARK, 3),
    each(
      [
        [222, 136, RED],
        [242, 136, TEAL],
        [262, 136, GOLD],
        [232, 118, GOLD],
        [252, 118, RED],
        [222, 100, TEAL],
        [244, 100, RED],
        [264, 100, GOLD],
      ],
      ([x, y, c]) => circle(x, y, 9, c),
    ),
    cat(72, 172, 0.88, { eyes: 'open', mouth: 'flat', look: 3 }),
    thought(126, 48, 96, 54, 96, 86, PAPER),
    each([96, 114, 132, 150], (x) => circle(x, 42, 5.5, RED)),
    each([104, 122, 140], (x) => circle(x, 58, 5.5, TEAL)),
  ),
  adjustment: stage(
    'sand',
    0,
    // Cat gently nudging a slightly tilted framed painting straight by a tiny curved red arrow until it hangs level!
    // Slightly tilted framed painting on wall
    at(
      204,
      78,
      rect(-44, -36, 88, 72, WOOD, 5) +
        rect(-36, -28, 72, 56, '#dcebf2', 2) +
        sun(14, -10, 8) +
        hill(-6, 26, 48, 30, SAGE),
      1,
      -8,
    ),
    // Small curved adjustment arrow nudging the corner cleanly upward
    curve('M258 98Q272 80 264 62', RED, 4),
    tri(258, 68, 264, 54, 272, 66, RED),
    star(152, 34, 0.85, GOLD),
    cat(76, 172, 0.9, { ...HAPPY, look: 3, right: [148, 106] }),
  ),
  abstract: stage(
    'lilac',
    0,
    // Left side shows a real solid physical apple on a wooden table; right side floats dreamy weightless intangible shapes & waves!
    // Left: solid tangible physical apple on table
    table(82, 172, 86, 44, WOOD),
    circle(82, 116, 14, RED),
    leaf(87, 100, 0.4, 30, SAGE),
    dotted('M146 28V162', SLATE, 3),
    // Right: floating weightless abstract swirling curves, dotted rings, and dream shapes!
    ring(222, 62, 22, MAUVE, 4),
    tri(186, 112, 206, 76, 226, 112, '#d3a24c99'),
    curve('M232 114Q254 84 276 114Q292 134 264 138', TEAL, 5),
    circle(266, 54, 12, '#e58a7b99'),
    cat(146, 174, 0.6, { ...HAPPY }),
  ),
  precise: stage(
    'blue',
    0,
    // Careful jeweler cat using fine tweezers to place a tiny shining red ruby dead-center into a golden watch target!
    // Large golden pocket watch face with crisp bullseye crosshairs
    circle(208, 94, 52, GOLD),
    circle(208, 94, 42, PAPER),
    ring(208, 94, 28, '#dcebf2', 3),
    line('M208 54V134M168 94H248', '#b8c8d8', 2),
    // Tiny shining red jewel placed dead-center with pinpoint accuracy!
    circle(208, 94, 7, RED),
    star(208, 94, 0.55, PAPER),
    // Fine tweezers held carefully by cat
    line('M124 106L196 92M124 112L196 96', SLATE, 3),
    cat(66, 172, 0.88, {
      eyes: 'open',
      mouth: 'flat',
      hat: glasses(DARK),
      look: 3,
      right: [128, 110],
    }),
  ),
  summarize: stage(
    'sand',
    0,
    // Tall towering stack of 5 thick books on left funneling via a clean arrow into ONE crisp short 3-line summary card on right!
    closed(144, 150, 62, NAVY),
    closed(144, 138, 60, TEAL),
    closed(144, 126, 58, RED),
    closed(144, 114, 56, GOLD),
    closed(144, 102, 54, SAGE),
    arrow(182, 112, 214, 112, RED, 5),
    // One concise summary note card on right
    rect(224, 74, 68, 72, PAPER, 8),
    rect(224, 74, 68, 14, TEAL, 6),
    text(236, 100, [44, 36, 40], 12, SLATE, 4.5),
    cat(58, 172, 0.88, {
      ...GRIN,
      hat: glasses(DARK),
      look: 3,
      right: [108, 116],
    }),
  ),
  probability: stage(
    'sky',
    0,
    // Clear glass jar holding 5 blue marbles and just 1 red marble while cat compares a big blue bubble vs tiny red bubble!
    rect(134, 62, 74, 90, '#ffffffcc', 10),
    rect(142, 54, 58, 10, BARK, 3),
    each(
      [
        [152, 134, '#5e95b8'],
        [172, 134, '#5e95b8'],
        [192, 134, '#5e95b8'],
        [160, 114, '#5e95b8'],
        [182, 114, '#5e95b8'],
        [172, 94, RED],
      ],
      ([x, y, c]) => circle(x, y, 9, c),
    ),
    // Visual likelihood comparison bubbles on right (big likely blue vs tiny rare red)
    circle(256, 62, 24, '#5e95b8'),
    circle(256, 122, 11, RED),
    cat(64, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [122, 110],
    }),
  ),
  uncertainty: stage(
    'grey',
    0,
    // Puzzled cat standing at a misty fork where three faint winding paths vanish into thick fog banks topped with question marks!
    // Three misty diverging roads disappearing into fog
    path('M134 156L54 96L86 96L156 156Z', '#c9cfd8'),
    path('M148 156L150 86H172L174 156Z', '#c9cfd8'),
    path('M166 156L236 96L268 96L188 156Z', '#c9cfd8'),
    cloud(70, 86, '#eef2f6', 0.82),
    cloud(160, 74, '#eef2f6', 0.88),
    cloud(250, 86, '#eef2f6', 0.82),
    each(
      [70, 160, 250],
      (x) =>
        line(
          `M${x - 4} 42Q${x - 3} 35 ${x + 2} 35Q${x + 8} 35 ${x + 7} 42Q${x + 6} 46 ${x + 2} 48V50`,
          SLATE,
          3.5,
        ) + circle(x + 2, 56, 2.4, SLATE),
    ),
    cat(160, 174, 0.72, { ...SAD, eyes: 'open', look: 0 }),
  ),
  experimental: stage(
    'lilac',
    0,
    // Scientist cat wearing safety goggles pouring a glowing purple flask into a bubbling teal beaker sparking colorful stars!
    table(196, 172, 168, 44, WOOD),
    // Bubbling teal beaker on table
    flask(216, 128, 1.1, TEAL),
    // Pouring tilted purple flask above
    at(162, 82, flask(0, 0, 0.85, MAUVE), 1, 56),
    curve('M186 76Q204 82 214 96', MAUVE, 4),
    // Exciting experimental bubbles & stars popping out!
    circle(216, 62, 6, GOLD),
    circle(232, 48, 5, CORAL),
    star(256, 64, 0.9, GOLD),
    star(194, 42, 0.8, CORAL),
    cat(66, 172, 0.88, {
      ...GRIN,
      hat: glasses(TEAL),
      look: 3,
      right: [132, 92],
    }),
  ),
  institutional: stage(
    'blue',
    0,
    // Grand wide symmetrical brick university/hospital complex with central clocktower, columns, and broad tidy walkway!
    // Left & right symmetrical institutional wings
    rect(26, 78, 86, 74, '#b87664', 3),
    rect(208, 78, 86, 74, '#b87664', 3),
    each(
      [40, 66, 90, 222, 248, 272],
      (x) =>
        rect(x, 94, 12, 16, '#dcebf2', 2) + rect(x, 120, 12, 16, '#dcebf2', 2),
    ),
    // Grand central clocktower entrance
    rect(112, 44, 96, 108, '#c98874', 4),
    tri(104, 44, 160, 14, 216, 44, SLATE),
    clock(160, 72, 14),
    path('M144 152V116Q160 102 176 116V152Z', BARK),
    cat(160, 174, 0.56, { ...SUIT, ...HAPPY }),
  ),
  attendance: stage(
    'mint',
    0,
    // Tidy classroom where three smiling student cats sit attentively in a row while teacher checks off three green ticks!
    // Roll-call attendance sheet on top-left wall
    rect(20, 16, 74, 62, PAPER, 6),
    each(
      [30, 46, 62],
      (y) => tick(36, y, 0.45, SAGE) + rect(48, y - 3, 34, 5, STONE, 2),
    ),
    cat(62, 172, 0.78, {
      ...GREY,
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [108, 118],
    }),
    // Three present attentive cats seated neatly at desks!
    cat(154, 148, 0.62, { ...GRIN, shadow: false }),
    cat(212, 148, 0.62, { ...GINGER, ...GRIN, shadow: false }),
    cat(270, 148, 0.62, { ...WHITE, ...GRIN, shadow: false }),
    table(212, 172, 168, 42, WOOD),
  ),
  ownership: stage(
    'gold',
    0,
    // Proud smiling cat holding a framed official gold-sealed house deed certificate right beside its own cozy cottage!
    house(248, 150, 0.96, PAPER, RED),
    // Framed gold-sealed official ownership deed
    rect(112, 34, 78, 92, '#fff8de', 6),
    `<rect x="112" y="34" width="78" height="92" rx="6" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
    house(151, 84, 0.48, '#eef5fa', RED),
    circle(166, 108, 8, RED),
    key(134, 108, 0.62, 0),
    cat(58, 172, 0.88, { ...GRIN, look: 3, right: [112, 108] }),
  ),
  qualification: stage(
    'blue',
    0,
    // Proud cat wearing a square graduation mortarboard cap holding up a framed official ribboned diploma certificate with seal!
    rect(144, 28, 134, 96, '#fff8de', 8),
    `<rect x="144" y="28" width="134" height="96" rx="8" fill="none" stroke="${GOLD}" stroke-width="4.5"/>`,
    text(164, 48, [94, 74, 82], 12, SLATE, 4.5),
    medal(242, 104, 1.05),
    cat(76, 172, 0.9, {
      ...GRIN,
      hat:
        path('M16 14L50 0L84 14L50 28Z', DARK) +
        rect(30, 20, 40, 10, DARK, 2) +
        line('M80 16V34', GOLD, 3),
      look: 3,
      right: [142, 104],
    }),
  ),
  functional: stage(
    'sand',
    0,
    // Practical sturdy teal teapot actively pouring warm steaming tea cleanly into a mug with green tick (beside unused ornate vase)!
    table(196, 172, 184, 44, WOOD),
    // Practical working teapot actively pouring hot tea!
    circle(154, 102, 18, TEAL),
    line('M136 96Q122 96 134 112', TEAL, 4.5),
    line('M170 98L188 88', TEAL, 6),
    curve('M188 90Q198 102 198 118', GOLD, 4.5),
    mug(198, 128, 0.85, CORAL),
    tick(176, 54, 1.15, SAGE),
    // Plain decorative fancy display pedestal trophy unused on right
    path('M248 128Q238 106 254 90H268Q284 106 274 128Z', '#d9c5d8'),
    cat(60, 172, 0.88, { ...GRIN, look: 3, right: [116, 108] }),
  ),
  voluntary: stage(
    'rose',
    0,
    // Beaming eager cat raising its paw high with a bright warm heart stepping willingly forward to help carry a donation box!
    box(204, 152, 52, 44, WOOD),
    heart(204, 130, 0.85, CORAL),
    cat(92, 172, 0.86, { ...GRIN, look: 3, left: [44, 86], right: [148, 114] }),
    heart(92, 38, 1.15, CORAL),
    cat(274, 172, 0.74, { ...GINGER, ...HAPPY, look: -3, left: [232, 132] }),
  ),
  structural: stage(
    'sky',
    0,
    // Big steel red suspension truss bridge clearly exposing its geometric triangle support beams & towers across blue water!
    rect(-1000, 146, 2320, 1200, '#6fa6c4'),
    // Bridge roadway & tall towers
    rect(16, 116, 288, 12, SLATE, 3),
    rect(72, 42, 14, 106, RED, 3),
    rect(234, 42, 14, 106, RED, 3),
    // Exposed structural triangular truss framework!
    line(
      'M79 48L118 116L160 54L202 116L241 48M79 48H241M22 116L79 48M241 48L298 116',
      RED,
      4.5,
    ),
    cat(160, 118, 0.56, { ...HAPPY, hat: cap(GOLD), shadow: false }),
  ),
  hypothesis: stage(
    'green',
    0,
    // Scientist cat in glasses testing a '?' idea in a thought bubble above two potted plants (one under sun lamp, one in shade)!
    table(204, 172, 172, 42, WOOD),
    // Plant 1 under bright sun lamp cleanly spaced above flower!
    sun(162, 50, 10),
    rect(150, 112, 24, 16, '#c97a62', 3),
    flower(162, 112, 24, CORAL, 0.82),
    // Plant 2 under dark shade box (tiny sprout)
    cloud(248, 74, SLATE, 0.45),
    rect(236, 112, 24, 16, '#c97a62', 3),
    leaf(248, 110, 0.45, -18, SAGE),
    cat(62, 172, 0.86, {
      eyes: 'open',
      mouth: 'smile',
      hat: glasses(DARK),
      look: 3,
      right: [116, 110],
    }),
    thought(104, 34, 72, 38, 80, 74, PAPER),
    line('M98 28Q99 21 105 21Q111 21 110 28Q109 32 105 34V36', TEAL, 3.5),
    circle(105, 42, 2.4, TEAL),
  ),
  theoretical: stage(
    'night',
    0,
    // Blackboard filled with swirling dotted chalk planetary orbits, geometry triangles, and '?' beside a thoughtful scientist cat!
    rect(112, 22, 188, 122, '#2d3b54', 8),
    `<rect x="112" y="22" width="188" height="122" rx="8" fill="none" stroke="${WOOD}" stroke-width="5"/>`,
    // Dotted theoretical orbits & chalk geometry diagrams
    `<ellipse cx="206" cy="84" rx="56" ry="24" fill="none" stroke="${GOLD}" stroke-width="3" stroke-dasharray="5 6"/>`,
    `<ellipse cx="206" cy="84" rx="24" ry="44" fill="none" stroke="#86bed9" stroke-width="3" stroke-dasharray="5 6"/>`,
    circle(206, 84, 9, CORAL),
    circle(258, 76, 5, GOLD),
    line('M132 48L148 48L140 34Z', PAPER, 2.5),
    cat(58, 172, 0.88, {
      eyes: 'open',
      mouth: 'flat',
      hat: glasses(PAPER),
      look: 3,
      right: [114, 108],
    }),
  ),
  module: stage(
    'blue',
    0,
    // Modular space station built from three snap-together colored pods (solar pod, core dome, lab pod) as one pod clicks in!
    // Core central station dome + left solar module
    rect(128, 76, 48, 36, TEAL, 8),
    rect(128, 52, 48, 18, NAVY, 3),
    rect(182, 70, 48, 48, PAPER, 10),
    circle(206, 94, 14, '#86bed9'),
    // Independent detachable red pod module snapping cleanly into the right port!
    rect(252, 76, 48, 36, CORAL, 8),
    rect(244, 88, 8, 12, GOLD, 2),
    arrow(250, 56, 232, 72, GOLD, 4),
    cat(62, 172, 0.88, { ...GRIN, look: 3, right: [118, 108] }),
  ),
  pun: stage(
    'gold',
    160,
    cat(62, 170, 0.92, {
      eyes: 'sly',
      mouth: 'grin',
      look: 2,
      right: [108, 108],
    }),
    cat(262, 170, 0.92, {
      ...GINGER,
      eyes: 'cry',
      mouth: 'grin',
      tears: true,
      left: [246, 138],
      right: [280, 138],
    }),
    // One sound, two meanings: the animal and the one for a computer
    bubble(160, 40, 136, 58, 100, 88, PAPER),
    mouse(118, 58, 0.9),
    line('M154 37H168M154 45H168', GOLD, 4),
    line('M198 26Q198 16 208 17T218 13', SLATE, 3),
    rect(184, 25, 28, 38, STONE, 14),
    line('M185 41H211M198 26V41', SLATE, 2.5),
    rect(195.5, 30, 5, 9, CORAL, 2.5),
  ),
}
