import { describe, expect, it } from 'vitest'

import { checkAnswer } from '../vocabulary/check-answer'
import { hideWord } from '../vocabulary/hide-word'
import { nextDue, reviewQueue } from '../vocabulary/review-queue'
import {
  KNOWN_DAYS,
  formatWait,
  nextInterval,
  progressOf,
  review,
} from '../vocabulary/schedule'
import { newSavedWord } from '../vocabulary/types'
import type { SavedWord } from '../vocabulary/types'
import otherLists from '../vocabulary/other-lists.json'
import thaiMeanings from '../vocabulary/thai-meanings.json'
import wordList from '../vocabulary/word-list.json'
import { WORD_LISTS } from '../vocabulary/word-lists'
import {
  allWords,
  cleanQuery,
  groupsOf,
  searchWords,
} from '../vocabulary/words'
import { toDictionaryResult } from '#/queries/dictionary'
import { toWikimediaPictures } from '#/queries/wikimedia'

const now = new Date(2026, 11, 22, 15, 30)
const card = (word: string, changes: Partial<SavedWord> = {}): SavedWord => ({
  ...newSavedWord({ word, meaning: 'm' }, 'learning'),
  ...changes,
})
const inMinutes = (minutes: number) =>
  new Date(now.getTime() + minutes * 60_000).toISOString()

describe('schedule', () => {
  it('offers 1 minute, 1, 3 and 7 days for a new card', () => {
    const waits = (['again', 'hard', 'good', 'easy'] as const).map((rating) =>
      formatWait(nextInterval(card('a'), rating)),
    )
    expect(waits).toEqual(['1 min', '1 day', '3 days', '7 days'])
  })

  it('is due from the start of the local day', () => {
    const next = review(card('a'), 'good', now)
    expect(next.due_at).toBe(new Date(2026, 11, 25).toISOString())
    expect(next).toMatchObject({ interval_days: 3, reviews: 1, lapses: 0 })
  })

  it('waits longer after each good answer, up to a year', () => {
    let progress: SavedWord = card('a')
    const waits: number[] = []
    for (let i = 0; i < 8; i++) {
      progress = { ...progress, ...review(progress, 'good', now) }
      waits.push(progress.interval_days)
    }
    expect(waits.slice(0, 4)).toEqual([3, 8, 20, 50])
    expect(waits.at(-1)).toBe(365)
  })

  it('always orders the four waits, even at the lowest ease', () => {
    for (let days = 1; days < 200; days++) {
      const [hard, good, easy] = (['hard', 'good', 'easy'] as const).map(
        (rating) => nextInterval({ interval_days: days, ease: 1.3 }, rating),
      )
      expect(hard).toBeGreaterThan(days)
      expect(good).toBeGreaterThan(hard)
      expect(easy).toBeGreaterThan(good)
    }
  })

  it('starts a forgotten card again, sooner but not from zero', () => {
    const next = review(
      card('a', { interval_days: 50, reviews: 4 }),
      'again',
      now,
    )
    expect(next).toEqual({
      due_at: inMinutes(1),
      interval_days: 10,
      ease: 2.3,
      reviews: 5,
      lapses: 1,
    })
  })

  it('never takes a forgotten card for known, however long its wait was', () => {
    const next = review(card('a', { interval_days: 365 }), 'again', now)
    expect(next.interval_days).toBe(KNOWN_DAYS - 1)
  })

  it('does not hold a wrong first answer against a card', () => {
    const next = review(card('a'), 'again', now)
    expect(next).toMatchObject({ interval_days: 0, ease: 2.5, lapses: 0 })
  })

  it('reaches Known on the fourth good answer', () => {
    let progress: SavedWord = card('a')
    const known: boolean[] = []
    for (let i = 0; i < 4; i++) {
      progress = { ...progress, ...review(progress, 'good', now) }
      known.push(progress.interval_days >= KNOWN_DAYS)
    }
    expect(known).toEqual([false, false, false, true])
    expect(progressOf({ interval_days: 8 })).toBeCloseTo(8 / 21)
    expect(progressOf({ interval_days: 400 })).toBe(1)
  })

  it('never lets the ease fall below its floor', () => {
    const next = review(
      card('a', { interval_days: 5, ease: 1.35 }),
      'hard',
      now,
    )
    expect(next.ease).toBe(1.3)
  })
})

describe('reviewQueue', () => {
  const rank = (word: string) => ['new1', 'new2'].indexOf(word)

  it('gives due cards, then new ones, then cards due in a moment', () => {
    const words = {
      new2: card('new2'),
      new1: card('new1'),
      soon: card('soon', { due_at: inMinutes(1) }),
      later: card('later', { due_at: inMinutes(60) }),
      late: card('late', { due_at: inMinutes(-5) }),
      later2: card('oldest', { due_at: inMinutes(-500) }),
      known: card('known', { status: 'known' }),
      off: card('off', { status: 'unmarked' }),
    }
    expect(reviewQueue(words, now, rank).map((c) => c.word)).toEqual([
      'oldest',
      'late',
      'new1',
      'new2',
      'soon',
    ])
  })

  it('takes the Learn later words only when asked', () => {
    const words = {
      a: card('a'),
      b: card('b', { status: 'later', due_at: inMinutes(-5) }),
    }
    const names = (withLater?: boolean) =>
      reviewQueue(words, now, rank, withLater).map((c) => c.word)
    expect(names()).toEqual(['a'])
    expect(names(true)).toEqual(['b', 'a'])
    expect(nextDue(words)).toBeNull()
    expect(nextDue(words, true)?.toISOString()).toBe(inMinutes(-5))
  })

  it('finds the next due time of learning cards only', () => {
    expect(
      nextDue({
        a: card('a', { due_at: inMinutes(90) }),
        b: card('b', { due_at: inMinutes(10), status: 'known' }),
      })?.toISOString(),
    ).toBe(inMinutes(90))
    expect(nextDue({ a: card('a') })).toBeNull()
  })
})

describe('hideWord', () => {
  it.each([
    ['Achieve a goal by achieving it', 'achieve', '____ a goal by ____ it'],
    ['one who runs; running', 'run', 'one who ____; ____'],
    ['studies and studied', 'study', '____ and ____'],
    ['one (of something) already', 'a', 'one (of something) already'],
    ['to be alive', 'be', 'to ____ alive'],
    ['the category of a cat', 'cat', 'the category of a ____'],
    ['a (b) c++', 'c++', 'a (b) ____'],
  ])('%j without %j', (meaning, word, expected) => {
    expect(hideWord(meaning, word)).toBe(expected)
  })
})

describe('word list', () => {
  it('has every word once, with a meaning', () => {
    expect(wordList).toHaveLength(2809)
    expect(new Set(wordList.map(([word]) => word)).size).toBe(2809)
    expect(wordList.filter(([, meaning]) => !meaning)).toEqual([])
    expect(wordList[0][0]).toBe('the')
    // The server refuses a longer picture search.
    expect(wordList.filter(([, , scene]) => scene.length > 60)).toEqual([])
  })

  it.each(WORD_LISTS)(
    '$name has the size it states, in groups without overlap',
    ({ id, size }) => {
      const words =
        id === 'general' ? wordList.map(([word]) => word) : otherLists.lists[id]
      expect(words).toHaveLength(size)
      expect(new Set(words).size).toBe(size)
      // The database takes only these.
      expect(words.filter((w) => w !== cleanQuery(w) || w.length > 60)).toEqual(
        [],
      )

      const starts = groupsOf(size).map(({ from }) => from)
      const ends = groupsOf(size).map(({ to }) => to)
      expect(starts).toEqual([1, ...ends.slice(0, -1).map((to) => to + 1)])
      expect(ends.at(-1)).toBe(size)
    },
  )

  it('has a meaning for every word of the other lists', () => {
    const main = new Set(wordList.map(([word]) => word))
    const meanings: Partial<Record<string, string>> = otherLists.meanings
    expect(
      Object.values(otherLists.lists)
        .flat()
        .filter((word) => !main.has(word) && !meanings[word]),
    ).toEqual([])
  })

  it('has a Thai meaning, in Thai, for every word and no other', () => {
    const words = new Set([
      ...wordList.map(([word]) => word),
      ...Object.values(otherLists.lists).flat(),
    ])
    const thai: Partial<Record<string, string>> = thaiMeanings
    expect(
      [...words].filter((word) => !thai[word]?.match(/[\u0E00-\u0E7F]/)),
    ).toEqual([])
    expect(Object.keys(thai).filter((word) => !words.has(word))).toEqual([])
    // A user's own wording may be 500; these are kept short.
    expect(Object.values(thai).filter((t) => (t?.length ?? 0) > 120)).toEqual(
      [],
    )
  })

  it('shows each word once, with the user’s own before the other lists', () => {
    const entry = (word: string) => ({
      word,
      meaning: '',
      rank: null,
      scene: word,
    })
    const saved = {
      yoga: card('yoga'),
      zinc: card('zinc', { status: 'unmarked' }),
      the: card('the'),
    }
    const others = ['the', 'zinc', 'yoga'].map(entry)
    expect(
      allWords([entry('the')], others, saved).map((e) => [e.word, e.meaning]),
    ).toEqual([
      ['the', ''],
      ['yoga', 'm'],
      ['zinc', ''],
    ])
  })

  it('searches with exact and starting matches first', () => {
    const entries = ['part', 'art', 'article', 'dog'].map((word, i) => ({
      word,
      meaning: '',
      rank: i + 1,
      scene: word,
    }))
    expect(searchWords(entries, 'art').map((e) => e.word)).toEqual([
      'art',
      'article',
      'part',
    ])
    expect(cleanQuery('  Give   UP ')).toBe('give up')
  })
})

describe('toDictionaryResult', () => {
  const sense = (definition: string, tags: string[] = []) => ({
    definition,
    tags,
    examples: ['An example.'],
  })

  it('keeps current meanings, three for each part of speech', () => {
    const result = toDictionaryResult({
      entries: [
        {
          partOfSpeech: 'verb',
          pronunciations: [{ type: 'ipa', text: '/x/' }],
          senses: [sense('old', ['obsolete']), sense('1'), sense('2')],
        },
        { partOfSpeech: 'verb', senses: [sense('3'), sense('4')] },
      ],
      source: { url: 'https://en.wiktionary.org/wiki/x' },
    })
    expect(result?.phonetic).toBe('/x/')
    expect(result?.parts).toHaveLength(1)
    expect(result?.parts[0].senses.map((s) => s.meaning)).toEqual([
      '1',
      '2',
      '3',
    ])
  })

  it('tells an unknown word from a broken response', () => {
    expect(toDictionaryResult({ entries: [] })).toBeNull()
    expect(() => toDictionaryResult({ error: 'x' })).toThrow()
  })

  it('never links to an unsafe address', () => {
    const result = toDictionaryResult({
      entries: [{ partOfSpeech: 'noun', senses: [sense('1')] }],
      source: { url: 'javascript:alert(1)' },
    })
    expect(result?.sourceUrl).toBe('https://en.wiktionary.org')
  })
})

describe('toWikimediaPictures', () => {
  const page = (index: number, changes: Record<string, unknown> = {}) => ({
    index,
    imageinfo: [
      {
        thumburl: `https://thumb.wikimedia.org/${index}.jpg`,
        descriptionurl: 'https://commons.wikimedia.org/wiki/File:A.jpg',
        width: 600,
        height: 400,
        ...changes,
      },
    ],
  })

  it('keeps the best three that fit a card, in order', () => {
    const pictures = toWikimediaPictures([
      page(5),
      page(2, { width: 9000 }),
      page(1, { thumburl: 'https://evil.example/x.jpg' }),
      page(3, { descriptionurl: 'javascript:alert(1)' }),
      page(4),
      page(7),
      page(6),
      { index: 0 },
      null,
    ])
    expect(pictures.map(({ url }) => url.slice(-5))).toEqual([
      '4.jpg',
      '5.jpg',
      '6.jpg',
    ])
    expect(pictures[0].wikimedia?.author).toBe('unknown author')
  })
})

describe('checkAnswer', () => {
  it.each([
    ['harvest', 'harvest', 'right'],
    ['  Harvest ', 'harvest', 'right'],
    ['harvst', 'harvest', 'close'],
    ['harvesst', 'harvest', 'close'],
    ['hravest', 'harvest', 'wrong'],
    ['cat', 'car', 'wrong'],
    ['', 'harvest', 'wrong'],
    ['blood  pressure', 'blood pressure', 'right'],
    ['o’clock', "o'clock", 'right'],
    ['resume', 'résumé', 'right'],
  ] as const)('%j for %j is %s', (typed, word, expected) => {
    expect(checkAnswer(typed, word)).toBe(expected)
  })
})
