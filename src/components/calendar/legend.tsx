import { Info } from 'lucide-react'
import { useState } from 'react'

import { useClickOutside } from '#/hooks/use-click-outside'
import { SCOPE_LABELS } from './holidays'
import type { HolidayScope } from './holidays'
import { SCOPE_STYLES } from './scope-styles'

const SCOPES = Object.keys(SCOPE_STYLES) as HolidayScope[]

/** The color key, in a popover behind an info button. */
export function Legend() {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={(e) => e.key === 'Escape' && setIsOpen(false)}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Color legend"
        className="btn btn-ghost btn-circle size-10 text-base-content/70"
      >
        <Info className="size-4" aria-hidden="true" />
      </button>
      {isOpen && (
        <ul className="absolute right-0 z-10 mt-1 w-60 space-y-2 rounded-xl border border-base-300 bg-base-100 p-3 text-xs shadow-lg">
          {SCOPES.map((scope) => (
            <li key={scope} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`size-4 shrink-0 rounded ${SCOPE_STYLES[scope]}`}
              />
              {SCOPE_LABELS[scope] ?? 'Public holiday'}
            </li>
          ))}
          <li className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex size-4 shrink-0 items-center justify-center"
            >
              <span className="size-1.5 rounded-full bg-base-content/60" />
            </span>
            Your event
          </li>
        </ul>
      )}
    </div>
  )
}
