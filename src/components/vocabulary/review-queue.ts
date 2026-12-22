import type { SavedWord, SavedWords } from './types'

/** Cards answered "Again" may come back this early when nothing else is left. */
const EARLY_MS = 20 * 60_000

const dueTime = (word: SavedWord) =>
  word.due_at === null ? null : Date.parse(word.due_at)

/** Words to review or practice: the learning ones, and Learn later if asked. */
export const studiedWords = (words: SavedWords, withLater = false) =>
  Object.values(words)
    .filter((word) => word !== undefined)
    .filter(
      ({ status }) =>
        status === 'learning' || (withLater && status === 'later'),
    )

/** Cards to review now: due ones, oldest first, then new ones, then early. */
export function reviewQueue(
  words: SavedWords,
  now: Date,
  /** Place in the frequency list; new cards come in that order. */
  rankOf: (word: string) => number,
  withLater = false,
): SavedWord[] {
  const due: [number, SavedWord][] = []
  const early: [number, SavedWord][] = []
  const fresh: SavedWord[] = []
  for (const word of studiedWords(words, withLater)) {
    const time = dueTime(word)
    if (time === null) fresh.push(word)
    else if (time <= now.getTime()) due.push([time, word])
    else if (time <= now.getTime() + EARLY_MS) early.push([time, word])
  }
  const inOrder = (cards: [number, SavedWord][]) =>
    cards.sort((a, b) => a[0] - b[0]).map(([, word]) => word)
  return [
    ...inOrder(due),
    ...fresh.sort((a, b) => rankOf(a.word) - rankOf(b.word)),
    ...inOrder(early),
  ]
}

/** When the next card is due, or null when none is scheduled. */
export function nextDue(words: SavedWords, withLater = false): Date | null {
  const times = studiedWords(words, withLater)
    .map(dueTime)
    .filter((time) => time !== null)
  return times.length > 0 ? new Date(Math.min(...times)) : null
}
