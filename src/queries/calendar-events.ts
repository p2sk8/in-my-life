import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type { CalendarEvent, EventInput } from '#/components/calendar/events'
import { supabase } from '#/utils/supabase'

const queryKey = ['calendar-events']

type EventRow = Omit<CalendarEvent, 'tag_ids'> & {
  calendar_event_tags?: { tag_id: number }[] | null
}

export const calendarEventsQueryOptions = queryOptions({
  queryKey,
  queryFn: async (): Promise<CalendarEvent[]> => {
    const { data, error } = await supabase
      .from('calendar_events')
      .select('*, calendar_event_tags(tag_id)')
      .order('date')
    if (error) throw error
    return (data as EventRow[]).map(({ calendar_event_tags, ...event }) => ({
      ...event,
      tag_ids: (calendar_event_tags ?? []).map((link) => link.tag_id),
    }))
  },
})

const toLinks = (eventId: number, tagIds: number[]) =>
  tagIds.map((tagId) => ({ event_id: eventId, tag_id: tagId }))

async function createEvent({ tag_ids, ...values }: EventInput) {
  const { data, error } = await supabase
    .from('calendar_events')
    .insert(values)
    .select('id')
    .single()
  if (error) throw error
  if (tag_ids.length === 0) return

  const id: number = data.id
  const { error: tagError } = await supabase
    .from('calendar_event_tags')
    .insert(toLinks(id, tag_ids))
  if (tagError) {
    // Remove the half-saved event so that retrying doesn't duplicate it.
    await supabase.from('calendar_events').delete().eq('id', id)
    throw tagError
  }
}

async function updateEvent(id: number, { tag_ids, ...values }: EventInput) {
  const { error } = await supabase
    .from('calendar_events')
    .update(values)
    .eq('id', id)
  if (error) throw error

  // Add before removing, so a failure never leaves the event untagged.
  if (tag_ids.length > 0) {
    const { error: addError } = await supabase
      .from('calendar_event_tags')
      .upsert(toLinks(id, tag_ids), { ignoreDuplicates: true })
    if (addError) throw addError
  }
  const removal = supabase
    .from('calendar_event_tags')
    .delete()
    .eq('event_id', id)
  const { error: removeError } = await (tag_ids.length > 0
    ? removal.not('tag_id', 'in', `(${tag_ids.join(',')})`)
    : removal)
  if (removeError) throw removeError
}

/** Creates the event, or updates it when `id` is given. */
export function useSaveEvent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...values }: EventInput & { id?: number }) =>
      id === undefined ? createEvent(values) : updateEvent(id, values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })
}

export function useDeleteEvent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase
        .from('calendar_events')
        .delete()
        .eq('id', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })
}
