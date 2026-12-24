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
  stars,
  helmet,
  glasses,
  chefHat,
  SUIT,
  stage,
  dash,
  book,
  closed,
  page,
  phone,
  suitcase,
  mug,
  bottle,
  milk,
  flower,
  leaf,
  bird,
  fish,
  butterfly,
  flag,
  mic,
  lens,
  gift,
  cloud,
  rainbow,
  rock,
  cap,
  text,
  hill,
  hall,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  palm,
  bush,
  building,
  train,
  guitar,
  umbrellaUp,
} from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCL = {
  bother: stage(
    'mint',
    0,
    // Mischievous ginger cat banging a loud red drum right beside our navy cat who tries to read a book looking annoyed!
    // Loud drum & drumsticks played enthusiastically by ginger cat on left
    cat(76, 172, 0.86, { ...GINGER, ...GRIN, look: 3, right: [132, 114] }),
    rect(112, 118, 46, 36, RED, 5),
    oval(135, 118, 23, 6, PAPER),
    line('M114 128L128 152L142 128L156 152', GOLD, 3),
    line('M114 96L132 114M156 96L138 114', BARK, 4),
    circle(132, 114, 3.5, GOLD),
    circle(138, 114, 3.5, GOLD),
    // Loud jarring sound zigzag waves blasting toward the annoyed reader
    dash('M146 84l16 -10M154 98h18M148 112l16 8', RED, 4),
    // Annoyed navy cat trying to read a book while glaring sideways at the noisy drummer!
    cat(242, 172, 0.88, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'sad',
      look: -3,
      left: [198, 122],
      right: [284, 122],
    }),
    book(242, 156, 0.72, NAVY),
  ),
  initiative: stage(
    'gold',
    0,
    // Fallen wooden log blocking a park trail: two cats hesitate puzzled behind while navy cat steps up FIRST with a glowing bulb!
    // Fallen branch/log blocking the path
    rect(194, 134, 92, 18, BARK, 8),
    leaf(274, 134, 0.55, 35, SAGE),
    // Two hesitant cats watching behind
    cat(48, 172, 0.68, { ...GINGER, eyes: 'open', mouth: 'flat', look: 3 }),
    cat(98, 172, 0.68, { ...GREY, eyes: 'open', mouth: 'flat', look: 3 }),
    // Proactive navy cat stepping forward first on its own to move the log!
    circle(162, 42, 12, '#f6d658'),
    rect(158, 53, 8, 5, SLATE, 2),
    cat(162, 172, 0.84, { ...GRIN, look: 3, right: [212, 134] }),
  ),
  assumption: stage(
    'lilac',
    0,
    // Cat looking at a closed wrapped gift box with a dotted thought bubble guessing there is a shiny red bicycle inside (with ?)!
    gift(234, 152, 1.35, TEAL),
    cat(74, 172, 0.88, { ...HAPPY, look: 3, right: [132, 124] }),
    thought(184, 52, 146, 68, 114, 96, PAPER),
    // Guessed bicycle inside the closed box + ?
    ring(146, 62, 12, RED, 3),
    ring(192, 62, 12, RED, 3),
    line('M146 62L168 42L192 62M160 42H178', RED, 3),
    line('M226 44Q227 36 234 36Q241 36 240 44Q239 49 234 52V54', SLATE, 3.8),
    circle(234, 62, 2.5, SLATE),
  ),
  reputation: stage(
    'rose',
    0,
    // Smiling baker cat standing clearly beside its cozy bakery while two neighbors talk in glowing 3-star & heart bubbles!
    house(44, 150, 0.78, PAPER, RED),
    cat(102, 172, 0.72, { ...GRIN, hat: chefHat, look: 3 }),
    cat(192, 172, 0.72, { ...GINGER, ...HAPPY, look: -3 }),
    bubble(188, 40, 74, 36, 192, 82, PAPER),
    star(168, 40, 0.62, GOLD),
    star(188, 40, 0.62, GOLD),
    star(208, 40, 0.62, GOLD),
    cat(266, 172, 0.72, { ...WHITE, ...HAPPY, look: -3 }),
    bubble(266, 48, 60, 36, 266, 90, PAPER),
    heart(266, 48, 0.9, CORAL),
  ),
  negotiation: stage(
    'sand',
    0,
    // Two suited cats sitting across a table trading back-and-forth offer bubbles cleanly above their heads!
    cat(74, 154, 0.72, {
      ...SUIT,
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [128, 126],
      shadow: false,
    }),
    cat(246, 154, 0.72, {
      ...GINGER,
      ...SUIT,
      eyes: 'open',
      mouth: 'smile',
      look: -3,
      left: [192, 126],
      shadow: false,
    }),
    table(160, 172, 212, 42, WOOD),
    page(160, 122, 42, 22, 0),
    // Two-way discussion arrows + offer bubbles cleanly above heads
    bubble(82, 28, 66, 34, 74, 62, PAPER),
    coin(68, 28, 7.5),
    coin(94, 28, 7.5),
    bubble(238, 28, 66, 34, 246, 62, PAPER),
    coin(220, 28, 6.5),
    coin(238, 28, 6.5),
    coin(256, 28, 6.5),
    arrow(132, 24, 188, 24, TEAL, 3.5),
    arrow(188, 36, 132, 36, GOLD, 3.5),
  ),
  mechanism: stage(
    'grey',
    0,
    // Zoomed-in cutaway metal machine housing exposing interlocking toothed gears, lever rod, and coiled spring working smoothly!
    rect(112, 28, 186, 120, SLATE, 10),
    rect(122, 38, 166, 100, '#eef3f7', 5),
    // Interlocking clockwork gears + piston rod
    circle(166, 88, 24, GOLD),
    circle(166, 88, 9, DARK),
    circle(210, 72, 18, TEAL),
    circle(210, 72, 7, DARK),
    circle(244, 98, 20, CORAL),
    circle(244, 98, 7, DARK),
    line('M166 88L244 98', DARK, 5),
    // Coiled spring at bottom
    line('M136 122L144 114L152 128L160 114L168 128L176 122', NAVY, 3.5),
    cat(58, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [112, 110],
    }),
  ),
  observation: stage(
    'green',
    0,
    // Cat naturalist crouched calmly behind a green bush peering through binoculars at a singing blue bird in a tree nest!
    tree(246, 152, 1.35, SAGE),
    oval(236, 84, 18, 7, WOOD),
    bird(236, 72, 0.9, SKY, '#6f9cb8'),
    dotted('M124 106L212 78', GOLD, 3),
    cat(76, 172, 0.86, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [112, 108],
    }),
    // Binoculars held up to eyes
    rect(98, 100, 22, 14, DARK, 4),
    circle(118, 107, 6, '#dcebf2'),
    bush(118, 166, 0.88, '#5f8a6c'),
  ),
  interaction: stage(
    'sky',
    0,
    // Two joyful cats tossing a bright beach ball back and forth across a sunny park with curved two-way exchange arrows!
    cat(72, 172, 0.84, { ...GRIN, look: 3, right: [116, 114] }),
    cat(248, 172, 0.84, { ...GINGER, ...GRIN, look: -3, left: [204, 114] }),
    // Bright striped beach ball flying through the air
    circle(160, 56, 16, GOLD),
    path('M160 40A16 16 0 0 1 176 56H160Z', RED),
    path('M160 72A16 16 0 0 1 144 56H160Z', TEAL),
    // Two-way exchange arcs connecting both friends
    curve('M108 92Q160 66 212 92', TEAL, 3.5),
    tri(204, 86, 218, 94, 204, 98, TEAL),
    curve('M212 118Q160 140 108 118', CORAL, 3.5),
    tri(116, 112, 102, 118, 116, 124, CORAL),
  ),
  soul: stage(
    'night',
    0,
    // Peaceful cat meditating gently beneath a starry sky as a warm translucent golden heart-and-star spirit floats cleanly above!
    stars([
      [38, 30],
      [88, 46],
      [232, 34],
      [282, 54],
      [254, 112],
    ]),
    circle(160, 54, 42, '#f6e1a833'),
    circle(160, 54, 28, '#f6e1a855'),
    heart(160, 54, 1.25, '#fff4cc'),
    star(160, 32, 0.7, GOLD),
    cat(160, 176, 0.76, { ...HAPPY, eyes: 'closed' }),
  ),
  capable: stage(
    'mint',
    0,
    // Confident smiling cat easily hoisting a sturdy heavy crate overhead with a bright green tick and stars!
    cat(136, 172, 0.9, { ...GRIN, left: [86, 84], right: [186, 84] }),
    box(136, 88, 76, 48, WOOD),
    star(72, 56, 0.9, GOLD),
    star(202, 56, 0.9, GOLD),
    tick(256, 84, 1.5, SAGE),
  ),
  presidential: stage(
    'blue',
    0,
    // Dignified suited cat behind a grand star-crested podium flanked by flags in front of a grand white pillared hall!
    hall(160, 96, 0.76),
    flag(48, 148, 72, RED),
    flag(246, 148, 72, GOLD),
    cat(160, 152, 0.72, { ...SUIT, ...HAPPY, shadow: false }),
    // Grand crested podium in front of the president cat
    rect(122, 122, 76, 50, BARK, 4),
    rect(116, 116, 88, 10, WOOD, 3),
    circle(160, 146, 12, GOLD),
    star(160, 146, 0.72, PAPER),
    mic(184, 110, 0.72, -16),
  ),
  enhance: stage(
    'gold',
    0,
    // Plain dull grey cake/house on left transforming via a sparkling magic arrow into a gleaming decorated masterpiece on right!
    // Left: plain dull small cake
    rect(34, 118, 62, 34, STONE, 4),
    arrow(110, 112, 152, 112, GOLD, 5),
    // Right: enhanced gorgeous frosted cake with cherry, gold ribbon & bright sparkles!
    rect(172, 110, 88, 42, '#ecd2a0', 5),
    rect(172, 110, 88, 12, CORAL, 4),
    rect(188, 86, 56, 24, '#f5e2ba', 4),
    rect(188, 86, 56, 8, RED, 3),
    circle(216, 78, 7, RED),
    star(172, 62, 0.95, GOLD),
    star(260, 64, 0.95, GOLD),
    star(216, 46, 0.85, CORAL),
    cat(274, 174, 0.68, { ...GRIN, look: -3 }),
  ),
  substantial: stage(
    'sand',
    0,
    // One tiny single coin on the left contrasted dramatically with a massive towering heap of gold coins & chests on right!
    coin(54, 146, 8),
    // Massive towering coin stacks filling the right side
    stack(144, 152, 7),
    stack(174, 152, 10),
    stack(204, 152, 12),
    stack(234, 152, 9),
    stack(264, 152, 6),
    star(204, 42, 1.05, GOLD),
    cat(96, 172, 0.78, { ...GRIN, look: 3, right: [134, 118] }),
  ),
  breast: stage(
    'rose',
    0,
    // Wholesome tender scene: gentle mother cat cradling and nursing a tiny sleeping baby kitten wrapped in a soft blanket beside milk!
    // Cozy nursing armchair/cushion
    oval(146, 162, 64, 14, '#e0c4ba'),
    cat(126, 166, 0.92, {
      ...GINGER,
      ...HAPPY,
      eyes: 'closed',
      look: 3,
      right: [164, 134],
      shadow: false,
    }),
    // Tiny sleeping kitten snuggled warmly against mother's chest in a soft pastel blanket
    oval(156, 138, 22, 13, '#fff2dc'),
    cat(152, 142, 0.36, {
      ...WHITE,
      eyes: 'closed',
      mouth: 'smile',
      shadow: false,
    }),
    heart(146, 48, 1.05, CORAL),
    // Small milk carton icon peacefully on side table showing nurturing milk
    table(252, 172, 76, 44, WOOD),
    milk(252, 128, 0.95),
  ),
  exception: stage(
    'blue',
    0,
    // Row of four identical matching blue umbrellas standing together, while ONE bright red umbrella stands apart in a gold ring!
    each([118, 154, 190], (x) => umbrellaUp(x, 96, 0.56, TEAL)),
    // The one clearly different exception standing apart on the right
    umbrellaUp(262, 90, 0.68, RED),
    ring(262, 96, 36, GOLD, 3.5),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [112, 112] }),
  ),
  corporation: stage(
    'grey',
    0,
    // Three smaller company buildings at bottom merging via golden connecting lines into ONE giant grand corporate skyscraper!
    building(160, 108, 92, 94, NAVY, '#dcebf2'),
    star(160, 24, 0.9, GOLD),
    line('M64 120V108H256V120M160 108V120', GOLD, 4),
    building(64, 154, 46, 36, TEAL, '#eef6fa'),
    building(160, 154, 46, 36, SLATE, '#eef6fa'),
    building(256, 154, 46, 36, '#b87664', '#eef6fa'),
  ),
  encounter: stage(
    'green',
    0,
    // Hiker cat rounding a forest bend and suddenly coming face-to-face with a big startled brown bear on the trail!
    tree(46, 146, 1.0, SAGE),
    tree(278, 146, 1.0, SAGE),
    // Startled hiker cat on left
    cat(86, 172, 0.82, {
      eyes: 'open',
      mouth: 'open',
      hat: cap(RED),
      look: 3,
      right: [128, 122],
    }),
    dash('M86 38V50M68 46l8 8M104 46l-8 8', RED, 3.5),
    // Big cute surprised brown bear right in the middle of the trail!
    circle(206, 62, 11, BARK),
    circle(254, 62, 11, BARK),
    oval(230, 126, 34, 34, BARK),
    circle(230, 84, 28, BARK),
    oval(230, 92, 14, 10, '#d8b48a'),
    oval(230, 87, 5, 3.5, DARK),
    circle(218, 78, 3, DARK),
    circle(242, 78, 3, DARK),
    rect(204, 142, 16, 20, BARK, 6),
    rect(240, 142, 16, 20, BARK, 6),
  ),
  occupy: stage(
    'sand',
    0,
    // Giant sprawled-out lounging cat and plush pillows completely filling every inch of a couch while small friend looks for space!
    // Long cozy couch completely occupied!
    rect(96, 86, 202, 54, TEAL, 12),
    rect(88, 106, 18, 44, '#3d7273', 6),
    rect(288, 106, 18, 44, '#3d7273', 6),
    rect(96, 122, 202, 30, '#467c7d', 8),
    // Sprawled-out cat + stack of boxes/pillows filling the entire sofa
    oval(140, 114, 24, 14, CORAL),
    oval(254, 114, 24, 14, GOLD),
    cat(198, 134, 0.82, {
      ...GRIN,
      eyes: 'closed',
      left: [132, 112],
      right: [264, 112],
      shadow: false,
    }),
    // Small friend on left finding zero room left
    cat(50, 172, 0.72, { ...GINGER, ...SAD, eyes: 'open', look: 3 }),
  ),
  update: stage(
    'sky',
    0,
    // Cat pinning a crisp glowing fresh new notice page right over an old faded dusty sheet on a bulletin board with refresh arrow!
    rect(122, 24, 168, 122, WOOD, 8),
    rect(132, 34, 148, 102, '#e6d8be', 4),
    // Old faded sheet tucked behind
    rect(144, 46, 74, 78, '#d4d0c8', 3),
    text(154, 62, [50, 42, 46], 11, '#b0aca4', 4),
    // Fresh bright new updated card pinned cleanly on top with golden star!
    rect(184, 52, 82, 76, PAPER, 4),
    rect(184, 52, 82, 14, TEAL, 3),
    text(196, 78, [56, 44, 52], 11, SLATE, 4.5),
    star(258, 46, 0.95, GOLD),
    // Refresh arrow showing update
    curve('M152 38Q192 16 232 38', RED, 4),
    tri(224, 30, 238, 40, 222, 44, RED),
    cat(62, 172, 0.88, { ...GRIN, look: 3, right: [122, 108] }),
  ),
  consistent: stage(
    'mint',
    0,
    // Four identical tall green bar columns all hitting the exact same steady dotted target line cleanly!
    rect(112, 28, 186, 122, PAPER, 8),
    dotted('M124 66H286', RED, 3.5),
    each([136, 174, 212, 250], (x) => rect(x, 66, 24, 72, SAGE, 4)),
    tick(276, 46, 0.95, SAGE),
    cat(58, 172, 0.88, { ...HAPPY, look: 3, right: [112, 108] }),
  ),
  prospect: stage(
    'gold',
    0,
    // Smiling cat on a green hilltop gazing through a brass telescope toward a bright golden rising sun & sparkling city on horizon!
    hill(68, 176, 180, 72, '#8db097'),
    // Distant golden sunrise & shining hopeful city on horizon
    sun(254, 66, 20),
    building(242, 128, 22, 34, GOLD, PAPER),
    building(268, 128, 26, 44, '#e3b254', PAPER),
    star(216, 44, 0.8, GOLD),
    star(286, 42, 0.8, GOLD),
    // Cat looking eagerly through a brass telescope
    cat(82, 152, 0.78, { ...GRIN, look: 3, right: [124, 102], shadow: false }),
    line('M112 96L154 84', GOLD, 9),
    line('M154 84L162 82', BARK, 11),
  ),
  integrate: stage(
    'blue',
    0,
    // Separate colored shapes (red roof, blue walls, gold window) sliding inward via arrows to form ONE complete cozy house!
    // Left separated pieces
    tri(30, 62, 54, 38, 78, 62, RED),
    rect(34, 74, 40, 32, SKY, 3),
    rect(46, 116, 18, 18, GOLD, 2),
    arrow(92, 86, 134, 86, TEAL, 5),
    // Unified integrated whole house on right!
    house(206, 148, 1.35, '#eef6fa', RED),
    rect(194, 104, 24, 20, GOLD, 2),
    star(206, 46, 0.95, GOLD),
    cat(272, 172, 0.76, { ...GRIN, look: -3, left: [236, 124] }),
  ),
  retain: stage(
    'sky',
    0,
    // Strong wind blowing autumn leaves away to the right while determined cat grips its bright red umbrella tightly keeping it!
    curve('M28 48H116M42 66H132M186 52H284', '#8ab4cc', 3.5),
    leaf(224, 42, 0.6, 45, GOLD),
    leaf(268, 68, 0.6, 60, CORAL),
    leaf(248, 112, 0.55, 35, GOLD),
    // Cat holding tightly onto its favorite red umbrella cleanly above head so it doesn't blow away
    umbrellaUp(154, 66, 1.02, RED),
    cat(126, 174, 0.76, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [154, 116],
    }),
  ),
  rapidly: stage(
    'rose',
    0,
    // Sleek red express train streaking across the scene at blazing speed with long wind trails while startled cat watches!
    line('M14 54H136M24 72H124M10 90H110', '#d98f82', 4.5),
    train(226, 104, 0.92, RED),
    line('M12 114H310', SLATE, 4),
    cat(76, 172, 0.8, { eyes: 'open', mouth: 'open', look: 3 }),
  ),
  differ: stage(
    'lilac',
    0,
    // Two wildly contrasting houses side by side: a tall pointy red-roofed wooden cottage vs a round blue-domed modern pod!
    // Left: tall traditional pointy red cottage
    house(82, 148, 1.15, PAPER, RED),
    // Right: round smooth teal dome house with round door
    path('M186 148Q186 72 242 72Q298 72 298 148Z', TEAL),
    circle(242, 116, 16, '#dcebf2'),
    // Contrasting opposite arrows between them
    arrow(146, 86, 124, 86, RED, 4),
    arrow(168, 86, 190, 86, TEAL, 4),
    cat(158, 174, 0.62, { ...HAPPY }),
  ),
  intellectual: stage(
    'blue',
    0,
    // Scholarly cat wearing glasses studying at a desk surrounded cleanly by globe, open book, chess piece, and bulb!
    cat(160, 152, 0.72, { ...HAPPY, hat: glasses(DARK), shadow: false }),
    table(160, 172, 212, 40, WOOD),
    book(160, 136, 0.88, NAVY),
    // Floating intellectual icons cleanly above head
    circle(68, 54, 22, '#5e95b8'),
    path('M56 44Q66 36 80 44Q80 56 68 62Z', SAGE),
    circle(160, 26, 13, '#f6d658'),
    rect(155, 38, 10, 6, SLATE, 2),
    // Chess rook piece on right
    rect(240, 44, 22, 28, GOLD, 3),
    rect(236, 36, 30, 10, GOLD, 2),
    rect(236, 68, 30, 8, BARK, 2),
  ),
  origin: stage(
    'green',
    0,
    // Blue river winding down from a high mountain peak, with a glowing red ring spotlighting the tiny spring where it begins!
    hill(88, 148, 164, 112, '#7d9cb3', PAPER),
    // Winding river starting at the spring on the mountainside and widening down to bottom right
    path(
      'M98 74Q134 94 128 118Q120 142 184 152L320 158V176L156 172Q96 154 106 118Q112 96 92 78Z',
      '#6fa6c4',
    ),
    // Glowing highlight ring right at the river's starting spring (origin)!
    circle(96, 74, 7, '#bfe8ff'),
    ring(96, 74, 18, RED, 4),
    cat(246, 172, 0.78, { ...HAPPY, look: -3, left: [188, 106] }),
  ),
  interpretation: stage(
    'sand',
    0,
    // Two cats staring at the exact same wavy abstract painting on a gallery wall: one thinks it's a fish, the other a bird!
    rect(120, 22, 80, 62, WOOD, 5),
    rect(128, 30, 64, 46, PAPER, 2),
    // Ambiguous wavy teal shape in painting
    path('M140 54Q158 36 176 54Q158 70 140 54Z', TEAL),
    tri(172, 54, 186, 44, 186, 64, TEAL),
    // Left cat interprets it as a fish
    cat(64, 172, 0.82, { ...HAPPY, look: 3 }),
    thought(64, 46, 76, 44, 64, 84, PAPER),
    fish(64, 46, 0.9, TEAL),
    // Right cat interprets it as a flying bird
    cat(256, 172, 0.82, { ...GINGER, ...HAPPY, look: -3 }),
    thought(256, 46, 76, 44, 256, 84, PAPER),
    bird(256, 48, 0.85, TEAL, '#3d7273'),
  ),
  acquisition: stage(
    'gold',
    0,
    // Joyful cat stepping happily out of a cozy music shop holding a brand-new guitar with a bright golden tag & receipt!
    house(246, 150, 1.05, PAPER, TEAL),
    cat(116, 172, 0.88, { ...GRIN, look: -2, right: [164, 114] }),
    guitar(168, 144, 0.76, 22),
    // Little golden tag fluttering off the newly acquired guitar
    rect(182, 86, 16, 10, GOLD, 2),
    star(158, 48, 0.9, GOLD),
    star(196, 62, 0.75, CORAL),
  ),
  recognition: stage(
    'mint',
    0,
    // Cat explorer spotting a rare fluttering coral butterfly in the woods, matching it to its field-guide book with a green tick!
    butterfly(242, 66, 1.25, CORAL),
    flower(246, 152, 34, GOLD, 1.0),
    // Open field guide held beside cat showing matching butterfly picture!
    book(154, 134, 1.1, NAVY),
    butterfly(154, 118, 0.52, CORAL),
    tick(196, 66, 1.15, SAGE),
    cat(66, 172, 0.88, { ...GRIN, look: 3, right: [122, 116] }),
  ),
  variation: stage(
    'rose',
    0,
    // Four matching teacups of the exact same shape on a shelf, each decorated with a different pattern (plain, stripe, dot, star)!
    table(196, 172, 186, 44, WOOD),
    mug(132, 128, 0.95, TEAL),
    mug(174, 128, 0.95, CORAL),
    line('M164 118H184', PAPER, 3),
    mug(216, 128, 0.95, GOLD),
    circle(216, 118, 4, PAPER),
    mug(258, 128, 0.95, MAUVE),
    star(258, 118, 0.48, PAPER),
    cat(60, 172, 0.88, { ...HAPPY, look: 3, right: [112, 114] }),
  ),
  representation: stage(
    'blue',
    0,
    // Suited cat lawyer standing before a judge's bench speaking up on behalf of a shy small ginger cat sitting safely beside it!
    // Judge bench on right
    cat(264, 144, 0.72, {
      ...GREY,
      ...SUIT,
      eyes: 'open',
      mouth: 'flat',
      hat: glasses(DARK),
      look: -3,
      shadow: false,
    }),
    table(256, 172, 86, 46, WOOD),
    // Suited lawyer cat speaking up in front of small client cat
    cat(154, 172, 0.86, { ...SUIT, ...HAPPY, look: 3, right: [204, 112] }),
    bubble(184, 44, 72, 40, 166, 82, PAPER),
    text(158, 34, [48, 34], 10, NAVY, 4.5),
    // Quiet client ginger cat sitting behind lawyer
    cat(62, 172, 0.68, { ...GINGER, ...HAPPY, look: 3 }),
  ),
  emphasis: stage(
    'gold',
    0,
    // Cat speaking into a microphone with a speech bubble showing two small muted dots followed by ONE huge blazing red star!
    cat(76, 172, 0.88, { ...GRIN, look: 3, right: [122, 116] }),
    mic(126, 108, 0.95, -18),
    bubble(216, 62, 152, 74, 142, 98, PAPER),
    circle(164, 62, 5, STONE),
    circle(184, 62, 5, STONE),
    // Huge emphasized blazing burst!
    star(238, 62, 2.35, RED),
    star(238, 62, 1.15, GOLD),
  ),
  undertake: stage(
    'sky',
    0,
    // Determined cat strapping on a backpack taking its first bold step up a tall snowy mountain path toward a summit flag!
    hill(232, 152, 156, 112, '#7d9cb3', PAPER),
    flag(232, 40, 32, RED),
    dotted('M124 148Q168 118 214 68', GOLD, 4),
    rect(48, 116, 20, 28, RED, 5),
    cat(82, 172, 0.86, { ...GRIN, look: 3, kick: true, right: [126, 122] }),
  ),
  gay: stage(
    'rose',
    0,
    // Two joyful cats wearing matching teal caps holding paws lovingly beneath a bright rainbow and heart cleanly above!
    rainbow(160, 150, 116),
    cat(116, 172, 0.84, {
      ...GRIN,
      hat: cap(TEAL),
      look: 3,
      right: [158, 128],
    }),
    cat(204, 172, 0.84, {
      ...GINGER,
      ...GRIN,
      hat: cap(TEAL),
      look: -3,
      left: [162, 128],
    }),
    heart(160, 48, 1.15, CORAL),
  ),
  slight: stage(
    'mint',
    0,
    // Tall clear measuring glass showing just a razor-thin sliver of blue water at the very bottom spotlighted by a magnifying lens!
    rect(152, 34, 72, 116, '#ffffffbb', 8),
    rect(156, 134, 64, 12, '#6fa6c4', 3),
    `<rect x="152" y="34" width="72" height="116" rx="8" fill="none" stroke="${SLATE}" stroke-width="4"/>`,
    lens(222, 134, 0.88, -32),
    arrow(258, 138, 238, 138, RED, 3.5),
    cat(72, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [132, 136],
    }),
  ),
  enterprise: stage(
    'sand',
    0,
    // Bustling cheerful storefront workshop with striped awning, delivery car parked outside, and two energetic cats at work!
    rect(34, 42, 164, 110, PAPER, 8),
    path('M28 52H204L196 72H36Z', TEAL),
    rect(56, 86, 48, 40, '#dcebf2', 4),
    rect(128, 92, 42, 60, WOOD, 4),
    cat(86, 172, 0.72, { ...GRIN, hat: chefHat, look: 3 }),
    cat(152, 172, 0.72, { ...GINGER, ...HAPPY, look: 3 }),
    car(256, 156, 1.15, RED),
    box(256, 118, 26, 20, GOLD),
  ),
  contemporary: stage(
    'blue',
    0,
    // Two side-by-side time windows: old sepia horse-cart past (left, faded) vs bright glowing modern city & phone cat (right)!
    // Left: faded old past
    rect(18, 26, 126, 124, '#e6dfd0', 10),
    house(80, 122, 0.82, '#d8cfc0', '#a69884'),
    // Right: bright vibrant contemporary present with glass tower & smartphone cat!
    rect(164, 22, 138, 132, '#eef8ff', 10),
    `<rect x="164" y="22" width="138" height="132" rx="10" fill="none" stroke="${TEAL}" stroke-width="4"/>`,
    building(266, 146, 42, 88, SLATE, '#bfe8ff'),
    cat(210, 152, 0.72, { ...GRIN, look: 3, right: [244, 118], shadow: false }),
    phone(246, 116, 0.72, 12),
  ),
  ease: stage(
    'sky',
    0,
    // Smiling cat relaxing comfortably in a curved coral hammock strung between two sunny palm trees!
    sun(254, 30, 13),
    palm(46, 154, 1.15),
    palm(274, 154, 1.15),
    // Gently sagging hammock slung between the two palm trunks
    curve('M56 96Q160 148 264 96', BARK, 3.5),
    path('M82 108Q160 154 238 108Q160 132 82 108Z', CORAL),
    cat(160, 128, 0.66, { ...HAPPY, eyes: 'closed', shadow: false }),
    mug(202, 120, 0.6, GOLD),
  ),
  assure: stage(
    'mint',
    0,
    // Warm reassuring navy cat gently placing a paw on a worried ginger friend's shoulder beside a sunny green-tick bubble!
    cat(98, 172, 0.88, { ...GRIN, look: 3, right: [184, 126] }),
    cat(216, 172, 0.84, {
      ...GINGER,
      ...SAD,
      eyes: 'open',
      mouth: 'smile',
      look: -3,
    }),
    bubble(148, 44, 92, 46, 122, 84, PAPER),
    sun(128, 44, 10),
    tick(168, 44, 0.95, SAGE),
    heart(160, 96, 0.9, CORAL),
  ),
}
