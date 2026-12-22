import type { WordPicture } from './types'

/** Drawn by `scripts/draw-cartoons.mjs`, with what each one shows. */
const DESCRIPTIONS: Partial<Record<string, string>> = {
  agenda: 'A cat pointing at a checklist, two of four points ticked',
  allege: 'An angry cat blaming another cat for a broken vase',
  amendment: 'A cat crossing out a line of a document and writing new ones',
  attorney: 'A cat in a suit speaking to a judge in court',
  brochure: 'A cat holding a folded leaflet about holidays',
  clerk: 'A cat serving a customer at a shop counter',
  cope: 'A calm cat under an umbrella in a storm',
  deficit: 'A worried cat with empty pockets, two coins and a long bill',
  expenditure: 'Money flying out of a cat’s wallet to a house, food and a car',
  fiscal: 'A cat with a calculator, coins and a government building',
  inquiry: 'A cat asking a question at an information desk',
  legislation: 'Four cats raising their paws to pass a law',
  mitigate: 'A cat pushing a mattress under a kitten falling from a ladder',
  predominantly: 'Fourteen navy cats and one ginger cat',
  racial: 'Four cats with different fur holding paws',
  radical: 'A wild, colorful house among plain grey ones',
  recession: 'A sad shopkeeper by a closed shop, and a falling arrow',
  regime: 'A stern cat with a crown ruling over bowing cats',
  rhetoric: 'A cat giving a speech that charms its audience',
  sanction: 'A cargo ship stopped by a barrier before a port',
  sediment: 'Sand sinking to the bottom of a jar of water',
  spite: 'A smirking cat kicking over a crying kitten’s sandcastle',
  tendency: 'A cat pushing yet another cup off a table',
  venture: 'A cat crossing a rope above sharks to reach a treasure',
  welfare: 'A cat giving a box of food to a poor family',
  whilst: 'A cat cooking and talking on the phone at the same time',
}

/** Kept as files, or Vite would put these small pictures in the script. */
const FILES = import.meta.glob<string>('./cartoons/*.svg', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})

export function cartoonOf(word: string): WordPicture | null {
  const url = FILES[`./cartoons/${word}.svg`] as string | undefined
  return url ? { url, alt: DESCRIPTIONS[word] ?? '', isCartoon: true } : null
}
