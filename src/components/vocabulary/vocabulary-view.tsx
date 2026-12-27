import { useQuery } from '@tanstack/react-query'
import { BookOpen, CircleCheck, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { useAppNames } from '#/components/app-names/app-names-provider'
import { ErrorAlert } from '#/components/error-alert'
import { Modal } from '#/components/modal'
import { Card } from '#/components/shared/card'
import { EmptyState } from '#/components/shared/empty-state'
import { Page } from '#/components/shared/page'
import { Segmented } from '#/components/shared/segmented'
import {
  otherListsQueryOptions,
  savedWordsQueryOptions,
  useSaveWord,
  wordListQueryOptions,
} from '#/queries/vocabulary'
import { LeaderboardCard } from './leaderboard/leaderboard-card'
import { ReviewBanner } from './review-banner'
import { newSavedWord } from './types'
import type { SavedWord, WordEntry, WordStatus } from './types'
import { BatchSizeSelect, ExploreBatch, savedBatchSize } from './explore-batch'
import { WordListPicker } from './word-list-picker'
import { WORD_LISTS, saveListId, savedListId } from './word-lists'
import type { WordListId } from './word-lists'
import { WordDetails } from './word-modal'
import { progressOf } from './schedule'
import { WordRow } from './word-row'
import { TABS, allWords, cleanQuery, groupsOf, searchWords } from './words'

const PAGE = 50
const VIEW_KEY = 'vocabulary-explore-view'
const NONE: WordEntry[] = []
const VIEWS = [
  { batches: true, label: 'In batches' },
  { batches: false, label: 'Whole list' },
]

const EMPTY: Record<WordStatus, string> = {
  unmarked: 'You have sorted all of these. Pick another group or list.',
  learning: 'No words here yet. Add some from Explore, or search.',
  later:
    'No words here yet. Tap Later on a word you are learning to put it off.',
  known: 'No words here yet. Tap Known on a word you already know.',
}

export function VocabularyView() {
  const { names } = useAppNames()
  const list = useQuery(wordListQueryOptions)
  const saved = useQuery(savedWordsQueryOptions)
  const save = useSaveWord()
  const [tab, setTab] = useState<WordStatus>('learning')
  const [listId, setListId] = useState<WordListId>('general')
  const [groupIndex, setGroupIndex] = useState(0)
  /**
   * Set until words to sort are found: on entering Explore, in any list; on
   * choosing a list, in its groups only.
   */
  const [finding, setFinding] = useState<'list' | 'group' | null>(null)
  const [text, setText] = useState('')
  const [limit, setLimit] = useState(PAGE)
  const [openWord, setOpenWord] = useState<string | null>(null)
  /** Explore shows five words to sort at a time, or the whole list. */
  const [inBatches, setInBatches] = useState(true)
  const [batchSize, setBatchSize] = useState(5)
  /** The last batch, to undo it. */
  const [undo, setUndo] = useState<{
    known: WordEntry[]
    learn: WordEntry[]
  } | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  // After the first render, as the server does not know it.
  useEffect(() => {
    setListId(savedListId())
    setInBatches(localStorage.getItem(VIEW_KEY) !== 'list')
    setBatchSize(savedBatchSize())
  }, [])

  const query = cleanQuery(text)
  // Large, so only loaded for a search or when one of them is chosen.
  const others = useQuery({
    ...otherListsQueryOptions,
    // In Explore too, to count what was sorted in each list.
    enabled: listId !== 'general' || query !== '' || tab === 'unmarked',
  })

  const savedWords = saved.data
  const words = useMemo(
    () =>
      list.data && savedWords
        ? allWords(list.data, others.data?.words ?? NONE, savedWords)
        : [],
    [list.data, others.data, savedWords],
  )
  const statusOf = (word: string) => savedWords?.[word]?.status ?? 'unmarked'
  const counts: Record<WordStatus, number> = {
    unmarked: 0,
    learning: 0,
    later: 0,
    known: 0,
  }
  for (const { word } of words) counts[statusOf(word)]++

  const current = WORD_LISTS.find(({ id }) => id === listId) ?? WORD_LISTS[0]
  const isRanked = !('isAlphabetical' in current)
  const groups = isRanked ? groupsOf(current.size) : []
  const group = groups.at(groupIndex)
  /** The chosen list, numbered by its own ranks. */
  const explored = useMemo(() => {
    if (listId === 'general') return list.data ?? NONE
    const entries = new Map(words.map((entry) => [entry.word, entry]))
    return (others.data?.lists[listId] ?? []).flatMap((word, i) => {
      const entry = entries.get(word)
      return entry ? [{ ...entry, rank: isRanked ? i + 1 : null }] : []
    })
  }, [listId, list.data, others.data, words, isRanked])
  const isSorted = (word: string) => statusOf(word) !== 'unmarked'
  /** Words already marked Known or Learn, in each list. */
  const sortedByList = useMemo(() => {
    if (!list.data || !savedWords || !others.data) return undefined
    const marked = (word: string) =>
      savedWords[word]?.status !== undefined &&
      savedWords[word].status !== 'unmarked'
    return Object.fromEntries(
      WORD_LISTS.map(({ id }) => [
        id,
        (id === 'general'
          ? list.data.map(({ word }) => word)
          : others.data.lists[id]
        ).filter(marked).length,
      ]),
    ) as Record<WordListId, number>
  }, [list.data, savedWords, others.data])
  if (finding && savedWords && explored.length > 0) {
    const hasUnsorted = ({ from, to }: { from: number; to: number }) =>
      explored.slice(from - 1, to).some(({ word }) => !isSorted(word))
    if (finding === 'group' || explored.some(({ word }) => !isSorted(word))) {
      // The group already open stays while it has words left.
      if (group && !hasUnsorted(group)) {
        setGroupIndex(Math.max(groups.findIndex(hasUnsorted), 0))
      }
      setFinding(null)
    } else if (sortedByList) {
      const next = WORD_LISTS.find(({ id, size }) => sortedByList[id] < size)
      if (next) {
        setListId(next.id)
        setGroupIndex(0)
      }
      setFinding(next ? 'group' : null)
    }
  }
  /** Every word of the lists once, as many are on several. */
  const distinct = useMemo(() => {
    if (!list.data || !savedWords || !others.data) return undefined
    const all = new Set([
      ...list.data.map(({ word }) => word),
      ...Object.values(others.data.lists).flat(),
    ])
    const sorted = [...all].filter(
      (word) => (savedWords[word]?.status ?? 'unmarked') !== 'unmarked',
    ).length
    return { sorted, total: all.size }
  }, [list.data, savedWords, others.data])
  counts.unmarked = explored.filter(
    ({ word }) => statusOf(word) === 'unmarked',
  ).length

  const matches = query
    ? searchWords(words, query)
    : tab === 'unmarked'
      ? (group ? explored.slice(group.from - 1, group.to) : explored).filter(
          ({ word }) => statusOf(word) === tab,
        )
      : words.filter(({ word }) => statusOf(word) === tab)

  function pickTab(next: WordStatus) {
    if (next === 'unmarked' && tab !== 'unmarked') setFinding('list')
    setTab(next)
    setLimit(PAGE)
  }

  function open(word: string) {
    // Drawn first, so that focus goes to it and not to the backdrop.
    flushSync(() => setOpenWord(word))
    dialogRef.current?.showModal()
  }

  const marked = (entry: WordEntry, status: WordStatus): SavedWord => ({
    ...(savedWords?.[entry.word] ?? newSavedWord(entry, status)),
    status,
  })

  function sortBatch(known: WordEntry[], learn: WordEntry[]) {
    // In one request, so that a batch is saved whole or not at all.
    save.mutate(
      [
        ...known.map((entry) => marked(entry, 'known')),
        ...learn.map((entry) => marked(entry, 'learning')),
      ],
      // The words come back by themselves then, so there is nothing to undo.
      { onError: () => setUndo(null) },
    )
    setUndo({ known, learn })
  }

  function undoBatch() {
    if (!undo) return
    // Only the mark goes back; a note added since stays.
    save.mutate(
      [...undo.known, ...undo.learn].map((entry) => marked(entry, 'unmarked')),
    )
    setUndo(null)
  }

  function mark(entry: WordEntry, status: WordStatus) {
    save.mutate(marked(entry, status))
  }

  const needsOthers =
    (listId !== 'general' || finding !== null) && tab === 'unmarked' && !query
  const isLoaded = list.data && savedWords && (!needsOthers || others.data)

  function renderList() {
    if (
      list.isLoadingError ||
      saved.isLoadingError ||
      (needsOthers && others.isLoadingError)
    ) {
      return (
        <ErrorAlert
          message="Couldn't load your words."
          onRetry={() => {
            if (list.isError) void list.refetch()
            if (saved.isError) void saved.refetch()
            if (others.isError) void others.refetch()
          }}
        />
      )
    }
    if (!list.data || !savedWords || (needsOthers && !others.data)) {
      return (
        <div className="space-y-3 py-2" role="status" aria-label="Loading">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="skeleton h-12 rounded-xl" />
          ))}
        </div>
      )
    }
    return (
      <>
        {query && matches.at(0)?.word !== query && (
          <button
            type="button"
            onClick={() => open(query)}
            className="btn btn-soft btn-primary btn-sm my-2 h-auto min-h-9 w-full py-2"
          >
            Look up “{query}”
          </button>
        )}
        {matches.length === 0 && !query && (
          <EmptyState icon={BookOpen} text={EMPTY[tab]}>
            {tab === 'learning' && (
              <button
                type="button"
                onClick={() => pickTab('unmarked')}
                className="btn btn-soft btn-primary h-10 rounded-xl"
              >
                Explore words
              </button>
            )}
          </EmptyState>
        )}
        {!query && tab === 'unmarked' && inBatches ? (
          <ExploreBatch
            entries={matches}
            size={batchSize}
            onDone={sortBatch}
            lastBatch={
              undo && { known: undo.known.length, learn: undo.learn.length }
            }
            onUndo={undoBatch}
            onOpen={open}
          />
        ) : (
          <ul className="divide-y divide-base-300">
            {matches.slice(0, limit).map((entry) => (
              <WordRow
                key={entry.word}
                entry={entry}
                status={statusOf(entry.word)}
                progress={
                  (tab === 'learning' || tab === 'later') && !query
                    ? progressOf(savedWords[entry.word] ?? { interval_days: 0 })
                    : undefined
                }
                onOpen={() => open(entry.word)}
                onMark={(status) => mark(entry, status)}
              />
            ))}
          </ul>
        )}
        {!(tab === 'unmarked' && inBatches && !query) &&
          matches.length > limit && (
            <button
              type="button"
              onClick={() => setLimit(limit + PAGE)}
              className="btn btn-ghost btn-sm btn-block mt-2"
            >
              Show more
            </button>
          )}
      </>
    )
  }

  return (
    <Page>
      <h1 className="sr-only">{names['vocabulary-builder']}</h1>

      {savedWords ? (
        <ReviewBanner saved={savedWords} />
      ) : (
        !saved.isLoadingError && <div className="skeleton h-32 rounded-2xl" />
      )}
      <LeaderboardCard />

      <Card as="section">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            if (query) open(query)
          }}
          className="relative"
        >
          <Search
            className="pointer-events-none absolute top-1/2 left-3 z-1 size-4 -translate-y-1/2 text-base-content/60"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search any English word"
            aria-label="Search words"
            autoComplete="off"
            autoCapitalize="none"
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setLimit(PAGE)
            }}
            className="input w-full rounded-xl h-11 border-0 bg-base-200 pl-9 text-base focus:outline-2 focus:outline-offset-0 focus:outline-primary/40"
          />
        </form>

        {!query && (
          <div className="mt-3">
            <Segmented
              label="Word lists"
              value={tab}
              onChange={pickTab}
              options={TABS.map(({ id, label }) => ({
                value: id,
                label: (
                  <>
                    {label}{' '}
                    {savedWords && list.data && (
                      <span className="block text-xs font-normal tabular-nums text-base-content/70">
                        {counts[id].toLocaleString('en-US')}
                      </span>
                    )}
                  </>
                ),
              }))}
            />
          </div>
        )}

        {!query && tab === 'unmarked' && (
          <div className="mt-3 space-y-3 rounded-xl bg-base-200 p-3">
            <WordListPicker
              listId={listId}
              sorted={sortedByList}
              distinct={distinct}
              onSelect={(id) => {
                setListId(id)
                saveListId(id)
                setGroupIndex(0)
                setFinding('group')
                setLimit(PAGE)
              }}
            />
            {groups.length > 0 && (
              <div
                role="group"
                aria-label="Words by how often they are used"
                className="grid grid-cols-3 gap-2"
              >
                {groups.map((value, i) => {
                  const total = value.to - value.from + 1
                  const sorted = explored
                    .slice(value.from - 1, value.to)
                    .filter(({ word }) => isSorted(word)).length
                  const isFinished = sorted === total
                  return (
                    <button
                      key={value.from}
                      type="button"
                      aria-pressed={i === groupIndex}
                      onClick={() => {
                        setGroupIndex(i)
                        setLimit(PAGE)
                      }}
                      className={`btn h-auto min-h-10 flex-col gap-0 rounded-xl px-1 py-1 text-xs font-medium tabular-nums shadow-none ${
                        i === groupIndex
                          ? 'border-primary text-base-content'
                          : isFinished
                            ? 'tint-border-success/40 text-base-content/70'
                            : 'border-base-300 text-base-content/70'
                      } ${
                        isFinished
                          ? 'tint-success/15'
                          : i === groupIndex
                            ? 'tint-primary/15'
                            : 'bg-base-100'
                      }`}
                    >
                      {value.from === 1
                        ? `First ${value.to}`
                        : `${value.from}–${value.to}`}{' '}
                      <span className="flex items-center gap-1 font-normal text-base-content/70">
                        {isFinished && (
                          <CircleCheck
                            className="size-3 text-success"
                            aria-hidden="true"
                          />
                        )}
                        {sorted}/{total}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
            <div
              className="grid grid-cols-2 gap-1 text-sm"
              role="group"
              aria-label="How to explore"
            >
              {VIEWS.map(({ batches, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={inBatches === batches}
                  onClick={() => {
                    setInBatches(batches)
                    localStorage.setItem(VIEW_KEY, batches ? 'batches' : 'list')
                  }}
                  className={`min-h-9 cursor-pointer rounded-xl transition-all duration-200 ${
                    inBatches === batches
                      ? 'bg-base-100 font-semibold text-primary shadow-xs'
                      : 'font-medium text-base-content/70'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {inBatches && (
              <BatchSizeSelect size={batchSize} onResize={setBatchSize} />
            )}
            {isLoaded && (
              <p className="text-xs tabular-nums text-base-content/70">
                {(current.size - counts.unmarked).toLocaleString('en-US')} of{' '}
                {current.size.toLocaleString('en-US')} sorted ·{' '}
                {explored
                  .filter(({ word }) => statusOf(word) === 'known')
                  .length.toLocaleString('en-US')}{' '}
                known
              </p>
            )}
          </div>
        )}

        {save.isError && (
          <div className="mt-3">
            <ErrorAlert
              message="Couldn't save. Please try again."
              onDismiss={save.reset}
            />
          </div>
        )}

        <div className="mt-2">{renderList()}</div>

        <p className="mt-3 border-t border-base-300 pt-3 text-xs text-base-content/60">
          Word lists from the{' '}
          <a
            href="https://www.newgeneralservicelist.com"
            target="_blank"
            rel="noreferrer"
            className="link"
          >
            New General Service List Project
          </a>{' '}
          by Browne, Culligan and Phillips; Medical by Chartrand and
          Dilenschneider (CC BY-SA 4.0). Some meanings are our own.
        </p>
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
            entry={words.find(({ word }) => word === openWord)}
            saved={savedWords?.[openWord]}
          />
        )}
      </Modal>
    </Page>
  )
}
