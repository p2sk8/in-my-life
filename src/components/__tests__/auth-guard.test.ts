import { beforeEach, describe, expect, it, vi } from 'vitest'

import { requireAuth } from '../../lib/auth'

const { getSession, serverCheck } = vi.hoisted(() => ({
  getSession: vi.fn(),
  serverCheck: vi.fn(),
}))
vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => ({ handler: () => serverCheck }),
}))
vi.mock('../../utils/supabase', () => ({
  supabase: { auth: { getSession } },
}))
vi.mock('../../utils/supabase-server', () => ({
  createServerSupabase: vi.fn(),
}))

describe('requireAuth in the browser', () => {
  beforeEach(() => vi.clearAllMocks())

  it('uses the saved session without asking the server', async () => {
    const user = { id: '1' }
    getSession.mockResolvedValue({ data: { session: { user } } })

    await expect(requireAuth()).resolves.toBe(user)
    expect(serverCheck).not.toHaveBeenCalled()
  })

  it('redirects to login without a session', async () => {
    getSession.mockResolvedValue({ data: { session: null } })

    await expect(requireAuth()).rejects.toMatchObject({
      options: { to: '/auth/login' },
    })
  })
})
