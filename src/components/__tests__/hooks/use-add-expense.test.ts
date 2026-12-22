import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useAddExpense } from '#/hooks/use-add-expense'

const create = vi.hoisted(() => ({ error: null as Error | null }))
vi.mock('#/queries/expenses', () => ({
  useCreateExpense: () => ({ ...create, mutate: () => {} }),
}))

describe('useAddExpense', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    create.error = new Error('offline')
  })
  afterEach(() => vi.useRealTimers())

  it('clears the error when trying again, not only after a while', () => {
    const { result, rerender } = renderHook(() => useAddExpense())
    expect(result.current.errorMessage).toBe('offline')
    create.error = null
    rerender()
    expect(result.current.errorMessage).toBeNull()
  })

  it('clears the error by itself', () => {
    const { result } = renderHook(() => useAddExpense())
    act(() => vi.advanceTimersByTime(5000))
    expect(result.current.errorMessage).toBeNull()
  })
})
