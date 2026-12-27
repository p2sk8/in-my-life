import type { SavedWords, WordEntry } from '../types'

/** A row of `vocabulary_leaderboard()`. */
export interface Learner {
  id: string
  nickname: string
  /** Shared by people with as many Known words. */
  rank: number
  known: number
  learning: number
  later: number
  is_me: boolean
  /** Everyone on the leaderboard, also those not in the answer. */
  learners: number
}

/** The answer of `learner_words()`. */
export interface LearnerWords {
  known: string[]
  learning: string[]
  later: string[]
}

/** The same limits as in `sql/leaderboard.sql`. */
export const MIN_NICKNAME = 2
export const MAX_NICKNAME = 20

export const cleanNickname = (text: string) => text.trim().replace(/\s+/g, ' ')

export function ordinal(n: number): string {
  const tens = n % 100
  const suffix =
    tens >= 11 && tens <= 13 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')
  return `${n.toLocaleString('en-US')}${suffix}`
}

/** What it takes to move up. */
export function nextStep(board: Learner[], me: Learner): string {
  if (me.learners === 1) return 'Nobody else is here yet'
  // The nearest one ahead, as the rows go from most to fewest words.
  const ahead = board.filter(({ known }) => known > me.known).at(-1)
  if (!ahead) {
    return board.some(({ is_me, known }) => !is_me && known === me.known)
      ? 'You share the lead'
      : 'You are in the lead'
  }
  const more = ahead.known - me.known + 1
  return `${more.toLocaleString('en-US')} more word${more === 1 ? '' : 's'} to pass ${ahead.nickname}`
}

/** The Known words of two people, by who knows them. */
export function compareKnown(mine: SavedWords, theirs: string[]) {
  const their = new Set(theirs)
  const isMine = (word: string) => mine[word]?.status === 'known'
  return {
    onlyThem: theirs.filter((word) => !isMine(word)),
    onlyYou: Object.keys(mine).filter(
      (word) => isMine(word) && !their.has(word),
    ),
    both: theirs.filter(isMine),
  }
}

/** Most used words first; those on no list last, by name. */
export function inListOrder(words: string[], entries: WordEntry[]): string[] {
  const place = new Map(entries.map(({ word }, i) => [word, i]))
  const of = (word: string) => place.get(word) ?? Infinity
  return [...words].sort((a, b) =>
    of(a) === of(b) ? a.localeCompare(b) : of(a) - of(b),
  )
}
