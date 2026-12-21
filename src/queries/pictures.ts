import { queryOptions } from '@tanstack/react-query'

import type { WordPicture } from '#/components/vocabulary/types'
import { reportPictureUse, searchPictures } from '#/lib/unsplash'
import { supabase } from '#/utils/supabase'
import { searchWikimedia } from './wikimedia'

type Source = 'unsplash' | 'wikimedia'

/** Links saved the first time anyone searched for this. */
async function savedPictures(
  scene: string,
  source: Source,
): Promise<WordPicture[] | null> {
  const { data } = await supabase
    .from('word_pictures')
    .select('pictures')
    .eq('scene', scene)
    .eq('source', source)
    .maybeSingle()
  return data ? (data.pictures as WordPicture[]) : null
}

async function loadWikimedia(scene: string): Promise<WordPicture[]> {
  const saved = await savedPictures(scene, 'wikimedia')
  if (saved) return saved
  const pictures = await searchWikimedia(scene)
  if (pictures.length > 0) {
    // For everyone. When it fails, the next visit searches again.
    await supabase
      .from('word_pictures')
      .upsert(
        { scene, source: 'wikimedia', pictures },
        { onConflict: 'scene,source', ignoreDuplicates: true },
      )
  }
  return pictures
}

/** Empty when there are none, no key is set up, or `scene` is null. */
export const picturesQueryOptions = (scene: string | null) =>
  queryOptions({
    queryKey: ['pictures', scene],
    queryFn: async () =>
      scene === null
        ? []
        : ((await savedPictures(scene, 'unsplash')) ??
          // Saves what it finds too, on the server, where the key is.
          (await searchPictures({ data: scene }))),
    // Few requests are allowed per hour, so never ask twice.
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
  })

/** Searched from the browser: Wikimedia needs no key. */
export const wikimediaQueryOptions = (scene: string | null) =>
  queryOptions({
    queryKey: ['wikimedia', scene],
    queryFn: () => (scene === null ? [] : loadWikimedia(scene)),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: 1,
    retryDelay: 5000,
  })

/** Nothing depends on it, so a failure is ignored. */
export function reportPicture({ unsplash }: WordPicture) {
  if (!unsplash) return
  void reportPictureUse({ data: unsplash.download_url }).catch(() => {})
}
