import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import type {
  Application,
  ApplicationInput,
} from '#/components/internships/types'
import { supabase } from '#/utils/supabase'

const TABLE = 'internship_applications'
const queryKey = ['internships']

/** What Supabase and Postgres answer when a table does not exist. */
const MISSING_TABLE = ['PGRST205', '42P01']

export const internshipsQueryOptions = queryOptions({
  queryKey,
  /** Null until `sql/internships.sql` has been run. */
  queryFn: async (): Promise<Application[] | null> => {
    const { data, error } = await supabase.from(TABLE).select('*').order('id')
    if (error) {
      if (MISSING_TABLE.includes(error.code)) return null
      throw error
    }
    return data as Application[]
  },
})

function useRefresh() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey })
}

export function useCreateApplication() {
  const refresh = useRefresh()
  return useMutation({
    mutationFn: async (application: ApplicationInput) => {
      const { error } = await supabase.from(TABLE).insert(application)
      if (error) throw error
    },
    onSuccess: refresh,
  })
}

/** For the edit form, and with only a few fields to change the stage. */
export function useUpdateApplication() {
  const refresh = useRefresh()
  return useMutation({
    mutationFn: async ({
      id,
      ...values
    }: Partial<ApplicationInput> & { id: number }) => {
      const { error } = await supabase.from(TABLE).update(values).eq('id', id)
      if (error) throw error
    },
    onSuccess: refresh,
  })
}

export function useDeleteApplication() {
  const refresh = useRefresh()
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from(TABLE).delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: refresh,
  })
}
