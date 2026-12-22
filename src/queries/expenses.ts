import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type { Expense, TransactionInput } from '#/components/expenses/types'
import { fetchAll } from '#/lib/fetch-all'
import { insertTagged, updateTagged } from '#/lib/save-tagged'
import { supabase } from '#/utils/supabase'

type ExpenseRow = Omit<Expense, 'tag_ids'> & {
  expense_tags?: { tag_id: number }[] | null
}

const fetchAllExpenses = () =>
  fetchAll<ExpenseRow>((from, to) =>
    supabase
      .from('expenses')
      .select('*, expense_tags(tag_id)', { count: 'exact' })
      .order('date', { ascending: false })
      .order('id', { ascending: false })
      .range(from, to),
  )

export const expensesQueryOptions = queryOptions({
  queryKey: ['expenses'],
  queryFn: async (): Promise<Expense[]> => {
    const rows = await fetchAllExpenses()
    return rows.map(({ expense_tags, ...expense }) => ({
      ...expense,
      tag_ids: (expense_tags ?? []).map((link) => link.tag_id),
    }))
  },
})

export function useCreateExpense() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (expense: TransactionInput) =>
      insertTagged(supabase, 'expenses', expense),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  })
}

export function useUpdateExpense() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...expense }: TransactionInput & { id: number }) =>
      updateTagged(supabase, 'expenses', id, expense),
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
