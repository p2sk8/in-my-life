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
  sun,
  crown,
  glasses,
  topHat,
  chefHat,
  SUIT,
  stage,
  dash,
  door,
  book,
  closed,
  page,
  cake,
  mug,
  bowl,
  flower,
  leaf,
  bird,
  ladder,
  flag,
  hill,
  mic,
  lens,
  cloud,
  rain,
  cap,
  text,
  thermometer,
} from './art.mjs'
import { dotted, ring, curve, note, pine, umbrellaUp, straw } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCG = {
  clearly: stage(
    'sky',
    0,
    // Window frame: left pane is misty fogged grey; right pane wiped spotless revealing a crisp blue sky, mountain and sun!
    rect(96, 22, 188, 114, BARK, 6),
    // Left foggy pane
    rect(104, 30, 82, 98, '#c5d0dc', 2),
    oval(146, 86, 28, 18, '#d9e1e9'),
    line('M120 60Q145 50 170 60M116 98Q145 90 174 98', '#eef3f7', 5),
    // Right crystal-clear pane
    rect(194, 30, 82, 98, '#bfe3f7', 2),
    sun(252, 52, 11),
    tri(198, 128, 232, 74, 272, 128, '#6e8ea8'),
    tri(222, 90, 232, 74, 242, 90, PAPER),
    star(212, 48, 0.7, GOLD),
    // Cloth wiping the clear pane
    cat(58, 172, 0.88, { ...GRIN, look: 3, right: [184, 96] }),
    oval(188, 92, 14, 10, '#fff2b8'),
  ),
  review: stage(
    'sand',
    0,
    // Cat critic in glasses closely inspecting a framed landscape painting on an easel while checking notes on a clipboard!
    rect(176, 26, 98, 78, WOOD, 5),
    rect(184, 34, 82, 62, '#dcebf2', 2),
    sun(242, 52, 8),
    tree(208, 94, 0.56, SAGE),
    line('M196 104L188 152M254 104L262 152', BARK, 4.5),
    cat(82, 172, 0.9, {
      eyes: 'open',
      mouth: 'flat',
      hat: glasses(DARK),
      look: 3,
      left: [42, 126],
      right: [148, 92],
    }),
    lens(156, 74, 0.95, 22),
    // Clipboard held in left paw
    rect(18, 102, 34, 44, WOOD, 4),
    rect(22, 108, 26, 34, PAPER, 2),
    tick(30, 118, 0.45, SAGE),
    tick(30, 132, 0.45, SAGE),
  ),
  depend: stage(
    'green',
    0,
    // Small ginger kitten crossing stepping stones over a stream, holding tightly onto the bigger navy cat's steady arm!
    rect(-1000, 148, 2320, 1200, '#6fa6c4'),
    oval(84, 158, 30, 10, STONE),
    oval(162, 162, 26, 9, STONE),
    oval(238, 158, 32, 10, STONE),
    // Bigger supportive navy cat standing solidly on the right bank stone
    cat(226, 160, 0.9, { ...HAPPY, look: -3, left: [148, 120] }),
    // Smaller kitten balancing carefully while gripping the navy cat's paw for support
    cat(108, 162, 0.66, {
      ...GINGER,
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [148, 120],
    }),
    heart(164, 72, 0.95, CORAL),
  ),
  purpose: stage(
    'mint',
    0,
    // Cat happily planting a small seed in soil while picturing its clear goal: a tall blooming apple tree!
    rect(22, 134, 68, 22, BARK, 6),
    circle(56, 134, 5.5, '#e8c47a'),
    leaf(56, 132, 0.56, -22, SAGE),
    leaf(56, 132, 0.56, 24, SAGE),
    cat(126, 172, 0.84, { ...HAPPY, look: 3, left: [80, 128] }),
    thought(234, 64, 120, 90, 162, 102, PAPER),
    tree(234, 102, 0.9, SAGE),
    circle(222, 54, 5, RED),
    circle(244, 60, 5, RED),
    circle(232, 42, 5, RED),
  ),
  department: stage(
    'blue',
    0,
    // Cutaway building divided into 3 distinct rooms (books, clothes/hat, bakery) with the bakery division highlighted!
    rect(36, 24, 248, 128, SLATE, 6),
    // Room 1: Books (top-left)
    rect(44, 32, 74, 54, '#e8edf4', 3),
    closed(81, 78, 44, NAVY),
    closed(81, 68, 40, RED),
    // Room 2: Clothes/Hats (top-middle)
    rect(124, 32, 72, 54, '#e8edf4', 3),
    at(
      160,
      62,
      path('M-16 8Q-14 -10 0 -10Q14 -10 16 8Z', TEAL) + oval(0, 8, 22, 4, TEAL),
      1,
    ),
    // Room 3: Highlighted Cake/Food department (right, glowing gold border)
    rect(202, 32, 74, 112, '#fff7dc', 3),
    `<rect x="202" y="32" width="74" height="112" rx="3" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
    cake(239, 72, 0.54),
    cat(239, 144, 0.44, { ...HAPPY, hat: chefHat, shadow: false }),
    // Lower left rooms
    rect(44, 92, 152, 52, '#e8edf4', 3),
    cat(98, 144, 0.42, { ...GINGER, ...HAPPY, shadow: false }),
    cat(154, 144, 0.42, { ...GREY, ...HAPPY, shadow: false }),
  ),
  item: stage(
    'sand',
    0,
    // Wooden shelf displaying several distinct objects (book, apple, box), while cat lifts ONE mug individually!
    table(202, 166, 168, 46, WOOD),
    closed(148, 118, 36, NAVY),
    circle(202, 110, 11, RED),
    leaf(206, 98, 0.36, 30, SAGE),
    box(254, 120, 32, 26, GOLD),
    // The one distinct item lifted clearly above the rest
    mug(168, 72, 1.1, TEAL),
    ring(168, 61, 24, GOLD, 3.5),
    cat(74, 172, 0.88, { ...HAPPY, look: 3, right: [134, 92] }),
  ),
  prove: stage(
    'lilac',
    0,
    // Detective cat holding up a magnifying glass over muddy prints leading straight to a muddy boot, convincing a friend!
    oval(134, 152, 11, 5.5, BARK),
    oval(162, 146, 11, 5.5, BARK),
    oval(190, 150, 11, 5.5, BARK),
    // Muddy boot right beside the footprints
    path('M204 114H222V140H236Q244 140 244 150H204Z', BARK),
    rect(202, 148, 44, 6, DARK, 2),
    lens(158, 112, 0.85, -28),
    cat(66, 172, 0.86, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [134, 116],
    }),
    // Surprised friend standing on ground realizing the proof is solid
    cat(276, 172, 0.76, { ...GINGER, eyes: 'open', mouth: 'open', look: -3 }),
    circle(276, 46, 12, '#f6d658'),
    rect(272, 57, 8, 5, SLATE, 2),
  ),
  anyone: stage(
    'mint',
    0,
    // Big wide-open welcoming doorway with four completely different cats arriving happily from every side!
    rect(128, 34, 64, 116, '#fff8de', 4),
    door(160, 150, 56, 108, '#f6d658'),
    rect(134, 44, 52, 106, '#fff8de', 2),
    cat(50, 172, 0.72, { ...GREY, ...HAPPY, hat: glasses(DARK), look: 3 }),
    cat(102, 172, 0.56, { ...GINGER, ...GRIN, look: 3 }),
    cat(218, 172, 0.66, { ...WHITE, ...HAPPY, look: -3 }),
    cat(272, 172, 0.78, { ...HAPPY, hat: cap(RED), look: -3 }),
  ),
  method: stage(
    'gold',
    0,
    // Chef cat following a clear 3-step recipe chart on the wall (1: bowl -> 2: oven/pan -> 3: finished cake)!
    rect(112, 22, 188, 72, PAPER, 8),
    // Step 1: Mixing bowl
    bowl(144, 72, 34, TEAL, '#f6e1a8'),
    arrow(168, 58, 184, 58, RED, 3.5),
    // Step 2: Little oven with glow
    rect(192, 42, 34, 32, SLATE, 4),
    rect(198, 50, 22, 16, '#f6d658', 2),
    arrow(232, 58, 248, 58, RED, 3.5),
    // Step 3: Cake
    cake(274, 74, 0.54),
    // Cat baking happily at table below
    table(206, 168, 124, 40, WOOD),
    bowl(186, 128, 34, TEAL, '#f6e1a8'),
    cake(238, 128, 0.58),
    cat(62, 172, 0.88, { ...HAPPY, hat: chefHat, look: 3, right: [120, 102] }),
  ),
  analysis: stage(
    'blue',
    0,
    // Cat scientist with magnifying glass studying a clock laid out in neatly separated gears and parts on a lab desk!
    table(206, 168, 164, 48, WOOD),
    rect(134, 106, 144, 14, PAPER, 2),
    // Clock housing + separated spring, hand, gear parts laid out neatly on the table
    ring(162, 76, 20, NAVY, 4),
    circle(208, 86, 12, GOLD),
    circle(208, 86, 5, '#dfe7ef'),
    circle(244, 74, 9, TEAL),
    circle(244, 74, 3.5, '#dfe7ef'),
    line('M258 96L274 80M258 96H276', RED, 3.5),
    lens(208, 86, 1.05, 32),
    cat(66, 172, 0.9, {
      eyes: 'open',
      mouth: 'flat',
      hat: glasses(DARK),
      look: 3,
      right: [134, 106],
    }),
  ),
  statement: stage(
    'sand',
    0,
    // Suited cat standing formally behind a wooden podium with microphone and prepared paper, speaking to listening cats!
    cat(108, 134, 0.78, {
      ...SUIT,
      eyes: 'open',
      mouth: 'open',
      look: 3,
      shadow: false,
    }),
    // Wooden podium in front of speaker
    rect(72, 106, 72, 12, BARK, 3),
    rect(82, 118, 52, 52, WOOD, 3),
    mic(134, 96, 0.85, -18),
    bubble(184, 42, 92, 44, 142, 74, PAPER),
    text(150, 32, [68, 52, 62], 9, SLATE, 4),
    // Two listening cats sitting attentively on the right
    cat(218, 172, 0.68, { ...GINGER, eyes: 'open', mouth: 'flat', look: -3 }),
    cat(272, 172, 0.68, { ...GREY, eyes: 'open', mouth: 'flat', look: -3 }),
  ),
  advantage: stage(
    'green',
    0,
    // Tall apple tree: ginger cat hops far short on the left while navy cat climbs a sturdy ladder and picks apples easily!
    tree(162, 152, 1.55, SAGE),
    circle(138, 66, 6.5, RED),
    circle(166, 54, 6.5, RED),
    circle(188, 72, 6.5, RED),
    // Left cat jumping and falling short
    cat(74, 156, 0.74, {
      ...GINGER,
      ...SAD,
      eyes: 'open',
      look: 3,
      right: [106, 102],
    }),
    dash('M74 164V172', SLATE, 3),
    // Right cat standing high on a ladder effortlessly reaching the red apples!
    ladder(224, 154, 90, -10),
    cat(232, 124, 0.68, { ...GRIN, look: -3, left: [192, 74], shadow: false }),
  ),
  mile: stage(
    'sky',
    0,
    // Long winding country road stretching to distant hills lined with white milestone marker posts as a cat jogs along!
    hill(246, 150, 120, 74, '#8db097'),
    hill(152, 150, 110, 56, '#a5c2ab'),
    // Winding perspective road
    path(
      'M-10 176Q120 148 184 142Q240 136 296 134L312 136Q244 146 184 158Q114 172 60 184Z',
      '#d8cfc0',
    ),
    // Three spaced milestone posts receding into distance
    rect(118, 124, 16, 26, PAPER, 4),
    rect(118, 124, 16, 7, RED, 3),
    rect(188, 124, 12, 20, PAPER, 3),
    rect(188, 124, 12, 5, RED, 2),
    rect(244, 124, 9, 14, PAPER, 2),
    rect(244, 124, 9, 4, RED, 1),
    // Jogging cat passing the first milestone
    cat(68, 172, 0.84, {
      ...GRIN,
      look: 3,
      kick: true,
      left: [30, 122],
      right: [106, 116],
    }),
  ),
  ability: stage(
    'gold',
    0,
    // Skilled happy cat smoothly juggling three colorful balls in a neat arc above its paws!
    curve('M102 92Q160 12 218 92', '#d9c698', 3),
    circle(118, 56, 11, RED),
    circle(160, 32, 11, TEAL),
    circle(202, 56, 11, GOLD),
    star(96, 40, 0.75, GOLD),
    star(224, 40, 0.75, GOLD),
    cat(160, 172, 0.9, {
      ...GRIN,
      left: [104, 108],
      right: [216, 108],
    }),
  ),
  unit: stage(
    'rose',
    0,
    // Tidy brick wall built from identical rectangular blocks, with ONE single block lifted cleanly out into the cat's paw!
    each([0, 1, 2, 3], (r) =>
      each([0, 1, 2, 3], (c) => {
        if (r === 3 && c === 1) return ''
        return rect(
          138 + c * 38,
          134 - r * 22,
          34,
          18,
          (r + c) % 2 ? '#c97a62' : '#d68a72',
          3,
        )
      }),
    ),
    // Highlighted single unit block lifted neatly above the empty gap
    rect(176, 30, 34, 18, GOLD, 3),
    arrow(193, 52, 193, 66, RED, 3.5),
    cat(72, 172, 0.88, { ...HAPPY, look: 3, right: [130, 96] }),
  ),
  quickly: stage(
    'sky',
    0,
    // Cat zooming past a tiny snail with bright speed lines streaming behind it and a fast clock overhead!
    // Tiny slow snail on bottom-left
    oval(54, 162, 16, 6, '#d9b589'),
    circle(52, 152, 10, BARK),
    circle(52, 152, 5, WOOD),
    // Bold horizontal speed streaks trailing behind the sprinting cat
    line('M36 92H118M52 112H128M28 130H104', '#7fa8c4', 4.5),
    clock(268, 44, 22),
    dash('M240 44H226M244 28l-10 -8', RED, 3.5),
    cat(196, 172, 0.86, {
      ...GRIN,
      look: 3,
      kick: true,
      left: [148, 118],
      right: [248, 106],
    }),
  ),
  agreement: stage(
    'mint',
    0,
    // Two smiling cats shaking paws warmly across a signed contract paper on a desk with matching nods!
    table(160, 172, 136, 44, WOOD),
    page(160, 122, 38, 22, 0),
    tick(160, 122, 0.65, SAGE),
    cat(86, 172, 0.84, { ...HAPPY, look: 3, right: [158, 106] }),
    cat(234, 172, 0.84, { ...GINGER, ...HAPPY, look: -3, left: [162, 106] }),
    heart(160, 44, 1.1, CORAL),
  ),
  solution: stage(
    'gold',
    0,
    // Almost-completed jigsaw puzzle board with the cat happily placing the final gleaming golden piece into the gap!
    rect(134, 44, 144, 102, PAPER, 8),
    // Three completed jigsaw quadrants
    rect(144, 54, 58, 38, TEAL, 4),
    circle(202, 73, 9, TEAL),
    rect(144, 98, 58, 38, SAGE, 4),
    circle(173, 98, 9, SAGE),
    rect(208, 98, 58, 38, CORAL, 4),
    circle(208, 117, 9, CORAL),
    // Empty dark slot top-right where final piece fits
    rect(208, 54, 58, 38, '#e3d9c5', 4),
    // Final gleaming golden piece hovering right above the slot
    rect(218, 16, 48, 30, GOLD, 4),
    arrow(242, 48, 242, 64, RED, 3.5),
    cat(66, 172, 0.9, { ...GRIN, look: 3, right: [130, 96] }),
  ),
  capital: stage(
    'lilac',
    0,
    // Country landscape with two modest little cottages on the sides and one grand crowned palace/hall shining in the center!
    house(48, 150, 0.72, PAPER, SLATE),
    house(272, 150, 0.72, PAPER, SLATE),
    // Grand central domed capital building with golden crown glow
    rect(108, 86, 104, 64, '#efe4cc', 4),
    path('M124 86Q160 36 196 86Z', GOLD),
    each([120, 142, 168, 190], (x) => rect(x, 96, 10, 54, PAPER)),
    rect(100, 144, 120, 8, '#d8c5a0', 2),
    star(160, 26, 1.1, GOLD),
    cat(160, 174, 0.56, { ...HAPPY }),
  ),
  serious: stage(
    'grey',
    0,
    // Focused cat in glasses sitting behind a chessboard desk with deep concentrated brows thinking through every move!
    cat(168, 138, 0.84, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      hat: glasses(DARK),
      look: 2,
      left: [116, 120],
      right: [220, 120],
      shadow: false,
    }),
    table(168, 172, 192, 46, WOOD),
    // Chessboard on table
    rect(104, 112, 128, 14, BARK, 2),
    each([0, 1, 2, 3, 4, 5], (i) =>
      rect(110 + i * 20, 114, 18, 10, i % 2 ? DARK : PAPER, 1),
    ),
    // Chess pieces
    rect(134, 96, 10, 18, PAPER, 3),
    circle(139, 93, 6, PAPER),
    rect(194, 96, 10, 18, DARK, 3),
    circle(199, 93, 6, DARK),
  ),
  degree: stage(
    'blue',
    0,
    // Split measurement card: left shows a thermometer with scale ticks & sun; right shows a protractor angle arc with ticks!
    // Left: Temperature scale
    rect(24, 24, 124, 128, PAPER, 10),
    thermometer(74, 122, 1.35),
    each([56, 72, 88, 104], (y) => line(`M94 ${y}H108`, SLATE, 3)),
    sun(118, 56, 11),
    // Right: Angle protractor arc
    rect(172, 24, 124, 128, PAPER, 10),
    line('M192 128H278M192 128L254 54', NAVY, 4.5),
    path('M232 128A40 40 0 0 0 218 97', 'none'),
    `<path d="M236 128A44 44 0 0 0 220 94" fill="none" stroke="${RED}" stroke-width="4.5"/>`,
    circle(244, 98, 4, RED),
    cat(160, 174, 0.56, { ...HAPPY }),
  ),
  movement: stage(
    'rose',
    0,
    // Music conductor cat before a grand musical score divided into 3 clear sections (movements), the 2nd highlighted in gold!
    rect(96, 26, 204, 86, PAPER, 8),
    // Highlighted middle section (one movement)
    rect(164, 30, 68, 78, '#fff2c2', 4),
    // Horizontal staff lines
    each([48, 60, 72, 84], (y) => line(`M108 ${y}H288`, STONE, 2)),
    // Vertical section divider bars
    line('M164 38V98M232 38V98', DARK, 3.5),
    // Notes in each section
    note(132, 68, SLATE, 0.85),
    note(188, 56, RED, 0.95),
    note(212, 74, RED, 0.95),
    note(260, 62, SLATE, 0.85),
    // Cat conductor holding baton
    cat(58, 172, 0.86, { ...SUIT, ...HAPPY, look: 3, right: [110, 110] }),
    line('M110 110L148 86', BARK, 3.5),
  ),
  treat: stage(
    'sky',
    0,
    // Caring navy cat gently sharing its umbrella and offering a warm mug to a ginger cat in the rain!
    cloud(62, 26, SLATE, 0.72),
    cloud(258, 26, SLATE, 0.72),
    rain([
      [48, 48],
      [76, 58],
      [244, 48],
      [272, 58],
    ]),
    umbrellaUp(176, 70, 1.12, RED),
    cat(120, 172, 0.8, { ...HAPPY, look: 3, right: [170, 126] }),
    cat(232, 172, 0.78, { ...GINGER, ...HAPPY, look: -3, left: [186, 128] }),
    mug(176, 144, 0.84, GOLD),
    heart(176, 92, 0.9, CORAL),
  ),
  treatment: stage(
    'lilac',
    0,
    // Two framed panels comparing how someone acts toward another: gentle gift-giving (left) vs coldly turning away (right)!
    // Left panel: Warm, kind treatment
    rect(16, 20, 134, 144, PAPER, 10),
    rect(16, 20, 134, 10, SAGE, 5),
    cat(56, 154, 0.62, { ...HAPPY, look: 3, right: [86, 126], shadow: false }),
    flower(88, 136, 16, CORAL, 0.75),
    cat(116, 154, 0.62, { ...GINGER, ...GRIN, look: -3, shadow: false }),
    heart(84, 48, 0.9, CORAL),
    // Right panel: Cold, unkind treatment
    rect(170, 20, 134, 144, PAPER, 10),
    rect(170, 20, 134, 10, SLATE, 5),
    cat(210, 154, 0.62, {
      ...GREY,
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: -3,
      shadow: false,
    }),
    cat(268, 154, 0.62, {
      ...GINGER,
      ...SAD,
      eyes: 'open',
      look: -3,
      shadow: false,
    }),
    cloud(240, 48, SLATE, 0.42),
  ),
  worth: stage(
    'gold',
    0,
    // Brass balance scale on a counter: a sparkling red diamond on the left pan equals a tall stack of gold coins on the right!
    table(194, 172, 184, 34, WOOD),
    // Balance scale pillar & level beam
    rect(190, 56, 8, 82, BARK, 2),
    rect(172, 132, 44, 8, BARK, 2),
    line('M124 68H264', GOLD, 5),
    // Left pan with faceted ruby gem
    line('M124 68L112 104M124 68L136 104', SLATE, 2),
    path('M102 104H146Q140 116 124 116Q108 116 102 104Z', GOLD),
    path('M112 88L124 74L136 88L124 104Z', RED),
    star(140, 74, 0.6, GOLD),
    // Right pan with equal stack of gold coins
    line('M264 68L252 104M264 68L276 104', SLATE, 2),
    path('M242 104H286Q280 116 264 116Q248 116 242 104Z', GOLD),
    stack(264, 104, 4),
    cat(60, 172, 0.88, { ...HAPPY, look: 3, right: [108, 122] }),
  ),
  natural: stage(
    'green',
    0,
    // Untouched wild forest waterfall tumbling over mossy rocks into a clear pool with pines, wildflowers and singing bird!
    sun(272, 34, 14),
    pine(64, 148, 1.15, '#5f8a6c'),
    pine(264, 148, 1.1, SAGE),
    // Rocky cliff & cascading waterfall
    path('M124 148V56Q166 44 214 58V148Z', '#8c96a6'),
    rect(152, 58, 34, 92, '#86bed9', 6),
    line('M162 66V138M176 74V142', PAPER, 3),
    oval(169, 152, 62, 14, '#6fa6c4'),
    bird(116, 46, 0.9, SKY, '#6f9cb8'),
    flower(98, 152, 24, CORAL, 0.85),
    cat(230, 172, 0.68, { ...HAPPY, look: -3 }),
  ),
  express: stage(
    'rose',
    0,
    // Joyful cat painting its inner feelings onto an easel canvas — bright heart and sun blooming right out of its mind!
    rect(176, 36, 94, 80, WOOD, 5),
    rect(184, 44, 78, 64, PAPER, 3),
    heart(210, 76, 1.15, CORAL),
    sun(242, 66, 9),
    line('M194 116L186 154M252 116L260 154', BARK, 4.5),
    cat(88, 172, 0.9, { ...GRIN, look: 3, right: [172, 92] }),
    // Paintbrush in paw
    line('M164 96L184 82', BARK, 4),
    circle(186, 80, 5, CORAL),
    note(136, 46, MAUVE, 0.9),
  ),
  indicate: stage(
    'sky',
    0,
    // Cat park guide standing by a wooden trail signpost pointing decisively toward a sunny mountain path on the right!
    rect(144, 62, 10, 90, BARK, 2),
    path('M132 70H194L210 82L194 94H132Z', WOOD),
    arrow(146, 82, 188, 82, PAPER, 4),
    hill(258, 150, 104, 72, '#7d9cb3', PAPER),
    sun(274, 42, 12),
    cat(76, 172, 0.9, { ...HAPPY, look: 3, right: [134, 108] }),
  ),
  potential: stage(
    'mint',
    0,
    // Tiny planted acorn sprout in soil on the left, with a luminous thought cloud above picturing a towering oak tree!
    rect(52, 134, 68, 22, BARK, 6),
    oval(86, 134, 8, 6, WOOD),
    leaf(86, 130, 0.55, -20, SAGE),
    leaf(86, 130, 0.55, 22, SAGE),
    // Ascending glowing potential cloud showing the giant tree it can become
    thought(224, 68, 132, 98, 118, 114, PAPER),
    tree(224, 110, 1.05, SAGE),
    star(178, 42, 0.8, GOLD),
    star(270, 44, 0.8, GOLD),
    cat(144, 172, 0.72, { ...GRIN, look: -2 }),
  ),
  relation: stage(
    'blue',
    0,
    // Two neighboring island towns with different flags linked by an arched bridge where two cats greet each other warmly!
    rect(-1000, 146, 2320, 1200, '#6fa6c4'),
    // Left island + red flag
    path('M-10 156Q48 128 106 156Z', SAGE),
    house(44, 142, 0.7, PAPER, RED),
    flag(74, 142, 34, RED),
    // Right island + gold flag
    path('M214 156Q272 128 330 156Z', SAGE),
    house(276, 142, 0.7, PAPER, TEAL),
    flag(224, 142, 34, GOLD),
    // Sturdy wooden arch bridge linking the two lands
    curve('M94 148Q160 112 226 148', WOOD, 10),
    cat(134, 138, 0.56, {
      ...HAPPY,
      look: 3,
      right: [158, 116],
      shadow: false,
    }),
    cat(186, 138, 0.56, {
      ...GINGER,
      ...HAPPY,
      look: -3,
      left: [162, 116],
      shadow: false,
    }),
    heart(160, 62, 0.95, CORAL),
  ),
  except: stage(
    'sand',
    0,
    // Neat tray holding 4 matching red apples together, while 1 lone green pear sits clearly separated outside the tray!
    rect(46, 98, 162, 54, PAPER, 8),
    `<rect x="46" y="98" width="162" height="54" rx="8" fill="none" stroke="${SAGE}" stroke-width="4"/>`,
    each(
      [72, 108, 144, 180],
      (x) => circle(x, 126, 13, RED) + leaf(x + 4, 111, 0.34, 30, SAGE),
    ),
    // The one excluded green pear sitting separately on the right
    circle(268, 138, 13, SAGE),
    circle(268, 124, 9, SAGE),
    line('M268 115V106', BARK, 3),
    cross(268, 86, 0.9, RED),
    cat(128, 98, 0.58, { ...HAPPY, look: 3, right: [176, 74], shadow: false }),
  ),
  tend: stage(
    'gold',
    0,
    // Three consecutive daily window cards (day 1, day 2, day 3) all showing the cat curling up in the exact same sunny spot!
    each(
      [22, 118, 214],
      (x) =>
        rect(x, 30, 84, 114, PAPER, 8) +
        rect(x, 30, 84, 18, TEAL, 6) +
        sun(x + 64, 68, 10) +
        oval(x + 42, 126, 26, 10, CORAL) +
        cat(x + 42, 130, 0.42, { ...HAPPY, eyes: 'closed', shadow: false }),
    ),
  ),
  operation: stage(
    'grey',
    0,
    // Working bakery machine with interlocking turning gears and conveyor belt turning raw dough balls into baked bread loaves!
    rect(116, 46, 178, 84, SLATE, 8),
    // Interlocking turning gears inside machine window
    rect(130, 56, 150, 40, '#eef3f7', 4),
    circle(172, 76, 14, GOLD),
    circle(172, 76, 5, DARK),
    circle(202, 76, 12, TEAL),
    circle(202, 76, 4.5, DARK),
    circle(230, 76, 10, CORAL),
    circle(230, 76, 4, DARK),
    // Moving conveyor belt below carrying dough -> baked loaves
    rect(112, 126, 188, 14, DARK, 7),
    oval(146, 122, 14, 8, '#f0e2c8'),
    oval(206, 120, 18, 10, '#d99a4e'),
    oval(266, 120, 18, 10, '#c9823a'),
    arrow(168, 118, 184, 118, RED, 3),
    cat(60, 172, 0.88, { ...GRIN, look: 3, right: [112, 110] }),
  ),
  normal: stage(
    'blue',
    0,
    // Three regular everyday cats walking upright calmly on the sidewalk while one silly cat wears a flowerpot on its head!
    cat(54, 172, 0.72, { ...GREY, ...HAPPY, look: 3 }),
    cat(116, 172, 0.72, { ...HAPPY, look: 3 }),
    cat(178, 172, 0.72, { ...WHITE, ...HAPPY, look: 3 }),
    // Soft green underline highlighting the normal ordinary group
    rect(24, 172, 184, 6, SAGE, 3),
    // Quirky outlier cat wearing an upside-down red bucket/pot on its head on the far right
    cat(264, 172, 0.72, {
      ...GINGER,
      ...GRIN,
      hat: path('M22 26L30 -6H70L78 26Z', RED) + rect(18, 22, 64, 6, GOLD, 2),
      look: -3,
    }),
  ),
  associate: stage(
    'sand',
    0,
    // Two suited professional partner cats working side by side behind a shared office desk with law books and balance scale!
    cat(86, 146, 0.78, {
      ...SUIT,
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [130, 122],
      shadow: false,
    }),
    cat(234, 146, 0.78, {
      ...GINGER,
      ...SUIT,
      ...HAPPY,
      look: -3,
      left: [190, 122],
      shadow: false,
    }),
    table(160, 172, 224, 46, WOOD),
    // Law books & folders neatly on desk between partners
    closed(160, 124, 46, NAVY),
    closed(160, 114, 42, RED),
    // Tiny brass scale of justice between them
    line('M160 80V104M144 86H176', GOLD, 3),
    circle(144, 94, 5, GOLD),
    circle(176, 94, 5, GOLD),
  ),
  positive: stage(
    'sky',
    0,
    // Optimistic cat strolling happily in light rain picturing bright blooming flowers and sunshine ahead!
    cloud(74, 34, SLATE, 0.85),
    rain([
      [56, 54],
      [78, 60],
      [100, 54],
    ]),
    cat(96, 172, 0.88, { ...GRIN, look: 3, right: [148, 124] }),
    flower(154, 134, 22, CORAL, 0.95),
    thought(234, 66, 124, 86, 148, 102, PAPER),
    sun(234, 56, 14),
    flower(206, 96, 22, CORAL, 0.8),
    flower(262, 96, 22, GOLD, 0.8),
  ),
  option: stage(
    'rose',
    0,
    // Cat standing happily before an ice-cream stand displaying three distinct flavors to pick from (berry, cocoa, mint)!
    table(208, 172, 160, 44, WOOD),
    // Three distinct ice-cream cones in a wooden stand
    each(
      [
        [154, CORAL],
        [208, BARK],
        [262, SAGE],
      ],
      ([x, c]) =>
        tri(x - 12, 102, x + 12, 102, x, 128, '#e3b366') + circle(x, 96, 14, c),
    ),
    cat(66, 172, 0.9, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [128, 114],
    }),
  ),
  style: stage(
    'lilac',
    0,
    // Three very distinct hat designs displayed on wooden stands (formal top hat, sporty cap, sunny straw hat) admired by cat!
    // Stand 1: Formal top hat
    rect(128, 104, 8, 46, BARK, 2),
    rect(116, 146, 32, 6, BARK, 2),
    at(100, 92, topHat, 0.64),
    // Stand 2: Sporty red cap
    rect(196, 104, 8, 46, BARK, 2),
    rect(184, 146, 32, 6, BARK, 2),
    at(168, 86, cap(RED), 0.64),
    // Stand 3: Wide sunny straw hat
    rect(264, 104, 8, 46, BARK, 2),
    rect(252, 146, 32, 6, BARK, 2),
    at(236, 88, straw, 0.64),
    cat(58, 172, 0.88, { ...GRIN, look: 3, right: [108, 114] }),
  ),
  refer: stage(
    'sand',
    0,
    // Cat speaker pointing smoothly back with a dotted citation link to an open encyclopedia resting on a wooden reading stand!
    // Open encyclopedia on stand on the right
    table(234, 172, 94, 46, WOOD),
    book(234, 128, 1.1, NAVY),
    cat(84, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [148, 116],
    }),
    bubble(112, 42, 86, 40, 92, 82, PAPER),
    text(80, 32, [60, 44], 10, SLATE, 4.5),
    // Clear curved link from speech bubble directly to the open book
    curve('M158 46Q216 42 234 86', RED, 4),
    tri(226, 80, 236, 94, 242, 78, RED),
  ),
  assume: stage(
    'blue',
    0,
    // Cat staring at wet footprints coming through a doorway and picturing a wet ginger cat with an umbrella in its mind!
    door(266, 152, 52, 104, WOOD),
    // Wet blue footprints leading indoors from the closed door
    oval(222, 156, 10, 5, TEAR),
    oval(194, 162, 10, 5, TEAR),
    oval(166, 158, 10, 5, TEAR),
    cat(68, 172, 0.86, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [122, 128],
    }),
    // Thought bubble imagining the unseen visitor who must have made them
    thought(156, 54, 114, 68, 96, 96, PAPER),
    umbrellaUp(180, 50, 0.45, RED),
    cat(144, 80, 0.4, { ...GINGER, ...HAPPY, shadow: false }),
  ),
}
