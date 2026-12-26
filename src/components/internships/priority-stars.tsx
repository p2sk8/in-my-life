import { Star } from 'lucide-react'

import { MAX_PRIORITY } from './types'

/** One to three stars; tapping the last one that is on takes them all off. */
export function PriorityStars({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (priority: number) => void
}) {
  return (
    <div role="group" aria-label={label} className="flex shrink-0">
      {Array.from({ length: MAX_PRIORITY }, (_, index) => index + 1).map(
        (stars) => (
          <button
            key={stars}
            type="button"
            aria-label={stars === 1 ? '1 star' : `${stars} stars`}
            aria-pressed={stars === value}
            onClick={() => onChange(stars === value ? 0 : stars)}
            className="flex h-10 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors duration-200 hover:bg-base-200"
          >
            <Star
              aria-hidden="true"
              className={`size-5 ${stars <= value ? 'fill-current text-primary' : 'text-base-content/50'}`}
            />
          </button>
        ),
      )}
    </div>
  )
}
