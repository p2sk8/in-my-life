import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import type {
  Learner,
  LearnerWords,
} from '#/components/vocabulary/leaderboard/ranking'
import { supabase } from '#/utils/supabase'

const TABLE = 'leaderboard_profiles'
const queryKey = ['leaderboard']

/** What Supabase and Postgres answer when a function does not exist. */
const MISSING_FUNCTION = ['PGRST202', '42883']
const NICKNAME_TAKEN = '23505'

/** How often an open page asks again, so that it stays up to date. */
export const LIVE_MS = 10_000

export const leaderboardQueryOptions = queryOptions({
  queryKey: [...queryKey, 'board'],
  /**
   * Null until `sql/leaderboard.sql` has been run; empty for someone who has
   * not chosen a nickname.
   */
  queryFn: async (): Promise<Learner[] | null> => {
    const { data, error } = await supabase.rpc('vocabulary_leaderboard')
    if (error) {
      if (MISSING_FUNCTION.includes(error.code)) return null
      throw error
    }
    return data as Learner[]
  },
  // Others change it too.
  staleTime: 0,
})

export const learnerWordsQueryOptions = (learner: string) =>
  queryOptions({
    queryKey: [...queryKey, 'words', learner],
    /** Null for someone who is not on the leaderboard any more. */
    queryFn: async (): Promise<LearnerWords | null> => {
      const { data, error } = await supabase.rpc('learner_words', { learner })
      if (error) throw error
      return data as LearnerWords | null
    },
    staleTime: 0,
  })

/** Joins the leaderboard, or changes the nickname. */
export function useSaveNickname() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (nickname: string) => {
      const { error } = await supabase
        .from(TABLE)
        .upsert({ nickname }, { onConflict: 'user_id' })
      if (error?.code === NICKNAME_TAKEN) {
        throw new Error('Someone already has this nickname. Try another one.')
      }
      if (error) throw new Error("Couldn't save your nickname. Try again.")
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })
}

export function useLeaveLeaderboard() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(TABLE).delete().eq('id', id)
      if (error) throw new Error("Couldn't take you off. Try again.")
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })
}
