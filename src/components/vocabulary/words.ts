import type { SavedWords, WordEntry, WordStatus } from './types'

export const TABS = [
  { id: 'learning', label: 'Learning' },
  { id: 'later', label: 'Later' },
  { id: 'unmarked', label: 'Explore' },
  { id: 'known', label: 'Known' },
] as const satisfies { id: WordStatus; label: string }[]

const GROUP_ENDS = [100, 300, 500, 1000, 2000, 3000, 4000]

/**
 * Groups of a list to explore, by rank. They do not overlap: groups that all
 * began at 1 would open with the same words.
 */
export function groupsOf(size: number): { from: number; to: number }[] {
  const ends = [...GROUP_ENDS.filter((end) => end < size), size]
  return ends.map((to, i) => ({ from: i === 0 ? 1 : ends[i - 1] + 1, to }))
}

/** Dictionary words have no capitals, curly apostrophes or extra spaces here. */
export const cleanQuery = (text: string) =>
  text
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[‘’]/g, "'")
    .toLowerCase()
    .slice(0, 60)

const MAX_LINK = 2000

/** The pasted text as a picture address, or null when it is not a link. */
export function toPictureLink(text: string): string | null {
  const trimmed = text.trim()
  if (trimmed.length > MAX_LINK || !URL.canParse(trimmed)) return null
  const { protocol, href } = new URL(trimmed)
  // Browsers block http pictures on an https page.
  return protocol === 'https:' ? href : null
}

/** The main list, then the user's own words by name, then the other lists. */
export function allWords(
  list: WordEntry[],
  others: WordEntry[],
  saved: SavedWords,
): WordEntry[] {
  const seen = new Set(list.map(({ word }) => word))
  const own = Object.values(saved)
    .filter((word) => word !== undefined)
    .filter(({ word, status }) => !seen.has(word) && status !== 'unmarked')
    .map(({ word, meaning }) => ({ word, meaning, rank: null, scene: word }))
    .sort((a, b) => a.word.localeCompare(b.word))
  for (const { word } of own) seen.add(word)
  return [...list, ...own, ...others.filter(({ word }) => !seen.has(word))]
}

const CAPITALIZED = new Set(
  'i monday tuesday wednesday thursday friday saturday sunday january february april june july september october november december'.split(
    ' ',
  ),
)
/** Words are kept in lower case, but these are never written so. */
export const showWord = (word: string) =>
  CAPITALIZED.has(word) ? word[0].toUpperCase() + word.slice(1) : word

/** Words starting with the query first, then those containing it. */
export function searchWords(words: WordEntry[], query: string): WordEntry[] {
  const starts = words.filter(({ word }) => word.startsWith(query))
  const contains = words.filter(
    ({ word }) => word.includes(query) && !word.startsWith(query),
  )
  return [
    ...starts.filter(({ word }) => word === query),
    ...starts.filter(({ word }) => word !== query),
    ...contains,
  ]
}
