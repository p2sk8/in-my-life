import { describe, expect, it } from 'vitest'

import type { Expense } from '../../expenses/types'
import {
  byUse,
  moneyIn,
  movedSince,
  totalMoney,
  parseLimit,
  pocketStatus,
  spentByPocket,
} from '../../expenses/pockets/types'
import type { Pocket } from '../../expenses/pockets/types'

const expense = (values: Partial<Expense>) =>
  ({
    type: 'expense',
    amount: 100,
    date: '2027-01-15',
    pocket_id: 1,
    ...values,
  }) as Expense

const pocket = (id: number, monthly_limit: number | null) =>
  ({ id, monthly_limit }) as Pocket

describe('spentByPocket', () => {
  it('adds only the spending of that month that is in a pocket', () => {
    const spent = spentByPocket(
      [
        expense({ amount: 0.1 }),
        expense({ amount: 0.2, date: '2027-01-31' }),
        expense({ date: '2026-12-31' }),
        expense({ date: '2026-01-15' }),
        expense({ type: 'income' }),
        expense({ pocket_id: null }),
        expense({ pocket_id: undefined }),
        expense({ pocket_id: 2, amount: 50 }),
      ],
      new Date(2027, 0, 1),
    )
    expect([...spent]).toEqual([
      [1, 0.3],
      [2, 50],
    ])
  })
})

describe('pocketStatus', () => {
  it.each([
    [4000, 2580, '฿1,420 left', false],
    [3000, 3000, '฿0 left', false],
    [3000, 3000.5, '฿0.50 over', true],
    [null, 6000, 'No limit', false],
  ])('limit %s, spent %s: %s', (limit, spent, label, isOver) => {
    expect(pocketStatus({ monthly_limit: limit }, spent)).toMatchObject({
      label,
      isOver,
    })
  })
})

it('puts the pocket nearest to its limit first, and no limit last', () => {
  const pockets = [pocket(1, null), pocket(2, 1000), pocket(3, 100)]
  const spent = new Map([
    [1, 9000],
    [2, 500],
    [3, 120],
  ])
  expect(byUse(pockets, spent).map(({ id }) => id)).toEqual([3, 2, 1])
})

it('reads a limit, where empty is none', () => {
  expect(['', '2000', '12.345', '0', '-5', 'x'].map(parseLimit)).toEqual([
    null,
    2000,
    12.35,
    undefined,
    undefined,
    undefined,
  ])
})

describe('moneyIn', () => {
  const at = '2027-01-10T10:00:00+00:00'
  const filled = (balance: number | null) =>
    ({ id: 1, balance, balance_set_at: at }) as Pocket

  it('takes off only what was added to the pocket since', () => {
    const since = '2027-01-10T10:00:01+00:00'
    const expenses = [
      expense({ created_at: since, amount: 0.1 }),
      // By when it was added, whatever its date.
      expense({ created_at: since, amount: 200, date: '2026-12-01' }),
      expense({ created_at: '2027-01-10T09:00:00+00:00' }),
      expense({ created_at: since, pocket_id: 2 }),
      expense({ created_at: since, type: 'income' }),
    ]
    expect(moneyIn(filled(5000), expenses)).toBe(4799.9)
    expect(moneyIn(filled(100), expenses)).toBe(-100.1)
    expect(moneyIn(filled(null), expenses)).toBeNull()
  })
})

it('counts transfers in and out since the money was set', () => {
  const transfer = (
    from_pocket: number | null,
    to_pocket: number | null,
    amount: number,
    created_at = '2027-01-11T00:00:00+00:00',
  ) => ({ id: 0, from_pocket, to_pocket, amount, created_at })
  const transfers = [
    transfer(1, 2, 0.1),
    transfer(1, 2, 0.2),
    transfer(2, 1, 500),
    // The other pocket was deleted.
    transfer(null, 1, 50),
    transfer(1, 2, 999, '2027-01-09T00:00:00+00:00'),
  ]
  const since = '2027-01-10T00:00:00+00:00'
  expect(movedSince(1, since, transfers)).toBe(549.7)
  expect(movedSince(2, since, transfers)).toBe(-499.7)
  expect(movedSince(1, null, transfers)).toBe(0)
  const pocket1 = {
    id: 1,
    balance: 100,
    balance_set_at: since,
    moved: 549.7,
  } as Pocket
  expect(moneyIn(pocket1, [])).toBe(649.7)
})

it('adds up the money of the pockets that have an amount set', () => {
  const pockets = [
    { id: 1, balance: 0.1, balance_set_at: '2027-01-10T00:00:00+00:00' },
    { id: 2, balance: 0.2, balance_set_at: '2027-01-10T00:00:00+00:00' },
    { id: 3, balance: null, balance_set_at: null },
  ] as Pocket[]
  expect(totalMoney(pockets, [])).toEqual({ money: 0.3, unset: 1 })
  expect(totalMoney(pockets.slice(2), [])).toBeNull()
})
