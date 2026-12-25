// @vitest-environment node
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'

import { paymentOnOrAfter } from '../../expenses/subscriptions/schedule'
import type { Frequency } from '../../expenses/subscriptions/schedule'

/** Runs the real `sql/subscriptions.sql` in a Postgres inside this process. */
const script = readFileSync('sql/subscriptions.sql', 'utf8')
const ALICE = '00000000-0000-0000-0000-00000000000a'
const BOB = '00000000-0000-0000-0000-00000000000b'

let pg: PGlite

/** pg_cron does not run here, so only what it is told is kept. */
const withoutCron = (sql: string) =>
  sql.replace(/^create extension.*pg_cron.*$/m, '')

beforeAll(async () => {
  pg = await PGlite.create()
  await pg.exec(readFileSync('sql/test-setup.sql', 'utf8'))
  await pg.exec(`
    create schema cron;
    create table cron.job (jobname text, schedule text, command text);
    create function cron.schedule(text, text, text) returns void language sql
      as 'insert into cron.job values ($1, $2, $3)';
    create function cron.unschedule(text) returns void language sql
      as 'delete from cron.job where jobname = $1';
    insert into auth.users values ('${ALICE}'), ('${BOB}');
    insert into public.tags (id, user_id, name) values
      (1, null, 'Cash'), (2, '${ALICE}', 'Home'), (3, '${BOB}', 'Private');
    insert into public.expenses (user_id, type, amount, description, category, date)
      values ('${ALICE}', 'expense', 1, 'Old', 'Other', '2020-01-01');
  `)
  await pg.exec(withoutCron(script))
}, 60_000)

beforeEach(() => pg.exec('begin'))
afterEach(() => pg.exec('rollback'))

/** The date everything in the database takes for today. */
const setToday = (date: string) =>
  pg.exec(`create or replace function subscriptions_internal.today()
    returns date language sql stable set search_path = ''
    as $$ select date '${date}' $$`)

/** The daily job on a day, as the owner of the database. */
async function runJob(date: string) {
  await setToday(date)
  await pg.exec('select subscriptions_internal.add_all_due()')
}

/** Runs as a signed-in user, through row security, then as the owner again. */
async function as<T>(user: string, run: () => Promise<T>, extra = {}) {
  await pg.query(
    `select set_config('request.jwt.claims', $1, true),
      set_config('role', 'authenticated', true)`,
    [JSON.stringify({ sub: user, ...extra })],
  )
  const result = await run()
  await pg.exec('reset role')
  return result
}

/** The rejection of a statement, without ending the test's transaction. */
async function refused(run: () => Promise<unknown>) {
  await pg.exec('savepoint attempt')
  const message = await run().then(
    () => null,
    (error: Error) => error.message,
  )
  await pg.exec('rollback to attempt; reset role')
  return message
}

async function subscribe(values: Record<string, unknown> = {}, user = ALICE) {
  const first = (values.first_date as string | undefined) ?? '2026-01-15'
  const row = {
    name: 'Music',
    amount: 129,
    category: 'Entertainment',
    frequency: 'monthly',
    first_date: first,
    pay_day: Number(first.slice(8)),
    ...values,
  }
  const keys = Object.keys(row)
  const { rows } = await as(user, () =>
    pg.query<{ id: number }>(
      `insert into subscriptions (${keys.join()})
       values (${keys.map((_, i) => `$${i + 1}`).join()}) returning id`,
      Object.values(row),
    ),
  )
  return rows[0].id
}

const update = (id: number, set: string, user = ALICE) =>
  as(user, () => pg.query(`update subscriptions set ${set} where id = ${id}`))

async function dates() {
  const { rows } = await pg.query<{ date: string }>(
    `select date::text from expenses where from_subscription order by date, id`,
  )
  return rows.map((row) => row.date)
}

async function nextDate(id: number) {
  const { rows } = await pg.query<{ next_date: string }>(
    `select next_date::text from subscriptions where id = ${id}`,
  )
  return rows[0].next_date
}

describe('Subscriptions in the database', () => {
  it('uses the last day of short months and goes back to the chosen day', async () => {
    await setToday('2026-01-01')
    await subscribe({ first_date: '2026-01-31' })
    for (const day of ['01-31', '02-27', '02-28', '03-28', '03-31', '04-30']) {
      await runJob(`2026-${day}`)
    }
    expect(await dates()).toEqual([
      '2026-01-31',
      '2026-02-28',
      '2026-03-31',
      '2026-04-30',
    ])
  })

  it('keeps day 31 for one that starts on 28 February', async () => {
    await setToday('2026-02-28')
    const id = await subscribe({ first_date: '2026-02-28', pay_day: 31 })
    expect(await nextDate(id)).toBe('2026-03-31')
  })

  it('moves 29 February to the 28th, except in leap years', async () => {
    await setToday('2024-02-01')
    await subscribe({ frequency: 'yearly', first_date: '2024-02-29' })
    await runJob('2028-12-31')
    expect(await dates()).toEqual([
      '2024-02-29',
      '2025-02-28',
      '2026-02-28',
      '2027-02-28',
      '2028-02-29',
    ])
  })

  it('has the same date rule as the form', async () => {
    const schedules: [Frequency, string, number][] = [
      ['monthly', '2024-01-31', 31],
      ['monthly', '2023-02-28', 30],
      ['monthly', '2024-02-29', 29],
      ['monthly', '2025-12-05', 5],
      ['yearly', '2024-02-29', 29],
      ['yearly', '2023-02-28', 29],
      ['yearly', '2025-12-31', 31],
    ]
    for (const [frequency, first_date, pay_day] of schedules) {
      const { rows } = await pg.query<{ day: string; next: string }>(
        `select day::date::text as day,
           subscriptions_internal.payment_on_or_after($1, $2, $3, day::date)::text as next
         from generate_series(date '2022-12-01', '2028-04-01', '1 day') as day`,
        [first_date, frequency, pay_day],
      )
      const schedule = { frequency, first_date, pay_day, end_date: null }
      expect(rows.map(({ day }) => paymentOnOrAfter(schedule, day))).toEqual(
        rows.map(({ next }) => next),
      )
    }
  })

  it('adds a normal expense with its tags, for the right user', async () => {
    await setToday('2026-01-01')
    // 3 belongs to someone else and 99 does not exist.
    await subscribe({ tag_ids: [1, 2, 3, 99] })
    // Whoever is signed in where the job runs must not matter.
    await pg.query(`select set_config('request.jwt.claims', $1, true)`, [
      JSON.stringify({ sub: BOB }),
    ])
    await runJob('2026-01-15')
    const { rows } = await pg.query(
      `select user_id, type, amount::float, description, category,
         (select array_agg(tag_id::int order by tag_id) from expense_tags
          where expense_id = expenses.id) as tags
       from expenses where from_subscription`,
    )
    expect(rows).toEqual([
      {
        user_id: ALICE,
        type: 'expense',
        amount: 129,
        description: 'Music',
        category: 'Entertainment',
        tags: [1, 2],
      },
    ])
  })

  it('catches up on missed days, and never adds a date twice', async () => {
    await setToday('2026-01-01')
    const id = await subscribe()
    await runJob('2026-03-20')
    await runJob('2026-03-20')
    // Even if the next date were lost, the unique rule holds.
    await pg.exec(
      `update subscriptions set next_date = first_date where id = ${id}`,
    )
    await runJob('2026-03-20')
    expect(await dates()).toEqual(['2026-01-15', '2026-02-15', '2026-03-15'])
    expect(await nextDate(id)).toBe('2026-04-15')
  })

  it('does not bring back a deleted expense', async () => {
    await setToday('2026-01-15')
    const id = await subscribe()
    expect(await dates()).toEqual(['2026-01-15'])
    await pg.exec('delete from expenses where from_subscription')
    await runJob('2026-01-15')
    await update(id, 'paused = true')
    await update(id, 'paused = false')
    await runJob('2026-01-16')
    expect(await dates()).toEqual([])
  })

  it('adds past dates only when asked to', async () => {
    await setToday('2026-03-20')
    await subscribe()
    expect(await dates()).toEqual([])
    await subscribe({ add_past: true })
    expect(await dates()).toEqual(['2026-01-15', '2026-02-15', '2026-03-15'])
  })

  it('leaves out the paused dates after resuming', async () => {
    await setToday('2026-01-01')
    const id = await subscribe()
    await runJob('2026-01-15')
    await update(id, 'paused = true')
    await runJob('2026-03-15')
    await setToday('2026-04-10')
    await update(id, 'paused = false')
    await runJob('2026-04-15')
    expect(await dates()).toEqual(['2026-01-15', '2026-04-15'])
  })

  it('adds a day the job missed before pausing, with the old amount', async () => {
    await setToday('2026-01-01')
    const id = await subscribe()
    await setToday('2026-01-16')
    await update(id, 'amount = 999, paused = true')
    const { rows } = await pg.query(
      'select date::text, amount::float from expenses where from_subscription',
    )
    expect(rows).toEqual([{ date: '2026-01-15', amount: 129 }])
  })

  it('stops after the end date, and a later end adds no past dates', async () => {
    await setToday('2026-01-01')
    const id = await subscribe({ end_date: '2026-02-15' })
    await runJob('2026-06-01')
    expect(await dates()).toEqual(['2026-01-15', '2026-02-15'])
    await update(id, 'end_date = null')
    expect(await dates()).toHaveLength(2)
    expect(await nextDate(id)).toBe('2026-06-15')
  })

  it('adds no past dates after a new schedule', async () => {
    await setToday('2026-01-15')
    const id = await subscribe()
    await setToday('2026-06-01')
    await runJob('2026-06-01')
    const before = await dates()
    await update(id, `first_date = '2025-01-20', pay_day = 20`)
    expect(await dates()).toEqual(before)
    expect(await nextDate(id)).toBe('2026-06-20')
  })

  it('leaves added expenses alone when it is changed or deleted', async () => {
    await setToday('2026-01-15')
    const id = await subscribe({ tag_ids: [1] })
    const added = () =>
      pg.query(
        'select e.*, t.tag_id from expenses e left join expense_tags t on t.expense_id = e.id order by e.id',
      )
    const before = (await added()).rows
    await update(id, `name = 'Films', amount = 5, tag_ids = '{}'`)
    await as(ALICE, () =>
      pg.query(`delete from subscriptions where id = ${id}`),
    )
    await runJob('2026-05-01')
    expect((await added()).rows).toEqual(before)
  })

  it('goes on when one subscription fails, and retries it', async () => {
    await setToday('2026-01-01')
    await subscribe({ name: 'Bad' })
    await subscribe({ name: 'Good' })
    await pg.exec(
      `alter table expenses add constraint no_bad check (description <> 'Bad')`,
    )
    await runJob('2026-01-15')
    expect(await dates()).toEqual(['2026-01-15'])
    await pg.exec('alter table expenses drop constraint no_bad')
    await runJob('2026-01-16')
    expect(await dates()).toEqual(['2026-01-15', '2026-01-15'])
  })

  it('refuses values that make no sense, without hanging', async () => {
    for (const values of [
      { amount: 0 },
      { name: ' ' },
      { first_date: '2026-01-15', pay_day: 31 },
      { end_date: '2026-01-01' },
      { first_date: '1950-01-15', add_past: true },
      { first_date: null, pay_day: 1 },
      { frequency: 'weekly' },
    ]) {
      expect(await refused(() => subscribe(values))).toBeTruthy()
    }
  })

  it('keeps users apart and the inner parts closed', async () => {
    await setToday('2026-01-15')
    const id = await subscribe()
    await update(id, 'amount = 1', BOB)
    await as(BOB, () => pg.query('delete from subscriptions'))
    const seen = await as(BOB, () =>
      pg.query(
        'select id::int from subscriptions union all select subscription_id::int from subscription_payments',
      ),
    )
    expect(seen.rows).toEqual([])
    const { rows } = await pg.query('select amount::float from subscriptions')
    expect(rows).toEqual([{ amount: 129 }])

    for (const statement of [
      'select subscriptions_internal.add_all_due()',
      `update subscriptions set next_date = '2020-01-01'`,
      `update subscriptions set user_id = '${BOB}'`,
      'delete from subscription_payments',
      `insert into subscription_payments values (${id}, '2026-02-15', '${ALICE}')`,
    ]) {
      expect(await refused(() => as(ALICE, () => pg.query(statement)))).toMatch(
        /permission denied/,
      )
    }
    const { rows: open } = await pg.query(
      `select p.proname from pg_proc p,
         unnest(array['anon', 'authenticated', 'service_role']) as role
       where p.pronamespace = 'subscriptions_internal'::regnamespace
         and (has_function_privilege(role, p.oid, 'execute')
           or not 'search_path=""' = any (coalesce(p.proconfig, '{}')))`,
    )
    expect(open).toEqual([])
  })

  it('lets agents read but not write', async () => {
    await setToday('2026-01-01')
    const id = await subscribe()
    const agent = <T>(run: () => Promise<T>) =>
      as(ALICE, run, { client_id: 'agent' })
    const read = await agent(() => pg.query('select id from subscriptions'))
    expect(read.rows).toHaveLength(1)
    const changed = await agent(() =>
      pg.query(`update subscriptions set amount = 1 where id = ${id}`),
    )
    const removed = await agent(() => pg.query('delete from subscriptions'))
    expect([changed.affectedRows, removed.affectedRows]).toEqual([0, 0])
    expect(
      await refused(() =>
        agent(() =>
          pg.query(`insert into subscriptions
            (name, amount, category, frequency, first_date, pay_day)
            values ('X', 1, 'Other', 'monthly', '2026-01-15', 15)`),
        ),
      ),
    ).toMatch(/row-level security/)
  })

  it('takes the date from Thailand, not from UTC', async () => {
    const { rows } = await pg.query(
      `select subscriptions_internal.today()
         = (now() at time zone 'UTC' + interval '7 hours')::date as same`,
    )
    expect(rows).toEqual([{ same: true }])
    const jobs = await pg.query('select * from cron.job')
    expect(jobs.rows).toEqual([
      {
        jobname: 'add-subscription-expenses',
        schedule: '5 17 * * *',
        command: 'select subscriptions_internal.add_all_due()',
      },
    ])
  })

  it('can be undone, keeping the expenses', async () => {
    await setToday('2026-01-15')
    await subscribe()
    const undo = script
      .slice(script.indexOf('-- begin;'))
      .replace(/^-- ?/gm, '')
      .replace(/^(begin|commit);$/gm, '')
    await pg.exec(undo)
    const { rows } = await pg.query<Record<string, unknown>>(
      'select * from expenses order by id',
    )
    expect(rows).toHaveLength(2)
    expect(rows[0]).not.toHaveProperty('from_subscription')
  })
})
