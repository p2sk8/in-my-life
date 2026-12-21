import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { AuthProvider, useAuth } from '../auth-provider'

type Listener = (event: string, session: unknown) => void

const mocks = vi.hoisted(() => ({
  listener: null as Listener | null,
  signOut: vi.fn(),
  invalidate: vi.fn(() => Promise.resolve()),
}))
vi.mock('../../utils/supabase', () => ({
  supabase: {
    auth: {
      onAuthStateChange: (listener: Listener) => {
        mocks.listener = listener
        return { data: { subscription: { unsubscribe: () => {} } } }
      },
      signOut: mocks.signOut,
    },
  },
}))
vi.mock('@tanstack/react-router', () => {
  const router = { invalidate: mocks.invalidate }
  return { useRouter: () => router }
})

function SignOut() {
  const { user, signOut } = useAuth()
  return <button onClick={signOut}>{user ? 'Signed in' : 'Signed out'}</button>
}

describe('AuthProvider', () => {
  const client = new QueryClient()

  beforeEach(async () => {
    vi.clearAllMocks()
    mocks.listener = null
    client.setQueryData(['expenses'], ['private'])
    render(
      <QueryClientProvider client={client}>
        <AuthProvider>
          <SignOut />
        </AuthProvider>
      </QueryClientProvider>,
    )
    await waitFor(() => expect(mocks.listener).not.toBeNull())
    act(() => mocks.listener?.('SIGNED_IN', { user: { id: '1' } }))
  })

  it('drops private data and reruns the route guards on sign-out', async () => {
    document.cookie = 'app-colors=x; path=/'
    act(() => mocks.listener?.('SIGNED_OUT', null))

    expect(screen.getByText('Signed out')).toBeInTheDocument()
    expect(document.cookie).not.toContain('app-colors')
    await waitFor(() => expect(mocks.invalidate).toHaveBeenCalledOnce())
    expect(client.getQueryData(['expenses'])).toBeUndefined()
  })

  it('signs out of this device when the server cannot be reached', async () => {
    mocks.signOut.mockResolvedValueOnce({ error: new Error('offline') })
    mocks.signOut.mockResolvedValueOnce({ error: null })
    await userEvent.setup().click(screen.getByText('Signed in'))

    await waitFor(() =>
      expect(mocks.signOut).toHaveBeenLastCalledWith({ scope: 'local' }),
    )
  })
})
