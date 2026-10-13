import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Expense } from '#/components/expenses/types'
import { supabase } from '#/utils/supabase'

export const expensesQueryOptions = queryOptions({
  queryKey: ['expenses'],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .order('date', { ascending: false })
      .order('created_at', { ascending: false })
    if (error) throw error
    return data as Expense[]
  },
})

export function useCreateExpense() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: {
      amount: number
      type: 'income' | 'expense'
      description: string
      category: string
      brand_id?: number | null
      source?: string | null
      date: string
    }) => {
      const { error } = await supabase.from('expenses').insert(data)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  })
}

export function useUpdateExpense() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      id,
      ...data
    }: {
      id: number
      amount: number
      type?: 'income' | 'expense'
      description: string
      category: string
      brand_id?: number | null
      source?: string | null
      date: string
    }) => {
      const { error } = await supabase
        .from('expenses')
        .update(data)
        .eq('id', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  })
}

export function useDeleteExpense() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('expenses').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  })
}
