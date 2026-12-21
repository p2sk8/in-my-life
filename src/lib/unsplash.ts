import { createServerFn } from '@tanstack/react-start'

import type { WordPicture } from '#/components/vocabulary/types'
import { createServerSupabase } from '../utils/supabase-server'

const API = 'https://api.unsplash.com'
const MAX_QUERY = 60

interface UnsplashPhoto {
  alt_description: string | null
  urls: { small: string }
  links: { html: string; download_location: string }
  user: { name: string; links: { html: string } }
}

/** Unsplash asks for this on every link back. */
const credit = (url: string) =>
  `${url}?utm_source=in_my_life&utm_medium=referral`

/** A secret on the server only; without it the app has no pictures. */
async function ask(url: string) {
  const key = process.env.UNSPLASH_ACCESS_KEY
  if (!key) return null
  // The key allows 50 requests an hour, so keep it for signed-in users.
  const { data } = await createServerSupabase().auth.getUser()
  if (!data.user) throw new Error('Sign in to see pictures')
  const response = await fetch(url, {
    headers: { Authorization: `Client-ID ${key}`, 'Accept-Version': 'v1' },
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) throw new Error(`Unsplash: ${response.status}`)
  return response
}

function text(value: unknown, maxLength: number): string {
  if (typeof value !== 'string' || !value || value.length > maxLength) {
    throw new Error('Invalid input')
  }
  return value
}

/** Null without a key. */
async function findPhotos(query: string): Promise<UnsplashPhoto[] | null> {
  const params = new URLSearchParams({
    query,
    per_page: '6',
    orientation: 'landscape',
    content_filter: 'high',
  })
  const response = await ask(`${API}/search/photos?${params}`)
  if (!response) return null
  return ((await response.json()) as { results: UnsplashPhoto[] }).results
}

/** Asks Unsplash, and saves what it finds in Supabase. */
export const searchPictures = createServerFn({ method: 'GET' })
  .validator((scene: string) => text(scene, MAX_QUERY).toLowerCase())
  .handler(async ({ data: scene }): Promise<WordPicture[]> => {
    let photos = await findPhotos(scene)
    // A long search can find nothing; its last words are the most telling.
    const words = scene.split(' ')
    if (photos?.length === 0 && words.length > 2) {
      photos = await findPhotos(words.slice(-2).join(' '))
    }
    const pictures = (photos ?? []).map((photo) => ({
      url: photo.urls.small,
      alt: photo.alt_description ?? '',
      unsplash: {
        photographer: photo.user.name,
        photographer_url: credit(photo.user.links.html),
        page_url: credit(photo.links.html),
        download_url: photo.links.download_location,
      },
    }))
    if (pictures.length > 0) {
      // For everyone, so that no one searches for this again. When it fails,
      // the next visit searches again.
      await createServerSupabase()
        .from('word_pictures')
        .upsert(
          { scene, source: 'unsplash', pictures },
          { onConflict: 'scene,source', ignoreDuplicates: true },
        )
    }
    return pictures
  })

/** Tells Unsplash that a picture was chosen, as its rules ask. */
export const reportPictureUse = createServerFn({ method: 'POST' })
  .validator((url: string) => {
    // The key goes with the request, so never send it anywhere else.
    if (!text(url, 1000).startsWith(`${API}/photos/`)) {
      throw new Error('Invalid input')
    }
    return url
  })
  .handler(async ({ data: url }) => {
    await ask(url)
  })
