import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ReactNode } from 'react'
import type * as Router from '@tanstack/react-router'

import { LeaderboardCard } from '../../vocabulary/leaderboard/leaderboard-card'
import { LeaderboardView } from '../../vocabulary/leaderboard/leaderboard-view'
import type { Learner } from '../../vocabulary/leaderboard/ranking'
import { newSavedWord } from '../../vocabulary/types'
import type { WordStatus } from '../../vocabulary/types'
import { createFakeSupabase } from './fake-supabase'
import { renderPage, stubBrowserApis } from './render-page'

const fake = vi.hoisted((): { client: unknown } => ({ client: null }))
vi.mock('#/utils/supabase', () => ({
  get supabase() {
    return fake.client
  },
}))
vi.mock('#/lib/unsplash', () => ({}))
vi.mock('@tanstack/react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof Router>()),
  Link: ({
    children,
    search,
  }: {
    children: ReactNode
    search?: { learner?: string }
  }) => <a href={`/${search?.learner ?? ''}`}>{children}</a>,
}))

const db = createFakeSupabase()
fake.client = db

const learner = (values: Partial<Learner>): Learner => ({
  id: 'tofu',
  nickname: 'Tofu',
  rank: 1,
  known: 3,
  learning: 1,
  later: 0,
  is_me: false,
  learners: 2,
  ...values,
})
const saved = (word: string, status: WordStatus) => ({
  id: word.length,
  ...newSavedWord({ word, meaning: 'mine' }, status),
})
const BoardPage = () => <LeaderboardView />
const ComparePage = () => <LeaderboardView learnerId="tofu" />

beforeEach(() => {
  stubBrowserApis()
  db.reset()
  db.tables.vocabulary_words = [
    saved('be', 'known'),
    saved('the', 'known'),
    saved('and', 'learning'),
  ]
  db.tables.leaderboard_profiles = []
  db.functions.vocabulary_leaderboard = () => {
    const profile = db.tables.leaderboard_profiles.at(0)
    return profile
      ? [
          learner({}),
          learner({
            // Ids are numbers in the fake tables.
            id: profile.id as unknown as string,
            nickname: String(profile.nickname),
            rank: 2,
            known: 2,
            is_me: true,
          }),
        ]
      : []
  }
  db.functions.learner_words = () => ({
    known: ['be', 'and', 'of'],
    learning: ['to'],
    later: [],
  })
})

const joined = () => {
  db.tables.leaderboard_profiles = [{ id: 7, nickname: 'Mango' }]
}

describe('Leaderboard', () => {
  it('asks for a nickname first, and says what others will see', async () => {
    const user = userEvent.setup()
    renderPage(BoardPage)
    const input = await screen.findByLabelText('Nickname')
    expect(
      screen.getByText('Your Known, Learning and Later words'),
    ).toBeInTheDocument()
    expect(screen.queryByText('Tofu')).toBeNull()

    await user.type(input, ' M ')
    const button = screen.getByRole('button', { name: 'Show the leaderboard' })
    expect(button).toBeDisabled()
    await user.type(input, 'ango ')
    await user.click(button)

    expect(
      await screen.findByRole('heading', { name: 'Leaderboard' }),
    ).toBeInTheDocument()
    expect(db.tables.leaderboard_profiles).toMatchObject([
      { nickname: 'M ango' },
    ])
    expect(screen.getByText('2 more words to pass Tofu')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Tofu/ })).toHaveAttribute(
      'href',
      '/tofu',
    )
  })

  it('says when a nickname is taken', async () => {
    const user = userEvent.setup()
    db.failures.upsert = 'duplicate key'
    db.errorCode = '23505'
    renderPage(BoardPage)
    await user.type(await screen.findByLabelText('Nickname'), 'Tofu{Enter}')
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Someone already has this nickname.',
    )
  })

  it('changes the nickname, and leaves', async () => {
    const user = userEvent.setup()
    joined()
    renderPage(BoardPage)
    const edit = () => screen.findByRole('button', { name: 'Change nickname' })
    await user.click(await edit())
    const input = screen.getByLabelText('Nickname')
    expect(input).toHaveValue('Mango')
    await user.clear(input)
    await user.type(input, 'Papaya')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    expect(await screen.findByText('Papaya (you)')).toBeInTheDocument()

    await user.click(await edit())
    await user.click(
      screen.getByRole('button', { name: 'Leave the leaderboard' }),
    )
    expect(
      await screen.findByRole('heading', { name: 'Choose your nickname' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Nickname')).toHaveValue('')
    expect(db.tables.leaderboard_profiles).toEqual([])
  })

  it('compares words, and adds theirs to learn', async () => {
    const user = userEvent.setup()
    joined()
    renderPage(ComparePage)
    const tab = (name: RegExp) => screen.findByRole('button', { name })
    expect(
      await screen.findByRole(
        'button',
        { name: 'Only them 2' },
        { timeout: 15_000 },
      ),
    ).toHaveAttribute('aria-pressed', 'true')
    // Already being learnt, so only the other one can be added.
    expect(screen.queryByRole('button', { name: 'Learn and' })).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Learn of' }))
    await waitFor(() =>
      expect(
        db.tables.vocabulary_words.find(({ word }) => word === 'of'),
      ).toMatchObject({ status: 'learning' }),
    )
    expect(screen.queryByRole('button', { name: 'Learn of' })).toBeNull()

    await user.click(await tab(/^Only you 1$/))
    expect(screen.getAllByRole('listitem').at(-1)).toHaveTextContent(/^the/)
    await user.click(await tab(/^Both 1$/))
    expect(screen.getAllByRole('listitem').at(-1)).toHaveTextContent(/^be/)

    await user.click(await tab(/^Tofu’s words$/))
    await user.click(await tab(/^Learning 1$/))
    expect(screen.getAllByRole('listitem').at(-1)).toHaveTextContent(/^to/)
    await user.click(await tab(/^Later 0$/))
    expect(screen.getByText('No words put off for later.')).toBeInTheDocument()
    const totals = within(screen.getByRole('table'))
    expect(totals.getByRole('row', { name: '2 Known 3' })).toBeInTheDocument()
    expect(
      totals.getByRole('row', { name: '2 Learning 1' }),
    ).toBeInTheDocument()
  })

  it('says when someone has left', async () => {
    joined()
    db.functions.learner_words = () => null
    renderPage(ComparePage)
    expect(
      await screen.findByText('This learner has left the leaderboard.'),
    ).toBeInTheDocument()
  })

  it('says when it is not set up', async () => {
    delete db.functions.vocabulary_leaderboard
    renderPage(BoardPage)
    expect(await screen.findByText(/is not set up/)).toBeInTheDocument()
  })
})

describe('Leaderboard card', () => {
  it('invites, then shows the place', async () => {
    const { unmount } = renderPage(LeaderboardCard)
    expect(await screen.findByText('Join the leaderboard')).toBeInTheDocument()
    unmount()
    joined()
    renderPage(LeaderboardCard)
    expect(await screen.findByText('You are 2nd of 2')).toBeInTheDocument()
  })
})
