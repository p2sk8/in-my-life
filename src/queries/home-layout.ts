import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { DEFAULT_LAYOUT, cleanLayout } from '#/components/widgets/layout'
import type { HomeLayout } from '#/components/widgets/layout'
import { supabase } from '#/utils/supabase'

const queryKey = ['home-layout']

/** The saved layout, or the default for a user who has not changed it. */
export interface SavedLayout extends HomeLayout {
  /** The user's id once a row exists, else null: saving inserts, not updates. */
  userId: string | null
}

export const homeLayoutQueryOptions = queryOptions({
  queryKey,
  queryFn: async (): Promise<SavedLayout> => {
    const { data, error } = await supabase.from('home_layouts').select('*')
    if (error) throw error
    // Row security leaves only the signed-in user's row.
    const row = (
      data as { user_id: string; columns: number; widgets: unknown }[]
    )[0] as { user_id: string; columns: number; widgets: unknown } | undefined
    return row
      ? { ...cleanLayout(row.widgets), userId: row.user_id }
      : { ...DEFAULT_LAYOUT, userId: null }
  },
})

export function useSaveHomeLayout() {
  const queryClient = useQueryClient()
  return useMutation({
    // One at a time, so a quick second change sees the row the first made.
    scope: { id: 'home-layout' },
    mutationFn: async (layout: HomeLayout) => {
      const current = queryClient.getQueryData<SavedLayout>(queryKey)
      const table = supabase.from('home_layouts')
      // The `widgets` column holds the list.
      const values = { widgets: layout.widgets }
      if (current?.userId) {
        const { error } = await table
          .update(values)
          .eq('user_id', current.userId)
        if (error) throw error
      } else {
        const { error } = await table.insert(values)
        if (error) throw error
      }
    },
    // Show the change at once; the refetch below confirms what was saved.
    onMutate: (layout) => {
      const previous = queryClient.getQueryData<SavedLayout>(queryKey)
      queryClient.setQueryData<SavedLayout>(queryKey, {
        ...layout,
        userId: previous?.userId ?? null,
      })
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  })
}
