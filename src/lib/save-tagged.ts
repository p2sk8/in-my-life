import type { SupabaseClient } from '@supabase/supabase-js'

/** The tables whose rows can have tags, and where those are kept. */
const LINKS = {
  expenses: { table: 'expense_tags', key: 'expense_id' },
  calendar_events: { table: 'calendar_event_tags', key: 'event_id' },
} as const

type TaggedTable = keyof typeof LINKS

/** The row was saved but its tags were not, and it could not be removed. */
export class SavedUntaggedError extends Error {
  constructor(
    readonly id: number,
    cause: unknown,
  ) {
    super('Saved, but without its tags. Add them by editing it.', { cause })
  }
}

const toLinks = (table: TaggedTable, id: number, tagIds: number[]) =>
  tagIds.map((tagId) => ({ [LINKS[table].key]: id, tag_id: tagId }))

/** Saves a new row with its tags. Used by the app and by agents. */
export async function insertTagged(
  db: SupabaseClient,
  table: TaggedTable,
  { tag_ids, ...values }: { tag_ids: number[] },
): Promise<number> {
  const { data, error } = await db
    .from(table)
    .insert(values)
    .select('id')
    .single()
  if (error) throw error
  const id = data.id as number
  if (tag_ids.length === 0) return id

  const { error: tagError } = await db
    .from(LINKS[table].table)
    .insert(toLinks(table, id, tag_ids))
  if (tagError) {
    // Remove the half-saved row so that retrying doesn't duplicate it.
    // Agents may not delete: that is no error, but removes nothing.
    const { error: undoError, count } = await db
      .from(table)
      .delete({ count: 'exact' })
      .eq('id', id)
    throw undoError || count === 0
      ? new SavedUntaggedError(id, tagError)
      : tagError
  }
  return id
}

export async function updateTagged(
  db: SupabaseClient,
  table: TaggedTable,
  id: number,
  { tag_ids, ...values }: { tag_ids: number[] },
) {
  const { error } = await db.from(table).update(values).eq('id', id)
  if (error) throw error

  // Add before removing, so a failure never leaves the row untagged.
  const { table: links, key } = LINKS[table]
  if (tag_ids.length > 0) {
    const { error: addError } = await db
      .from(links)
      .upsert(toLinks(table, id, tag_ids), { ignoreDuplicates: true })
    if (addError) throw addError
  }
  const removal = db.from(links).delete().eq(key, id)
  const { error: removeError } = await (tag_ids.length > 0
    ? removal.not('tag_id', 'in', `(${tag_ids.join(',')})`)
    : removal)
  if (removeError) throw removeError
}
