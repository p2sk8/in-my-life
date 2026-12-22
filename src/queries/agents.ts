import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import { supabase } from '#/utils/supabase'

/** What an agent asks for, or where to go when it was allowed before. */
export const approvalQueryOptions = (authorizationId: string) =>
  queryOptions({
    queryKey: ['agent-approval', authorizationId],
    queryFn: async () => {
      const { data, error } =
        await supabase.auth.oauth.getAuthorizationDetails(authorizationId)
      if (error) throw error
      return data
    },
    // A request can be answered once, so do not ask about it again.
    staleTime: Infinity,
    retry: false,
  })

/** Goes back to the agent, but never runs an address as a script. */
export function returnToAgent(address: string) {
  if (/^(javascript|data|vbscript):/i.test(address.trim())) {
    throw new Error('Unsafe return address')
  }
  window.location.assign(address)
}

/** Answers the request, and sends the browser back to the agent. */
export function useAnswerApproval(authorizationId: string) {
  return useMutation({
    mutationFn: async (isAllowed: boolean) => {
      const { oauth } = supabase.auth
      const options = { skipBrowserRedirect: true }
      const { data, error } = isAllowed
        ? await oauth.approveAuthorization(authorizationId, options)
        : await oauth.denyAuthorization(authorizationId, options)
      if (error) throw error
      returnToAgent(data.redirect_url)
    },
  })
}

const queryKey = ['connected-agents']

export const connectedAgentsQueryOptions = queryOptions({
  queryKey,
  queryFn: async () => {
    const { data, error } = await supabase.auth.oauth.listGrants()
    if (error) throw error
    return data
  },
  retry: false,
})

export function useDisconnectAgent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (clientId: string) => {
      const { error } = await supabase.auth.oauth.revokeGrant({ clientId })
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  })
}
