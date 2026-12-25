import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type {
  NewSubscription,
  Subscription,
  SubscriptionInput,
} from '#/components/expenses/subscriptions/types'
import { supabase } from '#/utils/supabase'

const queryKey = ['subscriptions']

/** What Supabase and Postgres answer when a table does not exist. */
const MISSING_TABLE = ['PGRST205', '42P01']

export const subscriptionsQueryOptions = queryOptions({
  queryKey,
  /** Null until `sql/subscriptions.sql` has been run. */
  queryFn: async (): Promise<Subscription[] | null> => {
    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .order('next_date')
      .order('id')
    if (error) {
      if (MISSING_TABLE.includes(error.code)) return null
      throw error
    }
    return data as Subscription[]
  },
})

/** Saving can add an expense that is due today, so both are read again. */
function useRefresh() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey }),
      queryClient.invalidateQueries({ queryKey: ['expenses'] }),
    ])
}

export function useCreateSubscription() {
  const refresh = useRefresh()
  return useMutation({
    mutationFn: async (subscription: NewSubscription) => {
      const { error } = await supabase
        .from('subscriptions')
        .insert(subscription)
      if (error) throw error
    },
    onSuccess: refresh,
  })
}

/** For the edit form, and with only `paused` to pause or resume. */
export function useUpdateSubscription() {
  const refresh = useRefresh()
  return useMutation({
    mutationFn: async ({
      id,
      ...values
    }: Partial<SubscriptionInput> & { id: number; paused?: boolean }) => {
      const { error } = await supabase
        .from('subscriptions')
        .update(values)
        .eq('id', id)
      if (error) throw error
    },
    onSuccess: refresh,
  })
}

export function useDeleteSubscription() {
  const refresh = useRefresh()
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase
        .from('subscriptions')
        .delete()
        .eq('id', id)
      if (error) throw error
    },
    onSuccess: refresh,
  })
}
