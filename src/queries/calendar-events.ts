import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type { CalendarEvent, EventInput } from '#/components/calendar/events'
import { insertTagged, updateTagged } from '#/lib/save-tagged'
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

/** Creates the event, or updates it when `id` is given. */
export function useSaveEvent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...values }: EventInput & { id?: number }) => {
      if (id === undefined) {
        await insertTagged(supabase, 'calendar_events', values)
      } else {
        await updateTagged(supabase, 'calendar_events', id, values)
      }
    },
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
