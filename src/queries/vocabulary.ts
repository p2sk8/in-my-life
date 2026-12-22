import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import {
  loadOtherLists,
  loadThaiMeanings,
  loadWordList,
} from '#/components/vocabulary/load-words'
import type { SavedWord, SavedWords } from '#/components/vocabulary/types'
import { fetchSavedWords } from '#/lib/fetch-saved-words'
import { supabase } from '#/utils/supabase'

/** New General Service List, most frequent first. Loaded only when needed. */
export const wordListQueryOptions = queryOptions({
  queryKey: ['word-list'],
  queryFn: loadWordList,
  staleTime: Infinity,
})

/** The other lists: their words by rank, and entries for the added words. */
export const otherListsQueryOptions = queryOptions({
  queryKey: ['other-word-lists'],
  queryFn: loadOtherLists,
  staleTime: Infinity,
})

/** Written for this app, for every word of the lists. Loaded when needed. */
export const thaiMeaningsQueryOptions = queryOptions({
  queryKey: ['thai-meanings'],
  queryFn: loadThaiMeanings,
  staleTime: Infinity,
})

const queryKey = ['vocabulary-words']

export const savedWordsQueryOptions = queryOptions({
  queryKey,
  queryFn: () => fetchSavedWords(supabase),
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
