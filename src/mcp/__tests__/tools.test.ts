// @vitest-environment node
import {
  Client,
  StreamableHTTPClientTransport,
} from '@modelcontextprotocol/client'
import { createMcpHandler } from '@modelcontextprotocol/server'
import type { SupabaseClient } from '@supabase/supabase-js'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { createFakeSupabase } from '#/components/__tests__/pages/fake-supabase'
import { createServer } from '../server'
import { todayInBangkok } from '#/lib/today-in-bangkok'

const db = createFakeSupabase()
let client: Client

/** The answer of a tool, or its error text. */
async function call(name: string, args: Record<string, unknown> = {}) {
  const result = await client.callTool({ name, arguments: args })
  const [block] = result.content as { type: string; text: string }[]
  return result.isError ? { error: block.text } : JSON.parse(block.text)
}

const expense = (id: number, values: Record<string, unknown>) => ({
  id,
  user_id: '1',
  type: 'expense',
  amount: 10,
  description: 'x',
  category: 'Food',
  date: '2026-12-10',
  ...values,
})
const event = (id: number, values: Record<string, unknown>) => ({
  id,
  user_id: '1',
  title: 'x',
  date: '2026-12-10',
  end_date: null,
  start_time: null,
  end_time: null,
  color: 'primary',
  note: '',
  repeats_yearly: false,
  ...values,
})

beforeEach(async () => {
  db.reset()
  Object.assign(db.tables, {
    tags: [
      { id: 1, user_id: null, name: 'Family' },
      { id: 2, user_id: '1', name: 'Work' },
      { id: 3, user_id: '1', name: 'family' },
    ],
    expense_tags: [],
    calendar_tags: [{ id: 7, user_id: '1', name: 'Health' }],
    calendar_event_tags: [],
    expenses: [],
    vocabulary_words: [],
  })
  // Through the real protocol, as Claude does it.
  const handler = createMcpHandler(() =>
    createServer(db as unknown as SupabaseClient, '2026-12-23'),
  )
  client = new Client({ name: 'test', version: '1' })
  await client.connect(
    new StreamableHTTPClientTransport(new URL('https://app.test/mcp'), {
      fetch: (url, init) => handler.fetch(new Request(url, init)),
    }),
  )
})
afterEach(async () => {
  vi.unstubAllGlobals()
  await client.close()
})

describe('Agent tools', () => {
  it('offers no way to delete, and says which tools change data', async () => {
    const { tools } = await client.listTools()
    expect(tools.map((tool) => tool.name).sort()).toEqual([
      'add_event',
      'add_todo',
      'add_transaction',
      'convert_units',
      'find_words',
      'list_event_tags',
      'list_events',
      'list_expense_tags',
      'list_todos',
      'list_transactions',
      'mark_words',
      'review_status',
      'set_word_note',
      'spending_summary',
      'update_event',
      'update_todo',
      'update_transaction',
    ])
    for (const { name, annotations } of tools) {
      expect(annotations?.readOnlyHint, name).toBe(
        !/^(add|update|mark|set)_/.test(name),
      )
    }
  })

  it('knows the day in Thailand, not on the server', () => {
    expect(todayInBangkok(new Date('2026-12-22T16:59:00Z'))).toBe('2026-12-22')
    expect(todayInBangkok(new Date('2026-12-22T17:00:00Z'))).toBe('2026-12-23')
  })

  it('hides the details of an unexpected failure', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    db.failures.select = 'secret detail'
    const { error } = await call('list_todos')
    expect(error).toContain('Something went wrong')
    expect(error).not.toContain('secret')
  })
})

describe('Expenses tools', () => {
  it('adds a transaction for today, with tags by name', async () => {
    const { saved } = await call('add_transaction', {
      amount: 85.5,
      type: 'expense',
      description: 'Lunch',
      category: 'Food',
      tags: ['work', 'Family'],
    })
    expect(saved).toEqual({
      id: expect.any(Number),
      date: '2026-12-23',
      type: 'expense',
      amount: 85.5,
      description: 'Lunch',
      category: 'Food',
      tags: ['Work', 'family'],
    })
  })

  it('saves nothing when a tag or a value is wrong', async () => {
    const lunch = { amount: 85, type: 'expense', description: 'Lunch' }
    expect(
      (await call('add_transaction', { ...lunch, tags: ['Nope'] })).error,
    ).toContain('There is no tag "Nope". Tags: Family, Work, family')
    for (const wrong of [
      { amount: -5 },
      { amount: 1.005 },
      { category: 'Cars' },
      { date: '2026-02-30' },
      { description: ' ' },
    ]) {
      expect(
        await call('add_transaction', { ...lunch, ...wrong }),
      ).toHaveProperty('error')
    }
    expect(db.tables.expenses).toEqual([])
  })

  it('says so when the tags of a new transaction fail to save', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const lunch = { amount: 50, description: 'Lunch', type: 'expense' }
    db.failures['insert expense_tags'] = 'down'
    db.refusesDeletes = true

    const { error } = await call('add_transaction', {
      ...lunch,
      tags: ['Work'],
    })
    expect(db.tables.expenses).toHaveLength(1)
    expect(error).toContain(`saved with id ${db.tables.expenses[0].id}`)
    expect(error).toContain('Do not add it again')

    // Where deleting is allowed, as in the app, nothing is left behind.
    db.tables.expenses = []
    db.refusesDeletes = false
    const again = await call('add_transaction', { ...lunch, tags: ['Work'] })
    expect(again.error).toContain('Something went wrong')
    expect(db.tables.expenses).toEqual([])
  })

  it('changes only what is given', async () => {
    db.tables.expenses = [expense(1, { description: 'Lunch' })]
    db.tables.expense_tags = [{ id: 1, expense_id: 1, tag_id: 2 }]
    const { saved } = await call('update_transaction', { id: 1, amount: 99 })
    expect(saved).toMatchObject({
      amount: 99,
      description: 'Lunch',
      date: '2026-12-10',
      tags: ['Work'],
    })
    const untagged = await call('update_transaction', { id: 1, tags: [] })
    expect(untagged.saved).toMatchObject({ amount: 99, tags: [] })
    expect(await call('update_transaction', { id: 9, amount: 1 })).toEqual({
      error: 'There is no transaction 9.',
    })
  })

  it('filters the list and says when there is more', async () => {
    db.tables.expenses = [
      expense(1, { description: '50% off shoes', category: 'Shopping' }),
      expense(2, { description: '500 baht' }),
      expense(3, { date: '2026-11-30' }),
    ]
    const ids = async (args: Record<string, unknown>) =>
      (await call('list_transactions', args)).transactions.map(
        (row: { id: number }) => row.id,
      )
    // The sign is searched for as it is.
    expect(await ids({ search: '50%' })).toEqual([1])
    expect(await ids({ category: 'Food', from: '2026-12-01' })).toEqual([2])
    const first = await call('list_transactions', { limit: 2 })
    expect(first.has_more).toBe(true)
    expect(first.transactions).toHaveLength(2)
    expect(JSON.stringify(first)).not.toContain('user_id')
    expect(
      await call('list_transactions', { from: '2026-12-02', to: '2026-12-01' }),
    ).toHaveProperty('error')
  })

  it('adds up the current month without rounding errors', async () => {
    db.tables.expenses = [
      expense(1, { amount: 0.1 }),
      expense(2, { amount: 0.2 }),
      expense(3, { amount: 100, type: 'income', category: 'Salary' }),
      expense(4, { amount: 7, date: '2026-11-30' }),
      expense(5, { amount: 1, category: 'Health', date: '2026-12-31' }),
    ]
    expect(await call('spending_summary')).toEqual({
      from: '2026-12-01',
      to: '2026-12-31',
      transactions: 4,
      left: 98.7,
      income: {
        total: 100,
        categories: [{ category: 'Salary', amount: 100, percent: 100 }],
      },
      spending: {
        total: 1.3,
        categories: [
          { category: 'Health', amount: 1, percent: 77 },
          { category: 'Food', amount: 0.3, percent: 23 },
        ],
      },
    })
  })
})

describe('Todo tools', () => {
  it('adds, ticks off and lists todos', async () => {
    const { saved } = await call('add_todo', { name: ' Buy milk ' })
    expect(saved).toMatchObject({ name: 'Buy milk', is_done: false })
    const done = await call('update_todo', { id: saved.id, is_done: true })
    expect(done.saved).toMatchObject({ name: 'Buy milk', is_done: true })
    expect((await call('list_todos')).todos).toEqual([])
    expect((await call('list_todos', { show: 'done' })).todos).toHaveLength(1)
    expect(await call('update_todo', { id: saved.id })).toHaveProperty('error')
    expect(await call('update_todo', { id: 9, name: 'x' })).toEqual({
      error: 'There is no todo 9.',
    })
  })
})

describe('Calendar tools', () => {
  it('lists each occurrence once, with the holidays', async () => {
    db.tables.calendar_events = [
      event(1, { title: 'Trip', date: '2026-12-30', end_date: '2027-01-02' }),
      event(2, { title: 'Birthday', date: '2000-01-01', repeats_yearly: true }),
      event(3, { title: 'Past', date: '2026-12-22' }),
    ]
    const result = await call('list_events', { to: '2027-01-15' })
    expect(
      result.events.map((e: Record<string, unknown>) => [e.title, e.starts]),
    ).toEqual([
      ['Trip', '2026-12-30'],
      ['Birthday', '2027-01-01'],
    ])
    expect(result.holidays.map((h: { date: string }) => h.date)).toContain(
      '2026-12-31',
    )
    expect(result.holiday_notes.join()).toContain('2027')
    expect(
      (await call('list_events', { from: '2030-01-01' })).holiday_notes,
    ).toEqual(['The app has no holidays for 2030.'])
    expect(await call('list_events', { to: '2028-06-01' })).toHaveProperty(
      'error',
    )
  })

  it('adds and moves an event, following the rules of the form', async () => {
    const { saved } = await call('add_event', {
      title: 'Dentist',
      date: '2026-12-28',
      start_time: '09:00',
      end_time: '10:00',
      tags: ['health'],
    })
    expect(saved).toMatchObject({ start_time: '09:00', tags: ['Health'] })
    const moved = await call('update_event', {
      id: saved.id,
      date: '2026-12-29',
    })
    expect(moved.saved).toMatchObject({
      date: '2026-12-29',
      start_time: '09:00',
      tags: ['Health'],
    })
    expect(
      await call('update_event', { id: saved.id, end_time: '08:00' }),
    ).toEqual({ error: 'The end time is before the start time.' })
    expect(
      await call('update_event', { id: saved.id, end_date: '2026-12-01' }),
    ).toEqual({ error: 'The end date is before the start date.' })
  })
})

describe('Vocabulary tools', () => {
  it('sorts words and keeps their history', async () => {
    db.tables.vocabulary_words = [
      {
        id: 1,
        word: 'run',
        status: 'learning',
        meaning: 'to move fast',
        image: null,
        due_at: '2026-01-01T00:00:00Z',
        interval_days: 7,
        ease: 2.5,
        reviews: 3,
        lapses: 0,
        thai: null,
        note: null,
      },
    ]
    expect(await call('review_status')).toMatchObject({
      learning: 1,
      due_now: 1,
      due_words: ['run'],
    })
    await call('mark_words', {
      status: 'later',
      words: [
        { word: 'Run' },
        { word: 'zyzzyva', meaning: 'a kind of beetle' },
      ],
    })
    expect(db.tables.vocabulary_words).toHaveLength(2)
    expect(db.tables.vocabulary_words[0]).toMatchObject({
      status: 'later',
      reviews: 3,
      interval_days: 7,
    })
    await call('set_word_note', { word: 'run', note: 'ran, run' })
    const { words } = await call('find_words', { search: 'run', limit: 1 })
    expect(words).toEqual([
      expect.objectContaining({
        word: 'run',
        status: 'later',
        note: 'ran, run',
        percent_to_known: 33,
        thai: expect.any(String),
      }),
    ])
  })

  it('saves none of the words when one is unknown', async () => {
    const result = await call('mark_words', {
      status: 'learning',
      words: [{ word: 'benefit' }, { word: 'qwrtp' }],
    })
    expect(result.error).toContain('"qwrtp" is not in the word lists')
    expect(db.tables.vocabulary_words).toEqual([])
  })

  it('goes through a list by rank', async () => {
    const page = await call('find_words', {
      list: 'general',
      offset: 1,
      limit: 2,
    })
    expect(page.total).toBe(2809)
    expect(page.words.map((w: { rank: number }) => w.rank)).toEqual([2, 3])
  })
})

describe('Converter tool', () => {
  it('converts units, and currencies at the day’s rate', async () => {
    expect(
      (await call('convert_units', { amount: 1, from: 'mi', to: 'm' })).result,
    ).toBe(1609.344)
    vi.stubGlobal('fetch', () =>
      Promise.resolve(
        Response.json([
          { date: '2026-12-22', base: 'USD', quote: 'THB', rate: 32 },
        ]),
      ),
    )
    expect(
      await call('convert_units', { amount: 2, from: 'usd', to: 'THB' }),
    ).toMatchObject({ result: 64, rate_date: '2026-12-22' })
    expect(
      (await call('convert_units', { amount: 1, from: 'kg', to: 'm' })).error,
    ).toContain('Cannot convert kg to m')
  })
})
