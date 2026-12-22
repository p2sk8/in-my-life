import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Layers } from 'lucide-react'

import { nextDue, reviewQueue } from './review-queue'
import type { SavedWords } from './types'

/** How many cards are waiting, with the way into the review. */
export function ReviewBanner({ saved }: { saved: SavedWords }) {
  const [now, setNow] = useState(() => new Date())
  // Cards come due while the page is open.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(timer)
  }, [])

  const count = reviewQueue(saved, now, () => 0).length
  const next = nextDue(saved)
  const learning = Object.values(saved).filter(
    (word) => word?.status === 'learning',
  ).length

  return (
    <section className="flex items-center gap-4 rounded-2xl border border-base-200 bg-base-100 p-4 shadow-xs md:p-5">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl tint-primary/10 text-primary">
        <Layers className="size-5" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="font-semibold">
          {count > 0
            ? `${count} card${count === 1 ? '' : 's'} to review`
            : 'Nothing to review'}
        </h2>
        <p className="text-xs text-base-content/70">
          {count > 0
            ? 'Recall the word from its meaning.'
            : next
              ? `Next on ${next.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}.`
              : 'Tap Learn on a word to make a card.'}
        </p>
      </div>
      <div className="flex shrink-0 flex-col gap-1.5 md:flex-row">
        {count > 0 && (
          <Link
            to="/vocabulary-builder/review"
            className="btn btn-primary btn-sm md:btn-md"
          >
            Start
          </Link>
        )}
        {learning > 0 && (
          <Link
            to="/vocabulary-builder/review"
            search={{ mode: 'practice' }}
            aria-label={`Practice all ${learning} learning words`}
            className="btn btn-soft btn-primary btn-sm md:btn-md"
          >
            Practice
          </Link>
        )}
      </div>
    </section>
  )
}
