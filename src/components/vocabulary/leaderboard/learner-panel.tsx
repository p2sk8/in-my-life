import { useQuery } from '@tanstack/react-query'
import { UserRoundX } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { ErrorAlert } from '#/components/error-alert'
import { Modal } from '#/components/modal'
import { Card } from '#/components/shared/card'
import { EmptyState } from '#/components/shared/empty-state'
import { Segmented } from '#/components/shared/segmented'
import { LIVE_MS, learnerWordsQueryOptions } from '#/queries/leaderboard'
import {
  otherListsQueryOptions,
  savedWordsQueryOptions,
  useSaveWord,
  wordListQueryOptions,
} from '#/queries/vocabulary'
import { newSavedWord } from '../types'
import type { WordEntry } from '../types'
import { WordDetails } from '../word-modal'
import { allWords, showWord } from '../words'
import { Avatar } from './avatar'
import { compareKnown, inListOrder } from './ranking'
import type { Learner } from './ranking'

const PAGE = 50
const COMPARE = [
  { value: 'onlyThem', label: 'Only them' },
  { value: 'onlyYou', label: 'Only you' },
  { value: 'both', label: 'Both' },
] as const
const THEIRS = [
  { value: 'known', label: 'Known' },
  { value: 'learning', label: 'Learning' },
  { value: 'later', label: 'Later' },
] as const
type Tab = (typeof COMPARE | typeof THEIRS)[number]['value']

const EMPTY: Record<Tab, string> = {
  onlyThem: 'You know every word they know.',
  onlyYou: 'They know every word you know.',
  both: 'You have no Known words in common yet.',
  known: 'No Known words yet.',
  learning: 'Not learning any words now.',
  later: 'No words put off for later.',
}

const count = (n: number) => n.toLocaleString('en-US')

/** One person's words, beside the user's own. */
export function LearnerPanel({ learner }: { learner: Learner }) {
  const list = useQuery(wordListQueryOptions)
  const others = useQuery(otherListsQueryOptions)
  const saved = useQuery(savedWordsQueryOptions)
  const theirs = useQuery({
    ...learnerWordsQueryOptions(learner.id),
    refetchInterval: LIVE_MS,
  })
  const save = useSaveWord()
  const [view, setView] = useState<'compare' | 'theirs'>('compare')
  const [tab, setTab] = useState<Tab>('onlyThem')
  const [limit, setLimit] = useState(PAGE)
  const [openWord, setOpenWord] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const entries = useMemo(
    () =>
      list.data && others.data && saved.data
        ? allWords(list.data, others.data.words, saved.data)
        : undefined,
    [list.data, others.data, saved.data],
  )
  const byWord = useMemo(
    () => new Map(entries?.map((entry) => [entry.word, entry])),
    [entries],
  )
  const groups = useMemo(
    () =>
      saved.data && theirs.data
        ? { ...compareKnown(saved.data, theirs.data.known), ...theirs.data }
        : undefined,
    [saved.data, theirs.data],
  )
  const words = useMemo(
    () => (groups && entries ? inListOrder(groups[tab], entries) : []),
    [groups, entries, tab],
  )

  function show(next: Tab) {
    setTab(next)
    setLimit(PAGE)
  }

  function open(word: string) {
    // Drawn first, so that focus goes to it and not to the backdrop.
    flushSync(() => setOpenWord(word))
    dialogRef.current?.showModal()
  }

  const learn = (entry: WordEntry) =>
    save.mutate({
      ...(saved.data?.[entry.word] ?? newSavedWord(entry, 'learning')),
      status: 'learning',
    })

  const queries = [list, others, saved, theirs]
  if (theirs.data === null) {
    return (
      <Card>
        <EmptyState
          icon={UserRoundX}
          text="This learner has left the leaderboard."
        />
      </Card>
    )
  }
  if (!groups || !entries || !saved.data || !theirs.data) {
    return queries.some(({ isLoadingError }) => isLoadingError) ? (
      <ErrorAlert
        message="Couldn't load the words."
        onRetry={() => {
          for (const query of queries) if (query.isError) void query.refetch()
        }}
      />
    ) : (
      <div
        role="status"
        aria-label="Loading words"
        className="skeleton h-96 rounded-2xl"
      />
    )
  }

  const mine = { known: 0, learning: 0, later: 0, unmarked: 0 }
  for (const word of Object.values(saved.data)) if (word) mine[word.status]++
  const their = theirs.data

  return (
    <div className="space-y-4">
      <Card as="section" aria-label={`You and ${learner.nickname}`}>
        <table className="w-full table-fixed text-lg font-bold tabular-nums">
          <thead className="text-base">
            <tr>
              <th scope="col" className="pb-1.5">
                <span className="block text-right font-semibold">You</span>
              </th>
              <td className="w-24 pb-1.5 text-center font-display font-normal text-primary">
                vs
              </td>
              <th scope="col" className="pb-1.5">
                <span className="flex min-w-0 items-center gap-2 font-semibold">
                  <Avatar nickname={learner.nickname} />
                  <span className="truncate">{learner.nickname}</span>
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {THEIRS.map(({ value, label }) => (
              <tr key={value}>
                <td className="py-0.5 text-right">{count(mine[value])}</td>
                <th
                  scope="row"
                  className="text-center text-xs font-normal text-base-content/70 md:text-sm"
                >
                  {label}
                </th>
                <td>{count(their[value].length)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card as="section" className="space-y-3">
        <div
          role="group"
          aria-label="What to show"
          className="flex gap-5 border-b border-base-300"
        >
          {(
            [
              ['compare', 'Compare', 'onlyThem'],
              ['theirs', `${learner.nickname}’s words`, 'known'],
            ] as const
          ).map(([value, label, first]) => (
            <button
              key={value}
              type="button"
              aria-pressed={view === value}
              onClick={() => {
                setView(value)
                show(first)
              }}
              className={`-mb-px min-h-11 cursor-pointer truncate border-b-2 font-semibold ${
                value === 'compare' ? 'shrink-0' : 'min-w-0'
              } ${
                view === value
                  ? 'border-primary text-primary'
                  : 'border-transparent text-base-content/70'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <Segmented<Tab>
          label="Words"
          value={tab}
          onChange={show}
          options={(view === 'compare' ? COMPARE : THEIRS).map(
            ({ value, label }) => ({
              value,
              label: (
                <>
                  {label}{' '}
                  <span className="block text-xs font-normal tabular-nums text-base-content/70">
                    {count(groups[value].length)}
                  </span>
                </>
              ),
            }),
          )}
        />
        {save.isError && (
          <ErrorAlert
            message="Couldn't save. Please try again."
            onDismiss={save.reset}
          />
        )}
        {words.length === 0 ? (
          <p className="py-6 text-center text-sm text-base-content/70">
            {EMPTY[tab]}
          </p>
        ) : (
          <ul className="divide-y divide-base-300">
            {words.slice(0, limit).map((word) => {
              const entry = byWord.get(word)
              const isLearning = saved.data[word]?.status === 'learning'
              return (
                <li key={word} className="flex items-center gap-3 py-2.5">
                  <button
                    type="button"
                    onClick={() => open(word)}
                    aria-haspopup="dialog"
                    className="min-h-11 min-w-0 flex-1 cursor-pointer text-left"
                  >
                    <span className="block truncate font-semibold">
                      {showWord(word)}
                    </span>{' '}
                    <span className="line-clamp-2 text-xs text-base-content/70 md:text-sm">
                      {entry?.meaning || 'Tap for its meaning'}
                    </span>
                  </button>
                  {tab === 'onlyThem' &&
                    // Without a meaning there is nothing to make a card of.
                    entry?.meaning &&
                    (isLearning ? (
                      <span className="w-20 shrink-0 text-center text-sm font-semibold text-primary">
                        Learning
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => learn(entry)}
                        aria-label={`Learn ${word}`}
                        className="btn btn-primary h-11 w-20 shrink-0 rounded-xl"
                      >
                        Learn
                      </button>
                    ))}
                </li>
              )
            })}
          </ul>
        )}
        {words.length > limit && (
          <button
            type="button"
            onClick={() => setLimit(limit + PAGE)}
            className="btn btn-ghost btn-block h-11 rounded-xl"
          >
            Show more
          </button>
        )}
      </Card>

      <Modal
        dialogRef={dialogRef}
        label={openWord ?? undefined}
        onClose={() => setOpenWord(null)}
        boxClassName="flex max-h-[85vh] flex-col overflow-y-hidden p-0"
      >
        {openWord && (
          <WordDetails
            key={openWord}
            word={openWord}
            entry={byWord.get(openWord)}
            saved={saved.data[openWord]}
          />
        )}
      </Modal>
    </div>
  )
}
