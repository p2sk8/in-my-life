const KEY = 'pending-approval'

/**
 * The agent request waiting while the user signs in with Google, which always
 * comes back to the same page. Each sign-in sets it anew, so an old one cannot
 * come up later.
 */
export function setPendingApproval(authorizationId: string | null) {
  if (authorizationId) sessionStorage.setItem(KEY, authorizationId)
  else sessionStorage.removeItem(KEY)
}

export function takePendingApproval(): string | null {
  const authorizationId = sessionStorage.getItem(KEY)
  sessionStorage.removeItem(KEY)
  return authorizationId
}
