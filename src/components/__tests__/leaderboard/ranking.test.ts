import { describe, expect, it } from 'vitest'

import {
  compareKnown,
  inListOrder,
  nextStep,
  ordinal,
} from '../../vocabulary/leaderboard/ranking'
import type { Learner } from '../../vocabulary/leaderboard/ranking'
import { newSavedWord } from '../../vocabulary/types'
import type { WordStatus } from '../../vocabulary/types'

const learner = (nickname: string, known: number, is_me = false): Learner => ({
  id: nickname,
  nickname,
  known,
  is_me,
  rank: 1,
  learning: 0,
  later: 0,
  learners: 3,
})
const saved = (word: string, status: WordStatus) =>
  newSavedWord({ word, meaning: '' }, status)

describe('Leaderboard ranking', () => {
  it('writes places in words', () => {
    expect([1, 2, 3, 4, 11, 12, 13, 21, 102, 111, 1003].map(ordinal)).toEqual(
      '1st 2nd 3rd 4th 11th 12th 13th 21st 102nd 111th 1,003rd'.split(' '),
    )
  })

  it('says what it takes to move up', () => {
    const me = learner('Me', 10, true)
    const step = (...others: Learner[]) =>
      nextStep(
        [...others, me].sort((a, b) => b.known - a.known),
        me,
      )
    expect(step(learner('A', 30), learner('B', 12))).toBe(
      '3 more words to pass B',
    )
    expect(step(learner('A', 11), learner('B', 10))).toBe(
      '2 more words to pass A',
    )
    expect(step(learner('A', 10))).toBe('You share the lead')
    expect(step(learner('A', 9))).toBe('You are in the lead')
    expect(nextStep([me], { ...me, learners: 1 })).toBe(
      'Nobody else is here yet',
    )
  })

  it('compares Known words only', () => {
    const mine = {
      be: saved('be', 'known'),
      and: saved('and', 'known'),
      spite: saved('spite', 'learning'),
    }
    expect(compareKnown(mine, ['be', 'spite', 'wary'])).toEqual({
      onlyThem: ['spite', 'wary'],
      onlyYou: ['and'],
      both: ['be'],
    })
  })

  it('puts the most used words first and unknown ones last', () => {
    const entries = ['the', 'be', 'and'].map((word) => ({
      word,
      meaning: '',
      rank: null,
      scene: null,
    }))
    expect(inListOrder(['zed', 'and', 'abc', 'the'], entries)).toEqual([
      'the',
      'and',
      'abc',
      'zed',
    ])
  })
})
