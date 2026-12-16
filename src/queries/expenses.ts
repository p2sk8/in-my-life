import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type { Expense, TransactionInput } from '#/components/expenses/types'
import { supabase } from '#/utils/supabase'

type ExpenseRow = Omit<Expense, 'tag_ids'> & {
  expense_tags?: { tag_id: number }[] | null
}

export const expensesQueryOptions = queryOptions({
  queryKey: ['expenses'],
  queryFn: async (): Promise<Expense[]> => {
    const { data, error } = await supabase
      .from('expenses')
      .select('*, expense_tags(tag_id)')
      .order('date', { ascending: false })
      .order('created_at', { ascending: false })
    if (error) throw error
    return (data as ExpenseRow[]).map(({ expense_tags, ...expense }) => ({
      ...expense,
      tag_ids: (expense_tags ?? []).map((link) => link.tag_id),
    }))
  },
})

const toLinks = (expenseId: number, tagIds: number[]) =>
  tagIds.map((tagId) => ({ expense_id: expenseId, tag_id: tagId }))

export function useCreateExpense() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ tag_ids, ...expense }: TransactionInput) => {
      const { data, error } = await supabase
        .from('expenses')
        .insert(expense)
        .select('id')
        .single()
      if (error) throw error
      if (tag_ids.length === 0) return

      const id: number = data.id
      const { error: tagError } = await supabase
        .from('expense_tags')
        .insert(toLinks(id, tag_ids))
      if (tagError) {
        // Remove the half-saved expense so that retrying doesn't duplicate it.
        await supabase.from('expenses').delete().eq('id', id)
        throw tagError
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['expenses'] }),
  })
}

export function useUpdateExpense() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      id,
      tag_ids,
      ...expense
    }: TransactionInput & { id: number }) => {
      const { error } = await supabase
        .from('expenses')
        .update(expense)
        .eq('id', id)
      if (error) throw error

      // Add before removing, so a failure never leaves the expense untagged.
      if (tag_ids.length > 0) {
        const { error: addError } = await supabase
          .from('expense_tags')
          .upsert(toLinks(id, tag_ids), { ignoreDuplicates: true })
        if (addError) throw addError
      }
      const removal = supabase
        .from('expense_tags')
        .delete()
        .eq('expense_id', id)
      const { error: removeError } = await (tag_ids.length > 0
        ? removal.not('tag_id', 'in', `(${tag_ids.join(',')})`)
        : removal)
      if (removeError) throw removeError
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
