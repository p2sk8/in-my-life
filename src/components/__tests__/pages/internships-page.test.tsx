import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ComponentType } from 'react'

import { Route } from '../../../routes/internship-tracker'
import { createFakeSupabase } from './fake-supabase'
import { renderPage, stubBrowserApis } from './render-page'

const fake = vi.hoisted((): { client: unknown } => ({ client: null }))
vi.mock('#/utils/supabase', () => ({
  get supabase() {
    return fake.client
  },
}))
vi.mock('#/lib/auth', () => ({ requireAuth: vi.fn() }))
vi.mock('#/lib/today-in-bangkok', () => ({
  todayInBangkok: () => '2026-12-26',
}))
vi.mock('#/components/app-names/app-names-provider', () => ({
  useAppNames: () => ({ names: { 'internship-tracker': 'Internships' } }),
}))

const db = createFakeSupabase()
fake.client = db
const InternshipsPage = Route.options.component as ComponentType
const TABLE = 'internship_applications'

const row = (id: number, company: string, extra = {}) => ({
  id,
  user_id: '1',
  created_at: '',
  company,
  role: 'Intern',
  section: 'self',
  stage: 'applied',
  priority: 0,
  applied_on: '2026-12-10',
  next_step: '',
  due_on: null,
  via: '',
  link: '',
  note: '',
  ...extra,
})

const editButton = (company: string) =>
  screen.findByRole('button', { name: new RegExp(`Edit.*${company}`) })

describe('Internship tracker page', () => {
  beforeEach(() => {
    stubBrowserApis()
    db.reset()
    db.tables[TABLE] = [
      row(1, 'Bank', { section: 'cedt', due_on: '2026-12-25' }),
      row(2, 'Games', {
        stage: 'save',
        applied_on: null,
        link: 'https://example.com/games',
      }),
      row(3, 'Cloud', { stage: 'closed' }),
    ]
  })

  it('shows the sections, the summary and what is late', async () => {
    renderPage(InternshipsPage)
    expect(await screen.findByText('2 active')).toBeInTheDocument()
    expect(screen.getByText('1 needs you by Monday')).toBeInTheDocument()
    expect(screen.getByText('CEDT internship (1)')).toBeInTheDocument()
    expect(screen.getByText('Applied myself (2)')).toBeInTheDocument()
    expect(screen.getByText('1 day late')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Open the post of Games' }),
    ).toHaveAttribute('href', 'https://example.com/games')
  })

  it('filters by stage and by search, and shows all again', async () => {
    const user = userEvent.setup()
    renderPage(InternshipsPage)
    await user.click(await screen.findByRole('button', { name: /To apply/ }))
    expect(screen.queryByText('Bank')).toBeNull()
    expect(screen.getByText('Games')).toBeInTheDocument()

    await user.type(screen.getByRole('searchbox'), 'nothing')
    expect(screen.getByText('No applications match.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Show all' }))
    expect(screen.getByText('Bank')).toBeInTheDocument()
  })

  it('moves to another stage, sets the date sent, and undoes both', async () => {
    const user = userEvent.setup()
    renderPage(InternshipsPage)
    await user.selectOptions(
      await screen.findByLabelText('Stage of Games'),
      'applied',
    )
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Games moved to Applied',
    )
    expect(db.tables[TABLE][1]).toMatchObject({
      stage: 'applied',
      applied_on: '2026-12-26',
    })

    await user.click(screen.getByRole('button', { name: 'Undo' }))
    await waitFor(() =>
      expect(db.tables[TABLE][1]).toMatchObject({
        stage: 'save',
        applied_on: null,
      }),
    )
  })

  it('sets the stars on the row, and takes them off again', async () => {
    const user = userEvent.setup()
    renderPage(InternshipsPage)
    const stars = within(
      await screen.findByRole('group', { name: 'Priority of Games' }),
    )
    const two = stars.getByRole('button', { name: '2 stars' })
    await user.click(two)
    await waitFor(() => expect(db.tables[TABLE][1].priority).toBe(2))
    expect(two).toHaveAttribute('aria-pressed', 'true')

    await waitFor(async () => {
      await user.click(two)
      expect(db.tables[TABLE][1].priority).toBe(0)
    })
  })

  it('adds one', async () => {
    const user = userEvent.setup()
    renderPage(InternshipsPage)
    await user.click(await screen.findByRole('button', { name: 'Add' }))
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
    await user.type(screen.getByLabelText('Company'), ' Robots ')
    await user.click(screen.getByRole('button', { name: 'CEDT internship' }))
    await user.click(
      within(screen.getByRole('group', { name: 'Priority' })).getByRole(
        'button',
        { name: '3 stars' },
      ),
    )
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(await editButton('Robots')).toBeInTheDocument()
    expect(db.tables[TABLE][3]).toMatchObject({
      company: 'Robots',
      section: 'cedt',
      stage: 'save',
      priority: 3,
      applied_on: null,
      due_on: null,
    })
  })

  it('edits, and deletes only after confirmation', async () => {
    const user = userEvent.setup()
    renderPage(InternshipsPage)
    await user.click(await editButton('Bank'))
    await user.type(await screen.findByLabelText('Next step'), 'Call them')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(await screen.findByText('Call them')).toBeInTheDocument()

    await user.click(await editButton('Bank'))
    await user.click(await screen.findByRole('button', { name: 'Delete' }))
    expect(db.tables[TABLE]).toHaveLength(3)
    await user.click(
      within(screen.getByRole('dialog')).getByRole('button', {
        name: 'Delete',
      }),
    )
    await waitFor(() => expect(db.tables[TABLE]).toHaveLength(2))
  })

  it('says so when the database is not set up yet', async () => {
    db.failures.select = 'Could not find the table'
    db.errorCode = 'PGRST205'
    renderPage(InternshipsPage)
    expect(await screen.findByText(/not set up/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Add' })).toBeNull()
  })

  it('reports a failed load and a failed move', async () => {
    db.failures.select = 'down'
    const view = renderPage(InternshipsPage)
    expect(await screen.findByRole('alert')).toHaveTextContent("Couldn't load")
    view.unmount()

    delete db.failures.select
    db.failures.update = 'nope'
    const user = userEvent.setup()
    renderPage(InternshipsPage)
    await user.selectOptions(
      await screen.findByLabelText('Stage of Bank'),
      'offer',
    )
    expect(await screen.findByRole('alert')).toHaveTextContent('nope')
    expect(screen.getByLabelText('Stage of Bank')).toHaveValue('applied')
  })
})
