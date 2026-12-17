import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type { CalendarEvent, EventInput } from '#/components/calendar/events'
import { supabase } from '#/utils/supabase'

const queryKey = ['calendar-events']

export const calendarEventsQueryOptions = queryOptions({
  queryKey,
  queryFn: async () => {
    const { data, error } = await supabase
      .from('calendar_events')
      .select('*')
      .order('date')
    if (error) throw error
    return data as CalendarEvent[]
  },
})

/** Creates the event, or updates it when `id` is given. */
export function useSaveEvent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...values }: EventInput & { id?: number }) => {
      const table = supabase.from('calendar_events')
      const { error } =
        id === undefined
          ? await table.insert(values)
          : await table.update(values).eq('id', id)
      if (error) throw error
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
