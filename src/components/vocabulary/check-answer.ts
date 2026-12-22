import { cleanQuery } from './words'

export type AnswerCheck = 'right' | 'close' | 'wrong'

/** Letters to add, remove or change to turn one word into the other. */
function editDistance(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const current = [i]
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      )
    }
    previous = current
  }
  return previous[b.length]
}

/** One letter off counts as close, except in short words, where it is another word. */
export function checkAnswer(typed: string, word: string): AnswerCheck {
  const answer = cleanQuery(typed)
  if (answer === word) return 'right'
  if (answer && word.length >= 4 && editDistance(answer, word) === 1) {
    return 'close'
  }
  return 'wrong'
}
