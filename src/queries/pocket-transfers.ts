import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type {
  Transfer,
  TransferInput,
} from '#/components/expenses/pockets/types'
import { fetchAll } from '#/lib/fetch-all'
import { supabase } from '#/utils/supabase'

const TABLE = 'pocket_transfers'

/** What Supabase and Postgres answer when a table does not exist. */
const MISSING_TABLE = ['PGRST205', '42P01']

/** Newest first, or null until `sql/pocket-transfers.sql` has been run. */
export async function fetchTransfers(): Promise<Transfer[] | null> {
  try {
    return await fetchAll<Transfer>((from, to) =>
      supabase
        .from(TABLE)
        .select('*', { count: 'exact' })
        .order('id', { ascending: false })
        .range(from, to),
    )
  } catch (error) {
    if (MISSING_TABLE.includes((error as { code?: string }).code ?? '')) {
      return null
    }
    throw error
  }
}

/** Under the key of the pockets, as a change to either refreshes both. */
export const transfersQueryOptions = queryOptions({
  queryKey: ['pockets', 'transfers'],
  queryFn: fetchTransfers,
})

function useRefresh() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: ['pockets'] })
}

export function useCreateTransfer() {
  const refresh = useRefresh()
  return useMutation({
    mutationFn: async (transfer: TransferInput) => {
      const { error } = await supabase.from(TABLE).insert(transfer)
      if (error) throw error
    },
    onSuccess: refresh,
  })
}

export function useDeleteTransfer() {
  const refresh = useRefresh()
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from(TABLE).delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: refresh,
  })
}
