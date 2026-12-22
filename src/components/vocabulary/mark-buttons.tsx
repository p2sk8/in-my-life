import { Check, Clock, GraduationCap } from 'lucide-react'
import { useEffect, useState } from 'react'

import type { WordStatus } from './types'

const BUTTONS = [
  {
    status: 'known',
    label: 'Known',
    icon: Check,
    active: 'tint-success/15 tint-border-success/40 text-base-content',
    iconActive: 'text-success',
  },
  {
    status: 'learning',
    label: 'Learn',
    icon: GraduationCap,
    active: 'tint-primary/15 tint-border-primary/40 text-base-content',
    iconActive: 'text-primary',
  },
  {
    status: 'later',
    label: 'Later',
    icon: Clock,
    active: 'tint-info/15 tint-border-info/40 text-base-content',
    iconActive: 'text-info',
  },
] as const

/** How long the second tap is waited for. */
const CONFIRM_MS = 3000

interface MarkButtonsProps {
  word: string
  status: WordStatus
  /** Tapping the active one passes `unmarked`. */
  onMark: (status: WordStatus) => void
  disabled?: boolean
  /** Full width, for the word's own page. */
  wide?: boolean
}

/** A marked word changes only on a second tap, so a slip does not move it. */
export function MarkButtons({
  word,
  status,
  onMark,
  disabled = false,
  wide = false,
}: MarkButtonsProps) {
  const [armed, setArmed] = useState<WordStatus | null>(null)

  useEffect(() => {
    if (!armed) return
    const timer = setTimeout(() => setArmed(null), CONFIRM_MS)
    return () => clearTimeout(timer)
  }, [armed])

  function press(value: WordStatus) {
    if (status !== 'unmarked' && armed !== value) {
      setArmed(value)
      return
    }
    setArmed(null)
    onMark(status === value ? 'unmarked' : value)
  }

  // In a row there is room for it only where it matters: on words to learn.
  const buttons =
    wide || status === 'learning' || status === 'later'
      ? BUTTONS
      : BUTTONS.filter((button) => button.status !== 'later')

  return (
    <div
      role="group"
      aria-label={`Mark ${word}`}
      className={wide ? 'grid grid-cols-3 gap-2' : 'flex shrink-0 gap-1'}
    >
      {buttons.map(
        ({ status: value, label, icon: Icon, active, iconActive }) => {
          const isActive = status === value
          const isArmed = armed === value
          return (
            <button
              key={value}
              type="button"
              aria-pressed={isActive}
              disabled={disabled}
              onClick={() => press(value)}
              className={`flex cursor-pointer touch-manipulation items-center justify-center rounded-xl border font-medium transition-all duration-200 active:scale-95 disabled:cursor-default disabled:opacity-50 ${
                wide
                  ? 'h-11 gap-2 text-sm'
                  : 'h-12 w-11 flex-col gap-0.5 text-xs'
              } ${
                isArmed
                  ? 'tint-warning/20 tint-border-warning/60 text-base-content'
                  : isActive
                    ? active
                    : 'border-base-300 bg-base-100 text-base-content/70 hover:bg-base-200'
              }`}
            >
              {isArmed ? (
                <span className="leading-tight">
                  <span className="sr-only">{label}: </span>
                  Tap again
                </span>
              ) : (
                <>
                  <Icon
                    className={`size-4 ${isActive ? iconActive : ''}`}
                    aria-hidden="true"
                  />
                  {label}
                </>
              )}
            </button>
          )
        },
      )}
    </div>
  )
}
