import { Link } from '@tanstack/react-router'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

/** The frame every widget draws in: a title that opens the app, and content. */
export function WidgetCard({
  title,
  icon: Icon,
  to,
  children,
}: {
  title: string
  icon: LucideIcon
  to: '/todos' | '/calendar' | '/expenses-tracker'
  children: ReactNode
}) {
  return (
    <div className="flex h-full flex-col gap-2 rounded-3xl border border-base-200 bg-base-100 p-4 shadow-xs">
      <Link
        to={to}
        className="flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-base-content/50 hover:text-primary"
      >
        <Icon className="size-3.5" aria-hidden="true" />
        {title}
      </Link>
      <div className="flex-1">{children}</div>
    </div>
  )
}
