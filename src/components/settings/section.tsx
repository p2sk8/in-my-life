import type { ReactNode } from 'react'

import { Card } from '#/components/shared/card'
import { SectionTitle } from '#/components/shared/section-title'

/** A group of settings, one row each. */
export function Section({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <Card as="section">
      <SectionTitle>{title}</SectionTitle>
      <div className="mt-1 divide-y divide-base-300">{children}</div>
    </Card>
  )
}

/** What a setting is, with its control beside it, or below on a phone. */
export function SettingRow({
  label,
  hint,
  stacked = true,
  children,
}: {
  label: string
  hint?: string
  /** Turn off for a control small enough to stay beside the label. */
  stacked?: boolean
  children: ReactNode
}) {
  return (
    <div
      className={`flex justify-between gap-x-6 gap-y-2 py-3 last:pb-0 ${stacked ? 'flex-col md:flex-row md:items-center' : 'items-center'}`}
    >
      <div className="min-w-0">
        <p className="text-sm font-medium">{label}</p>
        {hint && <p className="text-xs text-base-content/70">{hint}</p>}
      </div>
      <div className={stacked ? 'w-full md:w-80 md:shrink-0' : 'shrink-0'}>
        {children}
      </div>
    </div>
  )
}
