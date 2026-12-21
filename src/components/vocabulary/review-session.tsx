import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, PartyPopper } from 'lucide-react'
import { useState } from 'react'

import { ErrorAlert } from '#/components/error-alert'
import { reportPicture } from '#/queries/pictures'
import {
  savedWordsQueryOptions,
  useSaveWord,
  wordListQueryOptions,
} from '#/queries/vocabulary'
import { ReviewCard } from './review-card'
import { reviewQueue } from './review-queue'
import { review } from './schedule'
import type { Rating } from './schedule'
import type { SavedWords, WordEntry, WordPicture } from './types'

export function ReviewPage() {
  const list = useQuery(wordListQueryOptions)
  const saved = useQuery(savedWordsQueryOptions)

  return (
    <div className="mx-auto max-w-lg space-y-4 px-4 py-6 md:py-8">
      {list.data && saved.data ? (
        <ReviewSession list={list.data} saved={saved.data} />
      ) : list.isError || saved.isError ? (
        <>
          <BackLink />
          <ErrorAlert
            message="Couldn't load your cards."
            onRetry={() => {
              if (list.isError) void list.refetch()
              if (saved.isError) void saved.refetch()
            }}
          />
        </>
      ) : (
        <div
          role="status"
          aria-label="Loading"
          className="skeleton h-96 rounded-2xl"
        />
      )}
    </div>
  )
}

function ReviewSession({
  list,
  saved,
}: {
  list: WordEntry[]
  saved: SavedWords
}) {
  const save = useSaveWord()
  const [entries] = useState(() => new Map(list.map((e) => [e.word, e])))
  const queueOf = (words: SavedWords) =>
    reviewQueue(
      words,
      new Date(),
      (word) => entries.get(word)?.rank ?? Infinity,
    )
  // Set when a card is answered, so that a refetch does not swap the card.
  const [queue, setQueue] = useState(() => queueOf(saved).map((c) => c.word))
  const [answers, setAnswers] = useState({ total: 0, again: 0 })
  const word = queue.at(0)
  const entry = word === undefined ? undefined : entries.get(word)
  const card = word === undefined ? undefined : saved[word]

  function answer(rating: Rating, picture: WordPicture | null) {
    if (!card) return
    if (picture && !card.image) reportPicture(picture)
    const next = {
      ...card,
      ...review(card, rating, new Date()),
      image: picture,
    }
    save.mutate(next)
    setAnswers({
      total: answers.total + 1,
      again: answers.again + (rating === 'again' ? 1 : 0),
    })
    setQueue(queueOf({ ...saved, [card.word]: next }).map((c) => c.word))
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <BackLink />
        {card && (
          <p className="text-sm tabular-nums text-base-content/70">
            {queue.length} left
          </p>
        )}
      </div>
      {save.isError && (
        <ErrorAlert
          message="Couldn't save that answer. The card will come back."
          onDismiss={save.reset}
        />
      )}
      {card ? (
        <ReviewCard
          key={`${card.word} ${answers.total}`}
          card={card}
          scene={entry ? entry.scene : card.word}
          onAnswer={answer}
        />
      ) : (
        <section className="flex flex-col items-center gap-3 rounded-2xl border border-base-200 bg-base-100 px-4 py-10 text-center shadow-xs">
          <PartyPopper className="size-8 text-primary" aria-hidden="true" />
          <h2 className="font-display text-2xl">
            {answers.total > 0 ? 'All done' : 'Nothing to review'}
          </h2>
          <p className="text-sm text-base-content/70">
            {answers.total > 0
              ? `${answers.total} answer${answers.total === 1 ? '' : 's'}, ${answers.again} to try again.`
              : 'Add words to your learning list, or come back when cards are due.'}
          </p>
          <Link to="/vocabulary-builder" className="btn btn-primary btn-sm">
            Back to words
          </Link>
        </section>
      )}
    </>
  )
}

const BackLink = () => (
  <Link
    to="/vocabulary-builder"
    className="btn btn-ghost btn-sm -ml-2 text-base-content/70"
  >
    <ArrowLeft className="size-4" aria-hidden="true" />
    Words
  </Link>
)
