import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { ComponentType } from 'react'

import { Route } from '../../../routes/todos'
import { createFakeSupabase } from './fake-supabase'
import { renderPage, stubBrowserApis } from './render-page'

const fake = vi.hoisted((): { client: unknown } => ({ client: null }))
vi.mock('#/utils/supabase', () => ({
  get supabase() {
    return fake.client
  },
}))
vi.mock('#/lib/auth', () => ({ requireAuth: vi.fn() }))

const db = createFakeSupabase()
fake.client = db
const Todos = Route.options.component as ComponentType

const todo = (id: number, name: string, is_done = false) => ({
  id,
  name,
  is_done,
  user_id: '1',
  created_at: '',
})

describe('Todos page', () => {
  beforeEach(() => {
    stubBrowserApis()
    db.reset()
    db.tables.todos = [todo(1, 'Water plants'), todo(2, 'Pay rent', true)]
  })

  it('separates active and completed todos', async () => {
    renderPage(Todos)
    expect(await screen.findByText('To do (1)')).toBeInTheDocument()
    expect(screen.getByText('Done (1)')).toBeInTheDocument()
  })

  it('shows the empty state', async () => {
    db.tables.todos = []
    renderPage(Todos)
    expect(await screen.findByText(/No todos yet/)).toBeInTheDocument()
  })

  it('adds a todo', async () => {
    const user = userEvent.setup()
    renderPage(Todos)
    await screen.findByText('Water plants')

    await user.type(
      screen.getByPlaceholderText('What needs to be done?'),
      'Call mum{Enter}',
    )

    expect(await screen.findByText('Call mum')).toBeInTheDocument()
  })

  it('moves a todo to done when checked', async () => {
    const user = userEvent.setup()
    renderPage(Todos)

    await user.click(await screen.findByLabelText('Mark as complete'))

    expect(await screen.findByText('Done (2)')).toBeInTheDocument()
  })

  it('deletes only after confirmation', async () => {
    const user = userEvent.setup()
    renderPage(Todos)
    await screen.findByText('Water plants')

    await user.click(screen.getByRole('button', { name: 'Edit Water plants' }))
    await user.click(await screen.findByRole('button', { name: 'Delete' }))
    expect(db.tables.todos).toHaveLength(2)

    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Delete',
      }),
    )
    await waitFor(() =>
      expect(screen.queryByText('Water plants')).not.toBeInTheDocument(),
    )
  })

  it('reports a failed delete and lets the user dismiss it', async () => {
    db.failures.delete = 'network down'
    const user = userEvent.setup()
    renderPage(Todos)
    await screen.findByText('Water plants')

    await user.click(screen.getByRole('button', { name: 'Edit Water plants' }))
    await user.click(await screen.findByRole('button', { name: 'Delete' }))
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Delete',
      }),
    )

    expect(await screen.findByRole('alert')).toHaveTextContent(
      "Couldn't delete todo: network down",
    )
    await user.click(screen.getByLabelText('Dismiss error'))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('reports a failed update', async () => {
    db.failures.update = 'nope'
    const user = userEvent.setup()
    renderPage(Todos)

    await user.click(await screen.findByLabelText('Mark as complete'))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      "Couldn't update todo",
    )
  })

  it('closes the edit form once saved with Enter', async () => {
    const user = userEvent.setup()
    renderPage(Todos)
    await user.click(
      (await screen.findAllByRole('button', { name: /^Edit/ }))[0],
    )
    await user.type(
      await screen.findByDisplayValue('Water plants'),
      ' today{Enter}',
    )

    expect(await screen.findByText('Water plants today')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Save' }),
    ).not.toBeInTheDocument()
  })

  it('keeps the text when adding fails', async () => {
    db.failures.insert = 'nope'
    const user = userEvent.setup()
    renderPage(Todos)
    const input = screen.getByPlaceholderText('What needs to be done?')
    await user.type(input, 'Call mum{Enter}')

    expect(await screen.findByText(/Failed to add todo/)).toBeInTheDocument()
    expect(input).toHaveValue('Call mum')
  })

  it('reports a failed load and retries', async () => {
    db.failures.select = 'down'
    const user = userEvent.setup()
    renderPage(Todos)
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "Couldn't load your todos",
    )

    delete db.failures.select
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByText('Water plants')).toBeInTheDocument()
  })
})
