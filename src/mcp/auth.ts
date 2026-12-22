import {
  OAuthError,
  OAuthErrorCode,
  getOAuthProtectedResourceMetadataUrl,
  requireBearerAuth,
} from '@modelcontextprotocol/server'
import type { AuthInfo } from '@modelcontextprotocol/server'

import { createAgentClient } from './client'

/** The address agents are given, on whatever host the app is running. */
export const mcpUrl = (request: Request) => new URL('/mcp', request.url)

/** Reads a token Supabase has already accepted, so without checking it again. */
function readClaims(token: string): Record<string, unknown> {
  const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
  return JSON.parse(atob(payload)) as Record<string, unknown>
}

/**
 * Asks Supabase about the token on every request, so that an agent the user has
 * disconnected stops at once instead of when its token expires.
 */
async function verifyAccessToken(token: string): Promise<AuthInfo> {
  const refuse = () =>
    new OAuthError(OAuthErrorCode.InvalidToken, 'Sign in again to continue')
  const { data, error } = await createAgentClient(token).auth.getUser(token)
  if (error || !(data.user as typeof data.user | null)) throw refuse()

  const { client_id: clientId, exp } = readClaims(token)
  // Only agents have one. The app's own sessions may delete, so keep them out.
  if (typeof clientId !== 'string' || typeof exp !== 'number') throw refuse()
  return { token, clientId, scopes: [], expiresAt: exp }
}

/** The agent's sign-in, or the response that tells it where to sign in. */
export const authenticate = (request: Request): Promise<AuthInfo | Response> =>
  requireBearerAuth({
    verifier: { verifyAccessToken },
    resourceMetadataUrl: getOAuthProtectedResourceMetadataUrl(mcpUrl(request)),
  })(request)

/** Tells agents that Supabase handles the sign-in (RFC 9728). */
export const resourceMetadata = (request: Request) =>
  Response.json(
    {
      resource: mcpUrl(request).href,
      resource_name: 'In My Life',
      authorization_servers: [`${import.meta.env.VITE_SUPABASE_URL}/auth/v1`],
      bearer_methods_supported: ['header'],
      scopes_supported: ['email'],
    },
    { headers: { 'Access-Control-Allow-Origin': '*' } },
  )
