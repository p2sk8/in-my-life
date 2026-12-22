import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

/** Shown where a list would be. */
export function EmptyState({
  icon: Icon,
  text,
  children,
}: {
  icon: LucideIcon
  text: string
  /** A button that fills the list. */
  children?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
      <span className="flex size-12 items-center justify-center rounded-full tint-primary/10 text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <p className="text-sm text-base-content/70">{text}</p>
      {children}
    </div>
  )
}
