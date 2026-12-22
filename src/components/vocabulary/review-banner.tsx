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
    <section className="navy-panel flex flex-wrap items-center gap-4 rounded-2xl border tint-border-primary/25 tint-primary/7 p-4 md:p-5">
      <div className="flex min-w-48 flex-1 items-center gap-4">
        <div className="flex h-14 min-w-14 shrink-0 items-center justify-center rounded-xl bg-primary px-2 text-2xl font-bold tabular-nums text-primary-content">
          {count > 0 ? (
            <span aria-hidden="true">{count}</span>
          ) : (
            <Layers className="size-6" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0">
          <h2 className="font-semibold md:text-lg">
            {count > 0 ? (
              <>
                <span className="sr-only">{count}</span> card
                {count === 1 ? '' : 's'} to review
              </>
            ) : (
              'Nothing to review'
            )}
          </h2>
          <p className="text-xs text-base-content/70 md:text-sm">
            {count > 0
              ? 'Recall the word from its meaning.'
              : next
                ? `Next on ${next.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}.`
                : 'Tap Learn on a word to make a card.'}
          </p>
        </div>
      </div>
      {(count > 0 || learning > 0) && (
        <div className="flex w-full gap-2 md:w-auto">
          {count > 0 && (
            <Link
              to="/vocabulary-builder/review"
              className="btn btn-primary h-11 flex-1 rounded-xl"
            >
              Start
            </Link>
          )}
          {learning > 0 && (
            <Link
              to="/vocabulary-builder/review"
              search={{ mode: 'practice' }}
              aria-label={`Practice all ${learning} learning words`}
              className="btn h-11 flex-1 rounded-xl border-base-300 bg-base-100 text-primary shadow-none"
            >
              Practice
            </Link>
          )}
        </div>
      )}
    </section>
  )
}
