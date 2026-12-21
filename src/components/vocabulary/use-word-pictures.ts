import { useQuery } from '@tanstack/react-query'

import { picturesQueryOptions, wikimediaQueryOptions } from '#/queries/pictures'
import type { WordPicture } from './types'

/**
 * The two pictures of a word: the user's saved one or else the first from
 * Unsplash, then one from Wikimedia Commons.
 */
export function useWordPictures(
  /** What to search for; null when nothing would fit. */
  scene: string | null,
  chosen: WordPicture | null,
) {
  const unsplash = useQuery({
    ...picturesQueryOptions(scene),
    enabled: !chosen,
  })
  const { data: wikimedia } = useQuery(wikimediaQueryOptions(scene))

  const main = chosen ?? unsplash.data?.at(0) ?? null
  const second = wikimedia?.find(({ url }) => url !== main?.url)
  return {
    /** The one to save with the word. */
    main,
    pictures: [main, second].filter((picture) => !!picture),
    // Waits for the first, so that the second does not jump aside for it.
    isLoading: !chosen && unsplash.isFetching,
  }
}
