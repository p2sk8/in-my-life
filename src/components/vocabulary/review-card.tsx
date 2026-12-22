import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { CARD } from '#/components/shared/card'
import { dictionaryQueryOptions } from '#/queries/dictionary'
import { checkAnswer } from './check-answer'
import type { AnswerCheck } from './check-answer'
import { hideWord } from './hide-word'
import { ProgressBar } from './progress-bar'
import {
  KNOWN_DAYS,
  RATINGS,
  formatWait,
  nextInterval,
  progressOf,
} from './schedule'
import type { Rating } from './schedule'
import { SpeakButton } from './speak-button'
import { ThaiMeaning } from './thai-meaning'
import { NoteText } from './word-note'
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

/** Practice does not touch the schedule, so it has two simpler answers. */
const PRACTICE: { rating: Rating; label: string }[] = [
  { rating: 'again', label: 'Again' },
  { rating: 'good', label: 'Got it' },
]

const SUGGESTED: Record<AnswerCheck, Rating> = {
  right: 'good',
  close: 'hard',
  wrong: 'again',
}

interface ReviewCardProps {
  card: SavedWord
  /** What to search for when the card has no picture yet. */
  scene: string | null
  mode: 'review' | 'practice'
  /** The front asks for the word to be typed. */
  typing: boolean
  /** With the first picture, so that a new one can be saved. */
  onAnswer: (rating: Rating, picture: WordPicture | null) => void
}

export function ReviewCard({
  card,
  scene,
  mode,
  typing,
  onAnswer,
}: ReviewCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [typed, setTyped] = useState('')
  const [result, setResult] = useState<AnswerCheck | null>(null)
  const { main, pictures, isLoading } = useWordPictures(
    card.word,
    scene,
    card.image,
  )
  // Asked for early, to be there when the card is turned.
  const { data: details } = useQuery(dictionaryQueryOptions(card.word))
  const suggested =
    result &&
    (mode === 'practice' && result !== 'wrong' ? 'good' : SUGGESTED[result])

  return (
    <div className="space-y-4">
      <section
        aria-label="Flashcard"
        className={`space-y-4 p-4 md:p-5 ${CARD}`}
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
              {result && <ResultLine result={result} typed={typed} />}
              <div className="flex items-center gap-1">
                <h2 className="font-display text-4xl break-words">
                  {showWord(card.word)}
                </h2>
                <SpeakButton word={card.word} />
              </div>
              {details?.phonetic && (
                <p className="text-sm text-base-content/70">
                  {details.phonetic}
                </p>
              )}
            </>
          )}
          <p className="text-lg text-balance text-base-content md:text-xl">
            {isFlipped ? card.meaning : hideWord(card.meaning, card.word)}
          </p>
          {isFlipped && <ThaiMeaning word={card.word} saved={card} />}
          {isFlipped && card.note && (
            <div className="mt-1 w-full rounded-xl tint-warning/10 px-3 py-2 text-left">
              <NoteText note={card.note} />
            </div>
          )}
          {isFlipped && card.status !== 'known' && (
            <ProgressBar value={progressOf(card)} className="mt-2 w-40" />
          )}
        </div>
      </section>

      {isFlipped ? (
        <div
          role="group"
          aria-label="How well did you remember it?"
          className={`grid gap-2 ${mode === 'practice' ? 'grid-cols-2' : 'grid-cols-4'}`}
        >
          {(mode === 'practice'
            ? PRACTICE
            : RATINGS.map((rating) => ({
                rating,
                label: RATING_STYLES[rating].label,
              }))
          ).map(({ rating, label }) => (
            <button
              key={rating}
              type="button"
              onClick={() => onAnswer(rating, main)}
              className={`cursor-pointer min-h-14 rounded-xl border py-2.5 text-sm font-semibold text-base-content transition-all duration-200 active:scale-95 ${RATING_STYLES[rating].className} ${
                rating === suggested
                  ? 'ring-2 ring-primary ring-offset-2 ring-offset-base-100'
                  : ''
              }`}
            >
              {label}{' '}
              {mode === 'review' && (
                <span className="block text-xs font-normal text-base-content/80">
                  {nextInterval(card, rating) >= KNOWN_DAYS
                    ? 'Known'
                    : formatWait(nextInterval(card, rating))}
                </span>
              )}
              {rating === suggested && (
                <span className="sr-only"> (suggested)</span>
              )}
            </button>
          ))}
        </div>
      ) : typing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setResult(checkAnswer(typed, card.word))
            setIsFlipped(true)
          }}
          className="flex gap-2"
        >
          <input
            aria-label="Type the word"
            placeholder="Type the word"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            autoFocus
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="input h-14 min-w-0 flex-1 rounded-xl text-lg"
          />
          <button
            type="submit"
            className="btn btn-primary h-14 rounded-xl px-6"
          >
            Check
          </button>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setIsFlipped(true)}
          className="btn btn-primary btn-block h-14 rounded-xl"
        >
          Show answer
        </button>
      )}
    </div>
  )
}

function ResultLine({ result, typed }: { result: AnswerCheck; typed: string }) {
  if (result === 'right') {
    return (
      <p className="text-sm font-semibold text-[light-dark(var(--color-green-600),var(--color-green-400))]">
        Right
      </p>
    )
  }
  return (
    <p
      className={`text-sm font-semibold ${
        result === 'close'
          ? 'text-[light-dark(var(--color-amber-600),var(--color-amber-400))]'
          : 'text-[light-dark(var(--color-red-600),var(--color-red-400))]'
      }`}
    >
      {result === 'close' ? 'Almost' : 'Not quite'}
      {typed.trim() && (
        <span className="font-normal text-base-content/70">
          {' '}
          · you typed “{typed.trim()}”
        </span>
      )}
    </p>
  )
}
