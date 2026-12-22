/** `later` is for words to learn, but not now: reviews leave them out. */
export type WordStatus = 'known' | 'learning' | 'later' | 'unmarked'

export interface WordPicture {
  url: string
  alt: string
  // Whom to credit; neither for the user's own links.
  unsplash?: {
    photographer: string
    photographer_url: string
    page_url: string
    /** Unsplash asks for a request here when a picture is chosen. */
    download_url: string
  }
  wikimedia?: { author: string; license: string; page_url: string }
  /** Drawn for the app; never saved with a word. */
  isCartoon?: true
}

/** A row of `vocabulary_words`: only words the user has marked have one. */
export interface SavedWord {
  word: string
  /** `unmarked` keeps the review history of a word taken off every list. */
  status: WordStatus
  meaning: string
  image: WordPicture | null
  /** Null until the first review. */
  due_at: string | null
  interval_days: number
  ease: number
  reviews: number
  lapses: number
  /** The user's own Thai meaning, which wins over the app's. */
  thai: string | null
  /** The user's own note on the word. */
  note: string | null
}

export type SavedWords = Partial<Record<string, SavedWord>>

/** A word to show, from the frequency list, the user's own, or both. */
export interface WordEntry {
  word: string
  meaning: string
  /** Place in the main list, from 1; null when not on it. */
  rank: number | null
  /** What to search for to picture its meaning; null when nothing would fit. */
  scene: string | null
}

export const newSavedWord = (
  { word, meaning }: Pick<WordEntry, 'word' | 'meaning'>,
  status: WordStatus,
): SavedWord => ({
  word,
  status,
  meaning,
  image: null,
  due_at: null,
  interval_days: 0,
  ease: 2.5,
  reviews: 0,
  lapses: 0,
  thai: null,
  note: null,
})
