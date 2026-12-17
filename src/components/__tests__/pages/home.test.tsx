import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { ComponentType, ReactNode } from 'react'
import type * as Router from '@tanstack/react-router'

import { Route } from '../../../routes/index'
import { createFakeSupabase } from './fake-supabase'
import { renderPage, stubBrowserApis } from './render-page'

const fake = vi.hoisted((): { client: unknown; signedIn: boolean } => ({
  client: null,
  signedIn: true,
}))
vi.mock('#/utils/supabase', () => ({
  get supabase() {
    return fake.client
  },
}))
vi.mock('../../auth-provider', () => ({
  useAuth: () => ({ isAuthenticated: fake.signedIn, isPending: false }),
}))
vi.mock('@tanstack/react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof Router>()),
  Link: ({ children }: { children: ReactNode }) => <a href="/">{children}</a>,
}))

const db = createFakeSupabase()
fake.client = db
const HomePage = Route.options.component as ComponentType

vi.setConfig({ testTimeout: 20_000 })

describe('Home page', () => {
  beforeEach(() => {
    stubBrowserApis()
    db.reset()
    fake.signedIn = true
  })

  it('adds an expense from the widget', async () => {
    const user = userEvent.setup()
    renderPage(HomePage)

    // The widget is loaded on demand, which can be slow on a busy machine.
    const amount = await screen.findByLabelText(
      'Amount',
      {},
      { timeout: 15_000 },
    )
    await user.type(amount, '120')
    await user.click(screen.getByRole('button', { name: 'Add expense' }))

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Added ฿120 expense.',
    )
    expect(db.tables.expenses).toMatchObject([{ amount: 120, type: 'expense' }])
  })

  it('has no widgets when signed out', () => {
    fake.signedIn = false
    renderPage(HomePage)
    expect(screen.queryByText('Quick add')).not.toBeInTheDocument()
  })
})
