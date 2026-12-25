import { describe, expect, it } from 'vitest'

import {
  countPastPayments,
  describeSchedule,
  isValidDate,
  payDayChoices,
  paymentOnOrAfter,
} from '../../expenses/subscriptions/schedule'
import type { Schedule } from '../../expenses/subscriptions/schedule'
import { monthlyTotal } from '../../expenses/subscriptions/types'
import type { Subscription } from '../../expenses/subscriptions/types'

const schedule = (
  first_date: string,
  values: Partial<Schedule> = {},
): Schedule => ({
  frequency: 'monthly',
  first_date,
  pay_day: Number(first_date.slice(8)),
  end_date: null,
  ...values,
})

describe('paymentOnOrAfter', () => {
  it.each([
    ['2026-01-31', '2026-02-01', '2026-02-28'],
    ['2026-01-31', '2026-03-01', '2026-03-31'],
    ['2026-01-30', '2028-02-01', '2028-02-29'],
    ['2026-01-15', '2026-12-16', '2027-01-15'],
    ['2026-01-15', '2026-03-15', '2026-03-15'],
    ['2026-05-15', '2026-01-01', '2026-05-15'],
  ])('monthly from %s, on or after %s, is %s', (first, from, expected) => {
    expect(paymentOnOrAfter(schedule(first), from)).toBe(expected)
  })

  it.each([
    ['2025-01-01', '2025-02-28'],
    ['2025-03-01', '2026-02-28'],
    ['2027-03-01', '2028-02-29'],
  ])('yearly on 29 February, on or after %s, is %s', (from, expected) => {
    expect(
      paymentOnOrAfter(schedule('2024-02-29', { frequency: 'yearly' }), from),
    ).toBe(expected)
  })
})

describe('countPastPayments', () => {
  it('leaves out today and what is after the end', () => {
    const today = '2026-04-15'
    expect(countPastPayments(schedule('2026-01-15'), today)).toBe(3)
    expect(countPastPayments(schedule('2026-04-15'), today)).toBe(0)
    expect(countPastPayments(schedule('2026-05-01'), today)).toBe(0)
    expect(
      countPastPayments(
        schedule('2026-01-15', { end_date: '2026-02-20' }),
        today,
      ),
    ).toBe(2)
  })
})

describe('payDayChoices', () => {
  it('asks only on the last day of a shorter month', () => {
    expect(payDayChoices('2026-02-15', 'monthly')).toEqual([15])
    expect(payDayChoices('2026-02-28', 'monthly')).toEqual([28, 29, 30, 31])
    expect(payDayChoices('2026-04-30', 'monthly')).toEqual([30, 31])
    expect(payDayChoices('2026-01-31', 'monthly')).toEqual([31])
    expect(payDayChoices('2026-02-28', 'yearly')).toEqual([28, 29])
    expect(payDayChoices('2026-04-30', 'yearly')).toEqual([30])
    expect(payDayChoices('2024-02-28', 'monthly')).toEqual([28])
  })
})

it('describes a schedule', () => {
  expect(describeSchedule(schedule('2026-02-28', { pay_day: 31 }))).toBe(
    'Monthly on day 31',
  )
  expect(
    describeSchedule(schedule('2024-02-29', { frequency: 'yearly' })),
  ).toBe('Yearly on Feb 29')
})

it('refuses half-typed dates', () => {
  expect(isValidDate('')).toBe(false)
  expect(isValidDate('0202-01-01')).toBe(false)
  expect(isValidDate('2026-01-01')).toBe(true)
})

it('totals a month without paused and ended ones', () => {
  const one = (values: Partial<Subscription>): Subscription => ({
    ...schedule('2026-01-15'),
    id: 1,
    user_id: '1',
    name: 'A',
    amount: 100,
    category: 'Other',
    tag_ids: [],
    paused: false,
    next_date: '2026-05-15',
    created_at: '',
    ...values,
  })
  expect(
    monthlyTotal([
      one({}),
      one({ amount: 1200, frequency: 'yearly' }),
      one({ paused: true }),
      one({ end_date: '2026-05-01' }),
    ]),
  ).toBe(200)
})
