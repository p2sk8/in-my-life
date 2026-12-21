import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { dictionaryQueryOptions } from '#/queries/dictionary'
import { hideWord } from './hide-word'
import { RATINGS, formatWait, nextInterval } from './schedule'
import type { Rating } from './schedule'
import type { SavedWord, WordPicture } from './types'
import { useWordPictures } from './use-word-pictures'
import { WordPictures } from './word-pictures'
import { showWord } from './words'

const RATING_STYLES: Record<Rating, { label: string; className: string }> = {
  again: { label: 'Again', className: 'tint-error/15 tint-border-error/30' },
  hard: { label: 'Hard', className: 'tint-warning/15 tint-border-warning/30' },
  good: {
    label: 'Good',
    className: 'tint-success/15 tint-border-success/30',
  },
  easy: { label: 'Easy', className: 'tint-info/15 tint-border-info/30' },
}

interface ReviewCardProps {
  card: SavedWord
  /** What to search for when the card has no picture yet. */
  scene: string | null
  /** With the first picture, so that a new one can be saved. */
  onAnswer: (rating: Rating, picture: WordPicture | null) => void
}

export function ReviewCard({ card, scene, onAnswer }: ReviewCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const { main, pictures, isLoading } = useWordPictures(scene, card.image)
  // Asked for early, to be there when the card is turned.
  const { data: details } = useQuery(dictionaryQueryOptions(card.word))

  return (
    <div className="space-y-4">
      <section
        aria-label="Flashcard"
        className="space-y-4 rounded-2xl border border-base-200 bg-base-100 p-4 shadow-xs md:p-5"
      >
        <WordPictures
          pictures={pictures}
          isLoading={isLoading}
          alt={isFlipped ? undefined : 'Hint for this word'}
        />
        <div
          aria-live="polite"
          className="flex min-h-32 flex-col items-center justify-center gap-2 text-center"
        >
          {isFlipped && (
            <>
              <h2 className="font-display text-3xl break-words">
                {showWord(card.word)}
              </h2>
              {details?.phonetic && (
                <p className="text-sm text-base-content/60">
                  {details.phonetic}
                </p>
              )}
            </>
          )}
          <p className="text-lg text-base-content">
            {isFlipped ? card.meaning : hideWord(card.meaning, card.word)}
          </p>
        </div>
      </section>

      {isFlipped ? (
        <div
          role="group"
          aria-label="How well did you remember it?"
          className="grid grid-cols-4 gap-2"
        >
          {RATINGS.map((rating) => {
            const { label, className } = RATING_STYLES[rating]
            return (
              <button
                key={rating}
                type="button"
                onClick={() => onAnswer(rating, main)}
                className={`cursor-pointer rounded-xl border py-2.5 text-sm font-semibold text-base-content transition-all duration-200 active:scale-95 ${className}`}
              >
                {label}{' '}
                <span className="block text-xs font-normal text-base-content/80">
                  {formatWait(nextInterval(card, rating))}
                </span>
              </button>
            )
          })}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsFlipped(true)}
          className="btn btn-primary btn-block h-14"
        >
          Show answer
        </button>
      )}
    </div>
  )
}
