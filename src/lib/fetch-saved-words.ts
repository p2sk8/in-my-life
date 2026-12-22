import type { SupabaseClient } from '@supabase/supabase-js'

import type { SavedWord, SavedWords } from '#/components/vocabulary/types'
import { fetchAll } from './fetch-all'

/** Every word the user has marked. Used by the app and by agents. */
export async function fetchSavedWords(db: SupabaseClient): Promise<SavedWords> {
  const rows = await fetchAll<SavedWord>((from, to) =>
    db
      .from('vocabulary_words')
      .select(
        'word, status, meaning, image, due_at, interval_days, ease, reviews, lapses, thai, note',
        { count: 'exact' },
      )
      .order('word')
      .range(from, to),
  )
  return Object.fromEntries(rows.map((row) => [row.word, row]))
}
