// @vitest-environment node
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'

/** Runs the real `sql/pocket*.sql` files in a Postgres inside this process. */
const script = readFileSync('sql/pockets.sql', 'utf8')
const moneyScript = readFileSync('sql/pockets-money.sql', 'utf8')
const transferScript = readFileSync('sql/pocket-transfers.sql', 'utf8')
const ALICE = '00000000-0000-0000-0000-00000000000a'
const BOB = '00000000-0000-0000-0000-00000000000b'
const AGENT = { client_id: 'agent' }

let pg: PGlite

beforeAll(async () => {
  pg = await PGlite.create()
  await pg.exec(readFileSync('sql/test-setup.sql', 'utf8'))
  await pg.exec(`
    insert into auth.users values ('${ALICE}'), ('${BOB}');
    insert into public.expenses (user_id, type, amount, description, category, date)
      values ('${ALICE}', 'expense', 1, 'Old', 'Other', '2020-01-01');
  `)
  await pg.exec(script)
  await pg.exec(`
    insert into pockets (id, user_id, name, monthly_limit)
      overriding system value
      values (1, '${ALICE}', 'Food', 4000), (2, '${BOB}', 'Secret', null);
  `)
  await pg.exec(moneyScript)
  await pg.exec(transferScript)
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

const addPocket = (name: string, limit = 'null', claims = {}) =>
  as(
    ALICE,
    `insert into pockets (name, monthly_limit) values ('${name}', ${limit})`,
    claims,
  )
const putIn = (pocket: number) =>
  as(ALICE, `update expenses set pocket_id = ${pocket}`)

describe('pockets.sql', () => {
  it('keeps old expenses, in no pocket', async () => {
    const { rows } = await pg.query('select pocket_id from expenses')
    expect(rows).toEqual([{ pocket_id: null }])
  })

  it('shows people only their own pockets', async () => {
    const { rows } = await as(ALICE, 'select name from pockets')
    expect(rows).toEqual([{ name: 'Food' }])
    const change = await as(ALICE, `update pockets set name = 'x' where id = 2`)
    expect(change.affectedRows).toBe(0)
  })

  it('refuses a repeated name, a limit of zero and a chosen owner', async () => {
    expect(await refused(() => addPocket(' food '))).toMatch(/duplicate key/)
    expect(await refused(() => addPocket('Trips', '0'))).toMatch(/check/)
    expect(await refused(() => addPocket('  '))).toMatch(/check/)
    expect(
      await refused(() =>
        as(ALICE, `insert into pockets (name, user_id) values ('x', '${BOB}')`),
      ),
    ).toMatch(/permission denied/)
    expect(await refused(() => addPocket('Trips', '2000'))).toBeNull()
  })

  it('does not put an expense in the pocket of someone else', async () => {
    expect(await refused(() => putIn(2))).toMatch(/foreign key/)
    expect(await refused(() => putIn(1))).toBeNull()
  })

  it('keeps the expenses of a deleted pocket', async () => {
    await putIn(1)
    await as(ALICE, 'delete from pockets where id = 1')
    const { rows } = await pg.query('select user_id, pocket_id from expenses')
    expect(rows).toEqual([{ user_id: ALICE, pocket_id: null }])
  })

  it('lets agents read, but not add, change or delete', async () => {
    expect((await as(ALICE, 'select id from pockets', AGENT)).rows).toEqual([
      { id: 1 },
    ])
    expect(await refused(() => addPocket('x', 'null', AGENT))).toMatch(
      /row-level security/,
    )
    for (const statement of [
      `update pockets set name = 'x'`,
      'delete from pockets',
    ]) {
      expect((await as(ALICE, statement, AGENT)).affectedRows).toBe(0)
    }
  })

  it('can be undone as its last lines say', async () => {
    for (const file of [transferScript, moneyScript, script]) {
      const undo = file
        .slice(file.indexOf('-- begin;'))
        .replace(/^-- /gm, '')
        .replace(/^(begin|commit);$/gm, '')
      await pg.exec(undo)
    }
    const { rows } = await pg.query('select * from expenses')
    expect(rows).toHaveLength(1)
    expect(rows[0]).not.toHaveProperty('pocket_id')
  })

  it('notes when the money was saved, also if it is the same', async () => {
    const old = '2020-01-01'
    const read = async () =>
      (
        await pg.query<{ is_new: boolean | null }>(
          `select balance_set_at > '${old}' is_new from pockets where id = 1`,
        )
      ).rows[0].is_new
    expect(await read()).toBeNull()
    await as(ALICE, 'update pockets set balance = 500')
    expect(await read()).toBe(true)

    await pg.exec(`update pockets set balance_set_at = '${old}' where id = 1`)
    await as(ALICE, `update pockets set name = 'Meals'`)
    expect(await read()).toBe(false)
    await as(ALICE, 'update pockets set balance = 500')
    expect(await read()).toBe(true)
    await as(ALICE, 'update pockets set balance = null')
    expect(await read()).toBeNull()
  })

  it('refuses other links, negative money and a chosen time', async () => {
    const set = (change: string) =>
      refused(() => as(ALICE, `update pockets set ${change}`))
    expect(await set(`logo_url = 'javascript:alert(1)'`)).toMatch(/check/)
    expect(await set('balance = -1')).toMatch(/check/)
    expect(await set('balance_set_at = now()')).toMatch(/permission denied/)
    expect(await set(`logo_url = 'https://a.b/c.png', balance = 0`)).toBeNull()
  })

  describe('transfers', () => {
    const transfer = (from: number | null, to: number | null, claims = {}) =>
      as(
        ALICE,
        `insert into pocket_transfers (from_pocket, to_pocket, amount)
          values (${from}, ${to}, 50)`,
        claims,
      )
    beforeEach(() =>
      pg.exec(`insert into pockets (id, user_id, name)
        overriding system value values (3, '${ALICE}', 'Trips')`),
    )

    it('are only between two different pockets of the same person', async () => {
      expect(await refused(() => transfer(1, 3))).toBeNull()
      expect(await refused(() => transfer(1, 2))).toMatch(/foreign key/)
      expect(await refused(() => transfer(2, 1))).toMatch(/foreign key/)
      expect(await refused(() => transfer(1, 1))).toMatch(/check/)
      expect(await refused(() => transfer(1, null))).toMatch(
        /row-level security/,
      )
    })

    it('are seen and deleted only by their owner, never changed', async () => {
      await transfer(1, 3)
      const read = 'select amount from pocket_transfers'
      expect((await as(BOB, read)).rows).toEqual([])
      expect((await as(BOB, 'delete from pocket_transfers')).affectedRows).toBe(
        0,
      )
      expect(
        await refused(() =>
          as(ALICE, 'update pocket_transfers set amount = 1'),
        ),
      ).toMatch(/permission denied/)
      expect(
        (await as(ALICE, 'delete from pocket_transfers')).affectedRows,
      ).toBe(1)
    })

    it('stay for the other pocket when one is deleted', async () => {
      await transfer(1, 3)
      await as(ALICE, 'delete from pockets where id = 1')
      const { rows } = await pg.query(
        'select from_pocket, to_pocket from pocket_transfers',
      )
      expect(rows).toEqual([{ from_pocket: null, to_pocket: 3 }])
    })

    it('can be read by agents, but not added or deleted', async () => {
      expect(await refused(() => transfer(1, 3, AGENT))).toMatch(
        /row-level security/,
      )
      await transfer(1, 3)
      expect(
        (await as(ALICE, 'delete from pocket_transfers', AGENT)).affectedRows,
      ).toBe(0)
      expect(
        (await as(ALICE, 'select id from pocket_transfers', AGENT)).rows,
      ).toHaveLength(1)
    })
  })
})
