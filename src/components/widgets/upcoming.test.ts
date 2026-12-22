import { describe, it, expect } from 'vitest'

import type { CalendarEvent } from '#/components/calendar/events'
import { getToday, getUpcoming, itemPaint } from './upcoming'

const event = (title: string, date: string, extra = {}): CalendarEvent => ({
  id: 1,
  user_id: 'u',
  title,
  date,
  end_date: null,
  start_time: null,
  end_time: null,
  color: 'primary',
  note: '',
  repeats_yearly: false,
  tag_ids: [],
  created_at: '',
  ...extra,
})

describe('getUpcoming', () => {
  it('lists events and holidays from today, in date order', () => {
    const items = getUpcoming(
      [event('Dentist', '2026-12-28'), event('Past', '2026-12-01')],
      new Date(2026, 11, 21),
    )
    expect(items.map((i) => i.title)).toContain('Dentist')
    expect(items.map((i) => i.title)).not.toContain('Past')
    expect(items.map((i) => i.date)).toEqual(
      [...items.map((i) => i.date)].sort(),
    )
    expect(items.every((i) => i.date >= '2026-12-21')).toBe(true)
  })

  it('keeps an event that began earlier and has not ended', () => {
    const items = getUpcoming(
      [event('Trip', '2026-12-18', { end_date: '2026-12-24' })],
      new Date(2026, 11, 21),
    )
    expect(items[0]).toMatchObject({ title: 'Trip', date: '2026-12-21' })
  })

  it('lists a run across two months once, and respects the limit', () => {
    const items = getUpcoming(
      [event('Holiday trip', '2026-12-29', { end_date: '2027-01-03' })],
      new Date(2026, 11, 21),
      3,
    )
    expect(items.filter((i) => i.title === 'Holiday trip')).toHaveLength(1)
    expect(items.length).toBeLessThanOrEqual(3)
  })
})

describe('getToday', () => {
  it('lists a holiday, then events that cover today by start time', () => {
    const items = getToday(
      [
        event('Late', '2026-12-31', { start_time: '18:00:00' }),
        event('Early', '2026-12-31', { start_time: '08:30:00' }),
        event('Trip', '2026-12-29', { end_date: '2027-01-02' }),
        event('Other day', '2026-12-30'),
      ],
      new Date(2026, 11, 31),
    )
    expect(items.map((i) => i.title)).toEqual([
      expect.any(String),
      'Trip',
      'Early',
      'Late',
    ])
    expect(items[0].kind).toBe('holiday')
    expect(items.find((i) => i.title === 'Early')?.time).toBe('08:30')
  })

  it('is empty on a plain day', () => {
    expect(getToday([], new Date(2026, 11, 22))).toEqual([])
  })
})

describe('itemPaint', () => {
  it('uses the color of the event, or of the holiday scope', () => {
    const [custom, holiday] = getUpcoming(
      [event('Trip', '2026-12-28', { color: '#ff8800' })],
      new Date(2026, 11, 21),
    )
    expect(itemPaint(custom.color, 'solid').style).toEqual({
      backgroundColor: '#ff8800',
    })
    expect(holiday.kind).toBe('holiday')
    expect(itemPaint(holiday.color, 'soft').className).toBe('tint-holiday/20')
  })
})
