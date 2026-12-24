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
  helmet,
  glasses,
  SUIT,
  stage,
  dash,
  book,
  closed,
  cake,
  mug,
  flower,
  leaf,
  bird,
  fish,
  trophy,
  flag,
  door,
  lock,
  cloud,
  rain,
  cactus,
  boat,
  cap,
  rainbow,
  rock,
} from './art.mjs'
import {
  dotted,
  ring,
  curve,
  train,
  plane,
  pine,
  sofa,
  umbrellaUp,
  guitar,
  note,
} from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZCF = {
  demand: stage(
    'rose',
    0,
    // Angry impatient cat pounding the counter pointing sharply at a cake bubble while startled waiter cat sweats!
    table(160, 168, 128, 44, WOOD),
    cat(76, 172, 0.88, {
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: 3,
      right: [132, 118],
    }),
    bubble(112, 42, 74, 46, 94, 82, PAPER),
    cake(112, 56, 0.56),
    dash('M136 108l6 -8M146 112h8', RED, 3),
    cat(246, 172, 0.86, {
      ...GINGER,
      ...SAD,
      eyes: 'open',
      mouth: 'open',
      look: -3,
    }),
    path('M272 96Q277 106 272 109Q267 106 272 96Z', TEAR),
  ),
  due: stage(
    'sand',
    0,
    // Library book sitting beside a wall calendar with TODAY circled boldly in red and a ringing clock!
    rect(122, 20, 102, 92, PAPER, 6),
    rect(122, 20, 102, 22, RED, 6),
    rect(122, 32, 102, 10, RED),
    each([0, 1], (r) =>
      each([0, 1, 2], (c) => {
        const hit = r === 1 && c === 2
        const x = 136 + c * 28
        const y = 56 + r * 28
        return hit
          ? ring(x + 8, y + 6, 13, RED, 3.5) + circle(x + 8, y + 6, 5, RED)
          : rect(x, y, 16, 10, STONE, 2)
      }),
    ),
    clock(266, 56, 22),
    dash('M240 34l-8 -6M292 34l8 -6', RED, 3.5),
    closed(244, 148, 56, TEAL),
    cat(66, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [120, 106],
    }),
  ),
  current: stage(
    'blue',
    0,
    // Three wall calendar cards: faded grey past (left), faded future ? (right), glowing bright sunny TODAY in center!
    rect(24, 44, 70, 74, '#cfd6e2', 6),
    rect(24, 44, 70, 16, SLATE, 6),
    rect(118, 28, 84, 92, '#fff9e0', 8),
    `<rect x="118" y="28" width="84" height="92" rx="8" fill="none" stroke="${RED}" stroke-width="4.5"/>`,
    rect(118, 28, 84, 20, RED, 6),
    sun(160, 82, 16),
    rect(226, 44, 70, 74, '#cfd6e2', 6),
    rect(226, 44, 70, 16, SLATE, 6),
    cat(160, 174, 0.62, { ...GRIN }),
  ),
  century: stage(
    'gold',
    0,
    // 100 years apart: old steam train on the left transforming over a century into a sleek modern airplane on the right!
    train(74, 106, 0.72, DARK),
    arrow(132, 74, 186, 74, RED, 5),
    plane(244, 62, 0.72, -10),
    // 10-decade tick timeline bar spanning below
    line('M32 132H288', BARK, 4.5),
    each([32, 64, 96, 128, 160, 192, 224, 256, 288], (x) =>
      line(`M${x} 126V138`, BARK, 2.5),
    ),
    cat(160, 174, 0.56, { ...HAPPY, hat: glasses(DARK), look: 3 }),
  ),
  exist: stage(
    'green',
    0,
    // Lively blooming garden with bright sun, chirping bird, green tree, and breathing happy cat — alive and real!
    sun(272, 34, 16),
    tree(252, 150, 1.2, SAGE),
    bird(206, 52, 1, SKY, '#6f9cb8'),
    flower(164, 152, 38, CORAL, 1.15),
    cat(86, 172, 0.92, { ...GRIN, left: [42, 114], right: [130, 114] }),
    heart(86, 46, 1, CORAL),
  ),
  fine: stage(
    'mint',
    0,
    // Relaxed smiling cat sitting cozily in a soft armchair sipping warm tea — everything is just fine!
    sofa(160, 166, 0.88, CORAL),
    cat(160, 144, 0.78, {
      ...HAPPY,
      left: [122, 124],
      right: [198, 124],
      shadow: false,
    }),
    mug(206, 128, 0.78, TEAL),
    line('M202 104Q199 98 202 94M210 104Q207 98 210 94', PAPER, 2.5),
    tick(264, 48, 1.1, SAGE),
  ),
  former: stage(
    'sand',
    0,
    // Older grey cat in cozy casual jumper looking warmly at a framed sepia portrait of itself wearing its old crown!
    rect(164, 24, 114, 96, BARK, 6),
    rect(172, 32, 98, 80, '#efe3cc', 3),
    cat(221, 108, 0.56, { ...GREY, ...HAPPY, hat: crown, shadow: false }),
    cat(82, 172, 0.92, {
      ...GREY,
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [142, 106],
    }),
  ),
  response: stage(
    'sky',
    0,
    // Ginger cat calling out a question bubble on the left; navy cat smiling brightly replying with an apple answer!
    cat(66, 172, 0.86, { ...GINGER, eyes: 'open', mouth: 'open', look: 3 }),
    bubble(96, 42, 62, 38, 82, 78, PAPER),
    line('M90 36Q91 29 97 29Q103 29 102 36Q101 40 97 43V45', SLATE, 3.8),
    circle(97, 52, 2.6, SLATE),
    cat(252, 172, 0.88, { ...GRIN, look: -3, left: [198, 116] }),
    bubble(214, 52, 78, 44, 232, 88, '#fff7dc'),
    circle(214, 54, 11, RED),
    line('M214 43L217 36', BARK, 2.8),
    leaf(220, 39, 0.45, 35, SAGE),
  ),
  knowledge: stage(
    'lilac',
    0,
    // Smiling cat in glasses beside a tall stack of books with a glowing lightbulb and globe floating above!
    closed(196, 152, 78, NAVY),
    closed(196, 140, 74, TEAL),
    closed(196, 128, 70, RED),
    closed(196, 116, 66, GOLD),
    circle(254, 62, 26, '#5e95b8'),
    path('M240 50Q252 40 266 48Q268 62 254 68Z', SAGE),
    circle(176, 54, 18, '#f6d658'),
    rect(170, 70, 12, 8, SLATE, 2),
    star(142, 42, 0.8, GOLD),
    cat(76, 172, 0.92, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [142, 114],
    }),
  ),
  firm: stage(
    'grey',
    0,
    // Left: navy cat presses down hard on a solid stone block that does not budge; right: ginger cat presses a soft cushion that sinks deeply!
    // Left: solid unyielding grey stone block + navy cat pressing downward with bounce lines
    rect(46, 112, 86, 44, SLATE, 6),
    rect(54, 120, 70, 28, '#8d96aa', 3),
    cat(90, 120, 0.68, {
      ...GRIN,
      left: [68, 110],
      right: [112, 110],
      shadow: false,
    }),
    dash('M58 102l-8 -8M122 102l8 -8', RED, 3.5),
    tick(90, 24, 0.95, SAGE),
    // Right: fluffy soft coral cushion sinking deeply into a U-dent under ginger cat's paws!
    path(
      'M184 116Q204 116 218 134Q232 142 246 134Q260 116 280 116Q288 156 232 156Q176 156 184 116Z',
      '#f0a698',
    ),
    cat(232, 140, 0.68, {
      ...GINGER,
      eyes: 'open',
      mouth: 'open',
      left: [212, 130],
      right: [252, 130],
      shadow: false,
    }),
    arrow(232, 22, 232, 46, SLATE, 3.5),
  ),
  feature: stage(
    'blue',
    0,
    // Sleek red car with its special golden sunroof/star wheel highlighted inside a bright magnifying spotlight!
    car(206, 148, 1.45, RED),
    star(206, 108, 0.95, GOLD),
    ring(206, 108, 22, GOLD, 4),
    cat(66, 172, 0.9, { ...GRIN, look: 3, right: [122, 112] }),
  ),
  affect: stage(
    'sky',
    0,
    // Cat dropping a pebble into a blue pond, sending concentric ripples out to rock a little paper boat!
    oval(196, 144, 104, 24, '#6fa6c4'),
    // Ripples expanding from dropped pebble
    `<ellipse cx="146" cy="144" rx="22" ry="6" fill="none" stroke="${PAPER}" stroke-width="2.5"/>`,
    `<ellipse cx="146" cy="144" rx="40" ry="11" fill="none" stroke="${PAPER}" stroke-width="2.5"/>`,
    circle(146, 108, 6, SLATE),
    arrow(146, 80, 146, 100, RED, 3.5),
    // Paper boat rocking on the ripples on the right
    at(
      246,
      134,
      path('M-24 0H24L16 12H-16Z', PAPER) + tri(0, -20, -14, 0, 14, 0, PAPER),
      1,
      14,
    ),
    cat(58, 172, 0.86, { ...HAPPY, look: 3, right: [128, 92] }),
  ),
  relate: stage(
    'rose',
    0,
    // Sad ginger cat crying over a dropped ice cream while caring navy cat sits beside it picturing its own dropped cone!
    oval(98, 166, 16, 6, RED),
    tri(88, 162, 104, 152, 110, 166, GOLD),
    cat(64, 172, 0.84, {
      ...GINGER,
      ...SAD,
      eyes: 'cry',
      tears: true,
      look: 3,
    }),
    cat(222, 172, 0.86, {
      ...SAD,
      eyes: 'open',
      mouth: 'smile',
      look: -3,
      left: [148, 128],
    }),
    // Navy cat's empathetic thought bubble showing it remembers dropping its own cone too
    thought(228, 44, 96, 54, 222, 82, PAPER),
    oval(222, 54, 14, 6, RED),
    circle(220, 46, 9, CORAL),
    tri(224, 48, 244, 34, 240, 56, GOLD),
    heart(146, 76, 1.15, CORAL),
  ),
  official: stage(
    'gold',
    0,
    // Uniformed suited cat behind a formal desk stamping a red ribbon wax seal onto an official paper beneath a flag!
    flag(264, 118, 68, RED),
    cat(160, 124, 0.78, {
      ...SUIT,
      eyes: 'open',
      mouth: 'flat',
      right: [212, 112],
      shadow: false,
    }),
    table(160, 172, 164, 48, WOOD),
    // Official stamped parchment with red wax seal on desk
    rect(128, 104, 68, 22, PAPER, 3),
    circle(182, 115, 7, RED),
    // Brass stamp held in paw
    rect(206, 94, 14, 24, BARK, 3),
    rect(200, 114, 26, 8, GOLD, 2),
  ),
  private: stage(
    'lilac',
    0,
    // Closed bedroom door with a red padlock and cat writing secretly in a locked personal diary!
    door(254, 152, 54, 106, WOOD),
    lock(254, 104, 0.72, false),
    cat(96, 172, 0.9, {
      ...HAPPY,
      look: -2,
      left: [52, 126],
      right: [134, 126],
    }),
    // Personal pink locked diary held close
    rect(118, 112, 44, 34, CORAL, 5),
    lock(140, 138, 0.45, false),
  ),
  opinion: stage(
    'sand',
    0,
    // Two friends watching the same movie screen: one thinks a big happy gold star, the other thinks a sleepy moon!
    rect(116, 20, 88, 56, DARK, 5),
    rect(122, 26, 76, 44, '#dcebf2', 2),
    house(160, 66, 0.5, PAPER, RED),
    cat(66, 172, 0.84, { ...GRIN, look: 3 }),
    bubble(66, 48, 62, 40, 66, 84, PAPER),
    star(66, 48, 1.05, GOLD),
    cat(254, 172, 0.84, { ...GREY, ...SAD, eyes: 'open', look: -3 }),
    bubble(254, 48, 62, 40, 254, 84, PAPER),
    cloud(254, 52, SLATE, 0.48),
  ),
  represent: stage(
    'mint',
    0,
    // Three cheering cats in matching red scarves behind while ONE proud cat wearing the same scarf shakes paws for them!
    cat(46, 172, 0.56, { ...GINGER, ...HAPPY, look: 3 }),
    rect(34, 146, 24, 6, RED, 2),
    cat(92, 172, 0.56, { ...WHITE, ...HAPPY, look: 3 }),
    rect(80, 146, 24, 6, RED, 2),
    dotted('M124 72V162', SLATE, 3),
    cat(178, 172, 0.82, { ...GRIN, look: 3, right: [224, 128] }),
    rect(162, 136, 32, 7, RED, 2),
    cat(268, 172, 0.84, {
      ...GREY,
      ...SUIT,
      ...HAPPY,
      hat: crown,
      look: -3,
      left: [224, 128],
    }),
  ),
  international: stage(
    'sky',
    0,
    // Big sunny Earth globe with flying plane overhead and three cats waving different flags around the globe!
    plane(160, 28, 0.58, -6),
    circle(160, 108, 46, '#5e95b8'),
    path('M134 88Q152 72 178 82Q184 102 164 114Q140 116 134 88Z', SAGE),
    flag(44, 108, 44, RED),
    cat(62, 172, 0.68, { ...HAPPY, look: 3 }),
    flag(248, 108, 44, GOLD),
    cat(258, 172, 0.68, { ...GINGER, ...HAPPY, look: -3 }),
  ),
  notice: stage(
    'gold',
    0,
    // Strolling cat suddenly stopping wide-eyed with surprise lines as it spots a gleaming gold coin on the ground!
    cat(108, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [164, 128],
    }),
    dash('M108 32V46M86 40l8 10M130 40l-8 10', RED, 3.5),
    coin(222, 152, 13),
    star(222, 126, 0.8, GOLD),
    star(244, 142, 0.65, GOLD),
  ),
  structure: stage(
    'sand',
    0,
    // Half-built wooden house clearly exposing its neat beams, roof trusses, and brick base inspected by a hard-hat cat!
    rect(134, 134, 146, 18, '#c97a62', 3),
    // Exposed wooden frame beams and roof truss
    line(
      'M146 134V72H268V134M146 72L207 32L268 72M207 32V134M146 104H268M146 72L207 104L268 72',
      WOOD,
      6,
    ),
    cat(66, 172, 0.88, {
      ...HAPPY,
      hat: helmet(GOLD),
      look: 3,
      right: [122, 108],
    }),
  ),
  region: stage(
    'sky',
    0,
    // Three distinct landscape regions side by side: snowy mountain (left), green forest (middle), cactus desert (right)!
    rect(-1000, 150, 1106, 1200, '#dfe8f1'),
    rect(106, 150, 108, 1200, '#b9cfae'),
    rect(214, 150, 1106, 1200, '#e3c07f'),
    // Snowy mountain region
    tri(12, 150, 56, 62, 100, 150, '#8f9cb3'),
    tri(40, 94, 56, 62, 72, 94, PAPER),
    // Green forest region
    pine(142, 150, 1.05, SAGE),
    pine(178, 150, 0.9, '#5f8a6c'),
    // Sunny desert cactus region
    cactus(266, 150, 1.15),
    sun(282, 36, 14),
    dotted('M106 32V162M214 32V162', PAPER, 3),
  ),
  influence: stage(
    'sky',
    0,
    // Smiling wind-cloud blowing a gentle breeze that bends tall wheat and pushes a little red sailboat smoothly!
    cloud(66, 52, PAPER, 0.95),
    curve('M108 46Q144 40 176 52M114 62Q152 58 186 68', '#9ec4d6', 3.5),
    rect(-1000, 134, 2320, 1200, '#6fa6c4'),
    boat(224, 140, 1.15, RED, PAPER),
    cat(218, 124, 0.48, { ...HAPPY, look: 3, shadow: false }),
  ),
  simple: stage(
    'mint',
    0,
    // Clean straight path vs tangled complicated zig-zag maze (crossed out): cat takes the easy straight way to the house!
    // Top: tangled complex route crossed out
    rect(126, 20, 174, 58, '#edf1f5', 8),
    line(
      'M140 50L158 30L170 68L188 32L204 66L222 30L236 68L254 48',
      SLATE,
      3.5,
    ),
    cross(276, 48, 1, RED),
    // Bottom: clean straight simple route with green tick to a cozy house
    rect(126, 94, 174, 58, PAPER, 8),
    arrow(140, 124, 232, 124, SAGE, 5.5),
    house(266, 142, 0.56, '#fff6e0', RED),
    cat(62, 172, 0.88, { ...GRIN, look: 3, right: [124, 122] }),
  ),
  average: stage(
    'blue',
    0,
    // Three cats standing in a line: very tall cat (left), very tiny kitten (right), ordinary medium cat in middle!
    dotted('M24 88H296', RED, 3),
    cat(68, 172, 1.16, { ...GREY, ...HAPPY }),
    cat(164, 172, 0.8, { ...HAPPY }),
    cat(254, 172, 0.5, { ...GINGER, ...HAPPY }),
  ),
  management: stage(
    'sand',
    0,
    // Suited cat in glasses beside a schedule board coordinating two busy hard-hat cats building together below!
    rect(18, 22, 108, 74, PAPER, 6),
    tick(38, 44, 0.55, SAGE),
    rect(52, 41, 58, 6, STONE, 3),
    tick(38, 70, 0.55, SAGE),
    rect(52, 67, 48, 6, STONE, 3),
    cat(72, 172, 0.84, {
      ...SUIT,
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [128, 118],
    }),
    // Two worker cats organizing boxes on right
    box(218, 154, 42, 34, WOOD),
    cat(176, 172, 0.72, {
      ...GINGER,
      ...HAPPY,
      hat: helmet(GOLD),
      look: 3,
      right: [204, 132],
    }),
    cat(268, 172, 0.72, {
      ...WHITE,
      ...HAPPY,
      hat: helmet(GOLD),
      look: -3,
      left: [236, 132],
    }),
  ),
  character: stage(
    'rose',
    0,
    // One cohesive sunny park scene showing three distinct personalities side by side: lively musician, calm reader, generous sharer!
    // Left: lively musical ginger cat strumming guitar with music note
    cat(64, 172, 0.72, { ...GINGER, ...GRIN, look: 3, right: [88, 134] }),
    guitar(84, 158, 0.52, -24),
    note(96, 48, RED, 0.85),
    // Center: quiet thoughtful navy cat in glasses absorbed in a thick book cleanly below face
    cat(160, 172, 0.76, { ...HAPPY, hat: glasses(DARK), right: [188, 146] }),
    book(160, 156, 0.66, NAVY),
    // Right: warm generous white cat offering a cake with a smile & heart
    cat(252, 172, 0.72, { ...WHITE, ...HAPPY, look: -3, left: [216, 132] }),
    cake(214, 144, 0.52),
    heart(252, 48, 0.9, CORAL),
  ),
  establish: stage(
    'green',
    0,
    // Two hard-hat cats setting a gleaming golden cornerstone into the foundation of a brand-new school building!
    house(196, 146, 1.35, PAPER, TEAL),
    rect(150, 126, 36, 22, GOLD, 3),
    star(168, 137, 0.6, PAPER),
    flag(196, 56, 28, RED),
    cat(76, 172, 0.88, {
      ...HAPPY,
      hat: helmet(GOLD),
      look: 3,
      right: [148, 132],
    }),
  ),
  final: stage(
    'gold',
    0,
    // Row of 4 train cars/blocks where the first three are plain grey and the 4th LAST one gleams gold under a checkered flag!
    each([36, 98, 160], (x) => rect(x, 102, 52, 48, STONE, 6)),
    rect(222, 92, 62, 58, GOLD, 6),
    star(253, 121, 1.15, PAPER),
    flag(253, 92, 52, RED),
    cat(74, 174, 0.64, { ...GRIN, look: 3 }),
  ),
  economy: stage(
    'mint',
    0,
    // Vibrant town circle linking factory goods, market shop, and bank coins flowing together in one system!
    // Factory (top-left)
    rect(34, 48, 56, 38, '#c97a62', 4),
    rect(72, 26, 12, 22, SLATE, 2),
    // Shop (top-right)
    house(256, 86, 0.82, PAPER, TEAL),
    // Coin bank (bottom-center)
    stack(160, 152, 6),
    // Connecting flow arrows
    curve('M102 44Q160 16 218 44', RED, 4.5),
    tri(210, 36, 224, 46, 208, 50, RED),
    curve('M254 96Q244 134 196 138', SAGE, 4.5),
    curve('M124 138Q76 134 64 96', GOLD, 4.5),
    cat(160, 118, 0.54, { ...SUIT, ...HAPPY, shadow: false }),
  ),
  fit: stage(
    'lilac',
    0,
    // Cat smiling in a neat teal sweater that fits just right, between a tiny too-small coral sweater (left) and huge baggy gold sweater (right)!
    // Left hanger: tiny shrunken coral sweater (too small)
    line('M64 34L44 48H84Z', SLATE, 3),
    rect(50, 48, 28, 22, CORAL, 4),
    oval(64, 48, 7, 3.5, '#e9e4ef'),
    rect(40, 50, 12, 10, CORAL, 3),
    rect(76, 50, 12, 10, CORAL, 3),
    cross(64, 92, 0.85, RED),
    // Center: smiling cat wearing a neat teal sweater that fits just right with green tick!
    cat(160, 172, 0.88, { ...GRIN, left: [122, 136], right: [198, 136] }),
    tick(160, 28, 1.15, SAGE),
    // Right hanger: giant oversized baggy gold sweater (too big)
    line('M254 28L216 48H292Z', SLATE, 3),
    rect(224, 48, 60, 74, GOLD, 6),
    oval(254, 48, 12, 5, '#e9e4ef'),
    rect(206, 52, 22, 44, GOLD, 5),
    rect(280, 52, 22, 44, GOLD, 5),
    cross(254, 142, 0.85, RED),
  ),
  guy: stage(
    'sky',
    0,
    // Friendly casual cat wearing a red cap waving cheerfully on a sunny city sidewalk!
    sun(274, 34, 15),
    house(64, 148, 0.78, PAPER, TEAL),
    tree(266, 148, 0.92, SAGE),
    cat(160, 172, 0.96, {
      ...GRIN,
      hat: cap(RED),
      right: [220, 104],
    }),
  ),
  function: stage(
    'blue',
    0,
    // Bright red umbrella doing its exact practical purpose shielding a dry happy cat cleanly from pouring rain!
    cloud(74, 28, SLATE, 0.78),
    cloud(248, 28, SLATE, 0.78),
    rain([
      [56, 54],
      [86, 66],
      [234, 54],
      [264, 66],
      [156, 24],
      [186, 22],
    ]),
    umbrellaUp(170, 82, 1.05, RED),
    cat(136, 172, 0.76, { ...GRIN, look: 3, right: [170, 118] }),
    tick(268, 126, 1.15, SAGE),
  ),
  image: stage(
    'sand',
    0,
    // Gallery showing a framed portrait painting of our cat AND a small stone statue of our cat while the real cat smiles!
    rect(128, 24, 78, 86, WOOD, 5),
    rect(136, 32, 62, 70, '#eef4f8', 3),
    cat(167, 98, 0.48, { ...HAPPY, shadow: false }),
    // Stone bust statue on a pedestal on right
    rect(236, 118, 52, 34, STONE, 3),
    cat(262, 122, 0.46, {
      ...GREY,
      shirt: STONE,
      sleeve: STONE,
      trousers: STONE,
      ...HAPPY,
      shadow: false,
    }),
    cat(66, 172, 0.9, { ...GRIN, look: 3, right: [118, 116] }),
  ),
  behavior: stage(
    'rose',
    0,
    // Two contrasting table manners: kind cat sharing cake nicely (left, heart) vs grumpy cat spilling mug (right)!
    rect(16, 20, 134, 144, PAPER, 10),
    heart(83, 40, 0.95, CORAL),
    cake(106, 154, 0.56),
    cat(64, 156, 0.66, { ...HAPPY, look: 3, right: [96, 134], shadow: false }),
    rect(170, 20, 134, 144, PAPER, 10),
    rect(170, 20, 134, 10, CORAL, 5),
    rect(16, 20, 134, 10, SAGE, 5),
    cat(224, 156, 0.66, {
      ...GINGER,
      eyes: 'open',
      brows: 'angry',
      mouth: 'open',
      look: 3,
      shadow: false,
    }),
    at(276, 146, mug(0, 0, 0.72, RED), 1, 72),
    oval(282, 156, 14, 4, TEAR),
  ),
  addition: stage(
    'green',
    0,
    // Complete red-roofed cottage on left with a gleaming brand-new golden room wing being added onto its right side!
    house(128, 150, 1.2, PAPER, RED),
    // Newly added side room highlighted in warm gold with + sign overhead
    rect(162, 104, 62, 46, '#fff4cc', 4),
    `<rect x="162" y="104" width="62" height="46" rx="4" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
    tri(156, 104, 193, 76, 230, 104, GOLD),
    rect(184, 120, 18, 18, SKY, 2),
    line('M184 52H202M193 43V61', RED, 5),
    cat(272, 172, 0.84, {
      ...HAPPY,
      hat: helmet(GOLD),
      look: -3,
      left: [228, 120],
    }),
  ),
  determine: stage(
    'sky',
    0,
    // Cat captain firmly steering a big wooden ship wheel to guide its boat cleanly along a chosen path around rocks!
    rect(-1000, 136, 2320, 1200, '#5e95b8'),
    rock(268, 142, 0.85, SLATE),
    // Wooden ship deck & captain's helm wheel
    path('M24 128H198L180 162H42Z', WOOD),
    cat(96, 134, 0.76, { ...HAPPY, look: 3, right: [152, 108], shadow: false }),
    ring(156, 106, 22, BARK, 5),
    line('M156 80V132M130 106H182M138 88L174 124M174 88L138 124', BARK, 3.5),
    curve('M188 78Q234 42 288 64', RED, 5),
    tri(280, 56, 294, 66, 278, 72, RED),
  ),
  environment: stage(
    'green',
    0,
    // Rich natural world: snow-capped mountains, tall pines, clear blue stream with fish, flowers, sun, and flying bird!
    tri(14, 134, 66, 52, 118, 134, '#8f9cb3'),
    tri(48, 80, 66, 52, 84, 80, PAPER),
    sun(274, 34, 15),
    bird(196, 44, 0.95, SKY, '#6f9cb8'),
    pine(114, 148, 1.1, SAGE),
    pine(268, 148, 1.05, '#5f8a6c'),
    flower(66, 152, 26, CORAL, 0.9),
    oval(196, 152, 66, 16, '#6fa6c4'),
    fish(196, 152, 0.78, GOLD),
    cat(154, 174, 0.56, { ...HAPPY }),
  ),
  comment: stage(
    'sand',
    0,
    // Cat artist beside its easel painting while a friend adds a cheerful star remark in a speech bubble!
    rect(126, 38, 66, 58, WOOD, 4),
    rect(132, 44, 54, 46, '#dcebf2', 2),
    sun(150, 58, 7),
    tree(170, 88, 0.44, SAGE),
    line('M140 96L134 150M178 96L184 150', BARK, 4),
    cat(68, 172, 0.84, { ...HAPPY, look: 3 }),
    cat(248, 172, 0.86, { ...GINGER, ...HAPPY, look: -3, left: [198, 116] }),
    bubble(232, 38, 72, 40, 240, 76, PAPER),
    star(232, 38, 1.05, GOLD),
  ),
  occur: stage(
    'sky',
    0,
    // Passing grey rain cloud clearing as a bright rainbow suddenly appears across the sky while cat marvels!
    cloud(72, 44, SLATE, 0.8),
    rain([
      [56, 62],
      [74, 66],
    ]),
    rainbow(196, 146, 86),
    sun(276, 36, 14),
    cat(82, 172, 0.88, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [134, 108],
    }),
  ),
  success: stage(
    'gold',
    0,
    // Beaming cat standing proudly atop a golden podium holding up a giant shining trophy amidst confetti stars!
    rect(108, 120, 104, 38, GOLD, 5),
    rect(128, 134, 64, 10, '#f6e1a8', 3),
    cat(160, 126, 0.78, {
      ...GRIN,
      left: [112, 84],
      right: [208, 84],
      shadow: false,
    }),
    trophy(216, 88, 0.95),
    star(72, 42, 1.1, RED),
    star(114, 28, 0.9, TEAL),
    star(248, 36, 1.05, CORAL),
    star(276, 76, 0.85, GOLD),
  ),
}
