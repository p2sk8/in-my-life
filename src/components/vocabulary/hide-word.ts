const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** The word with its common endings, as a pattern. */
function forms(word: string): string {
  const exact = escape(word)
  // Endings on "a" or "be" would match unrelated words.
  if (word.length < 3) return exact
  const last = word.slice(-1)
  const stem = escape(word.slice(0, -1))
  const options = [`${exact}(?:s|es|d|ed|ing|er|ers|ly|'s)?`]
  if (last === 'e') options.push(`${stem}(?:ing|ed|er|ers|ion|ions)`)
  else if (last === 'y') options.push(`${stem}(?:ies|ied|ier|ily)`)
  else options.push(`${exact}${escape(last)}(?:ed|ing|er|ers)`)
  return options.join('|')
}

/** Blanks out the word where its own meaning gives it away. */
export const hideWord = (meaning: string, word: string) =>
  meaning.replace(
    new RegExp(
      `(?<![\\p{L}\\p{N}])(?:${forms(word)})(?![\\p{L}\\p{N}])`,
      'giu',
    ),
    '____',
  )
