import { useQuery } from '@tanstack/react-query'
import { Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { useAppNames } from '#/components/app-names/app-names-provider'
import { ErrorAlert } from '#/components/error-alert'
import { Modal } from '#/components/modal'
import {
  otherListsQueryOptions,
  savedWordsQueryOptions,
  useSaveWord,
  wordListQueryOptions,
} from '#/queries/vocabulary'
import { ReviewBanner } from './review-banner'
import { newSavedWord } from './types'
import type { SavedWord, WordEntry, WordStatus } from './types'
import { ExploreBatch, savedBatchSize } from './explore-batch'
import { WordListPicker } from './word-list-picker'
import { WORD_LISTS, saveListId, savedListId } from './word-lists'
import type { WordListId } from './word-lists'
import { WordDetails } from './word-modal'
import { progressOf } from './schedule'
import { WordRow } from './word-row'
import { TABS, allWords, cleanQuery, groupsOf, searchWords } from './words'

const PAGE = 50
const VIEW_KEY = 'vocabulary-explore-view'
const copyOf = (row: SavedWord | undefined) => row && { ...row }
const NONE: WordEntry[] = []

const EMPTY: Record<WordStatus, string> = {
  unmarked: 'You have sorted all of these. Pick another group or list.',
  learning: 'No words here yet. Add some from Explore, or search.',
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
  const [text, setText] = useState('')
  const [limit, setLimit] = useState(PAGE)
  const [openWord, setOpenWord] = useState<string | null>(null)
  /** Explore shows five words to sort at a time, or the whole list. */
  const [inBatches, setInBatches] = useState(true)
  const [batchSize, setBatchSize] = useState(5)
  /** The words of the last batch as they were, to undo it. */
  const [undo, setUndo] = useState<{
    rows: { word: string; before: SavedWord | undefined; entry: WordEntry }[]
    known: number
    learn: number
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
    setTab(next)
    setLimit(PAGE)
  }

  function open(word: string) {
    // Drawn first, so that focus goes to it and not to the backdrop.
    flushSync(() => setOpenWord(word))
    dialogRef.current?.showModal()
  }

  function sortBatch(known: WordEntry[], learn: WordEntry[]) {
    const all = [...known, ...learn]
    setUndo({
      rows: all.map((entry) => ({
        word: entry.word,
        // A copy, as it is, whatever happens to the cached row.
        before: copyOf(savedWords?.[entry.word]),
        entry,
      })),
      known: known.length,
      learn: learn.length,
    })
    for (const entry of known) mark(entry, 'known')
    for (const entry of learn) mark(entry, 'learning')
  }

  function undoBatch() {
    if (!undo) return
    for (const { word, before, entry } of undo.rows) {
      const row = savedWords?.[word] ?? newSavedWord(entry, 'unmarked')
      // A row that was there keeps everything it had; a new one goes back to unsorted.
      save.mutate(before ?? { ...row, status: 'unmarked' })
    }
    setUndo(null)
  }

  function mark(entry: WordEntry, status: WordStatus) {
    save.mutate({
      ...(savedWords?.[entry.word] ?? newSavedWord(entry, status)),
      status,
    })
  }

  function renderList() {
    const needsOthers = listId !== 'general' && tab === 'unmarked' && !query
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
          <div className="space-y-3 py-6 text-center">
            <p className="text-sm text-base-content/70">{EMPTY[tab]}</p>
            {tab === 'learning' && (
              <button
                type="button"
                onClick={() => pickTab('unmarked')}
                className="btn btn-soft btn-primary btn-sm"
              >
                Explore words
              </button>
            )}
          </div>
        )}
        {!query && tab === 'unmarked' && (
          <p className="mt-2 text-xs tabular-nums text-base-content/70">
            {(current.size - counts.unmarked).toLocaleString('en-US')} of{' '}
            {current.size.toLocaleString('en-US')} sorted ·{' '}
            {explored
              .filter(({ word }) => statusOf(word) === 'known')
              .length.toLocaleString('en-US')}{' '}
            known
          </p>
        )}
        {!query && tab === 'unmarked' && (
          <div
            role="group"
            aria-label="How to explore"
            className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-base-200 p-1 text-sm"
          >
            {[
              { batches: true, label: 'In batches' },
              { batches: false, label: 'Whole list' },
            ].map(({ batches, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={inBatches === batches}
                onClick={() => {
                  setInBatches(batches)
                  localStorage.setItem(VIEW_KEY, batches ? 'batches' : 'list')
                }}
                className={`cursor-pointer rounded-lg py-1.5 font-medium transition-all duration-200 ${
                  inBatches === batches
                    ? 'bg-base-100 text-base-content shadow-xs'
                    : 'text-base-content/70'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        {!query && tab === 'unmarked' && inBatches ? (
          <ExploreBatch
            entries={matches}
            size={batchSize}
            onResize={setBatchSize}
            onDone={sortBatch}
            lastBatch={undo}
            onUndo={undoBatch}
          />
        ) : (
          <ul className="divide-y divide-base-200">
            {matches.slice(0, limit).map((entry) => (
              <WordRow
                key={entry.word}
                entry={entry}
                status={statusOf(entry.word)}
                progress={
                  tab === 'learning' && !query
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
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-6 md:py-8">
      <h1 className="sr-only">{names['vocabulary-builder']}</h1>

      {savedWords ? (
        <ReviewBanner saved={savedWords} />
      ) : (
        !saved.isLoadingError && <div className="skeleton h-20 rounded-2xl" />
      )}

      <section className="rounded-2xl border border-base-200 bg-base-100 p-4 shadow-xs md:p-5">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            if (query) open(query)
          }}
          className="relative"
        >
          <Search
            className="pointer-events-none absolute top-1/2 left-3 z-1 size-4 -translate-y-1/2 text-base-content/50"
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
            className="input w-full rounded-xl border-0 bg-base-200 pl-9 text-base focus:outline-2 focus:outline-offset-0 focus:outline-primary/40"
          />
        </form>

        {!query && (
          <div
            role="group"
            aria-label="Word lists"
            className="mt-3 grid grid-cols-3 gap-1"
          >
            {TABS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === tab}
                onClick={() => pickTab(id)}
                className={`cursor-pointer rounded-xl py-2 text-sm font-medium transition-all duration-200 active:scale-95 ${
                  id === tab
                    ? 'tint-primary/15 text-base-content'
                    : 'text-base-content/70 hover:bg-base-200'
                }`}
              >
                {label}{' '}
                {savedWords && list.data && (
                  <span className="block text-xs tabular-nums text-base-content/70">
                    {counts[id].toLocaleString('en-US')}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {!query && tab === 'unmarked' && (
          <WordListPicker
            listId={listId}
            sorted={sortedByList}
            onSelect={(id) => {
              setListId(id)
              saveListId(id)
              setGroupIndex(0)
              setLimit(PAGE)
            }}
          />
        )}

        {!query && tab === 'unmarked' && groups.length > 0 && (
          <div
            role="group"
            aria-label="Words by how often they are used"
            className="mt-3 grid grid-cols-3 gap-2"
          >
            {groups.map((value, i) => (
              <button
                key={value.from}
                type="button"
                aria-pressed={i === groupIndex}
                onClick={() => {
                  setGroupIndex(i)
                  setLimit(PAGE)
                }}
                className={`btn btn-sm h-auto flex-col gap-0 rounded-xl px-1 py-1 font-medium tabular-nums shadow-none ${
                  i === groupIndex
                    ? 'tint-border-primary/40 tint-primary/15 text-base-content'
                    : 'border-base-300 bg-base-100 text-base-content/70'
                }`}
              >
                {value.from === 1
                  ? `First ${value.to}`
                  : `${value.from}–${value.to}`}{' '}
                <span className="text-xs font-normal text-base-content/70">
                  {
                    explored
                      .slice(value.from - 1, value.to)
                      .filter(({ word }) => isSorted(word)).length
                  }
                  /{value.to - value.from + 1}
                </span>
              </button>
            ))}
          </div>
        )}

        {save.isError && (
          <div className="mt-3">
            <ErrorAlert
              message="Couldn't save that word. Please try again."
              onDismiss={save.reset}
            />
          </div>
        )}

        <div className="mt-2">{renderList()}</div>

        <p className="mt-3 border-t border-base-200 pt-3 text-xs text-base-content/60">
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
      </section>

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
    </div>
  )
}
