import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type { CalendarTag, CalendarTagInput } from '#/components/calendar/tags'
import { supabase } from '#/utils/supabase'

const queryKey = ['calendar-tags']

export const calendarTagsQueryOptions = queryOptions({
  queryKey,
  queryFn: async () => {
    const { data, error } = await supabase
      .from('calendar_tags')
      .select('*')
      .order('name')
    if (error) throw error
    return data as CalendarTag[]
  },
})

/** Creates the tag, or updates it when `id` is given. Resolves to its id. */
export function useSaveCalendarTag() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      id,
      ...values
    }: CalendarTagInput & { id?: number }): Promise<number> => {
      const table = supabase.from('calendar_tags')
      if (id !== undefined) {
        const { error } = await table.update(values).eq('id', id)
        if (error) throw error
        return id
      }
      const { data, error } = await table.insert(values).select('id').single()
      if (error) throw error
      return data.id
    },
    // Waited for, so the new tag is in the list when the caller selects it.
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })
}

export function useDeleteCalendarTag() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase
        .from('calendar_tags')
        .delete()
        .eq('id', id)
      if (error) throw error
    },
    // Events lose the deleted tag too.
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey }),
        queryClient.invalidateQueries({ queryKey: ['calendar-events'] }),
      ]),
  })
}
