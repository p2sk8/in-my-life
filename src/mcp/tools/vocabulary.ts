import { z } from 'zod'

import {
  loadOtherLists,
  loadThaiMeanings,
  loadWordList,
} from '#/components/vocabulary/load-words'
import { nextDue, reviewQueue } from '#/components/vocabulary/review-queue'
import { progressOf } from '#/components/vocabulary/schedule'
import { newSavedWord } from '#/components/vocabulary/types'
import type { SavedWord, WordEntry } from '#/components/vocabulary/types'
import { WORD_LISTS } from '#/components/vocabulary/word-lists'
import {
  allWords,
  cleanQuery,
  searchWords,
} from '#/components/vocabulary/words'
import { fetchSavedWords } from '#/lib/fetch-saved-words'
import { CHANGES, READS, ToolError, answer } from '../tool'
import type { ToolContext } from '../tool'

const statusSchema = z
  .enum(['learning', 'later', 'known', 'unmarked'])
  .describe('`later`: to learn, but not now. `unmarked`: not sorted yet.')
const wordSchema = z.string().trim().min(1).max(60)

const [firstList, ...otherLists] = WORD_LISTS.map(({ id }) => id)

export function addVocabularyTools({ server, db }: ToolContext) {
  async function load() {
    const [list, others, thai, saved] = await Promise.all([
      loadWordList(),
      loadOtherLists(),
      loadThaiMeanings(),
      fetchSavedWords(db),
    ])
    const words = allWords(list, others.words, saved)
    return { list, lists: others.lists, thai, saved, words }
  }

  const show = (
    { word, meaning, rank }: WordEntry,
    saved: SavedWord | undefined,
    thai: string | undefined,
  ) => ({
    word,
    meaning: meaning || saved?.meaning || '',
    thai: saved?.thai ?? thai ?? null,
    rank,
    status: saved?.status ?? 'unmarked',
    note: saved?.note ?? null,
    percent_to_known: saved ? Math.round(progressOf(saved) * 100) : 0,
    next_review: saved?.due_at ?? null,
  })

  async function save(rows: SavedWord[]) {
    const { error } = await db
      .from('vocabulary_words')
      .upsert(rows, { onConflict: 'user_id,word' })
    if (error) throw error
  }

  server.registerTool(
    'find_words',
    {
      title: 'Find words',
      description:
        'English words with English and Thai meanings, and how the user has sorted them. Search, or go through a list, most used first. Use `offset` for more.',
      annotations: READS,
      inputSchema: z.object({
        search: wordSchema.optional().describe('Part of a word'),
        status: statusSchema.optional(),
        list: z
          .enum([firstList, ...otherLists])
          .optional()
          .describe('A word list; `general` has the most used words'),
        offset: z.number().int().min(0).default(0),
        limit: z.number().int().min(1).max(100).default(25),
      }),
    },
    ({ search, status, list: listId, offset, limit }) =>
      answer(async () => {
        const { list, lists, thai, saved, words } = await load()
        let found = words
        if (listId === 'general') found = list
        else if (listId) {
          const byWord = new Map(words.map((entry) => [entry.word, entry]))
          found = lists[listId].flatMap((word) => byWord.get(word) ?? [])
        }
        if (status) {
          found = found.filter(
            ({ word }) => (saved[word]?.status ?? 'unmarked') === status,
          )
        }
        if (search) found = searchWords(found, cleanQuery(search))
        return {
          total: found.length,
          words: found
            .slice(offset, offset + limit)
            .map((entry) => show(entry, saved[entry.word], thai[entry.word])),
        }
      }),
  )

  server.registerTool(
    'review_status',
    {
      title: 'Check vocabulary progress',
      description:
        'How many words are in each list, and which are due for review now. Reviews themselves are done in the app.',
      annotations: READS,
      inputSchema: z.object({}),
    },
    () =>
      answer(async () => {
        const { list, saved } = await load()
        const ranks = new Map(list.map(({ word, rank }) => [word, rank ?? 0]))
        const due = reviewQueue(
          saved,
          new Date(),
          (word) => ranks.get(word) ?? Infinity,
        )
        const count = (status: SavedWord['status']) =>
          Object.values(saved).filter((word) => word?.status === status).length
        return {
          learning: count('learning'),
          later: count('later'),
          known: count('known'),
          due_now: due.length,
          due_words: due.slice(0, 25).map(({ word }) => word),
          next_review: nextDue(saved)?.toISOString() ?? null,
        }
      }),
  )

  server.registerTool(
    'mark_words',
    {
      title: 'Sort words',
      description:
        'Puts words in Learning, Later or Known, or takes them off all lists. Review history is kept. A word that find_words does not know needs a short English `meaning`.',
      annotations: CHANGES,
      inputSchema: z.object({
        status: statusSchema,
        words: z
          .array(
            z.object({
              word: wordSchema,
              meaning: z.string().trim().min(1).max(1000).optional(),
            }),
          )
          .min(1)
          .max(50),
      }),
    },
    ({ status, words: wanted }) =>
      answer(async () => {
        const { saved, words } = await load()
        const known = new Map(words.map((entry) => [entry.word, entry.meaning]))
        const rows = new Map<string, SavedWord>()
        for (const { word: text, meaning } of wanted) {
          const word = cleanQuery(text)
          const row = saved[word]
          const about = known.get(word) || meaning
          if (!row && !about) {
            throw new ToolError(
              `"${word}" is not in the word lists. Give its meaning to add it. Nothing was saved.`,
            )
          }
          rows.set(
            word,
            row
              ? { ...row, status }
              : newSavedWord({ word, meaning: about ?? '' }, status),
          )
        }
        await save([...rows.values()])
        return { status, saved: [...rows.keys()] }
      }),
  )

  server.registerTool(
    'set_word_note',
    {
      title: 'Write a word’s note',
      description:
        'Replaces the user’s note on a word, shown on the back of its card. Read the old one with find_words first. An empty note takes it off.',
      annotations: CHANGES,
      inputSchema: z.object({
        word: wordSchema,
        note: z.string().trim().max(1000),
      }),
    },
    ({ word: text, note }) =>
      answer(async () => {
        const { saved, words } = await load()
        const word = cleanQuery(text)
        const entry = words.find((other) => other.word === word)
        const row = saved[word] ?? (entry && newSavedWord(entry, 'unmarked'))
        if (!row) {
          throw new ToolError(
            `"${word}" is not in the word lists. Add it with mark_words first.`,
          )
        }
        await save([{ ...row, note: note || null }])
        return { word, note: note || null }
      }),
  )
}
