import { Link } from '@tanstack/react-router'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { CARD } from '#/components/shared/card'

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
    <div className={`flex h-full flex-col gap-3 p-4 ${CARD}`}>
      <Link
        to={to}
        className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-base-content/70 hover:text-primary"
      >
        <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
        <span className="min-w-0 truncate">{title}</span>
      </Link>
      <div className="flex-1">{children}</div>
    </div>
  )
}
