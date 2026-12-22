import { Link } from '@tanstack/react-router'
import { Check, ChevronDown, House } from 'lucide-react'
import { useRef, useState } from 'react'

import { APPS } from './app-colors/apps'
import { cardStyle } from './app-colors/palette'
import { useAppNames } from './app-names/app-names-provider'
import { useAppColors } from '#/hooks/use-app-colors'
import { useClickOutside } from '#/hooks/use-click-outside'
import { useCurrentApp } from '#/hooks/use-current-app'

const ITEM =
  'flex min-h-11 items-center gap-3 rounded-xl px-2 py-1.5 text-sm hover:bg-base-200'
const TILE = 'flex size-8 shrink-0 items-center justify-center rounded-lg'

/** The name of the current app; opens a menu of all of them. */
export function AppSwitcher() {
  const { names } = useAppNames()
  const app = useCurrentApp()
  const colors = useAppColors()
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)
  const rootRef = useClickOutside<HTMLDivElement>(close, isOpen)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const style = app && cardStyle(colors, app.id)
  const Icon = app?.icon

  return (
    <div
      ref={rootRef}
      className="relative min-w-0"
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !isOpen) return
        close()
        buttonRef.current?.focus()
      }}
      onBlur={(e) => {
        // Tabbing past the last app closes the menu.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
          close()
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-label={`${app ? names[app.id] : names.brand}, switch app`}
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-ghost h-10 max-w-full min-w-0 flex-nowrap gap-2 rounded-xl px-1.5 text-base font-semibold md:text-lg"
      >
        {Icon && style && (
          <span
            className={`${TILE} navy-panel ${style.iconBg} ${style.text}`}
            style={style.style}
          >
            <Icon className="size-4.5" aria-hidden="true" />
          </span>
        )}
        <span className="truncate">{app ? names[app.id] : names.brand}</span>
        <ChevronDown
          className={`size-4 shrink-0 text-base-content/60 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {isOpen && (
        <nav
          aria-label="Apps"
          className="absolute left-0 z-20 mt-2 w-64 rounded-2xl border border-base-300 bg-base-100 p-1.5 shadow-lg"
        >
          <Link
            to="/"
            onClick={close}
            aria-current={app ? undefined : 'page'}
            className={ITEM}
          >
            <span className={`${TILE} tint-primary/10 text-primary`}>
              <House className="size-4.5" aria-hidden="true" />
            </span>
            <span className="flex-1">Home</span>
            {!app && <Check className="size-4" aria-hidden="true" />}
          </Link>
          {APPS.map(({ id, to, icon: AppIcon }) => {
            const item = cardStyle(colors, id)
            const isCurrent = id === app?.id
            return (
              <Link
                key={id}
                to={to}
                onClick={close}
                aria-current={isCurrent ? 'page' : undefined}
                className={`${ITEM} ${isCurrent ? 'font-semibold' : ''}`}
              >
                <span
                  className={`${TILE} navy-panel ${item.iconBg} ${item.text}`}
                  style={item.style}
                >
                  <AppIcon className="size-4.5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 truncate">{names[id]}</span>
                {isCurrent && <Check className="size-4" aria-hidden="true" />}
              </Link>
            )
          })}
        </nav>
      )}
    </div>
  )
}
