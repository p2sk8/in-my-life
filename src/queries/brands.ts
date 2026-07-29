import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Brand } from '#/components/expenses/types'
import { supabase } from '#/utils/supabase'

export const brandsQueryOptions = queryOptions({
  queryKey: ['brands'],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('brands')
      .select('*')
      .order('name', { ascending: true })
    if (error) throw error
    return data as Brand[]
  },
})

export function useCreateBrand() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: {
      name: string
      logo_url?: string | null
      category: string
    }) => {
      const { error } = await supabase.from('brands').insert(data)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['brands'] }),
  })
}

export function useDeleteBrand() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('brands').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['brands'] }),
  })
}
