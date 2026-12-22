import { describe, expect, it } from 'vitest'

import { appOfPath } from '../app-colors/apps'

describe('appOfPath', () => {
  it('finds the app of its pages and subpages', () => {
    expect(appOfPath('/todos')?.id).toBe('todos')
    expect(appOfPath('/vocabulary-builder/review')?.id).toBe(
      'vocabulary-builder',
    )
  })

  it('finds none elsewhere', () => {
    for (const path of ['/', '/settings', '/auth/login', '/todos-old']) {
      expect(appOfPath(path)).toBeUndefined()
    }
  })
})
