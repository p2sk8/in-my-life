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
  box,
  house,
  sun,
  crown,
  glasses,
  stage,
  dash,
  book,
  lens,
  bolt,
  fish,
  mug,
  thermometer,
  robot,
  flower,
  leaf,
  butterfly,
  bed,
  fire,
  flag,
  jar,
  page,
} from './art.mjs'
import { dotted, ring, curve } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZBU = {
  emergence: stage(
    'mint',
    0,
    // Bright butterfly emerging upward out of a cracked cocoon on a branch, cat watching in wonder.
    line('M136 138Q210 132 292 122', BARK, 6),
    path(
      'M196 134Q178 112 192 94L204 102L212 92L224 104Q230 120 212 134Z',
      '#b89468',
    ),
    butterfly(208, 62, 1.35, CORAL),
    arrow(208, 94, 208, 76, RED, 4),
    star(170, 44, 0.75, GOLD),
    star(250, 48, 0.85, GOLD),
    cat(74, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [128, 108],
    }),
  ),
  substitution: stage(
    'blue',
    0,
    // Ginger cat stepping off a podium while navy cat steps on, with clean swap arrows overhead.
    rect(82, 134, 84, 22, GOLD, 4),
    cat(108, 136, 0.66, {
      ...GINGER,
      eyes: 'open',
      mouth: 'flat',
      look: -3,
      shadow: false,
    }),
    cat(226, 172, 0.78, { ...HAPPY, look: -3, left: [182, 122] }),
    curve('M106 32Q166 6 222 36', RED, 5),
    tri(212, 30, 226, 40, 224, 24, RED),
    curve('M222 58Q166 80 106 50', TEAL, 5),
    tri(116, 56, 102, 46, 104, 62, TEAL),
  ),
  explicitly: stage(
    'sand',
    0,
    // Cat pointing specifically at one crisp ticked apple item on a clear menu while friend nods.
    rect(118, 20, 86, 108, PAPER, 6),
    circle(144, 48, 9, STONE),
    rect(160, 44, 32, 6, STONE, 3),
    rect(126, 62, 70, 26, '#fff4cc', 5),
    circle(144, 75, 9, RED),
    tick(182, 75, 0.7, SAGE),
    circle(144, 106, 9, STONE),
    rect(160, 102, 32, 6, STONE, 3),
    cat(58, 172, 0.86, { ...HAPPY, look: 3, right: [124, 78] }),
    cat(262, 172, 0.86, { ...GINGER, ...HAPPY, look: -3, left: [208, 116] }),
  ),
  evident: stage(
    'rose',
    0,
    // Spilled red paint bucket with bright red pawprints leading straight to guilty ginger cat!
    at(34, 146, rect(-14, -14, 28, 28, SLATE, 3), 1, 70),
    oval(54, 156, 24, 7, RED),
    each([94, 130, 166, 202], (x) => oval(x, 158, 8, 4, RED)),
    cat(254, 172, 0.88, { ...GINGER, eyes: 'sly', mouth: 'flat', look: -3 }),
    circle(228, 150, 6.5, RED),
    circle(280, 150, 6.5, RED),
    cat(110, 146, 0.72, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [152, 126],
    }),
    lens(168, 136, 0.7, 40),
  ),
  conceptual: stage(
    'lilac',
    0,
    // Two cats sketching connected abstract geometric concept nodes inside a big shared thought bubble.
    cat(64, 172, 0.8, { ...HAPPY, look: 3 }),
    cat(256, 172, 0.8, { ...WHITE, ...HAPPY, look: -3 }),
    thought(160, 48, 186, 76, 118, 92),
    line('M112 48L160 28L208 48L160 68Z', SLATE, 3),
    circle(112, 48, 11, TEAL),
    circle(160, 28, 12, GOLD),
    circle(208, 48, 11, CORAL),
    circle(160, 68, 10, MAUVE),
  ),
  neural: stage(
    'night',
    0,
    // Glowing neuron: star-like soma with dendrites on left, golden axon segments, sparking terminals on right.
    line('M54 58L82 78M44 84L76 88M56 116L82 98', SKY, 4),
    circle(94, 88, 20, TEAL),
    circle(94, 88, 8, '#f6d658'),
    line('M114 88H238', SKY, 4),
    each([132, 166, 200], (x) => rect(x, 80, 24, 16, GOLD, 7)),
    line('M238 88L274 62M238 88L280 88M238 88L274 114', SKY, 4),
    each(
      [
        [276, 62],
        [282, 88],
        [276, 114],
      ],
      ([x, y]) => circle(x, y, 5.5, '#f6d658'),
    ),
    bolt(178, 52, 0.65, '#f6d658'),
    cat(66, 174, 0.72, { ...HAPPY, look: 3 }),
  ),
  chronic: stage(
    'grey',
    0,
    // Sick cat in bed while three monthly calendar pages and a repeat clock hang above (long duration).
    bed(180, 162, 1.05, TEAL),
    cat(144, 152, 0.66, { ...SAD, eyes: 'closed', shadow: false }),
    thermometer(188, 134, 0.6, 20),
    // Three consecutive calendar pages showing months passing
    each(
      [56, 124, 192],
      (x) =>
        rect(x, 20, 48, 46, PAPER, 4) +
        rect(x, 20, 48, 12, RED, 4) +
        rect(x + 8, 40, 32, 4, STONE, 2) +
        rect(x + 8, 50, 24, 4, STONE, 2),
    ),
    arrow(106, 44, 120, 44, NAVY, 3.5),
    arrow(174, 44, 188, 44, NAVY, 3.5),
    clock(272, 44, 22),
  ),
  integral: stage(
    'gold',
    0,
    // Large clockwork frame missing one essential center gear that the cat slots in to make it work.
    rect(136, 26, 154, 122, SLATE, 10),
    rect(146, 36, 134, 102, PAPER, 6),
    // Left and right gears
    circle(176, 86, 20, TEAL),
    circle(176, 86, 7, PAPER),
    circle(250, 86, 20, CORAL),
    circle(250, 86, 7, PAPER),
    // Empty essential center slot
    dotted('M197 86A16 16 0 1 0 229 86A16 16 0 1 0 197 86', RED, 3.5),
    // Cat holding the missing golden gear with arrow into the slot
    cat(66, 172, 0.9, { ...HAPPY, look: 3, right: [122, 104] }),
    circle(128, 92, 16, GOLD),
    circle(128, 92, 6, PAPER),
    curve('M140 74Q180 34 212 66', RED, 4.5),
    tri(204, 62, 214, 72, 216, 56, RED),
  ),
  enzyme: stage(
    'mint',
    0,
    // Classic lock-and-key teal enzyme splitting a matching golden wedge into two bright products.
    path(
      'M168 46A42 42 0 1 0 168 130A42 42 0 0 0 206 106L176 88L206 70A42 42 0 0 0 168 46Z',
      TEAL,
    ),
    tri(182, 88, 214, 70, 214, 106, GOLD),
    arrow(224, 88, 256, 88, RED, 5),
    circle(280, 70, 11, CORAL),
    circle(284, 106, 11, GOLD),
    cat(62, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      hat: glasses(DARK),
      look: 3,
      right: [112, 112],
    }),
  ),
  conception: stage(
    'rose',
    0,
    // Soft glowing spark/seed inside a warm heart-lightbulb at the very first beginning of a new idea.
    cat(76, 172, 0.92, { ...HAPPY, look: 3, right: [128, 114] }),
    thought(210, 72, 140, 96, 128, 108),
    circle(210, 68, 32, '#f6d65844'),
    heart(210, 72, 1.9, CORAL),
    star(210, 70, 0.95, PAPER),
    dash('M210 26V36M168 68H178M242 68H252M180 38l7 7M240 38l-7 7', GOLD, 3.5),
  ),
  ex: stage(
    'sky',
    0,
    // A boxed circle with a bold red arrow bursting OUT OF it, cat stepping out outside the ring.
    circle(98, 92, 52, PAPER),
    ring(98, 92, 52, SLATE, 5),
    arrow(100, 92, 198, 92, RED, 7),
    cat(246, 172, 0.92, { ...GRIN, look: 2, left: [204, 118] }),
    dash('M204 70l10 -6M204 114l10 6', RED, 3.5),
  ),
  ideology: stage(
    'gold',
    0,
    // Three cats marching together each holding its own matching red flag under a shared star cloud.
    thought(160, 34, 140, 44, 160, 68, PAPER),
    star(160, 34, 1.3, RED),
    each(
      [
        [52, {}],
        [146, GINGER],
        [240, BROWN],
      ],
      ([x, f]) =>
        flag(x + 24, 146, 62, RED) +
        cat(x, 174, 0.64, { ...f, ...HAPPY, look: 2, right: [x + 24, 134] }),
    ),
  ),
  sperm: stage(
    'blue',
    0,
    // Clean biology slide: round golden egg cell on right, sleek swimming tailed cells moving toward it.
    circle(238, 90, 42, '#f4d37e'),
    circle(238, 90, 26, '#e8b648'),
    each(
      [
        [146, 62, 12],
        [124, 94, -4],
        [156, 120, -14],
      ],
      ([x, y, t]) =>
        at(
          x,
          y,
          oval(0, 0, 12, 7.5, TEAL) +
            curve('M-12 0Q-24 -10 -36 0T-60 0', TEAL, 3.5),
          1,
          t,
        ),
    ),
    cat(56, 172, 0.84, {
      eyes: 'open',
      mouth: 'smile',
      hat: glasses(DARK),
      look: 3,
    }),
  ),
  quantitative: stage(
    'mint',
    0,
    // Graduated beaker with measurement ticks, ruler, and tall stacked blocks measured by a cat.
    rect(126, 46, 56, 104, '#dcebf2', 6),
    rect(126, 82, 56, 68, TEAL, 4),
    each([64, 82, 100, 118, 136], (y) => line(`M126 ${y}H144`, NAVY, 3)),
    // Tall stacked blocks + ruler on right
    each([0, 1, 2, 3], (i) =>
      rect(206, 124 - i * 24, 42, 22, [GOLD, CORAL, SAGE, SKY][i], 3),
    ),
    rect(260, 44, 16, 106, GOLD, 2),
    each([58, 76, 94, 112, 130], (y) => line(`M260 ${y}H268`, BARK, 2.5)),
    cat(64, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [118, 106],
    }),
  ),
  instability: stage(
    'rose',
    0,
    // Tall precariously wobbling tower of blocks balanced on one tiny triangle tip, cat alarmed!
    tri(188, 152, 204, 124, 220, 152, SLATE),
    at(204, 114, rect(-24, -14, 48, 16, WOOD, 3), 1, -14),
    at(198, 94, rect(-20, -14, 40, 16, CORAL, 3), 1, 16),
    at(208, 74, rect(-18, -14, 36, 16, GOLD, 3), 1, -18),
    at(198, 52, circle(0, 0, 13, TEAL), 1, 0),
    curve('M152 62Q144 82 156 100', RED, 3.5),
    curve('M256 62Q264 82 252 100', RED, 3.5),
    cat(76, 172, 0.9, {
      eyes: 'open',
      brows: 'sad',
      mouth: 'open',
      look: 3,
      left: [34, 112],
      right: [120, 106],
    }),
  ),
  mediate: stage(
    'sand',
    0,
    // Angry ginger cat on left and angry grey cat on right, calm navy cat in the center making peace.
    cat(54, 172, 0.82, {
      ...GINGER,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: 3,
    }),
    bolt(54, 36, 0.55, RED),
    cat(266, 172, 0.82, {
      ...GREY,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: -3,
    }),
    bolt(266, 36, 0.55, RED),
    cat(160, 172, 0.88, {
      ...HAPPY,
      left: [104, 118],
      right: [216, 118],
    }),
    heart(160, 42, 1.3, CORAL),
  ),
  specification: stage(
    'blue',
    0,
    // Detailed architectural blueprint of a house with red measurement arrows and material swatches.
    rect(112, 16, 192, 134, '#2c4f82', 8),
    // White wireframe house plan inside blueprint
    line('M146 112V68H222V112H146M138 68L184 36L230 68', PAPER, 3.5),
    rect(174, 84, 20, 28, '#4f78ad', 2),
    // Red measurement arrows
    arrow(146, 128, 222, 128, CORAL, 3),
    arrow(222, 128, 146, 128, CORAL, 3),
    // Material swatches on the right of the blueprint
    rect(252, 34, 34, 22, '#c97a62', 3),
    rect(252, 66, 34, 22, WOOD, 3),
    rect(252, 98, 34, 22, SKY, 3),
    cat(58, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [108, 114],
    }),
  ),
  computation: stage(
    'lilac',
    0,
    // Sleek computer screen with gears processing input dots into a golden star output, cat typing.
    rect(134, 24, 152, 98, DARK, 8),
    rect(144, 34, 132, 78, '#dcebf2', 4),
    // Gears + calculation inside screen
    circle(184, 72, 18, TEAL),
    circle(184, 72, 7, '#dcebf2'),
    circle(216, 84, 13, GOLD),
    circle(216, 84, 5, '#dcebf2'),
    arrow(234, 72, 256, 72, RED, 4),
    star(260, 50, 0.9, GOLD),
    rect(198, 122, 24, 18, SLATE),
    rect(172, 138, 76, 10, SLATE, 4),
    cat(72, 172, 0.9, { ...HAPPY, look: 3, right: [130, 128] }),
  ),
  variant: stage(
    'green',
    0,
    // Three identical teal flowers in a row and ONE bright red spotted variant highlighted with an arrow.
    flower(52, 150, 58, SKY, 1.3),
    flower(112, 150, 58, SKY, 1.3),
    flower(172, 150, 58, SKY, 1.3),
    flower(238, 150, 58, RED, 1.45),
    arrow(238, 22, 238, 56, RED, 5.5),
    star(268, 66, 0.8, GOLD),
    cat(288, 174, 0.62, { eyes: 'open', mouth: 'open', look: -3 }),
  ),
  evolutionary: stage(
    'sky',
    0,
    // 4-step evolution: swimming fish -> frog/amphibian -> mouse/mammal -> standing smiling cat!
    rect(-1000, 130, 1110, 1200, '#6fa6c4'),
    fish(46, 138, 1.05, GOLD),
    arrow(86, 108, 108, 108, RED, 4),
    // Green frog/amphibian on shore
    oval(134, 140, 18, 12, SAGE),
    circle(126, 128, 5, SAGE),
    circle(140, 128, 5, SAGE),
    circle(126, 128, 2, DARK),
    circle(140, 128, 2, DARK),
    arrow(160, 108, 182, 108, RED, 4),
    // Four-legged small brown creature
    oval(206, 134, 18, 11, WOOD),
    circle(224, 126, 9, WOOD),
    line('M194 140V152M216 140V152', WOOD, 5),
    arrow(236, 108, 254, 108, RED, 4),
    cat(284, 168, 0.74, { ...HAPPY, look: -2 }),
  ),
  collective: stage(
    'sand',
    0,
    // Four varied cats all gripping one thick rope together to pull one huge heavy boulder.
    line('M34 128H232', BARK, 6),
    cat(46, 172, 0.68, { ...GINGER, ...HAPPY, look: -2, right: [62, 128] }),
    cat(96, 172, 0.72, { ...HAPPY, look: -2, right: [112, 128] }),
    cat(146, 172, 0.68, { ...WHITE, ...HAPPY, look: -2, right: [162, 128] }),
    cat(196, 172, 0.68, { ...BROWN, ...HAPPY, look: -2, right: [212, 128] }),
    // Huge rock/crate being pulled
    path('M232 152Q224 106 264 94Q304 102 302 152Z', SLATE),
    arrow(180, 44, 62, 44, RED, 6),
  ),
  arbitrary: stage(
    'lilac',
    0,
    // Blindfolded cat tossing a dart blindly at a chaotic wheel of totally unrelated icons.
    cat(66, 172, 0.88, {
      eyes: 'closed',
      mouth: 'smile',
      look: 3,
      right: [122, 92],
      hat: rect(12, 46, 76, 18, RED, 6),
    }),
    arrow(128, 86, 168, 72, DARK, 4),
    // Spinning wheel of random unrelated slices
    circle(236, 88, 54, PAPER),
    path('M236 88V34A54 54 0 0 1 290 88Z', '#f6d658'),
    path('M236 88H290A54 54 0 0 1 236 142Z', '#a9cbd8'),
    path('M236 88V142A54 54 0 0 1 182 88Z', '#f0b8ae'),
    path('M236 88H182A54 54 0 0 1 236 34Z', '#b9d4bd'),
    star(258, 66, 0.7, RED),
    fish(258, 110, 0.55, NAVY),
    mug(214, 116, 0.55, RED),
    heart(214, 66, 0.7, MAUVE),
  ),
  estimation: stage(
    'gold',
    0,
    // Big jar packed with colorful balls; cat guesses in a thought bubble with wavy equals + ?
    jar(232, 152, 84, 88),
    each(
      [
        [204, 140, RED],
        [222, 140, TEAL],
        [240, 140, GOLD],
        [258, 140, MAUVE],
        [212, 122, SKY],
        [232, 122, CORAL],
        [252, 122, SAGE],
        [204, 104, GOLD],
        [222, 104, RED],
        [242, 104, TEAL],
        [258, 104, CORAL],
        [216, 86, MAUVE],
        [236, 86, SKY],
        [252, 86, GOLD],
      ],
      ([x, y, c]) => circle(x, y, 8.5, c),
    ),
    cat(72, 172, 0.9, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [120, 122],
    }),
    thought(134, 44, 106, 52, 106, 84),
    curve('M98 40Q106 32 114 40T130 40', RED, 4),
    curve('M98 52Q106 44 114 52T130 52', RED, 4),
    circle(150, 46, 7, TEAL),
    circle(166, 46, 7, GOLD),
  ),
  nonlinear: stage(
    'mint',
    0,
    // Graph board with a dramatic twisting S-curve / loop (and small crossed-out straight line).
    rect(16, 18, 200, 130, PAPER, 8),
    line('M34 134H202M34 134V32', SLATE, 3.5),
    curve('M42 124Q78 24 116 96T196 42', RED, 5.5),
    each(
      [
        [42, 124],
        [82, 68],
        [116, 96],
        [156, 102],
        [196, 42],
      ],
      ([x, y]) => circle(x, y, 5, NAVY),
    ),
    // Small crossed-out straight line badge in top-left of board
    line('M46 52L74 36', STONE, 3),
    cross(60, 44, 0.65, RED),
    cat(268, 172, 0.88, {
      eyes: 'open',
      mouth: 'open',
      look: -3,
      left: [222, 114],
    }),
  ),
  deviation: stage(
    'blue',
    0,
    // Five dots aligned along a dashed center mean line, except ONE red dot jumping way off!
    rect(16, 20, 200, 128, PAPER, 8),
    dotted('M28 106H204', SLATE, 3.5),
    each([44, 78, 146, 180], (x) => circle(x, 106, 8, TEAL)),
    // Deviant outlier dot way up high
    circle(112, 42, 10, RED),
    arrow(112, 96, 112, 56, RED, 4.5),
    cat(268, 172, 0.88, {
      eyes: 'open',
      mouth: 'open',
      look: -3,
      left: [222, 110],
    }),
  ),
  morphology: stage(
    'green',
    0,
    // Three structure study cards on a board: leaf shape, butterfly form, and 3-part word blocks.
    rect(14, 24, 62, 92, PAPER, 6),
    leaf(45, 96, 1.5, 0, SAGE),
    rect(82, 24, 62, 92, PAPER, 6),
    butterfly(113, 68, 1.15, CORAL),
    rect(150, 24, 66, 92, PAPER, 6),
    rect(156, 62, 14, 18, SKY, 3),
    rect(173, 62, 22, 18, GOLD, 3),
    rect(198, 62, 14, 18, RED, 3),
    cat(268, 172, 0.88, { ...HAPPY, look: -3, left: [226, 114] }),
    lens(216, 100, 0.78, 35),
  ),
  thereby: stage(
    'sand',
    0,
    // Cause-and-effect bridge: watering a seed (left) -> bold golden arrow -> tall flowers blooming (right)!
    rect(16, 26, 94, 104, PAPER, 8),
    oval(63, 112, 10, 6, BARK),
    // Watering drops falling onto seed
    path('M56 72Q63 86 56 90Q49 86 56 72Z', TEAR),
    path('M72 64Q79 78 72 82Q65 78 72 64Z', TEAR),
    arrow(120, 78, 198, 78, RED, 6),
    rect(208, 26, 96, 104, PAPER, 8),
    flower(238, 118, 46, CORAL, 1.15),
    flower(274, 118, 56, GOLD, 1.2),
    cat(158, 174, 0.66, { ...HAPPY, look: 3 }),
  ),
  syntax: stage(
    'blue',
    0,
    // Sentence parse tree on a board: root node branching down to structured colored phrase blocks.
    rect(16, 16, 200, 134, PAPER, 8),
    line(
      'M116 38L72 72M116 38L160 72M72 72L48 112M72 72L96 112M160 72L136 112M160 72L184 112',
      SLATE,
      3.5,
    ),
    circle(116, 38, 11, NAVY),
    circle(72, 72, 10, TEAL),
    circle(160, 72, 10, GOLD),
    rect(36, 112, 24, 16, SKY, 3),
    rect(84, 112, 24, 16, CORAL, 3),
    rect(124, 112, 24, 16, SAGE, 3),
    rect(172, 112, 24, 16, MAUVE, 3),
    cat(268, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
      left: [222, 106],
    }),
  ),
  defect: stage(
    'grey',
    0,
    // Conveyor belt with two perfect teal mugs and one cracked/leaking mug marked with red arrow + cross.
    rect(108, 134, 200, 16, DARK, 6),
    each([132, 180, 228, 276], (x) => circle(x, 142, 4, STONE)),
    mug(140, 134, 1.1, TEAL),
    mug(204, 134, 1.1, TEAL),
    // Defective cracked mug on the right
    mug(268, 134, 1.1, TEAL),
    line('M262 114L268 122L264 130', DARK, 2.5),
    path('M264 136Q268 144 264 146Q260 144 264 136Z', TEAR),
    arrow(268, 56, 268, 92, RED, 5),
    cross(268, 36, 0.9, RED),
    cat(60, 172, 0.88, { ...SAD, eyes: 'open', look: 3, right: [112, 114] }),
  ),
  sufficiently: stage(
    'mint',
    0,
    // Glass tank filled cleanly up past the green target line with a big tick so the cat smiles.
    rect(144, 34, 88, 116, PAPER, 8),
    rect(148, 64, 80, 82, SKY, 4),
    dotted('M134 72H242', SAGE, 4),
    tick(260, 72, 1.2, SAGE),
    cat(74, 172, 0.92, { ...HAPPY, look: 3, right: [132, 104] }),
  ),
  valid: stage(
    'gold',
    0,
    // Official paper certificate with a bright red wax seal ribbon and bold green checkmark.
    rect(134, 22, 138, 126, PAPER, 6),
    rect(152, 40, 86, 7, STONE, 3),
    rect(152, 56, 102, 7, STONE, 3),
    rect(152, 72, 74, 7, STONE, 3),
    // Red seal + ribbons + green check
    path('M226 112L218 140L228 134L236 140Z', RED),
    path('M240 112L248 140L238 134L230 140Z', RED),
    circle(233, 108, 16, RED),
    star(233, 108, 0.75, GOLD),
    tick(174, 112, 1.4, SAGE),
    cat(68, 172, 0.92, { ...GRIN, look: 3, right: [128, 104] }),
  ),
  interface: stage(
    'blue',
    0,
    // Cat on left and robot on right exchanging data dots across a glowing shared central screen boundary.
    cat(64, 172, 0.84, { ...HAPPY, look: 3, right: [126, 106] }),
    robot(258, 168, 0.86),
    // Glowing shared boundary panel in the center
    rect(140, 32, 40, 112, '#eef7fb', 8),
    `<rect x="140" y="32" width="40" height="112" rx="8" fill="none" stroke="${TEAL}" stroke-width="5"/>`,
    arrow(114, 68, 206, 68, RED, 4.5),
    arrow(206, 104, 114, 104, TEAL, 4.5),
  ),
  acute: stage(
    'rose',
    0,
    // Sharp sudden red lightning burst and max-red thermometer as cat clutches its head in sharp pain.
    cat(108, 172, 0.94, {
      eyes: 'cry',
      brows: 'angry',
      mouth: 'open',
      left: [58, 92],
      right: [158, 92],
    }),
    bolt(108, 36, 0.9, RED),
    bolt(66, 56, 0.6, GOLD),
    bolt(152, 56, 0.6, GOLD),
    // Thermometer pegged all the way to hot red at top
    thermometer(246, 126, 1.35),
    dash('M268 78l12 -6M272 92h12M268 106l12 6', RED, 4),
  ),
  utility: stage(
    'sky',
    0,
    // House connected to three bright public utility supplies: water drop, electricity bolt, gas flame.
    house(240, 152, 1.35, PAPER, TEAL),
    // Three utility pipes/lines feeding into the house from the left
    line('M66 56H172L196 92', TEAR, 5),
    circle(48, 56, 18, PAPER),
    path('M48 44Q56 58 48 64Q40 58 48 44Z', TEAR),
    line('M66 102H188', GOLD, 5),
    circle(48, 102, 18, PAPER),
    bolt(48, 102, 0.45, GOLD),
    line('M66 146H196', CORAL, 5),
    circle(48, 146, 18, PAPER),
    fire(48, 158, 0.38),
    cat(126, 174, 0.66, { ...HAPPY, look: 3 }),
  ),
  complement: stage(
    'lilac',
    0,
    // Large golden circle missing a pie slice, while the exact matching teal wedge slides in to complete it.
    path('M206 90L248 56A54 54 0 1 0 248 124Z', GOLD),
    path('M264 90L302 58A48 48 0 0 1 302 122Z', TEAL),
    arrow(294, 90, 248, 90, RED, 5),
    cat(72, 172, 0.92, { ...HAPPY, look: 3, right: [130, 108] }),
    star(206, 22, 0.85, GOLD),
  ),
  verbal: stage(
    'mint',
    0,
    // Left: cat speaking with sound waves and green tick; Right: written page crossed out with red X.
    cat(74, 172, 0.88, { eyes: 'open', mouth: 'open', look: 3 }),
    curve('M124 92Q136 106 124 120', TEAL, 4),
    curve('M138 82Q156 106 138 130', TEAL, 4),
    tick(116, 48, 1.2, SAGE),
    // Written page crossed out on the right
    page(246, 98, 62, 78, 0),
    cross(246, 98, 2.2, RED),
  ),
  aggregate: stage(
    'gold',
    0,
    // Three small coin piles on left merging via arrows into one giant total coin stack on right.
    stack(44, 62, 2),
    stack(44, 108, 3),
    stack(44, 152, 2),
    arrow(72, 54, 128, 86, RED, 4.5),
    arrow(72, 100, 128, 96, RED, 4.5),
    arrow(72, 144, 128, 108, RED, 4.5),
    // Giant combined mountain of coins
    stack(158, 152, 8),
    stack(188, 152, 11),
    stack(218, 152, 7),
    cat(272, 172, 0.86, { ...GRIN, look: -3, left: [230, 112] }),
  ),
  corpus: stage(
    'sand',
    0,
    // Giant archive bookcase packed with colorful bound volumes of texts examined with a lens.
    rect(122, 18, 176, 134, BARK, 6),
    each([26, 68, 110], (y) => rect(130, y, 160, 34, '#e9dcc6', 2)),
    each([0, 1, 2], (row) =>
      each([0, 1, 2, 3, 4, 5, 6, 7], (i) =>
        rect(
          136 + i * 19,
          30 + row * 42,
          15,
          30,
          [RED, TEAL, GOLD, NAVY, CORAL, SAGE, MAUVE, SKY][(i + row * 3) % 8],
          2,
        ),
      ),
    ),
    cat(62, 172, 0.9, { ...HAPPY, look: 3, right: [112, 108] }),
    lens(134, 92, 0.82, 42),
  ),
  gradient: stage(
    'sky',
    0,
    // Steep hillside ramp with a red right-triangle slope diagram and cat hiking up the incline.
    path('M24 152L276 42V152Z', SAGE),
    dotted('M84 126H214V69', RED, 4),
    line('M84 126L214 69', RED, 5),
    cat(164, 104, 0.56, { ...HAPPY, look: 3, shadow: false }),
    arrow(58, 62, 134, 28, NAVY, 5),
  ),
  methodology: stage(
    'blue',
    0,
    // Open manual/board showing 3 ordered tool-step boxes (wrench -> ruler -> lens) with arrows.
    rect(116, 22, 188, 122, PAPER, 8),
    // Step 1: gear/tool
    rect(130, 48, 44, 52, '#edf3f8', 6),
    circle(152, 74, 12, TEAL),
    circle(152, 74, 5, PAPER),
    arrow(176, 74, 190, 74, RED, 3.5),
    // Step 2: checklist
    rect(192, 48, 44, 52, '#edf3f8', 6),
    tick(214, 74, 0.85, SAGE),
    arrow(238, 74, 250, 74, RED, 3.5),
    // Step 3: gold star result
    rect(252, 48, 42, 52, '#fff5d6', 6),
    star(273, 74, 1, GOLD),
    // Step dots underneath
    circle(152, 118, 5, TEAL),
    circle(214, 118, 5, SAGE),
    circle(273, 118, 5, GOLD),
    cat(60, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [112, 112],
    }),
  ),
}
