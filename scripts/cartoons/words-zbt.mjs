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
  sun,
  crown,
  glasses,
  stage,
  dash,
  book,
  lens,
  bolt,
  fish,
  cake,
  mug,
  thermometer,
  robot,
  cloud,
  rain,
  bowl,
} from './art.mjs'
import { dotted, ring, curve, umbrellaUp, straw } from './extra.mjs'

const HAPPY = { eyes: 'happy', mouth: 'smile' }
const GRIN = { eyes: 'happy', mouth: 'grin' }
const SAD = { brows: 'sad', mouth: 'sad' }

export const WORDS_ZBT = {
  integration: stage(
    'mint',
    0,
    // Four colored quadrant pieces sliding inward along arrows to form one complete whole.
    path('M132 76A34 34 0 0 1 166 42V76Z', RED),
    path('M174 42A34 34 0 0 1 208 76H174Z', GOLD),
    path('M132 84H166V118A34 34 0 0 1 132 84Z', TEAL),
    path('M174 84H208A34 34 0 0 1 174 118Z', MAUVE),
    arrow(102, 26, 128, 48, NAVY, 4),
    arrow(238, 26, 212, 48, NAVY, 4),
    arrow(102, 134, 128, 112, NAVY, 4),
    arrow(238, 134, 212, 112, NAVY, 4),
    cat(56, 174, 0.84, { ...HAPPY, look: 3, right: [98, 122] }),
    star(274, 52, 1, GOLD),
  ),
  dominant: stage(
    'gold',
    0,
    // Huge tall crowned navy cat towering powerfully over two small timid cats.
    cat(130, 172, 1.18, {
      eyes: 'open',
      mouth: 'smirk',
      hat: crown,
      left: [68, 108],
      right: [192, 108],
    }),
    cat(234, 172, 0.52, { ...GREY, ...SAD, eyes: 'open', look: -3 }),
    cat(280, 172, 0.5, { ...GINGER, ...SAD, eyes: 'open', look: -3 }),
  ),
  syntactic: stage(
    'blue',
    0,
    // Correct ordered shape-sequence (top, green tick) vs scrambled order (bottom, red cross).
    rect(16, 22, 198, 52, PAPER, 8),
    tri(34, 58, 46, 36, 58, 58, TEAL),
    circle(88, 48, 11, GOLD),
    rect(118, 37, 22, 22, CORAL, 4),
    tick(186, 48, 1.1, SAGE),
    rect(16, 90, 198, 52, '#edf1f6', 8),
    rect(34, 105, 22, 22, CORAL, 4),
    tri(76, 126, 88, 104, 100, 126, TEAL),
    circle(128, 116, 11, GOLD),
    cross(186, 116, 1, RED),
    cat(268, 172, 0.88, { ...HAPPY, look: -3, left: [222, 108] }),
  ),
  orientation: stage(
    'sky',
    0,
    // Cat with a large compass locating itself relative to sun, house, and road sign.
    house(52, 148, 0.82, PAPER, RED),
    sun(268, 40, 16),
    // Large compass in the center-right
    circle(220, 106, 36, PAPER),
    ring(220, 106, 36, BARK, 5),
    tri(220, 74, 212, 106, 228, 106, RED),
    tri(220, 138, 212, 106, 228, 106, SLATE),
    circle(220, 106, 4.5, GOLD),
    cat(126, 172, 0.9, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [176, 112],
    }),
  ),
  proposition: stage(
    'sand',
    0,
    // Navy cat presenting a bright lightbulb idea bubble across a table to a listening ginger cat.
    table(160, 168, 110, 48),
    cat(70, 172, 0.88, { ...HAPPY, look: 3, right: [122, 112] }),
    bubble(148, 44, 78, 46, 104, 82),
    circle(148, 40, 13, '#f6d658'),
    rect(142, 51, 12, 7, SLATE, 2),
    arrow(196, 48, 224, 62, RED, 4),
    cat(252, 172, 0.88, { ...GINGER, eyes: 'open', mouth: 'smile', look: -3 }),
  ),
  prevalence: stage(
    'rose',
    0,
    // Grid of 12 tiles where 10 are bright red/active (widespread) and only 2 are dull grey.
    rect(16, 20, 198, 128, PAPER, 8),
    each([0, 1, 2], (r) =>
      each([0, 1, 2, 3], (c) => {
        const idx = r * 4 + c
        const common = idx !== 5 && idx !== 11
        const x = 44 + c * 46
        const y = 48 + r * 38
        return (
          circle(x, y, 13, common ? CORAL : STONE) +
          (common ? star(x, y, 0.55, PAPER) : '')
        )
      }),
    ),
    cat(268, 172, 0.88, {
      eyes: 'open',
      mouth: 'open',
      look: -3,
      left: [222, 114],
    }),
  ),
  differential: stage(
    'lilac',
    0,
    // Tall bar vs short bar with a highlighted red bracket measuring the exact difference.
    rect(24, 24, 190, 126, PAPER, 8),
    rect(50, 42, 36, 98, TEAL, 4),
    rect(112, 92, 36, 48, SKY, 4),
    dotted('M86 42H186M148 92H186', RED, 2.5),
    arrow(174, 64, 174, 44, RED, 4),
    arrow(174, 70, 174, 90, RED, 4),
    cat(268, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      look: -3,
      left: [222, 110],
    }),
  ),
  generalize: stage(
    'mint',
    0,
    // One single cat with a star on the left -> fanning arrows -> whole group of cats all with stars.
    circle(58, 92, 34, PAPER),
    cat(58, 116, 0.42, { ...HAPPY, shadow: false }),
    star(58, 66, 0.65, GOLD),
    arrow(98, 86, 136, 56, RED, 4.5),
    arrow(98, 92, 136, 92, RED, 4.5),
    arrow(98, 98, 136, 128, RED, 4.5),
    // Large group circle on the right
    circle(226, 92, 68, PAPER),
    each(
      [
        [190, 88, GINGER],
        [226, 80, WHITE],
        [262, 88, BROWN],
        [206, 140, GREY],
        [246, 140, {}],
      ],
      ([x, y, f]) =>
        cat(x, y, 0.3, { ...f, ...HAPPY, shadow: false }) +
        star(x, y - 42, 0.42, GOLD),
    ),
  ),
  norm: stage(
    'blue',
    0,
    // Three cats neatly matching a dashed horizontal standard line with green ticks.
    dotted('M24 58H296', RED, 4),
    each(
      [
        [68, {}],
        [146, GINGER],
        [224, GREY],
      ],
      ([x, f]) =>
        cat(x, 172, 0.86, { ...f, ...HAPPY }) + tick(x, 38, 0.9, SAGE),
    ),
    rect(266, 44, 38, 48, PAPER, 4),
    tick(285, 68, 1, SAGE),
  ),
  trait: stage(
    'sand',
    0,
    // Portrait card of a ginger cat with an arrow magnifying one distinctive feature (glasses/star spot).
    rect(24, 24, 126, 130, PAPER, 8),
    cat(87, 142, 0.8, {
      ...GINGER,
      eyes: 'open',
      mouth: 'smile',
      hat: glasses(RED),
      shadow: false,
    }),
    arrow(132, 68, 186, 68, RED, 5),
    // Magnified trait callout badge
    circle(244, 72, 42, PAPER),
    ring(244, 72, 42, RED, 4),
    ring(229, 72, 11, RED, 4),
    ring(259, 72, 11, RED, 4),
    line('M240 72H248', RED, 4),
    cat(244, 176, 0.56, { ...HAPPY, look: -2 }),
  ),
  prediction: stage(
    'night',
    0,
    // Navy cat gazing into a glowing crystal ball showing tomorrow's sunny rainbow.
    rect(170, 140, 72, 18, BARK, 4),
    path('M182 140L192 122H220L230 140Z', GOLD),
    circle(206, 82, 44, '#d9e8f5'),
    ring(206, 82, 44, MAUVE, 4),
    // Sunny future inside the crystal ball
    sun(206, 70, 12),
    curve('M178 100Q206 72 234 100', RED, 4),
    curve('M184 104Q206 80 228 104', GOLD, 4),
    curve('M190 108Q206 88 222 108', TEAL, 4),
    star(150, 34, 0.8, GOLD),
    star(266, 38, 0.9, GOLD),
    cat(82, 172, 0.92, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [148, 112],
    }),
  ),
  essentially: stage(
    'gold',
    0,
    // Outer layers peeled away by arrows, revealing one shining diamond core at the center.
    circle(178, 92, 62, '#e6d3b3'),
    circle(178, 92, 46, '#d8be92'),
    circle(178, 92, 30, PAPER),
    // Glowing diamond core
    path('M178 66L198 92L178 118L158 92Z', RED),
    path('M178 66L190 92L178 118L166 92Z', CORAL),
    arrow(132, 48, 108, 28, SLATE, 3.5),
    arrow(224, 48, 248, 28, SLATE, 3.5),
    arrow(224, 136, 248, 154, SLATE, 3.5),
    cat(66, 172, 0.9, { ...HAPPY, look: 3, right: [122, 108] }),
  ),
  syllable: stage(
    'rose',
    0,
    // One speech bar divided by three rhythmic bouncing arcs (speech beats) above a speaking cat.
    cat(68, 172, 0.9, { eyes: 'open', mouth: 'open', look: 3 }),
    rect(124, 72, 50, 14, TEAL, 7),
    rect(182, 72, 50, 14, GOLD, 7),
    rect(240, 72, 50, 14, CORAL, 7),
    // Rhythmic beat arcs jumping from unit to unit
    curve('M149 64Q178 24 207 64', RED, 4.5),
    curve('M207 64Q236 24 265 64', RED, 4.5),
    circle(149, 104, 5, TEAL),
    circle(207, 104, 5, GOLD),
    circle(265, 104, 5, CORAL),
  ),
  configuration: stage(
    'blue',
    0,
    // Blueprint grid where a cat arranges colored blocks into a neat structured shape.
    rect(126, 20, 176, 128, '#2c4f82', 8),
    each([166, 206, 246, 286], (x) => line(`M${x} 24V144`, '#ffffff28', 1.5)),
    each([52, 84, 116], (y) => line(`M130 ${y}H298`, '#ffffff28', 1.5)),
    // Arranged connected blocks
    rect(146, 40, 36, 36, GOLD, 4),
    rect(188, 40, 36, 36, CORAL, 4),
    rect(188, 82, 36, 36, TEAL, 4),
    rect(230, 82, 36, 36, SAGE, 4),
    dotted('M230 40H266V76H230Z', PAPER, 2.5),
    cat(66, 172, 0.92, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [122, 114],
    }),
  ),
  numerical: stage(
    'mint',
    0,
    // Bright wooden abacus with rows of 1, 2, 3, 4 counting beads, cat sliding a bead.
    rect(134, 24, 162, 126, BARK, 8),
    rect(144, 34, 142, 106, PAPER, 4),
    each([52, 76, 100, 124], (y, row) => {
      const colors = [RED, GOLD, TEAL, MAUVE]
      return (
        line(`M144 ${y}H286`, SLATE, 3) +
        each(
          Array.from({ length: row + 1 }, (_, i) => i),
          (i) => circle(164 + i * 24, y, 8.5, colors[row]),
        )
      )
    }),
    cat(68, 172, 0.92, { ...HAPPY, look: 3, right: [130, 102] }),
  ),
  namely: stage(
    'sand',
    0,
    // Group of 4 items on left -> specific arrow highlighting ONE exact item (cake) on right.
    rect(16, 24, 102, 118, PAPER, 8),
    fish(46, 56, 0.72, SKY),
    star(90, 56, 0.9, GOLD),
    mug(46, 116, 0.8, TEAL),
    cake(90, 118, 0.48),
    arrow(128, 82, 176, 82, RED, 6),
    rect(186, 34, 96, 96, '#fff7e0', 10),
    `<rect x="186" y="34" width="96" height="96" rx="10" fill="none" stroke="${RED}" stroke-width="5"/>`,
    cake(234, 104, 1.15),
    cat(150, 176, 0.62, { ...HAPPY, look: 3 }),
  ),
  transmission: stage(
    'sky',
    0,
    // Left broadcast tower sending radio arcs across the sky to a right receiving tower.
    line('M66 150L80 54L94 150M70 118H90M74 88H86', SLATE, 4.5),
    circle(80, 50, 6, RED),
    curve('M102 34Q122 50 102 66', RED, 4),
    curve('M120 26Q146 50 120 74', GOLD, 4),
    curve('M140 18Q172 50 140 82', TEAL, 4),
    arrow(170, 50, 212, 50, NAVY, 4.5),
    line('M230 150L244 54L258 150M234 118H254M238 88H250', SLATE, 4.5),
    circle(244, 50, 6, TEAL),
    cat(160, 174, 0.78, {
      ...HAPPY,
      look: 2,
      left: [120, 134],
      right: [200, 134],
    }),
  ),
  occurrence: stage(
    'blue',
    0,
    // Calendar page with one highlighted circled event day bursting with a bright star.
    rect(126, 20, 166, 128, PAPER, 8),
    rect(126, 20, 166, 26, RED, 8),
    rect(126, 36, 166, 10, RED),
    each([0, 1, 2], (r) =>
      each([0, 1, 2, 3], (c) => {
        const hit = r === 1 && c === 2
        const x = 148 + c * 36
        const y = 66 + r * 30
        return hit
          ? ring(x + 8, y + 4, 15, RED, 4) + star(x + 8, y + 4, 0.9, GOLD)
          : rect(x, y, 16, 10, STONE, 2)
      }),
    ),
    cat(66, 172, 0.9, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [124, 100],
    }),
  ),
  rational: stage(
    'mint',
    0,
    // Balance scale: books & lightbulb (facts/reason) outweighing a chaotic storm/heart.
    line('M194 42V148', BARK, 5),
    rect(168, 146, 52, 8, BARK, 3),
    // Tilted beam (left heavy with reason, right high with emotion)
    line('M130 68L258 46', BARK, 5),
    // Left heavy pan: book + glowing lightbulb
    line('M130 68L114 102M130 68L146 102', SLATE, 2.5),
    path('M108 102H152Q130 120 108 102Z', GOLD),
    book(130, 102, 0.55, NAVY),
    circle(130, 74, 9, '#f6d658'),
    // Right light pan: heart + bolt
    line('M258 46L242 80M258 46L274 80', SLATE, 2.5),
    path('M236 80H280Q258 98 236 80Z', GOLD),
    heart(258, 72, 0.75, CORAL),
    cat(60, 172, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [104, 120],
    }),
  ),
  locus: stage(
    'lilac',
    0,
    // Joined X-shaped chromosome with a bright red map pin marking one exact spot on an arm.
    line('M166 34Q212 90 166 146', '#8fb6c8', 22),
    line('M234 34Q188 90 234 146', '#8fb6c8', 22),
    circle(200, 90, 11, '#739cb0'),
    // Highlighted gene band on upper-right arm
    rect(210, 52, 26, 10, GOLD, 4),
    // Red map pin pointing straight at that locus
    path(
      'M254 22Q268 22 268 36Q268 48 254 62Q240 48 240 36Q240 22 254 22Z',
      RED,
    ),
    circle(254, 36, 5, PAPER),
    cat(72, 172, 0.92, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [130, 110],
    }),
  ),
  approximation: stage(
    'blue',
    0,
    // Crisp solid circle on left vs rough dashed polygon/wobbly circle on right with wavy equals.
    circle(70, 78, 34, TEAL),
    // Rough approximate shape on the right
    path('M216 46L248 42L272 64L274 96L246 114L214 108L204 76Z', '#7fa68a88'),
    dotted('M216 46L248 42L272 64L274 96L246 114L214 108L204 76Z', NAVY, 3.5),
    curve('M134 72Q144 62 154 72T174 72', RED, 5),
    curve('M134 88Q144 78 154 88T174 88', RED, 5),
    cat(154, 174, 0.72, { ...HAPPY, look: 2 }),
  ),
  thesis: stage(
    'sand',
    0,
    // Big scroll/manuscript on top supported by 3 sturdy ticked pillars (reasons).
    rect(126, 26, 164, 34, PAPER, 8),
    rect(142, 38, 132, 6, NAVY, 3),
    rect(142, 48, 92, 5, TEAL, 2.5),
    // Three supporting pillars with green ticks
    each(
      [144, 198, 252],
      (x) => rect(x, 60, 26, 88, STONE, 3) + tick(x + 13, 102, 0.75, SAGE),
    ),
    rect(118, 144, 180, 10, BARK, 3),
    cat(62, 172, 0.9, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [118, 104],
    }),
  ),
  classification: stage(
    'green',
    0,
    // Three sorting boxes on the right as the cat on the left tosses a star into the star box.
    cat(54, 172, 0.84, { ...HAPPY, look: 3, right: [100, 102] }),
    star(106, 94, 0.85, GOLD),
    curve('M118 82Q200 22 272 78', RED, 4),
    tri(264, 74, 276, 86, 278, 70, RED),
    box(134, 154, 56, 36, '#d99a7e'),
    circle(122, 114, 8.5, RED),
    circle(144, 114, 8.5, RED),
    box(204, 154, 56, 36, '#9cbcd0'),
    fish(204, 112, 0.78, SKY),
    box(274, 154, 56, 36, '#e2c57e'),
    star(262, 112, 0.75, GOLD),
    star(286, 112, 0.75, GOLD),
  ),
  syndrome: stage(
    'rose',
    0,
    // Sick cat surrounded by a dashed red ring linking 3 symptom badges (fever, dizzy, cough).
    dotted('M46 92A114 70 0 1 0 274 92A114 70 0 1 0 46 92', RED, 3.5),
    cat(160, 158, 0.78, { ...SAD, eyes: 'cry', mouth: 'open' }),
    // Symptom 1: thermometer (top-left)
    circle(72, 54, 24, PAPER),
    thermometer(72, 62, 0.65),
    // Symptom 2: dizzy swirl (top-right)
    circle(248, 54, 24, PAPER),
    curve(
      'M248 54m-10 0a10 10 0 1 1 20 0a7 7 0 1 1 -14 0a4 4 0 1 1 8 0',
      MAUVE,
      3,
    ),
    // Symptom 3: cough/sneeze puff (bottom-right)
    circle(254, 128, 22, PAPER),
    cloud(254, 130, SKY, 0.35),
    dash('M236 122l-6 -4M236 134l-6 4', RED, 2.5),
  ),
  comparative: stage(
    'sky',
    0,
    // Three trees lined up small -> medium -> big with rising arrows, cat admiring from the left.
    cat(46, 172, 0.74, { ...HAPPY, look: 3 }),
    tree(112, 150, 0.6, SAGE),
    arrow(136, 108, 154, 92, RED, 4.5),
    tree(182, 150, 1.08, SAGE),
    arrow(214, 80, 232, 62, RED, 4.5),
    tree(268, 150, 1.6, SAGE),
  ),
  activate: stage(
    'gold',
    0,
    // Navy cat flipping a big red wall switch ON -> bolt shoots along wire -> robot wakes up!
    rect(112, 84, 30, 44, STONE, 5),
    circle(127, 96, 5, SAGE),
    line('M127 112L144 96', RED, 6),
    circle(146, 94, 6, RED),
    curve('M142 114Q178 144 214 126', DARK, 4),
    bolt(178, 98, 0.85, '#f6d658'),
    robot(252, 166, 0.92),
    star(224, 52, 0.8, GOLD),
    star(282, 56, 0.7, GOLD),
    cat(68, 172, 0.9, { ...GRIN, look: 3, right: [138, 96] }),
  ),
  vocabulary: stage(
    'lilac',
    0,
    // Smiling cat with a large thought cloud packed neatly with mini picture-word cards.
    cat(74, 172, 0.92, { ...HAPPY, look: 2 }),
    thought(208, 72, 184, 110, 118, 106),
    each(
      [
        [144, 48],
        [186, 48],
        [228, 48],
        [270, 48],
        [144, 94],
        [186, 94],
        [228, 94],
        [270, 94],
      ],
      ([x, y]) => rect(x - 16, y - 16, 32, 32, '#eef2f7', 5),
    ),
    sun(144, 48, 7),
    heart(186, 50, 0.85, CORAL),
    star(228, 48, 0.85, GOLD),
    tree(270, 60, 0.32, SAGE),
    fish(144, 94, 0.65, SKY),
    book(186, 100, 0.35, RED),
    house(228, 106, 0.32, PAPER, TEAL),
    mug(270, 102, 0.6, MAUVE),
  ),
  utterance: stage(
    'mint',
    0,
    // Navy cat speaking a single clear floating speech bubble with wavy bars and sound arcs.
    cat(90, 172, 0.96, {
      eyes: 'open',
      mouth: 'open',
      look: 3,
      right: [142, 134],
    }),
    curve('M146 92Q156 102 146 112', CORAL, 3.5),
    bubble(232, 68, 126, 62, 152, 96),
    rect(188, 52, 64, 8, NAVY, 4),
    rect(188, 68, 86, 8, TEAL, 4),
    rect(188, 84, 50, 8, CORAL, 4),
  ),
  facilitate: stage(
    'green',
    0,
    // Smooth wooden ramp laid over steep stairs so ginger cat pushes a box up effortlessly.
    each([0, 1, 2, 3], (i) =>
      rect(144 + i * 34, 152 - (i + 1) * 18, 34, (i + 1) * 18, STONE),
    ),
    // Smooth ramp laid diagonally over the stairs
    line('M124 152L284 78', GOLD, 9),
    // Box sliding smoothly up the ramp
    at(206, 102, box(0, 0, 32, 26, WOOD), 1, -24),
    arrow(176, 84, 232, 58, RED, 5),
    tick(256, 44, 1, SAGE),
    // Ginger cat pushing happily up the ramp
    cat(166, 134, 0.56, {
      ...GINGER,
      ...HAPPY,
      look: 3,
      right: [192, 106],
      shadow: false,
    }),
    // Navy cat holding/placing the ramp at the base
    cat(70, 172, 0.88, { ...HAPPY, look: 3, right: [128, 146] }),
  ),
  incidence: stage(
    'blue',
    0,
    // Timeline with recurring red event dots + counter dial showing the rate they happen.
    rect(16, 26, 198, 118, PAPER, 8),
    line('M32 94H198', SLATE, 4),
    each(
      [48, 82, 116, 150, 184],
      (x, i) =>
        line(`M${x} 86V102`, SLATE, 3) +
        (i % 2 === 0
          ? circle(x, 68, 9, RED) + line(`M${x} 77V88`, RED, 2.5)
          : ''),
    ),
    // Mini rate dial above
    path('M82 48A24 24 0 0 1 130 48Z', '#e4ecf4'),
    line('M106 48L120 34', RED, 3.5),
    circle(106, 48, 4, DARK),
    cat(268, 172, 0.88, {
      eyes: 'open',
      mouth: 'smile',
      look: -3,
      left: [222, 112],
    }),
  ),
  induction: stage(
    'rose',
    0,
    // Domino chain reaction: cat tips the first domino, causing the rest to fall and hit a bell.
    cat(62, 172, 0.88, { ...HAPPY, look: 3, right: [112, 114] }),
    at(126, 152, rect(-6, -48, 12, 48, RED, 2), 1, 26),
    at(158, 152, rect(-6, -48, 12, 48, GOLD, 2), 1, 18),
    at(192, 152, rect(-6, -48, 12, 48, TEAL, 2), 1, 8),
    rect(220, 104, 12, 48, NAVY, 2),
    arrow(132, 80, 214, 80, RED, 5),
    // Bell at the end about to ring
    path('M254 148Q254 114 274 114Q294 114 294 148Z', GOLD),
    rect(250, 146, 48, 7, BARK, 3),
    dash('M264 102l-6 -8M274 98v-9M284 102l6 -8', GOLD, 3.5),
  ),
  commonly: stage(
    'sky',
    0,
    // Rainy street: 3 cats all carrying normal umbrellas (ticked) vs 1 odd cat in a tiny corner.
    rain([
      [44, 24],
      [98, 20],
      [152, 26],
      [206, 22],
      [268, 24],
    ]),
    each(
      [
        [56, {}, RED],
        [124, GINGER, TEAL],
        [192, GREY, GOLD],
      ],
      ([x, f, c]) =>
        umbrellaUp(x, 76, 0.58, c) + cat(x, 172, 0.66, { ...f, ...HAPPY }),
    ),
    tick(124, 24, 0.95, SAGE),
    // One unusual cat with a bucket on its head off to the side
    cat(274, 172, 0.64, { ...WHITE, eyes: 'open', mouth: 'open' }),
    path('M256 96H292L286 116H262Z', MAUVE),
  ),
  grammatical: stage(
    'green',
    0,
    // Teacher cat at a chalkboard connecting sentence blocks with neat rule arches and a tick.
    rect(16, 18, 202, 114, WOOD, 5),
    rect(22, 24, 190, 102, '#3f6457', 2),
    // Subject, verb, object colored blocks with linking rule arcs
    rect(34, 78, 44, 18, SKY, 4),
    rect(94, 78, 44, 18, GOLD, 4),
    rect(154, 78, 44, 18, CORAL, 4),
    curve('M56 72Q86 42 116 72', PAPER, 3.5),
    curve('M116 72Q146 42 176 72', PAPER, 3.5),
    tick(116, 112, 0.85, '#9ee0a8'),
    cat(268, 174, 0.88, {
      ...HAPPY,
      hat: glasses(DARK),
      look: -3,
      left: [222, 108],
    }),
  ),
  accuracy: stage(
    'blue',
    0,
    // Crisp archery bullseye target with three arrows hitting dead center.
    circle(196, 88, 60, RED),
    circle(196, 88, 45, PAPER),
    circle(196, 88, 30, RED),
    circle(196, 88, 15, GOLD),
    // Three arrows clustered squarely in the center bullseye
    line('M196 88L252 44', BARK, 4),
    tri(244, 42, 256, 40, 252, 52, TEAL),
    line('M196 88L264 78', BARK, 4),
    tri(256, 72, 268, 76, 258, 86, TEAL),
    line('M196 88L254 116', BARK, 4),
    tri(248, 106, 258, 118, 244, 120, TEAL),
    cat(72, 172, 0.92, { ...GRIN, look: 3, right: [122, 108] }),
    tick(276, 30, 1.1, SAGE),
  ),
  adaptation: stage(
    'sky',
    0,
    // Split hot desert (left) -> arrow -> cold snow (right), cat adapting outfit to each!
    rect(-1000, -1000, 1160, 2320, '#f4e6c8'),
    rect(-1000, 150, 1160, 1200, '#e3c07f'),
    rect(160, -1000, 1160, 2320, '#d2e2f0'),
    rect(160, 150, 1160, 1200, '#f1f5f9'),
    sun(44, 38, 16),
    cat(76, 172, 0.84, { ...HAPPY, hat: straw }),
    arrow(132, 86, 188, 86, RED, 5.5),
    // Snowflakes on the right
    each(
      [
        [274, 30],
        [296, 52],
        [204, 36],
      ],
      ([x, y]) => circle(x, y, 4, PAPER),
    ),
    cat(246, 172, 0.84, {
      ...HAPPY,
      hat:
        path('M22 24Q24 -4 50 -4Q76 -4 78 24Z', RED) +
        circle(50, -6, 8, PAPER) +
        rect(18, 18, 64, 9, PAPER, 4),
      front: rect(34, 82, 32, 10, RED, 4),
    }),
  ),
  cortex: stage(
    'rose',
    0,
    // Cross-section of a round organ/brain highlighting the thick bright outer layer vs pale core.
    circle(194, 88, 58, RED),
    circle(194, 88, 42, '#f3e5df'),
    circle(194, 88, 22, '#dfc8c0'),
    // Folded texture lines inside the outer cortex ring
    curve('M152 64Q164 50 180 54', '#ae4d3e', 3),
    curve('M214 50Q232 54 238 72', '#ae4d3e', 3),
    curve('M236 106Q224 124 206 126', '#ae4d3e', 3),
    arrow(102, 54, 144, 62, NAVY, 5),
    arrow(284, 54, 244, 62, NAVY, 5),
    cat(66, 172, 0.9, {
      eyes: 'open',
      mouth: 'smile',
      look: 3,
      right: [120, 106],
    }),
  ),
  minimal: stage(
    'grey',
    0,
    // Huge empty bowl holding just ONE tiny dot, examined through a magnifying lens.
    bowl(214, 152, 126, TEAL, PAPER),
    circle(214, 102, 4, GOLD),
    cat(72, 172, 0.92, {
      eyes: 'open',
      mouth: 'flat',
      look: 3,
      right: [148, 102],
    }),
    lens(184, 90, 0.9, 55),
    // Comparison tiny bar next to big bar in corner
    rect(256, 30, 12, 40, STONE, 2),
    rect(274, 64, 12, 6, RED, 2),
  ),
  systematic: stage(
    'blue',
    0,
    // Neat 4-step logical flowchart on the right with arrows and green ticks in order.
    rect(114, 22, 56, 36, PAPER, 6),
    circle(128, 40, 5, TEAL),
    tick(156, 40, 0.55, SAGE),
    arrow(174, 40, 200, 40, NAVY, 4),
    rect(206, 22, 56, 36, PAPER, 6),
    circle(220, 40, 5, GOLD),
    tick(248, 40, 0.55, SAGE),
    arrow(234, 62, 234, 88, NAVY, 4),
    rect(206, 94, 56, 36, PAPER, 6),
    circle(220, 112, 5, CORAL),
    tick(248, 112, 0.55, SAGE),
    arrow(202, 112, 176, 112, NAVY, 4),
    rect(114, 94, 56, 36, '#e8f5ea', 6),
    tick(142, 112, 0.85, SAGE),
    cat(56, 172, 0.86, {
      ...HAPPY,
      hat: glasses(DARK),
      look: 3,
      right: [104, 116],
    }),
  ),
  synthesis: stage(
    'lilac',
    0,
    // Separate simple parts on left flowing via arrows into one shiny robot admired by cat on right.
    tri(22, 62, 38, 34, 54, 62, RED),
    circle(78, 52, 12, GOLD),
    rect(26, 86, 24, 24, TEAL, 4),
    star(78, 98, 0.95, MAUVE),
    arrow(102, 60, 148, 84, NAVY, 5),
    arrow(102, 102, 148, 92, NAVY, 5),
    robot(196, 152, 0.88),
    star(170, 40, 0.8, GOLD),
    star(226, 44, 0.7, GOLD),
    cat(276, 172, 0.76, { ...HAPPY, look: -3, left: [236, 118] }),
  ),
  dependence: stage(
    'sand',
    0,
    // Small cat holding out an empty bowl receiving a steady stream of coins from a big cat with coin stacks.
    stack(266, 156, 7),
    stack(294, 156, 5),
    cat(226, 172, 0.96, {
      ...GREY,
      eyes: 'open',
      mouth: 'smile',
      look: -3,
      left: [176, 108],
    }),
    // Coins flowing across from big cat to small cat's bowl
    coin(164, 106, 8),
    coin(140, 114, 8),
    coin(118, 124, 8),
    arrow(168, 86, 116, 106, RED, 4.5),
    bowl(106, 148, 34, TEAL, PAPER),
    cat(60, 172, 0.72, { ...SAD, eyes: 'open', look: 3, right: [92, 138] }),
  ),
}
