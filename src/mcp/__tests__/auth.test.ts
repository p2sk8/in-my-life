// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { authenticate, resourceMetadata } from '../auth'

const getUser = vi.hoisted(() => vi.fn())
vi.mock('../client', () => ({
  createAgentClient: () => ({ auth: { getUser } }),
}))

const inAnHour = Math.floor(Date.now() / 1000) + 3600
const token = (claims: Record<string, unknown>) =>
  `x.${Buffer.from(JSON.stringify(claims)).toString('base64url')}.x`
const request = (bearer?: string) =>
  new Request('https://app.test/mcp', {
    method: 'POST',
    headers: bearer ? { Authorization: `Bearer ${bearer}` } : {},
  })

describe('Agent sign-in', () => {
  beforeEach(() => {
    getUser.mockReset().mockResolvedValue({ data: { user: {} }, error: null })
  })

  async function expectRefused(bearer?: string) {
    const response = await authenticate(request(bearer))
    if (!(response instanceof Response)) throw new Error('Was let in')
    expect(response.status).toBe(401)
    expect(response.headers.get('WWW-Authenticate')).toContain(
      'resource_metadata="https://app.test/.well-known/oauth-protected-resource/mcp"',
    )
  }

  it('lets in an agent the user has allowed', async () => {
    const bearer = token({ client_id: 'claude', exp: inAnHour })
    expect(await authenticate(request(bearer))).toMatchObject({
      token: bearer,
      clientId: 'claude',
    })
  })

  it('says where to sign in when there is no token', () => expectRefused())

  it('refuses the app’s own sessions, which could delete', () =>
    expectRefused(token({ exp: inAnHour })))

  it('refuses an expired token', () =>
    expectRefused(token({ client_id: 'claude', exp: inAnHour - 7200 })))

  it('refuses an agent that was disconnected', async () => {
    getUser.mockResolvedValue({
      data: { user: null },
      error: new Error('gone'),
    })
    await expectRefused(token({ client_id: 'claude', exp: inAnHour }))
  })

  it('names exactly the address the agent was given', async () => {
    const response = resourceMetadata(
      new Request('https://app.test/.well-known/oauth-protected-resource/mcp'),
    )
    expect(await response.json()).toMatchObject({
      resource: 'https://app.test/mcp',
      authorization_servers: [expect.stringMatching(/\/auth\/v1$/)],
    })
  })
})
