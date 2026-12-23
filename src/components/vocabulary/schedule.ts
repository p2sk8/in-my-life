import type { SavedWord } from './types'

export const RATINGS = ['again', 'hard', 'good', 'easy'] as const
export type Rating = (typeof RATINGS)[number]

type Progress = Pick<
  SavedWord,
  'due_at' | 'interval_days' | 'ease' | 'reviews' | 'lapses'
>

/**
 * A word is known once it was recalled over three weeks: its next wait is this
 * long. Anki calls such cards mature.
 */
export const KNOWN_DAYS = 21

const AGAIN_MS = 60_000
const MAX_DAYS = 365
const MIN_EASE = 1.3
/** Days for a card not yet remembered once. */
const FIRST_DAYS = { hard: 1, good: 3, easy: 7 }
const EASE_CHANGE = { again: -0.2, hard: -0.15, good: 0, easy: 0.15 }

/** Days until the next review; 0 means in a minute. In the style of SM-2. */
export function nextInterval(
  { interval_days: days, ease }: Pick<Progress, 'interval_days' | 'ease'>,
  rating: Rating,
): number {
  if (rating === 'again') return 0
  if (days === 0) return FIRST_DAYS[rating]
  // Each answer waits at least a day longer than the one before it.
  const hard = Math.max(days + 1, Math.round(days * 1.2))
  const good = Math.max(hard + 1, Math.round(days * ease))
  const easy = Math.max(good + 1, Math.round(days * ease * 1.3))
  return Math.min(MAX_DAYS, { hard, good, easy }[rating])
}

export function review(card: Progress, rating: Rating, now: Date): Progress {
  const isNew = card.interval_days === 0
  const days = nextInterval(card, rating)
  const due =
    days === 0
      ? new Date(now.getTime() + AGAIN_MS)
      : // From the start of the day, so that it can be reviewed any time in it.
        new Date(now.getFullYear(), now.getMonth(), now.getDate() + days)
  return {
    due_at: due.toISOString(),
    interval_days:
      days === 0 && !isNew
        ? // Short of known, however long the wait was: it was just forgotten.
          Math.min(
            KNOWN_DAYS - 1,
            Math.max(1, Math.round(card.interval_days / 5)),
          )
        : days,
    // Getting a new card wrong says nothing yet about how hard it is.
    ease:
      isNew && rating === 'again'
        ? card.ease
        : Math.max(
            MIN_EASE,
            Math.round((card.ease + EASE_CHANGE[rating]) * 100) / 100,
          ),
    reviews: card.reviews + 1,
    lapses: card.lapses + (rating === 'again' && !isNew ? 1 : 0),
  }
}

/** How far a learning word is toward known, from 0 to 1. */
export const progressOf = ({
  interval_days,
}: Pick<Progress, 'interval_days'>) => Math.min(1, interval_days / KNOWN_DAYS)

export function formatWait(days: number): string {
  if (days === 0) return '1 min'
  if (days >= MAX_DAYS) return '1 year'
  if (days >= 60) return `${Math.round(days / 30)} months`
  return days === 1 ? '1 day' : `${days} days`
}
