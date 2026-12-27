// @vitest-environment node
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'

/** Runs the real `sql/leaderboard.sql` in a Postgres inside this process. */
const script = readFileSync('sql/leaderboard.sql', 'utf8')
const id = (letter: string) => `00000000-0000-0000-0000-00000000000${letter}`
const ALICE = id('a')
const BOB = id('b')
const CAROL = id('c')
const BOARD = 'select * from vocabulary_leaderboard()'

let pg: PGlite

beforeAll(async () => {
  pg = await PGlite.create()
  await pg.exec(readFileSync('sql/test-setup.sql', 'utf8'))
  await pg.exec(
    `insert into auth.users values ('${ALICE}'), ('${BOB}'), ('${CAROL}')`,
  )
  await pg.exec(`insert into vocabulary_words (user_id, word, status, thai, note)
    values ('${ALICE}', 'be', 'known', null, null),
      ('${ALICE}', 'spite', 'learning', null, null),
      ('${BOB}', 'be', 'known', 'secret thai', 'secret note'),
      ('${BOB}', 'and', 'known', null, null),
      ('${BOB}', 'wary', 'later', null, null),
      ('${BOB}', 'odd', 'unmarked', null, 'secret note')`)
  await pg.exec(script)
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

/** As the app does, for a new nickname and a changed one. */
const join = (user: string, nickname: string, claims = {}) =>
  as(
    user,
    `insert into leaderboard_profiles (nickname) values ('${nickname}')
      on conflict (user_id) do update set nickname = excluded.nickname`,
    claims,
  )
const publicId = async (user: string) => {
  const { rows } = await pg.query<{ id: string }>(
    `select id from leaderboard_profiles where user_id = '${user}'`,
  )
  return rows[0].id
}
const wordsOf = async (user: string, learner: string, claims = {}) => {
  const { rows } = await as(
    user,
    `select learner_words('${learner}') as words`,
    claims,
  )
  return rows[0].words
}

describe('The leaderboard in the database', () => {
  it('ranks those who chose a nickname by Known words', async () => {
    await join(ALICE, 'Mango')
    await join(BOB, 'Tofu')
    const { rows } = await as(ALICE, BOARD)
    expect(rows).toEqual([
      {
        id: await publicId(BOB),
        nickname: 'Tofu',
        rank: 1,
        known: 2,
        learning: 0,
        later: 1,
        is_me: false,
        learners: 2,
      },
      expect.objectContaining({ nickname: 'Mango', rank: 2, is_me: true }),
    ])
    expect(JSON.stringify(rows)).not.toContain(BOB)
  })

  it('gives people with as many words the same place', async () => {
    await pg.exec(
      `insert into vocabulary_words (user_id, word, status)
        values ('${ALICE}', 'of', 'known'), ('${CAROL}', 'of', 'known')`,
    )
    await join(ALICE, 'Mango')
    await join(BOB, 'Tofu')
    await join(CAROL, 'Pixel')
    const { rows } = await as(CAROL, BOARD)
    expect(rows.map((row) => [row.nickname, row.rank])).toEqual([
      ['Mango', 1],
      ['Tofu', 1],
      ['Pixel', 3],
    ])
  })

  it('shows someone without words only to themself', async () => {
    await join(ALICE, 'Mango')
    await join(CAROL, 'Pixel')
    expect((await as(ALICE, BOARD)).rows).toHaveLength(1)
    expect((await as(CAROL, BOARD)).rows).toHaveLength(2)
  })

  it('gives the words of others, and nothing private', async () => {
    await join(ALICE, 'Mango')
    await join(BOB, 'Tofu')
    expect(await wordsOf(ALICE, await publicId(BOB))).toEqual({
      known: ['and', 'be'],
      learning: [],
      later: ['wary'],
    })
    // The table itself stays closed.
    const { rows } = await as(
      ALICE,
      `select * from vocabulary_words where user_id = '${BOB}'`,
    )
    expect(rows).toEqual([])
    const profiles = await as(
      ALICE,
      'select nickname from leaderboard_profiles',
    )
    expect(profiles.rows).toEqual([{ nickname: 'Mango' }])
  })

  it('gives nothing to those who are not on it, nor about them', async () => {
    await join(BOB, 'Tofu')
    const bob = await publicId(BOB)
    expect((await as(ALICE, BOARD)).rows).toEqual([])
    expect(await wordsOf(ALICE, bob)).toBeNull()
    // Nor by the user id of someone who never joined.
    expect(await wordsOf(BOB, ALICE)).toBeNull()

    await join(ALICE, 'Mango')
    await as(BOB, `delete from leaderboard_profiles where id = '${bob}'`)
    expect((await as(ALICE, BOARD)).rows).toHaveLength(1)
    expect(await wordsOf(ALICE, bob)).toBeNull()
  })

  it('is closed to agents and to those signed out', async () => {
    const agent = { client_id: 'agent' }
    expect(await refused(() => join(ALICE, 'Mango', agent))).toMatch(
      /row-level security/,
    )
    await join(ALICE, 'Mango')
    const alice = await publicId(ALICE)
    expect((await as(ALICE, BOARD, agent)).rows).toEqual([])
    expect(await wordsOf(ALICE, alice, agent)).toBeNull()
    for (const statement of [BOARD, `select learner_words('${alice}')`]) {
      expect(
        await refused(() => pg.exec(`set local role anon; ${statement}`)),
      ).toMatch(/permission denied/)
    }
  })

  it('refuses nicknames that are taken or make no sense', async () => {
    await join(ALICE, 'Mango')
    expect(await refused(() => join(BOB, 'mango'))).toMatch(/duplicate key/)
    for (const nickname of [
      'M',
      ' Tofu',
      'x'.repeat(21),
      'Man\ngo',
      'Man\u200bgo',
    ]) {
      expect(await refused(() => join(BOB, nickname))).toMatch(
        /check constraint/,
      )
    }
    await join(BOB, 'มะม่วง')
    await join(ALICE, 'Papaya')
    expect((await as(BOB, BOARD)).rows.map((row) => row.nickname)).toEqual([
      'มะม่วง',
      'Papaya',
    ])
  })

  it('lets nobody change the profile of another, or an id', async () => {
    await join(ALICE, 'Mango')
    const change = await as(
      BOB,
      `update leaderboard_profiles set nickname = 'X1'`,
    )
    const remove = await as(BOB, 'delete from leaderboard_profiles')
    expect([change.affectedRows, remove.affectedRows]).toEqual([0, 0])
    for (const column of ['id', 'user_id']) {
      expect(
        await refused(() =>
          as(ALICE, `update leaderboard_profiles set ${column} = '${BOB}'`),
        ),
      ).toMatch(/permission denied/)
    }
  })

  it('can be undone', async () => {
    const undo = script
      .slice(script.indexOf('-- begin;'))
      .replace(/^-- ?/gm, '')
      .replace(/^(begin|commit);$/gm, '')
    await pg.exec(undo)
    const { rows } = await pg.query(
      `select to_regclass('public.leaderboard_profiles') as found,
        (select count(*)::int from vocabulary_words) as words`,
    )
    expect(rows).toEqual([{ found: null, words: 6 }])
  })
})
