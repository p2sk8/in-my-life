import { queryOptions } from '@tanstack/react-query'

export interface DictionarySense {
  meaning: string
  example: string | null
}

export interface DictionaryResult {
  phonetic: string | null
  parts: { partOfSpeech: string; senses: DictionarySense[] }[]
  /** The word's Wiktionary page, to credit. */
  sourceUrl: string
}

const SENSES_SHOWN = 3
const OUTDATED = ['obsolete', 'archaic', 'dated', 'rare', 'historical']

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null
const records = (value: unknown) =>
  Array.isArray(value) ? value.filter(isRecord) : []
const strings = (value: unknown) =>
  Array.isArray(value) ? value.filter((v) => typeof v === 'string') : []

/** Null when the dictionary does not have the word. */
export function toDictionaryResult(body: unknown): DictionaryResult | null {
  if (!isRecord(body) || !Array.isArray(body.entries)) {
    throw new Error('Unexpected dictionary response')
  }
  const entries = records(body.entries)
  const parts = new Map<string, DictionarySense[]>()
  for (const entry of entries) {
    const all = records(entry.senses).filter(
      (sense) => typeof sense.definition === 'string' && sense.definition,
    )
    const current = all.filter(
      (sense) => !strings(sense.tags).some((tag) => OUTDATED.includes(tag)),
    )
    const partOfSpeech = String(entry.partOfSpeech ?? '')
    const senses = parts.get(partOfSpeech) ?? []
    for (const sense of current.length > 0 ? current : all) {
      if (senses.length === SENSES_SHOWN) break
      senses.push({
        meaning: String(sense.definition),
        example: strings(sense.examples).at(0) ?? null,
      })
    }
    if (senses.length > 0) parts.set(partOfSpeech, senses)
  }
  if (parts.size === 0) return null

  const phonetic = entries
    .flatMap((entry) => records(entry.pronunciations))
    .find((p) => p.type === 'ipa' && typeof p.text === 'string')?.text
  const url = isRecord(body.source) ? body.source.url : undefined
  return {
    phonetic: typeof phonetic === 'string' ? phonetic : null,
    parts: [...parts].map(([partOfSpeech, senses]) => ({
      partOfSpeech,
      senses,
    })),
    sourceUrl:
      typeof url === 'string' && url.startsWith('https://')
        ? url
        : 'https://en.wiktionary.org',
  }
}

/** Empty when there is none. */
export const firstMeaning = (result: DictionaryResult | null | undefined) =>
  result?.parts[0].senses[0].meaning ?? ''

/** Free, no key, 1,000 requests an hour: https://freedictionaryapi.com */
export const dictionaryQueryOptions = (word: string) =>
  queryOptions({
    queryKey: ['dictionary', word],
    queryFn: async () => {
      const response = await fetch(
        `https://freedictionaryapi.com/api/v1/entries/en/${encodeURIComponent(word)}`,
        { signal: AbortSignal.timeout(10_000) },
      )
      if (response.status === 404) return null
      if (!response.ok) throw new Error(`Dictionary: ${response.status}`)
      return toDictionaryResult(await response.json())
    },
    staleTime: Infinity,
    retry: 1,
    networkMode: 'always',
  })
