import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type {
  SavedWord,
  SavedWords,
  WordEntry,
} from '#/components/vocabulary/types'
import type { WordListId } from '#/components/vocabulary/word-lists'
import { supabase } from '#/utils/supabase'

/** New General Service List, most frequent first. Loaded only when needed. */
export const wordListQueryOptions = queryOptions({
  queryKey: ['word-list'],
  queryFn: async (): Promise<WordEntry[]> => {
    const { default: list } =
      await import('#/components/vocabulary/word-list.json')
    return list.map(([word, meaning, scene], i) => ({
      word,
      meaning,
      rank: i + 1,
      scene: scene || null,
    }))
  },
  staleTime: Infinity,
})

/** The other lists: their words by rank, and entries for the added words. */
export const otherListsQueryOptions = queryOptions({
  queryKey: ['other-word-lists'],
  queryFn: async () => {
    const { default: data } =
      await import('#/components/vocabulary/other-lists.json')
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
  },
  staleTime: Infinity,
})

/** Written for this app, for every word of the lists. Loaded when needed. */
export const thaiMeaningsQueryOptions = queryOptions({
  queryKey: ['thai-meanings'],
  queryFn: async (): Promise<Partial<Record<string, string>>> =>
    (await import('#/components/vocabulary/thai-meanings.json')).default,
  staleTime: Infinity,
})

const queryKey = ['vocabulary-words']
const PAGE_SIZE = 1000

export const savedWordsQueryOptions = queryOptions({
  queryKey,
  // Supabase caps the rows of one response, so read page by page.
  queryFn: async (): Promise<SavedWords> => {
    const rows: SavedWord[] = []
    for (;;) {
      const { data, error, count } = await supabase
        .from('vocabulary_words')
        .select(
          'word, status, meaning, image, due_at, interval_days, ease, reviews, lapses, thai, note',
          { count: 'exact' },
        )
        .order('word')
        .range(rows.length, rows.length + PAGE_SIZE - 1)
      if (error) throw error
      rows.push(...(data as SavedWord[]))
      if (data.length === 0 || rows.length >= (count ?? 0)) break
    }
    return Object.fromEntries(rows.map((row) => [row.word, row]))
  },
})

/**
 * Saves a word, or several in one request, whole: shown at once, and undone if
 * that fails.
 */
export function useSaveWord() {
  const queryClient = useQueryClient()
  const setWords = (changes: SavedWords) =>
    queryClient.setQueryData<SavedWords>(
      queryKey,
      (words) => words && { ...words, ...changes },
    )

  return useMutation({
    mutationKey: queryKey,
    // One at a time, so that quick changes to a word are saved in order.
    scope: { id: 'vocabulary-words' },
    mutationFn: async (value: SavedWord | SavedWord[]) => {
      const { error } = await supabase
        .from('vocabulary_words')
        .upsert(value, { onConflict: 'user_id,word' })
      if (error) throw error
    },
    onMutate: async (value) => {
      // A refetch still running would overwrite the change.
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData<SavedWords>(queryKey) ?? {}
      setWords(Object.fromEntries([value].flat().map((row) => [row.word, row])))
      return { previous }
    },
    onError: (_error, value, context) => {
      if (!context) return
      const current = queryClient.getQueryData<SavedWords>(queryKey)
      setWords(
        Object.fromEntries(
          [value]
            .flat()
            // Leave a word that was changed again since.
            .filter((row) => current?.[row.word] === row)
            .map(({ word }) => [word, context.previous[word]]),
        ),
      )
    },
  })
}
