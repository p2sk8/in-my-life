import { WIDGET_TITLES } from './registry'

/** How many of the grid's two columns a widget takes. */
export type WidgetColumns = 1 | 2

export const COLUMN_OPTIONS: WidgetColumns[] = [1, 2]

/** A widget the user shows; the list's order is the grid's order. */
export interface LayoutWidget {
  id: string
  columns: WidgetColumns
}

export interface HomeLayout {
  widgets: LayoutWidget[]
}

/** What a user sees until they change it. */
export const DEFAULT_LAYOUT: HomeLayout = {
  widgets: [
    { id: 'quick-expense', columns: 2 },
    { id: 'todos', columns: 1 },
    { id: 'month-summary', columns: 1 },
    { id: 'upcoming', columns: 2 },
  ],
}

/**
 * Reads what was saved: a list of `{id, columns}`. Older saves (`{id, size}`,
 * rows of `{id, span}`, or `{id, wide}`) are converted. Unknown and repeated
 * widgets are dropped.
 */
export function cleanLayout(saved: unknown): HomeLayout {
  const items: unknown[] = Array.isArray(saved)
    ? (saved as unknown[]).flat()
    : []
  const seen = new Set<string>()
  return {
    widgets: items.flatMap((item) => {
      const { id, columns, size, span, wide } = (item ?? {}) as {
        id?: unknown
        columns?: unknown
        size?: unknown
        span?: unknown
        wide?: unknown
      }
      if (typeof id !== 'string' || !(id in WIDGET_TITLES) || seen.has(id))
        return []
      seen.add(id)
      const isWide =
        columns === 2 ||
        size === 'medium' ||
        size === 'large' ||
        wide === true ||
        (typeof span === 'number' && span >= 9)
      return [{ id, columns: isWide ? (2 as const) : (1 as const) }]
    }),
  }
}

export const shownIds = (layout: HomeLayout) => layout.widgets.map((w) => w.id)

/** Puts the widget in the place of another, the rest shifting along. */
export function moveWidget(
  layout: HomeLayout,
  id: string,
  overId: string,
): HomeLayout {
  const from = layout.widgets.findIndex((w) => w.id === id)
  const to = layout.widgets.findIndex((w) => w.id === overId)
  if (from < 0 || to < 0 || from === to) return layout
  const widgets = [...layout.widgets]
  const [moved] = widgets.splice(from, 1)
  widgets.splice(to, 0, moved)
  return { widgets }
}

export function setColumns(
  layout: HomeLayout,
  id: string,
  columns: WidgetColumns,
): HomeLayout {
  return {
    widgets: layout.widgets.map((w) => (w.id === id ? { ...w, columns } : w)),
  }
}

export function hideWidget(layout: HomeLayout, id: string): HomeLayout {
  return { widgets: layout.widgets.filter((w) => w.id !== id) }
}

/** Adds a widget at the end. */
export function showWidget(
  layout: HomeLayout,
  id: string,
  columns: WidgetColumns,
): HomeLayout {
  if (shownIds(layout).includes(id)) return layout
  return { widgets: [...layout.widgets, { id, columns }] }
}
