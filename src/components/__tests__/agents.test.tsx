import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  setPendingApproval,
  takePendingApproval,
} from '../../lib/pending-approval'
import { returnToAgent } from '../../queries/agents'
import { ConsentCard } from '../agents/consent-card'
import { describeReturnAddress } from '../agents/return-address'
import { AgentsSection } from '../settings/agents-section'
import { renderPage } from './pages/render-page'

const mocks = vi.hoisted(() => ({
  auth: { user: null as { email: string } | null, isPending: false },
  signIn: vi.fn(),
  oauth: {
    getAuthorizationDetails: vi.fn(),
    approveAuthorization: vi.fn(),
    denyAuthorization: vi.fn(),
    listGrants: vi.fn(),
    revokeGrant: vi.fn(),
  },
}))
vi.mock('#/utils/supabase', () => ({
  supabase: { auth: { oauth: mocks.oauth } },
}))
vi.mock('#/components/auth-provider', () => ({
  useAuth: () => ({
    ...mocks.auth,
    isAuthenticated: !!mocks.auth.user,
    signInWithGoogle: mocks.signIn,
  }),
}))

const Consent = () => <ConsentCard authorizationId="abc" />
const request = (redirect_uri: string) => ({
  data: {
    authorization_id: 'abc',
    redirect_uri,
    client: { id: 'c1', name: 'Claude' },
  },
  error: null,
})

beforeEach(() => {
  vi.resetAllMocks()
  mocks.auth.user = { email: 'me@example.test' }
})

describe('ConsentCard', () => {
  it('asks to sign in first, and comes back to the request', async () => {
    mocks.auth.user = null
    renderPage(Consent)
    await userEvent
      .setup()
      .click(screen.getByRole('button', { name: 'Sign in with Google' }))
    expect(mocks.signIn).toHaveBeenCalledWith('abc')
    expect(mocks.oauth.getAuthorizationDetails).not.toHaveBeenCalled()
  })

  it.each([
    ['Allow', 'approveAuthorization', 'denyAuthorization'],
    ['Deny', 'denyAuthorization', 'approveAuthorization'],
  ] as const)('%s answers the request', async (name, used, unused) => {
    mocks.oauth.getAuthorizationDetails.mockResolvedValue(
      request('https://claude.ai/api/mcp/auth_callback'),
    )
    mocks.oauth[used].mockResolvedValue({ data: null, error: new Error('x') })
    renderPage(Consent)
    expect(
      await screen.findByRole('heading', {
        name: 'Let Claude use In My Life?',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('claude.ai')).toBeInTheDocument()
    expect(screen.queryByRole('note')).toBeNull()

    await userEvent.setup().click(screen.getByRole('button', { name }))
    expect(mocks.oauth[used]).toHaveBeenCalledWith('abc', {
      skipBrowserRedirect: true,
    })
    expect(mocks.oauth[unused]).not.toHaveBeenCalled()
    expect(await screen.findByRole('alert')).toHaveTextContent('didn’t work')
  })

  it('warns about an address it does not know', async () => {
    mocks.oauth.getAuthorizationDetails.mockResolvedValue(
      request('https://claude.ai.evil.test/callback'),
    )
    renderPage(Consent)
    expect(await screen.findByRole('note')).toHaveTextContent(
      'We don’t know this address',
    )
    expect(screen.getByText('claude.ai.evil.test')).toBeInTheDocument()
  })

  it('says when the request has expired', async () => {
    mocks.oauth.getAuthorizationDetails.mockResolvedValue({
      data: null,
      error: new Error('expired'),
    })
    renderPage(Consent)
    expect(
      await screen.findByText('This request has expired'),
    ).toBeInTheDocument()
  })
})

describe('Return addresses', () => {
  it.each([
    ['https://claude.ai/api/mcp/auth_callback', 'claude.ai', true],
    ['https://antigravity.google/oauth-callback', 'antigravity.google', true],
    ['http://127.0.0.1:5123/callback', 'An app on this computer', true],
    ['http://claude.ai/callback', 'http://claude.ai/callback', false],
    ['https://claude.ai:444/x', 'claude.ai:444', false],
    ['cursor://callback', 'cursor://callback', false],
    ['nonsense', 'nonsense', false],
  ])('%s', (address, label, isKnown) => {
    expect(describeReturnAddress(address)).toEqual({ label, isKnown })
  })

  it('never runs one as a script', () => {
    expect(() => returnToAgent(' JavaScript:alert(1)')).toThrow('Unsafe')
  })

  it('forgets the waiting request once used, or on another sign-in', () => {
    setPendingApproval('abc')
    expect(takePendingApproval()).toBe('abc')
    expect(takePendingApproval()).toBeNull()
    setPendingApproval('abc')
    setPendingApproval(null)
    expect(takePendingApproval()).toBeNull()
  })
})

describe('AgentsSection', () => {
  it('lists the connected agents and disconnects one', async () => {
    const grant = {
      client: { id: 'c1', name: 'Claude' },
      scopes: ['email'],
      granted_at: '2026-12-23T00:00:00Z',
    }
    mocks.oauth.listGrants
      .mockResolvedValueOnce({ data: [grant], error: null })
      .mockResolvedValue({ data: [], error: null })
    mocks.oauth.revokeGrant.mockResolvedValue({ data: {}, error: null })
    renderPage(AgentsSection)

    const row = await screen.findByRole('listitem')
    expect(row).toHaveTextContent('Claude')
    expect(screen.getByText(`${window.location.origin}/mcp`)).toBeVisible()
    await userEvent
      .setup()
      .click(within(row).getByRole('button', { name: 'Disconnect Claude' }))
    expect(mocks.oauth.revokeGrant).toHaveBeenCalledWith({ clientId: 'c1' })
    await waitFor(() =>
      expect(screen.getByText('No agents connected.')).toBeInTheDocument(),
    )
  })

  it('is hidden when signed out', () => {
    mocks.auth.user = null
    renderPage(AgentsSection)
    expect(screen.queryByText('AI agents')).toBeNull()
  })
})
