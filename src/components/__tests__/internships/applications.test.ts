import { describe, expect, it } from 'vitest'

import {
  countActive,
  dueLabel,
  formatDay,
  sentLabel,
  soonLabel,
  visibleApplications,
} from '../../internships/applications'
import type { Application } from '../../internships/types'

const TODAY = '2026-12-26'

const application = (id: number, extra: Partial<Application> = {}) =>
  ({
    id,
    company: `Company ${id}`,
    role: '',
    section: 'self',
    stage: 'applied',
    priority: 0,
    applied_on: null,
    next_step: '',
    due_on: null,
    via: '',
    link: '',
    note: '',
    ...extra,
  }) satisfies Application

describe('dates', () => {
  it('says how close the due date is', () => {
    expect(
      ['2026-12-20', '2026-12-25', TODAY, '2026-12-27', '2026-12-28'].map(
        (date) => dueLabel(date, TODAY),
      ),
    ).toEqual(['6 days late', '1 day late', 'Today', 'Tomorrow', '28 Dec'])
  })

  it('shows the year only when it is another one', () => {
    expect(formatDay('2027-01-04', TODAY)).toBe('4 Jan 2027')
    expect(formatDay('2027-01-04', '2027-01-01')).toBe('4 Jan')
  })

  it('counts the days without news only while waiting', () => {
    const sent = { applied_on: '2026-12-19', via: 'Email' }
    expect(sentLabel(application(1, sent), TODAY)).toBe(
      'Applied 19 Dec, 7 days without news · Via Email',
    )
    expect(sentLabel(application(1, { ...sent, stage: 'test' }), TODAY)).toBe(
      'Applied 19 Dec · Via Email',
    )
    expect(sentLabel(application(1, { applied_on: '2026-12-20' }), TODAY)).toBe(
      'Applied 20 Dec',
    )
    expect(sentLabel(application(1, { applied_on: '2026-12-30' }), TODAY)).toBe(
      '',
    )
  })
})

describe('summary', () => {
  it('leaves out closed ones and counts late ones', () => {
    const all = [
      application(1, { due_on: '2026-12-01' }),
      application(2, { due_on: '2026-12-28' }),
      application(3, { due_on: '2026-12-29' }),
      application(4, { due_on: TODAY, stage: 'closed' }),
    ]
    expect(countActive(all)).toBe(3)
    expect(soonLabel(all, TODAY)).toBe('2 need you by Monday')
    expect(soonLabel(all.slice(0, 1), TODAY)).toBe('1 needs you by Monday')
    expect(soonLabel(all.slice(2), TODAY)).toBe(
      'Nothing due in the next 2 days',
    )
  })
})

describe('visibleApplications', () => {
  const all = [
    application(1, { stage: 'closed', due_on: '2026-12-01' }),
    application(2),
    application(3, { due_on: '2027-01-05', note: 'Hybrid, Silom' }),
    application(4, { due_on: '2026-12-27', stage: 'test' }),
  ]
  const ids = (filter: Partial<Parameters<typeof visibleApplications>[1]>) =>
    visibleApplications(all, {
      stage: null,
      search: '',
      keepId: null,
      ...filter,
    }).map(({ id }) => id)

  it('puts the nearest date first, no date later and closed last', () => {
    expect(ids({})).toEqual([4, 3, 2, 1])
  })

  it('puts more stars first only when the dates are the same', () => {
    const due_on = '2026-12-28'
    const starred = [
      application(1, { due_on }),
      application(2, { due_on, priority: 3 }),
      application(3, { priority: 1 }),
      application(4, { priority: 2 }),
    ]
    const filter = { stage: null, search: '', keepId: null }
    expect(visibleApplications(starred, filter).map(({ id }) => id)).toEqual([
      2, 1, 4, 3,
    ])
  })

  it('filters by stage and text, but keeps the one being edited', () => {
    expect(ids({ stage: 'applied' })).toEqual([3, 2])
    expect(ids({ search: ' silom ' })).toEqual([3])
    expect(ids({ stage: 'test', search: 'silom' })).toEqual([])
    expect(ids({ search: 'silom', keepId: 1 })).toEqual([3, 1])
  })
})
