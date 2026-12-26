// @vitest-environment node
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'

/** Runs the real `sql/internships*.sql` files in a Postgres inside this process. */
const script = readFileSync('sql/internships.sql', 'utf8')
const priorityScript = readFileSync('sql/internships-priority.sql', 'utf8')
const ALICE = '00000000-0000-0000-0000-00000000000a'
const BOB = '00000000-0000-0000-0000-00000000000b'

let pg: PGlite

beforeAll(async () => {
  pg = await PGlite.create()
  await pg.exec(readFileSync('sql/test-setup.sql', 'utf8'))
  await pg.exec(`insert into auth.users values ('${ALICE}'), ('${BOB}')`)
  await pg.exec(script)
  await pg.exec(
    `insert into internship_applications (user_id, company)
      values ('${ALICE}', 'Before the stars')`,
  )
  await pg.exec(priorityScript)
  const { rows } = await pg.query(
    'delete from internship_applications returning priority',
  )
  expect(rows).toEqual([{ priority: 0 }])
}, 60_000)

beforeEach(() => pg.exec('begin'))
afterEach(() => pg.exec('rollback'))

/** One statement as a signed-in user, through row security. */
async function as(user: string, statement: string, claims = {}) {
  await pg.query(
    `select set_config('request.jwt.claims', $1, true),
      set_config('role', 'authenticated', true)`,
    [JSON.stringify({ sub: user, ...claims })],
  )
  const result = await pg.query<Record<string, unknown>>(statement)
  await pg.exec('reset role')
  return result
}

/** Why a statement was refused, without ending the test's transaction. */
async function refused(run: () => Promise<unknown>) {
  await pg.exec('savepoint attempt')
  const message = await run().then(
    () => null,
    (error: Error) => error.message,
  )
  await pg.exec('rollback to attempt; reset role')
  return message
}

const add = (columns: string, values: string, claims = {}) =>
  as(
    ALICE,
    `insert into internship_applications (${columns}) values (${values})`,
    claims,
  )

describe('Internship applications in the database', () => {
  it('fills in what was left out', async () => {
    await add('company', `'Bank'`)
    const { rows } = await as(ALICE, 'select * from internship_applications')
    expect(rows).toMatchObject([
      {
        user_id: ALICE,
        company: 'Bank',
        section: 'self',
        stage: 'save',
        applied_on: null,
        link: '',
      },
    ])
  })

  it('refuses values that make no sense', async () => {
    for (const [columns, values] of [
      ['company', `' '`],
      ['company, stage', `'Bank', 'hired'`],
      ['company, section', `'Bank', 'other'`],
      ['company, priority', `'Bank', 4`],
      ['company, priority', `'Bank', -1`],
      ['company, link', `'Bank', 'javascript:alert(1)'`],
    ]) {
      expect(await refused(() => add(columns, values))).toMatch(
        /check constraint/,
      )
    }
  })

  it('lets its user set the stars', async () => {
    await add('company, priority', `'Bank', 1`)
    const { rows } = await as(
      ALICE,
      'update internship_applications set priority = 3 returning priority',
    )
    expect(rows).toEqual([{ priority: 3 }])
  })

  it('keeps users apart', async () => {
    await add('company', `'Bank'`)
    const table = 'internship_applications'
    expect((await as(BOB, `select * from ${table}`)).rows).toEqual([])
    const changed = await as(BOB, `update ${table} set company = 'X'`)
    const removed = await as(BOB, `delete from ${table}`)
    expect([changed.affectedRows, removed.affectedRows]).toEqual([0, 0])
    expect(
      await refused(() => as(ALICE, `update ${table} set user_id = '${BOB}'`)),
    ).toMatch(/permission denied/)
  })

  it('lets its user delete, but not an agent', async () => {
    await add('company', `'Bank'`)
    const remove = 'delete from internship_applications'
    const agent = await as(ALICE, remove, { client_id: 'agent' })
    expect(agent.affectedRows).toBe(0)
    expect((await as(ALICE, remove)).affectedRows).toBe(1)
  })

  it('can be undone', async () => {
    const undo = script
      .slice(script.indexOf('-- begin;'))
      .replace(/^-- ?/gm, '')
      .replace(/^(begin|commit);$/gm, '')
    await pg.exec(undo)
    const { rows } = await pg.query(
      `select to_regclass('public.internship_applications') as found`,
    )
    expect(rows).toEqual([{ found: null }])
  })
})
