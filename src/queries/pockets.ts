import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { movedSince } from '#/components/expenses/pockets/types'
import type { Pocket, PocketInput } from '#/components/expenses/pockets/types'
import { fetchTransfers } from '#/queries/pocket-transfers'
import { supabase } from '#/utils/supabase'

const queryKey = ['pockets']

/** What Supabase and Postgres answer when a table does not exist. */
const MISSING_TABLE = ['PGRST205', '42P01']

export const pocketsQueryOptions = queryOptions({
  queryKey,
  /** Null until `sql/pockets.sql` has been run. */
  queryFn: async (): Promise<Pocket[] | null> => {
    const [{ data, error }, transfers] = await Promise.all([
      supabase.from('pockets').select('*').order('id'),
      // Without them the money would be wrong, so this fails as one.
      fetchTransfers(),
    ])
    if (error) {
      if (MISSING_TABLE.includes(error.code)) return null
      throw error
    }
    return (data as Pocket[]).map((pocket) => ({
      ...pocket,
      moved: movedSince(pocket.id, pocket.balance_set_at, transfers ?? []),
    }))
  },
})

export function useCreatePocket() {
  const queryClient = useQueryClient()
  return useMutation({
    /** Gives the id of the new pocket. */
    mutationFn: async (pocket: PocketInput) => {
      const { data, error } = await supabase
        .from('pockets')
        .insert(pocket)
        .select('id')
        .single()
      if (error) throw error
      return data.id as number
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })
}

export function useUpdatePocket() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...values }: PocketInput & { id: number }) => {
      const { error } = await supabase
        .from('pockets')
        .update(values)
        .eq('id', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })
}

export function useDeletePocket() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('pockets').delete().eq('id', id)
      if (error) throw error
    },
    // Its expenses stay, but are in no pocket any more.
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey }),
        queryClient.invalidateQueries({ queryKey: ['expenses'] }),
      ]),
  })
}
