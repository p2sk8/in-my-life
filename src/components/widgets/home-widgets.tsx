import { Suspense } from 'react'

import { WIDGETS } from './registry'

/** Every widget for now; choosing among them comes later. */
export function HomeWidgets() {
  return (
    <div className="mb-6 space-y-6">
      {WIDGETS.map(({ id, title, Component }) => (
        <section key={id} aria-labelledby={`widget-${id}`}>
          <h2
            id={`widget-${id}`}
            className="mb-3 px-1 text-xs font-semibold uppercase tracking-wider text-base-content/50"
          >
            {title}
          </h2>
          <Suspense fallback={<div className="skeleton h-48 rounded-2xl" />}>
            <Component />
          </Suspense>
        </section>
      ))}
    </div>
  )
}
