import { Calendar, CalendarDays, ListTodo, Receipt, Zap } from 'lucide-react'
import { lazy } from 'react'
import type { ComponentType } from 'react'
import type { LucideIcon } from 'lucide-react'

import type { WidgetColumns } from './layout'

export interface WidgetProps {
  columns: WidgetColumns
}

export interface WidgetDefinition {
  id: string
  title: string
  /** One line on what it shows, for the Add widget list. */
  description: string
  icon: LucideIcon
  Component: ComponentType<WidgetProps>
}

/**
 * The widgets the home page can show. Add new ones here; `id` is what a
 * user's layout saves. Each draws itself for every size. Lazy, so unused
 * widgets are not downloaded.
 */
export const WIDGETS: WidgetDefinition[] = [
  {
    id: 'quick-expense',
    title: 'Quick add',
    description: 'Add an expense or income in a tap',
    icon: Zap,
    Component: lazy(() =>
      import('./quick-expense-widget').then((m) => ({
        default: m.QuickExpenseWidget,
      })),
    ),
  },
  {
    id: 'todos',
    title: 'Todos',
    description: 'Your open tasks, tick them off as you go',
    icon: ListTodo,
    Component: lazy(() =>
      import('./todos-widget').then((m) => ({ default: m.TodosWidget })),
    ),
  },
  {
    id: 'month-summary',
    title: 'This month',
    description: 'Income, spending and total for the month',
    icon: Receipt,
    Component: lazy(() =>
      import('./month-summary-widget').then((m) => ({
        default: m.MonthSummaryWidget,
      })),
    ),
  },
  {
    id: 'today',
    title: 'Today',
    description: "Today's date, with its events and holidays",
    icon: CalendarDays,
    Component: lazy(() =>
      import('./today-widget').then((m) => ({ default: m.TodayWidget })),
    ),
  },
  {
    id: 'upcoming',
    title: 'Upcoming',
    description: 'Your next calendar events and Thai holidays',
    icon: Calendar,
    Component: lazy(() =>
      import('./upcoming-widget').then((m) => ({ default: m.UpcomingWidget })),
    ),
  },
]

export const WIDGET_TITLES: Record<string, string> = Object.fromEntries(
  WIDGETS.map(({ id, title }) => [id, title]),
)
