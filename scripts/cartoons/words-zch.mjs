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
  sack,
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
  car,
  sun,
  crown,
  helmet,
  glasses,
  chefHat,
  SUIT,
  stage,
  dash,
  book,
  closed,
  page,
  screen,
  key,
  suitcase,
  cake,
  mug,
  bowl,
  bottle,
  flower,
  leaf,
  bird,
  fish,
  mouse,
  horn,
  gift,
  cloud,
  rain,
  rainbow,
  boat,
  cap,
  text,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  note,
  plane,
  guitar,
  umbrellaUp,
  hen,
} from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCH = {
  successful: stage(
    'gold',
    0,
    // Chef cat beaming beside a grand 3-tier celebration cake sparkling with stars while a cheering friend applauds!
    table(168, 172, 134, 42, WOOD),
    // Tall 3-tier cake on table
    rect(128, 108, 80, 22, '#ecd2a0', 4),
    rect(128, 108, 80, 8, CORAL, 3),
    rect(138, 88, 60, 20, '#f4e0b8', 4),
    rect(138, 88, 60, 7, CORAL, 3),
    rect(150, 70, 36, 18, '#fff2d2', 4),
    circle(168, 64, 6, RED),
    star(114, 52, 0.9, GOLD),
    star(224, 54, 0.9, GOLD),
    cat(66, 172, 0.88, { ...GRIN, hat: chefHat, look: 3, right: [120, 108] }),
    cat(264, 172, 0.8, { ...GINGER, ...GRIN, look: -3, left: [222, 114] }),
  ),
  propose: stage(
    'sand',
    0,
    // Cat standing at a meeting table holding up a glowing park-plan idea card for two listening colleagues to consider!
    cat(208, 148, 0.72, {
      ...GINGER,
      eyes: 'open',
      mouth: 'smile',
      look: -3,
      shadow: false,
    }),
    cat(272, 148, 0.72, {
      ...GREY,
      eyes: 'open',
      mouth: 'flat',
      look: -3,
      shadow: false,
    }),
    table(224, 172, 160, 44, WOOD),
    // Idea card held forward with a bright lightbulb & house plan
    rect(120, 44, 66, 56, PAPER, 6),
    house(153, 92, 0.62, '#eef5fa', TEAL),
    circle(153, 28, 11, '#f6d658'),
    cat(70, 172, 0.88, { ...SUIT, ...HAPPY, look: 3, right: [122, 92] }),
  ),
  reference: stage(
    'blue',
    0,
    // Open report sheet on a desk with a highlighted citation arrow linking directly to a numbered shelf of research books!
    // Bookshelf on right with color-coded research volumes
    rect(198, 28, 102, 82, WOOD, 5),
    rect(206, 36, 86, 66, '#eef3f7', 2),
    rect(212, 46, 16, 54, NAVY, 2),
    rect(232, 42, 18, 58, RED, 2),
    rect(254, 48, 16, 52, TEAL, 2),
    rect(274, 44, 14, 56, GOLD, 2),
    // Highlighted red book pulled slightly forward with golden bookmark
    rect(238, 36, 6, 12, GOLD, 1),
    // Written paper on left desk with curved citation arrow to the red source book
    table(142, 172, 118, 42, WOOD),
    page(142, 116, 54, 34, 0),
    rect(126, 112, 26, 5, RED, 2),
    curve('M158 106Q194 64 232 62', RED, 4),
    tri(224, 56, 238, 62, 224, 68, RED),
    cat(58, 172, 0.86, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [112, 120],
    }),
  ),
  unclear: stage(
    'grey',
    0,
    // Cat squinting in thick swirling grey fog trying to make out a blurry faint silhouette signpost ahead!
    rect(216, 64, 8, 86, '#a8b0be', 2),
    rect(182, 68, 76, 34, '#c3cad6', 5),
    // Swirling thick fog banks obscuring the sign
    cloud(214, 86, '#eef2f6', 1.15),
    cloud(156, 106, '#e6ecf2', 0.95),
    cloud(256, 114, '#e6ecf2', 0.85),
    line('M216 74Q217 68 222 68Q227 68 226 74Q225 78 222 80V82', SLATE, 3.2),
    circle(222, 88, 2.2, SLATE),
    cat(76, 172, 0.88, {
      eyes: 'sly',
      mouth: 'flat',
      look: 3,
      right: [122, 116],
    }),
  ),
  central: stage(
    'mint',
    0,
    // Four small cottages positioned around the edges with one grand glowing fountain plaza square right in the exact center!
    house(44, 86, 0.56, PAPER, SLATE),
    house(276, 86, 0.56, PAPER, SLATE),
    house(48, 152, 0.62, PAPER, SLATE),
    house(272, 152, 0.62, PAPER, SLATE),
    // Glowing golden central plaza circle right in the middle
    oval(160, 122, 58, 22, '#fff2c2'),
    `<ellipse cx="160" cy="122" rx="58" ry="22" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
    // Central fountain + happy cat right in the middle
    rect(152, 72, 16, 34, PAPER, 3),
    oval(160, 104, 28, 8, '#6fa6c4'),
    curve('M160 72Q144 52 136 74M160 72Q176 52 184 74', '#6fa6c4', 3.5),
    cat(160, 168, 0.66, { ...GRIN }),
  ),
  career: stage(
    'sand',
    0,
    // Professional growth path of a chef cat: small beginner pan -> restaurant counter -> proud head chef beside own restaurant!
    // Stage 1: Apprentice with small bowl
    rect(16, 102, 54, 48, PAPER, 6),
    bowl(43, 140, 26, TEAL, '#f6e1a8'),
    arrow(76, 122, 92, 122, GOLD, 4),
    // Stage 2: Mid-career kitchen stove
    rect(98, 82, 62, 68, PAPER, 6),
    rect(110, 110, 38, 32, SLATE, 3),
    cake(129, 110, 0.48),
    arrow(166, 112, 182, 112, GOLD, 4),
    // Stage 3: Proud head chef cat standing clearly beside own restaurant
    house(266, 150, 0.96, '#fff7dc', RED),
    cat(210, 172, 0.68, { ...GRIN, hat: chefHat, look: 3 }),
    star(266, 46, 0.9, GOLD),
  ),
  throughout: stage(
    'rose',
    0,
    // Autumn leaves and tiny flowers scattered evenly across EVERY part of the scene from edge to edge and top to bottom!
    tree(42, 152, 1.1, '#d9925a'),
    tree(278, 152, 1.1, '#d9925a'),
    each(
      [
        [34, 38, -20, RED],
        [96, 32, 30, GOLD],
        [164, 40, -15, CORAL],
        [232, 30, 25, RED],
        [288, 44, -30, GOLD],
        [72, 82, 40, GOLD],
        [136, 74, -25, RED],
        [208, 86, 18, CORAL],
        [260, 78, -22, GOLD],
        [46, 138, 15, RED],
        [108, 158, -35, GOLD],
        [218, 154, 28, RED],
        [282, 144, -18, CORAL],
      ],
      ([x, y, t, c]) => leaf(x, y, 0.56, t, c),
    ),
    cat(160, 172, 0.82, { ...GRIN, left: [112, 118], right: [208, 118] }),
  ),
  resource: stage(
    'green',
    0,
    // Well-stocked supply shed filled with essential grain sacks, blue water jugs, and stacked logs while cat checks them!
    rect(120, 32, 178, 120, WOOD, 6),
    rect(130, 42, 158, 106, '#f2e8d5', 3),
    // Shelf 1: Water jugs + oil bottles
    rect(130, 88, 158, 8, BARK),
    bottle(156, 88, 0.82, '#6fa6c4'),
    bottle(192, 88, 0.82, '#6fa6c4'),
    bottle(228, 88, 0.82, SAGE),
    // Bottom floor: Grain sack + stacked firewood logs
    sack(166, 148, 0.92),
    circle(236, 140, 10, BARK),
    circle(258, 140, 10, BARK),
    circle(247, 124, 10, WOOD),
    cat(62, 172, 0.88, { ...HAPPY, look: 3, right: [116, 114] }),
  ),
  basis: stage(
    'sand',
    0,
    // Tall stone tower resting squarely on a wide thick glowing foundation slab below while cat points to the sturdy base!
    // Wide solid highlighted stone foundation (basis)
    rect(114, 126, 176, 30, GOLD, 5),
    rect(122, 132, 160, 18, '#f4d98c', 3),
    // Building rising upward from that solid basis
    rect(144, 66, 116, 60, PAPER, 4),
    tri(136, 66, 202, 26, 268, 66, TEAL),
    rect(164, 82, 22, 22, SKY, 2),
    rect(218, 82, 22, 22, SKY, 2),
    cat(64, 172, 0.88, { ...HAPPY, look: 3, right: [116, 136] }),
  ),
  basic: stage(
    'blue',
    0,
    // Simple beginner building blocks (plain triangle, circle, square) stacked cleanly on a desk beside a smiling cat!
    table(196, 172, 172, 44, WOOD),
    // Three plain elementary starter blocks (square, circle, triangle)
    rect(134, 92, 36, 36, RED, 4),
    circle(200, 110, 18, GOLD),
    tri(232, 128, 252, 92, 272, 128, TEAL),
    // Simple beginner sprout mark overhead
    leaf(200, 62, 0.72, -24, SAGE),
    leaf(200, 62, 0.72, 24, SAGE),
    cat(64, 172, 0.88, { ...GRIN, look: 3, right: [122, 114] }),
  ),
  operate: stage(
    'gold',
    0,
    // Hard-hat cat sitting inside a yellow crane cab pulling control levers to hoist a wooden crate smoothly into the air!
    // Crane base & vertical tower
    rect(34, 124, 114, 34, GOLD, 6),
    circle(58, 158, 14, DARK),
    circle(124, 158, 14, DARK),
    // Open crane cab with cat operating levers
    rect(46, 66, 86, 58, '#f7e1a0', 6),
    `<rect x="46" y="66" width="86" height="58" rx="6" fill="none" stroke="${GOLD}" stroke-width="5"/>`,
    cat(86, 126, 0.56, {
      ...HAPPY,
      hat: helmet(RED),
      look: 3,
      right: [116, 108],
      shadow: false,
    }),
    line('M114 122L122 100', DARK, 4),
    circle(122, 98, 4.5, RED),
    // Crane boom arm + cable lifting crate on right
    line('M132 76L242 36', GOLD, 8),
    line('M242 38V92', DARK, 3),
    box(242, 134, 48, 42, WOOD),
    arrow(276, 122, 276, 84, RED, 4),
  ),
  useful: stage(
    'mint',
    0,
    // Cat using a handy wrench to tighten a chair leg cleanly so the repaired chair stands steady and usable!
    // Wooden chair being fixed
    rect(164, 48, 10, 104, BARK, 3),
    rect(164, 98, 66, 10, WOOD, 3),
    rect(220, 104, 10, 48, BARK, 3),
    // Handy wrench gripped right onto the chair joint with sparkle!
    line('M136 112L174 106', SLATE, 6),
    circle(176, 106, 8, SLATE),
    circle(178, 106, 3.5, '#dfebe9'),
    star(178, 82, 0.85, GOLD),
    tick(268, 56, 1.15, SAGE),
    cat(82, 172, 0.9, { ...GRIN, look: 3, right: [142, 112] }),
  ),
  previous: stage(
    'sky',
    0,
    // Three wall date frames in a row: TODAY (sunny, middle, cat stands here) pointing back to PREVIOUS (rainy card on left)!
    // Previous day (left, highlighted by red back-arrow)
    rect(22, 34, 82, 88, '#fff7dc', 8),
    `<rect x="22" y="34" width="82" height="88" rx="8" fill="none" stroke="${RED}" stroke-width="4"/>`,
    cloud(63, 74, SLATE, 0.62),
    rain([
      [52, 90],
      [72, 92],
    ]),
    // Current day (middle)
    rect(119, 34, 82, 88, PAPER, 8),
    sun(160, 78, 14),
    // Next day (right, muted)
    rect(216, 34, 82, 88, '#d4dde6', 8),
    // Curved backward arrow from middle (today) pointing to left (previous)
    curve('M152 28Q110 8 68 28', RED, 4.5),
    tri(76, 20, 62, 30, 78, 34, RED),
    cat(160, 174, 0.62, { ...HAPPY, look: -3, left: [112, 134] }),
  ),
  define: stage(
    'sand',
    0,
    // Large open dictionary book on a table: left page shows a clear red apple picture, right page shows neat meaning lines!
    table(196, 172, 178, 42, WOOD),
    // Open dictionary spread
    path(
      'M114 128V44Q154 36 196 48Q238 36 278 44V128Q238 120 196 132Q154 120 114 128Z',
      NAVY,
    ),
    path(
      'M120 122V48Q156 42 196 52Q236 42 272 48V122Q236 116 196 126Q156 116 120 122Z',
      PAPER,
    ),
    line('M196 52V126', STONE, 2.5),
    // Left page: clear picture of an apple
    circle(158, 88, 15, RED),
    line('M158 73L161 65', BARK, 3),
    leaf(166, 68, 0.45, 35, SAGE),
    // Right page: clear explanatory definition lines
    text(208, 66, [50, 44, 52, 36], 12, SLATE, 4.5),
    cat(62, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [118, 108],
    }),
  ),
  conclusion: stage(
    'lilac',
    0,
    // Detective cat linking cookie crumbs clue card with a clear arrow to the final answer: happy mouse!
    // Left clue card: cookie crumbs & bitten cookie (high up so cat never overlaps it)
    rect(18, 16, 82, 58, PAPER, 6),
    circle(42, 48, 12, '#d9a35f'),
    circle(68, 56, 4, '#d9a35f'),
    circle(78, 48, 3.5, '#d9a35f'),
    arrow(106, 46, 138, 46, RED, 4.5),
    // Right final conclusion card: smiling mouse with glowing lightbulb!
    rect(146, 16, 154, 88, '#fff7dc', 8),
    `<rect x="146" y="16" width="154" height="88" rx="8" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
    mouse(232, 90, 1.35),
    circle(176, 44, 12, '#f6d658'),
    rect(172, 55, 8, 5, SLATE, 2),
    cat(68, 174, 0.72, {
      ...GRIN,
      hat: glasses(DARK),
      look: 3,
      right: [122, 114],
    }),
  ),
  object: stage(
    'rose',
    0,
    // Ginger cat proposing a plan at a meeting table while navy cat stands up protesting firmly with a bold red X bubble!
    table(160, 172, 152, 44, WOOD),
    page(160, 122, 42, 22, 0),
    cat(248, 172, 0.84, {
      ...GINGER,
      eyes: 'open',
      mouth: 'open',
      look: -3,
      left: [192, 122],
    }),
    cat(72, 172, 0.88, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: 3,
      right: [130, 104],
    }),
    bubble(108, 44, 68, 44, 86, 82, PAPER),
    cross(108, 44, 1.25, RED),
  ),
  maintain: stage(
    'green',
    0,
    // Caring cat freshly painting a neat white garden fence with a paintbrush and paint bucket so it stays spotless!
    // Neat fence pickets (left already bright fresh white, right pale weathered waiting for fresh coat)
    each([116, 146, 176, 206, 236, 266], (x, i) =>
      path(
        `M${x} 152V86L${x + 11} 74L${x + 22} 86V152Z`,
        i < 4 ? PAPER : '#d8d0c0',
      ),
    ),
    rect(112, 104, 180, 8, '#e3ddd0', 2),
    rect(112, 134, 180, 8, '#e3ddd0', 2),
    star(156, 62, 0.8, GOLD),
    // Paint bucket on ground
    rect(268, 134, 24, 24, TEAL, 3),
    rect(268, 134, 24, 6, PAPER, 2),
    cat(62, 172, 0.88, { ...HAPPY, look: 3, right: [122, 106] }),
    line('M120 106L142 96', BARK, 4),
    rect(138, 88, 10, 12, PAPER, 2),
  ),
  possibility: stage(
    'sky',
    0,
    // Curious cat gazing up between two dotted thought clouds: a bright sunny rainbow on the left OR a rainy umbrella on the right!
    thought(82, 54, 114, 66, 128, 98, PAPER),
    rainbow(82, 74, 34),
    sun(112, 42, 8),
    thought(238, 54, 114, 66, 192, 98, PAPER),
    cloud(238, 44, SLATE, 0.56),
    rain([
      [224, 60],
      [240, 62],
      [254, 60],
    ]),
    cat(160, 172, 0.84, { eyes: 'open', mouth: 'smile', look: 0 }),
  ),
  facility: stage(
    'blue',
    0,
    // Modern indoor swimming-pool facility with arched glass roof, blue swimming lanes, ladder, and happy cat swimmer!
    rect(36, 26, 248, 126, PAPER, 10),
    path('M36 52Q160 12 284 52V62H36Z', TEAL),
    // Bright blue indoor lap pool with lane ropes
    rect(52, 96, 216, 48, '#6fa6c4', 6),
    dotted('M60 120H260', RED, 3.5),
    // Diving board on left
    rect(46, 86, 44, 7, GOLD, 2),
    cat(172, 118, 0.56, { ...GRIN, hat: cap(RED), shadow: false }),
    cat(248, 94, 0.52, { ...GINGER, ...HAPPY, shadow: false }),
  ),
  responsibility: stage(
    'sand',
    0,
    // Dependable cat wearing a key badge carefully watering a potted flower and feeding a bowl of fish while friend waves off!
    // Potted plant being watered + goldfish bowl on stand
    table(196, 172, 128, 44, WOOD),
    rect(148, 108, 24, 20, '#c97a62', 3),
    flower(160, 108, 26, CORAL, 0.9),
    circle(226, 114, 18, '#dcebf2'),
    fish(226, 116, 0.52, GOLD),
    cat(76, 172, 0.88, { ...HAPPY, look: 3, right: [132, 106] }),
    // Watering can spout in paw
    rect(118, 96, 22, 16, TEAL, 4),
    line('M138 100L152 92', TEAL, 4),
    // Neighbor waving goodbye with suitcase on far right
    suitcase(282, 168, 0.72, BARK),
    key(82, 46, 0.95, 0),
  ),
  agency: stage(
    'sky',
    0,
    // Cozy travel agency desk with plane poster & globe: agent cat hands travel tickets to a smiling customer with a suitcase!
    // Travel poster on wall
    rect(136, 20, 88, 52, '#dcebf2', 5),
    plane(180, 44, 0.55, -10),
    // Desk & travel agent behind counter
    cat(86, 142, 0.76, {
      ...SUIT,
      ...HAPPY,
      look: 3,
      right: [148, 118],
      shadow: false,
    }),
    table(116, 172, 138, 46, WOOD),
    // Ticket handed over desk
    rect(146, 112, 28, 14, GOLD, 2),
    // Smiling traveler cat with suitcase receiving service
    cat(226, 172, 0.82, { ...GINGER, ...GRIN, look: -3, left: [176, 118] }),
    suitcase(278, 170, 0.76, RED),
  ),
  yeah: stage(
    'gold',
    0,
    // Casual cat in a red baseball cap cheering joyfully with raised paws and a bright green tick speech bubble!
    cat(126, 172, 0.96, {
      ...GRIN,
      hat: cap(RED),
      left: [68, 106],
      right: [186, 104],
    }),
    bubble(232, 54, 86, 54, 184, 88, PAPER),
    tick(232, 54, 1.5, SAGE),
    star(64, 46, 0.9, GOLD),
    star(96, 30, 0.75, CORAL),
  ),
  legal: stage(
    'blue',
    0,
    // Courthouse desk holding a thick law book, brass balance scales of justice, wooden gavel, and green approval tick!
    table(196, 172, 176, 44, WOOD),
    closed(148, 128, 54, NAVY),
    // Brass scales of justice
    rect(218, 62, 6, 66, BARK, 2),
    rect(204, 122, 34, 6, BARK, 2),
    line('M186 72H256', GOLD, 4.5),
    path('M174 96H198Q194 104 186 104Q178 104 174 96Z', GOLD),
    line('M186 72L180 96M186 72L192 96', SLATE, 2),
    path('M244 96H268Q264 104 256 104Q248 104 244 96Z', GOLD),
    line('M256 72L250 96M256 72L262 96', SLATE, 2),
    tick(148, 72, 1.25, SAGE),
    cat(64, 172, 0.88, { ...SUIT, ...HAPPY, look: 3, right: [118, 114] }),
  ),
  proposal: stage(
    'sand',
    0,
    // Neat folded plan folder showing a park tree resting on a council desk before two seated cats (no face covered)!
    cat(210, 146, 0.7, {
      ...GREY,
      eyes: 'open',
      mouth: 'flat',
      hat: glasses(DARK),
      look: -2,
      shadow: false,
    }),
    cat(274, 146, 0.7, {
      ...WHITE,
      eyes: 'open',
      mouth: 'smile',
      look: -3,
      shadow: false,
    }),
    table(208, 172, 184, 44, WOOD),
    // Formal plan blueprint standing cleanly on the left side of the table without blocking faces
    rect(114, 78, 62, 50, PAPER, 5),
    rect(114, 78, 62, 11, RED, 3),
    tree(136, 122, 0.44, SAGE),
    sun(160, 100, 6.5),
    cat(60, 172, 0.82, { ...SUIT, ...HAPPY, look: 3, right: [110, 112] }),
  ),
  version: stage(
    'lilac',
    0,
    // Three distinct editions of the same little car cleanly lined up above: boxy blue -> classic red -> sleek teal!
    // Edition 1: Old boxy car
    rect(26, 72, 62, 24, SLATE, 3),
    rect(38, 52, 34, 20, '#dcebf2', 2),
    circle(40, 98, 9, DARK),
    circle(74, 98, 9, DARK),
    // Edition 2: Classic red car
    car(160, 106, 1.05, RED),
    // Edition 3: Sleek modern teal car
    car(264, 106, 1.05, TEAL),
    star(264, 46, 0.85, GOLD),
    arrow(98, 82, 114, 82, GOLD, 3.5),
    arrow(204, 82, 220, 82, GOLD, 3.5),
    cat(160, 174, 0.56, { ...HAPPY }),
  ),
  independent: stage(
    'sky',
    0,
    // Proud self-reliant cat sailing its own bright red sailboat alone across open sunny blue water steering the helm!
    sun(274, 34, 15),
    cloud(74, 38, PAPER, 0.85),
    rect(-1000, 136, 2320, 1200, '#6fa6c4'),
    boat(160, 144, 1.45, RED, PAPER),
    cat(154, 124, 0.64, {
      ...GRIN,
      hat: cap(TEAL),
      left: [118, 96],
      shadow: false,
    }),
    star(86, 86, 0.8, GOLD),
    star(236, 82, 0.8, GOLD),
  ),
  recommend: stage(
    'rose',
    0,
    // Enthusiastic cat pointing warmly to a steaming bowl of delicious soup with 3 glowing gold stars while friend beams!
    table(160, 172, 116, 42, WOOD),
    bowl(160, 128, 52, RED, '#f4d98c'),
    line('M152 98Q149 90 152 84M168 98Q165 90 168 84', PAPER, 3),
    bubble(102, 40, 96, 38, 86, 76, PAPER),
    star(76, 40, 0.72, GOLD),
    star(102, 40, 0.72, GOLD),
    star(128, 40, 0.72, GOLD),
    cat(66, 172, 0.86, { ...GRIN, look: 3, right: [122, 118] }),
    cat(252, 172, 0.84, { ...GINGER, ...HAPPY, look: -3, left: [204, 118] }),
  ),
  appropriate: stage(
    'snow',
    0,
    // Snowy winter yard: cat warmly bundled in a red scarf and winter knit cap (green tick) while sunglasses are crossed out!
    // Snowflakes falling gently
    each(
      [
        [36, 36],
        [88, 28],
        [156, 44],
        [202, 26],
        [48, 82],
      ],
      ([x, y]) => circle(x, y, 4, PAPER),
    ),
    // Warmly dressed cat for winter
    cat(116, 172, 0.92, {
      ...GRIN,
      hat:
        path('M22 24Q26 -4 50 -4Q74 -4 78 24Z', RED) + circle(50, -6, 8, PAPER),
      front: rect(30, 82, 40, 11, RED, 4) + rect(56, 86, 11, 22, RED, 4),
    }),
    tick(182, 128, 1.35, SAGE),
    // Bubble in top-right crossing out summer beach umbrella in winter snow
    rect(212, 24, 88, 72, PAPER, 10),
    umbrellaUp(256, 62, 0.56, GOLD),
    cross(256, 60, 1.25, RED),
  ),
  content: stage(
    'blue',
    0,
    // Large open computer screen & book displaying rich inner items (picture, music note, chart, text) neatly organized inside!
    screen(194, 152, 2.25, PAPER),
    // Rich content neatly laid out inside the screen
    rect(138, 56, 48, 36, '#dcebf2', 3),
    sun(154, 70, 6),
    tri(142, 92, 166, 68, 184, 92, SAGE),
    text(196, 58, [52, 40, 48], 11, SLATE, 4.5),
    note(158, 110, CORAL, 0.8),
    rect(196, 102, 12, 18, TEAL, 2),
    rect(214, 94, 12, 26, GOLD, 2),
    rect(232, 98, 12, 22, RED, 2),
    cat(62, 172, 0.88, { ...HAPPY, look: 3, right: [116, 112] }),
  ),
  element: stage(
    'gold',
    0,
    // Baking ingredients (flour sack, milk bottle, bowl) combining into a cake, with ONE golden egg spotlighted as a key part!
    table(196, 172, 178, 42, WOOD),
    sack(136, 128, 0.62),
    bottle(254, 128, 0.72, PAPER),
    // One glowing egg inside a blue-backed spotlight ring so it pops crisply as an essential element
    circle(196, 68, 25, '#dcebf2'),
    oval(196, 68, 13, 17, PAPER),
    ring(196, 68, 26, RED, 4),
    arrow(196, 98, 196, 116, RED, 3.5),
    cake(196, 128, 0.45),
    cat(64, 172, 0.88, { ...HAPPY, hat: chefHat, look: 3, right: [126, 98] }),
  ),
  effective: stage(
    'green',
    0,
    // Before-and-after garden: droopy wilted plant on left -> cat waters with watering can -> lush giant blooming flower on right!
    // Left: wilted drooping little plant
    rect(122, 134, 24, 18, '#c97a62', 3),
    curve('M134 134Q132 114 148 118', '#8c9978', 3.5),
    circle(150, 122, 5, '#c99b8e'),
    arrow(164, 112, 196, 112, SAGE, 4.5),
    // Right: tall healthy vibrant flower blooming brightly with stars!
    rect(226, 130, 32, 22, '#c97a62', 3),
    flower(242, 130, 62, RED, 1.35),
    star(216, 56, 0.85, GOLD),
    star(270, 60, 0.85, GOLD),
    cat(64, 172, 0.88, { ...GRIN, look: 3, right: [118, 110] }),
  ),
  administration: stage(
    'sand',
    0,
    // Suited cat in glasses managing an orderly office desk with computer, stacked folders, calendar, and neat filing cabinet!
    // Tall filing cabinet on right
    rect(242, 40, 56, 114, SLATE, 4),
    each(
      [48, 84, 120],
      (y) =>
        rect(248, y, 44, 28, '#a0a8ba', 2) + rect(264, y + 10, 12, 5, PAPER, 2),
    ),
    // Wall calendar
    rect(152, 24, 52, 42, PAPER, 4),
    rect(152, 24, 52, 12, TEAL, 3),
    text(160, 44, [36, 28], 10, STONE, 4),
    // Cat seated cleanly behind office desk
    cat(108, 146, 0.78, {
      ...SUIT,
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [154, 120],
      shadow: false,
    }),
    table(132, 172, 168, 44, WOOD),
    screen(184, 128, 0.82, '#dcebf2'),
    closed(84, 126, 40, GOLD),
    closed(84, 118, 36, RED),
  ),
  context: stage(
    'blue',
    0,
    // A cat holding an umbrella in the center, surrounded by clear connected clue circles: rain cloud, wet puddle, raincoat!
    // Surrounding clue circles forming the full context
    circle(72, 52, 28, PAPER),
    cloud(72, 50, SLATE, 0.44),
    rain([
      [64, 62],
      [78, 62],
    ]),
    circle(248, 52, 28, PAPER),
    cloud(248, 50, SLATE, 0.44),
    circle(72, 134, 26, PAPER),
    oval(72, 138, 16, 6, '#6fa6c4'),
    circle(248, 134, 26, PAPER),
    oval(248, 138, 16, 6, '#6fa6c4'),
    // Dotted links connecting surrounding facts into the center scene
    dotted('M98 66L134 90M222 66L186 90M98 134H128M222 134H192', GOLD, 3.5),
    umbrellaUp(166, 70, 0.84, RED),
    cat(152, 172, 0.68, { ...HAPPY, right: [166, 120] }),
  ),
  directly: stage(
    'mint',
    0,
    // Two cats facing each other speaking candidly along a crisp straight arrow, while a tangled detour route above is crossed out!
    // Crossed-out indirect winding detour overhead
    curve('M106 44Q130 20 156 46Q182 70 206 44', STONE, 3.5),
    cross(160, 34, 0.85, RED),
    // Bold straight direct line between the two talking cats
    arrow(114, 108, 206, 108, SAGE, 6),
    cat(68, 172, 0.86, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [112, 114],
    }),
    cat(252, 172, 0.86, { ...GINGER, eyes: 'open', mouth: 'smile', look: -3 }),
  ),
  conduct: stage(
    'rose',
    0,
    // Cat conductor on a stand raising a baton while two orchestra friends (guitar & horn) play musical notes together!
    // Conductor podium on left
    rect(34, 136, 72, 18, BARK, 3),
    cat(70, 140, 0.72, {
      ...SUIT,
      ...GRIN,
      look: 3,
      right: [118, 86],
      shadow: false,
    }),
    line('M114 88L142 66', BARK, 3.5),
    // Musician cats following the conductor's lead
    guitar(188, 146, 0.56, -20),
    cat(182, 172, 0.7, { ...GINGER, ...HAPPY, look: -3 }),
    horn(236, 112, 0.62, 180),
    cat(264, 172, 0.7, { ...GREY, ...HAPPY, look: -3, left: [232, 116] }),
    note(152, 44, RED, 0.9),
    note(218, 38, NAVY, 0.9),
    note(266, 52, TEAL, 0.85),
  ),
  sex: stage(
    'green',
    0,
    // Gentle biological pair in nature: colorful crested rooster on left and warm brown hen sitting beside a nest of eggs!
    // Cozy straw nest on right with eggs
    oval(236, 144, 34, 10, '#d9b56c'),
    oval(226, 138, 7, 9, PAPER),
    oval(240, 138, 7, 9, PAPER),
    // Female hen (gentle warm cream/brown plumage)
    hen(238, 138, 1.15, '#e8d8c2'),
    // Male rooster (bright vivid teal-gold tail feathers and tall red comb)
    path('M64 122Q32 96 42 78Q58 96 72 114Z', TEAL),
    path('M64 120Q36 106 34 92Q54 102 70 116Z', GOLD),
    hen(96, 148, 1.25, '#f2e6d0'),
    path('M84 76Q82 62 94 68Q102 58 106 72Z', RED),
    cat(166, 174, 0.54, { ...HAPPY }),
  ),
  primary: stage(
    'gold',
    0,
    // One giant glowing golden crowned priority block front and center, with two small muted lesser boxes clearly visible!
    rect(114, 116, 38, 36, '#d6d0c4', 4),
    rect(260, 116, 38, 36, '#d6d0c4', 4),
    // Giant gleaming primary block in the middle with crown & star
    rect(162, 56, 88, 96, GOLD, 8),
    rect(172, 66, 68, 76, '#f7df94', 5),
    star(206, 104, 1.7, PAPER),
    at(172, 40, crown, 0.68),
    cat(58, 172, 0.84, { ...GRIN, look: 3, right: [110, 118] }),
  ),
  principle: stage(
    'blue',
    0,
    // Upright honest cat standing firmly beside a golden balance scale, raising a paw to refuse a sneaky cat's money sack!
    // Brass scale of fairness behind the principled cat
    rect(56, 56, 6, 96, BARK, 2),
    line('M32 68H86', GOLD, 4.5),
    path('M22 90H42Q39 98 32 98Q25 98 22 90Z', GOLD),
    path('M76 90H96Q93 98 86 98Q79 98 76 90Z', GOLD),
    line('M32 68L26 90M32 68L38 90M86 68L80 90M86 68L92 90', SLATE, 2),
    // Steadfast principled cat saying NO to bribery
    cat(136, 172, 0.88, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'flat',
      look: 3,
      right: [190, 112],
    }),
    cross(196, 86, 0.85, RED),
    // Sneaky grey cat offering a coin sack
    sack(216, 148, 0.72),
    cat(264, 172, 0.82, {
      ...GREY,
      eyes: 'sly',
      mouth: 'smirk',
      look: -3,
      left: [224, 124],
    }),
  ),
  additional: stage(
    'mint',
    0,
    // Wooden wagon/table already loaded with three matching blue boxes, while cat adds ONE extra bright red gift box on top!
    table(196, 172, 164, 40, WOOD),
    box(156, 132, 42, 34, SKY),
    box(200, 132, 42, 34, SKY),
    box(244, 132, 42, 34, SKY),
    // Extra added bright gift box being placed on top with + sign
    gift(200, 98, 0.95, RED),
    line('M254 58H274M264 48V68', RED, 5),
    cat(66, 172, 0.88, { ...GRIN, look: 3, right: [148, 92] }),
  ),
  responsible: stage(
    'sand',
    0,
    // Mature cat calmly sweeping up spilled soil from a tipped-over flowerpot with a broom and dustpan, cleaning up its mess!
    // Tipped clay pot & spilled soil pile on right
    at(238, 152, rect(-14, -18, 28, 22, '#c97a62', 3), 1, 78),
    oval(196, 162, 26, 8, BARK),
    flower(264, 156, 16, CORAL, 0.75),
    // Broom held cleanly by the responsible cat sweeping the dirt neatly
    line('M124 106L172 152', WOOD, 5),
    path('M162 146L186 154L178 166L154 158Z', GOLD),
    cat(86, 172, 0.9, { ...HAPPY, look: 3, right: [134, 114] }),
    heart(146, 52, 0.95, SAGE),
  ),
}
