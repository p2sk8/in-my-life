import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, PartyPopper } from 'lucide-react'
import { useEffect, useState } from 'react'

import { ErrorAlert } from '#/components/error-alert'
import { Card } from '#/components/shared/card'
import { Page } from '#/components/shared/page'
import { reportPicture } from '#/queries/pictures'
import {
  savedWordsQueryOptions,
  useSaveWord,
  wordListQueryOptions,
} from '#/queries/vocabulary'
import { ReviewCard } from './review-card'
import { reviewQueue, studiedWords } from './review-queue'
import { KNOWN_DAYS, review } from './schedule'
import type { Rating } from './schedule'
import type { SavedWords, WordEntry, WordPicture } from './types'
import { showWord } from './words'

type Mode = 'review' | 'practice'

const TYPING_KEY = 'vocabulary-typing'

/** Every word to learn, in a new order each time. */
function shuffledWords(words: SavedWords, withLater: boolean): string[] {
  const learning = studiedWords(words, withLater).map(({ word }) => word)
  for (let i = learning.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[learning[i], learning[j]] = [learning[j], learning[i]]
  }
  return learning
}

export function ReviewPage({
  mode = 'review',
  withLater = false,
}: {
  mode?: Mode
  /** Adds the words of the Learn later list. */
  withLater?: boolean
}) {
  const list = useQuery(wordListQueryOptions)
  const saved = useQuery(savedWordsQueryOptions)

  return (
    <Page width="narrow">
      {list.data && saved.data ? (
        <ReviewSession
          list={list.data}
          saved={saved.data}
          mode={mode}
          withLater={withLater}
        />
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
    </Page>
  )
}

function ReviewSession({
  list,
  saved,
  mode,
  withLater,
}: {
  list: WordEntry[]
  saved: SavedWords
  mode: Mode
  withLater: boolean
}) {
  const save = useSaveWord()
  const [entries] = useState(() => new Map(list.map((e) => [e.word, e])))
  const queueOf = (words: SavedWords) =>
    reviewQueue(
      words,
      new Date(),
      (word) => entries.get(word)?.rank ?? Infinity,
      withLater,
    )
  // Set when a card is answered, so that a refetch does not swap the card.
  const [queue, setQueue] = useState(() =>
    mode === 'practice'
      ? shuffledWords(saved, withLater)
      : queueOf(saved).map((c) => c.word),
  )
  const [typing, setTyping] = useState(false)
  // After the first render, as the server does not know it.
  useEffect(() => setTyping(localStorage.getItem(TYPING_KEY) === 'on'), [])
  const [answers, setAnswers] = useState({ total: 0, again: 0, known: 0 })
  /** The word the last answer moved to Known. */
  const [graduated, setGraduated] = useState<string | null>(null)
  const word = queue.at(0)
  const entry = word === undefined ? undefined : entries.get(word)
  const card = word === undefined ? undefined : saved[word]

  function answer(rating: Rating, picture: WordPicture | null) {
    if (!card) return
    if (mode === 'practice') {
      setAnswers({
        ...answers,
        total: answers.total + 1,
        again: answers.again + (rating === 'again' ? 1 : 0),
      })
      // Nothing is saved: "Again" only brings it back later in this session.
      const rest = queue.slice(1)
      setQueue(rating === 'again' ? [...rest, card.word] : rest)
      return
    }
    if (picture && !card.image) reportPicture(picture)
    const progress = review(card, rating, new Date())
    const isKnown = progress.interval_days >= KNOWN_DAYS
    const next = {
      ...card,
      ...progress,
      // Its history stays, so it goes on from here if it is learnt again.
      status: isKnown ? ('known' as const) : card.status,
      image: picture,
    }
    save.mutate(next)
    setGraduated(isKnown ? card.word : null)
    setAnswers({
      total: answers.total + 1,
      again: answers.again + (rating === 'again' ? 1 : 0),
      known: answers.known + (isKnown ? 1 : 0),
    })
    setQueue(queueOf({ ...saved, [card.word]: next }).map((c) => c.word))
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <BackLink />
        <div className="flex items-center gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-base-content/70">
            <input
              type="checkbox"
              className="toggle toggle-sm toggle-primary"
              checked={typing}
              onChange={(e) => {
                setTyping(e.target.checked)
                localStorage.setItem(
                  TYPING_KEY,
                  e.target.checked ? 'on' : 'off',
                )
              }}
            />
            Type the word
          </label>
          {card && (
            <p className="text-sm tabular-nums text-base-content/70">
              {queue.length} left
            </p>
          )}
        </div>
      </div>
      {save.isError && (
        <ErrorAlert
          message="Couldn't save that answer. The card will come back."
          onDismiss={save.reset}
        />
      )}
      {graduated && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-xl tint-success/15 px-3 py-2 text-sm text-base-content"
        >
          <PartyPopper
            className="size-4 shrink-0 text-[light-dark(var(--color-green-600),var(--color-green-400))]"
            aria-hidden="true"
          />
          <span>
            <strong>{showWord(graduated)}</strong> moved to Known.
          </span>
        </p>
      )}
      {card ? (
        <ReviewCard
          key={`${card.word} ${answers.total}`}
          card={card}
          scene={entry ? entry.scene : card.word}
          mode={mode}
          typing={typing}
          onAnswer={answer}
        />
      ) : (
        <Card
          as="section"
          className="flex flex-col items-center gap-3 py-10 text-center"
        >
          <PartyPopper className="size-8 text-primary" aria-hidden="true" />
          <h2 className="font-display text-2xl">
            {answers.total > 0
              ? 'All done'
              : mode === 'practice'
                ? 'Nothing to practice'
                : 'Nothing to review'}
          </h2>
          <p className="text-sm text-base-content/70">
            {answers.total > 0
              ? `${answers.total} answer${answers.total === 1 ? '' : 's'}, ${answers.again} to try again${answers.known > 0 ? `, ${answers.known} moved to Known` : ''}.`
              : mode === 'practice'
                ? 'Add words to your learning list first.'
                : 'Add words to your learning list, or come back when cards are due.'}
          </p>
          <Link
            to="/vocabulary-builder"
            className="btn btn-primary h-11 rounded-xl"
          >
            Back to words
          </Link>
        </Card>
      )}
    </>
  )
}

const BackLink = () => (
  <Link
    to="/vocabulary-builder"
    className="btn btn-ghost btn-sm -ml-2 h-10 rounded-xl text-base-content/70"
  >
    <ArrowLeft className="size-4" aria-hidden="true" />
    Words
  </Link>
)
