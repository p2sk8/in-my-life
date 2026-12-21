import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { cleanAppColors } from '#/components/app-colors/palette'
import type { AppColors } from '#/components/app-colors/palette'
import { supabase } from '#/utils/supabase'

const queryKey = ['app-colors']

export interface SavedAppColors {
  colors: AppColors
  /** The user's id once a row exists, else null: saving inserts, not updates. */
  userId: string | null
}

export const appColorsQueryOptions = queryOptions({
  queryKey,
  queryFn: async (): Promise<SavedAppColors> => {
    const { data, error } = await supabase.from('app_colors').select('*')
    if (error) throw error
    // Row security leaves only the signed-in user's row.
    const row = (data as { user_id: string; colors: unknown }[]).at(0)
    return row
      ? { colors: cleanAppColors(row.colors), userId: row.user_id }
      : { colors: {}, userId: null }
  },
})

export function useSaveAppColors() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: queryKey,
    scope: { id: 'app-colors' },
    mutationFn: async (colors: AppColors) => {
      const current = queryClient.getQueryData<SavedAppColors>(queryKey)
      const table = supabase.from('app_colors')
      if (current?.userId) {
        const { error } = await table
          .update({ colors })
          .eq('user_id', current.userId)
        if (error) throw error
      } else {
        const { data, error } = await table
          .insert({ colors })
          .select('user_id')
          .single()
        if (error) throw error
        // The next save in line must update this row, not insert another.
        const userId: string = data.user_id
        queryClient.setQueryData<SavedAppColors>(
          queryKey,
          (saved) => saved && { ...saved, userId },
        )
      }
    },
    onMutate: async (colors) => {
      // A refetch still running would overwrite the change.
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData<SavedAppColors>(queryKey)
      queryClient.setQueryData<SavedAppColors>(queryKey, {
        colors,
        userId: previous?.userId ?? null,
      })
    },
    // Only after the last save in line: an earlier refetch would bring back
    // what the later ones changed.
    onSettled: () =>
      queryClient.isMutating({ mutationKey: queryKey }) === 1
        ? queryClient.invalidateQueries({ queryKey })
        : undefined,
  })
}
