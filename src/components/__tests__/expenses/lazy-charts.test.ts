import { expect, it } from 'vitest'

const sources = import.meta.glob<string>(
  ['/src/**/*.{ts,tsx}', '!/src/**/__tests__/**', '!/src/**/*.test.*'],
  { query: '?raw', import: 'default', eager: true },
)

const importers = (pattern: RegExp) =>
  Object.keys(sources)
    .filter((path) => pattern.test(sources[path]))
    .map((path) => path.split('/').pop())
    .sort()

// A direct import makes every tap on the tracker wait for the chart library.
it('keeps the chart library out of the pages', () => {
  expect(importers(/from 'recharts'/)).toEqual([
    'donut-chart.tsx',
    'expenses-chart.tsx',
  ])
  expect(importers(/from '[^']*\/(donut-chart|expenses-chart)'/)).toEqual([])
})
