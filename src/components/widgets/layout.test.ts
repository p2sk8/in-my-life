import { describe, it, expect } from 'vitest'

import {
  DEFAULT_LAYOUT,
  cleanLayout,
  hideWidget,
  moveWidget,
  setColumns,
  showWidget,
} from './layout'
import type { HomeLayout } from './layout'

const ids = (layout: HomeLayout) => layout.widgets.map((w) => w.id)

const base: HomeLayout = {
  widgets: [
    { id: 'todos', columns: 1 },
    { id: 'upcoming', columns: 2 },
    { id: 'quick-expense', columns: 1 },
  ],
}

describe('cleanLayout', () => {
  it('keeps order and columns, drops unknown and repeated widgets', () => {
    const layout = cleanLayout([
      { id: 'upcoming', columns: 2 },
      { id: 'nope', columns: 1 },
      { id: 'upcoming', columns: 1 },
      { id: 'todos', columns: 7 },
    ])
    expect(layout.widgets).toEqual([
      { id: 'upcoming', columns: 2 },
      { id: 'todos', columns: 1 },
    ])
  })

  it('converts the older size, row and flat layouts', () => {
    expect(
      cleanLayout([
        { id: 'todos', size: 'large' },
        { id: 'upcoming', size: 'small' },
      ]).widgets,
    ).toEqual([
      { id: 'todos', columns: 2 },
      { id: 'upcoming', columns: 1 },
    ])
    expect(
      cleanLayout([[{ id: 'todos', span: 12 }], [{ id: 'upcoming', span: 6 }]])
        .widgets,
    ).toEqual([
      { id: 'todos', columns: 2 },
      { id: 'upcoming', columns: 1 },
    ])
    expect(cleanLayout([{ id: 'todos', wide: true }]).widgets).toEqual([
      { id: 'todos', columns: 2 },
    ])
  })

  it('treats nothing usable as an empty layout', () => {
    expect(cleanLayout(null).widgets).toEqual([])
    expect(DEFAULT_LAYOUT.widgets).toHaveLength(4)
  })
})

describe('changing the layout', () => {
  it('moves a widget into another one’s place', () => {
    expect(ids(moveWidget(base, 'todos', 'quick-expense'))).toEqual([
      'upcoming',
      'quick-expense',
      'todos',
    ])
    expect(ids(moveWidget(base, 'quick-expense', 'todos'))).toEqual([
      'quick-expense',
      'todos',
      'upcoming',
    ])
    expect(moveWidget(base, 'todos', 'todos')).toBe(base)
  })

  it('sets one widget’s columns', () => {
    const next = setColumns(base, 'todos', 2)
    expect(next.widgets[0]).toEqual({ id: 'todos', columns: 2 })
    expect(next.widgets[1]).toEqual(base.widgets[1])
  })

  it('hides a widget, and shows it again at the end, once', () => {
    const hidden = hideWidget(base, 'upcoming')
    expect(ids(hidden)).toEqual(['todos', 'quick-expense'])
    const shown = showWidget(hidden, 'upcoming', 1)
    expect(shown.widgets.at(-1)).toEqual({ id: 'upcoming', columns: 1 })
    expect(showWidget(shown, 'upcoming', 2)).toBe(shown)
  })
})
