import { lazy } from 'react'

/**
 * The widgets the home page can show. Add new ones here; `id` is what a
 * user's choice would be saved as. Lazy, so unused widgets are not downloaded.
 */
export const WIDGETS = [
  {
    id: 'quick-expense',
    title: 'Quick add',
    Component: lazy(() =>
      import('./quick-expense-widget').then((m) => ({
        default: m.QuickExpenseWidget,
      })),
    ),
  },
]
