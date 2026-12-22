import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useToday } from '#/hooks/use-today'

describe('useToday', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 31, 23, 58))
  })
  afterEach(() => vi.useRealTimers())

  it('moves on at midnight', () => {
    const { result } = renderHook(() => useToday())
    act(() => vi.advanceTimersByTime(60_000))
    expect(result.current.getDate()).toBe(31)
    act(() => vi.advanceTimersByTime(120_000))
    expect(result.current.getDate()).toBe(1)
    expect(result.current.getFullYear()).toBe(2027)
  })

  it('looks at the date when the app is shown again', () => {
    const { result } = renderHook(() => useToday())
    // Asleep: time passes without the timer running.
    vi.setSystemTime(new Date(2027, 0, 3, 8, 0))
    act(() => document.dispatchEvent(new Event('visibilitychange')))
    expect(result.current.getDate()).toBe(3)
  })
})
