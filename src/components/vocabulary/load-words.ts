import type { WordEntry } from './types'
import type { WordListId } from './word-lists'

/** New General Service List, most frequent first. */
export async function loadWordList(): Promise<WordEntry[]> {
  const { default: list } = await import('./word-list.json')
  return list.map(([word, meaning, scene], i) => ({
    word,
    meaning,
    rank: i + 1,
    scene: scene || null,
  }))
}

/** The other lists: their words by rank, and entries for the added words. */
export async function loadOtherLists() {
  const { default: data } = await import('./other-lists.json')
  const meanings: Partial<Record<string, string>> = data.meanings
  const lists: Record<Exclude<WordListId, 'general'>, string[]> = data.lists
  const words = [...new Set(Object.values(lists).flat())].map(
    (word): WordEntry => ({
      word,
      meaning: meanings[word] ?? '',
      rank: null,
      scene: word,
    }),
  )
  return { lists, words }
}

/** Written for this app, for every word of the lists. */
export const loadThaiMeanings = async (): Promise<
  Partial<Record<string, string>>
> => (await import('./thai-meanings.json')).default
