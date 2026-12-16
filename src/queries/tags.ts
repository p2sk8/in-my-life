import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type { Tag } from '#/components/expenses/types'
import { supabase } from '#/utils/supabase'

export const tagsQueryOptions = queryOptions({
  queryKey: ['tags'],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('tags')
      .select('*')
      .order('name', { ascending: true })
    if (error) throw error
    return data as Tag[]
  },
})

export function useCreateTag() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: Pick<Tag, 'name' | 'icon' | 'logo_url'>) => {
      const { error } = await supabase.from('tags').insert(data)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tags'] }),
  })
}

export function useDeleteTag() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('tags').delete().eq('id', id)
      if (error) throw error
    },
    // Expenses lose the deleted tag too.
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['tags'] }),
        queryClient.invalidateQueries({ queryKey: ['expenses'] }),
      ]),
  })
}
