import { useQuery } from '@tanstack/react-query'

import { picturesQueryOptions, wikimediaQueryOptions } from '#/queries/pictures'
import { cartoonOf } from './cartoons'
import type { WordPicture } from './types'

/**
 * The pictures of a word: our cartoon if it has one, the user's saved one or
 * else the first from Unsplash, then one from Wikimedia Commons.
 */
export function useWordPictures(
  word: string,
  /** What to search for; null when nothing would fit. */
  scene: string | null,
  chosen: WordPicture | null,
  /** The user picked it just now, so it goes before the cartoon. */
  isJustChosen = false,
) {
  const unsplash = useQuery({
    ...picturesQueryOptions(scene),
    enabled: !chosen,
  })
  const { data: wikimedia } = useQuery(wikimediaQueryOptions(scene))

  const main = chosen ?? unsplash.data?.at(0) ?? null
  const second = wikimedia?.find(({ url }) => url !== main?.url)
  const cartoon = cartoonOf(word)
  // The user's own link was put there on purpose.
  const isOwn = !!chosen && !chosen.unsplash && !chosen.wikimedia
  return {
    /** The one to save with the word. */
    main,
    pictures: (isOwn || isJustChosen
      ? [main, cartoon, second]
      : [cartoon, main, second]
    ).filter((picture) => !!picture),
    // Waits for the first, so that the second does not jump aside for it.
    isLoading: !cartoon && !chosen && unsplash.isFetching,
  }
}
