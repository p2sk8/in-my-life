import type { WordPicture } from '#/components/vocabulary/types'

/** Asks for one thing at a time, as Wikimedia limits requests. */
async function ask(params: Record<string, string>): Promise<unknown[]> {
  const query = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    origin: '*',
    ...params,
  })
  const response = await fetch(
    `https://commons.wikimedia.org/w/api.php?${query}`,
    { signal: AbortSignal.timeout(10_000) },
  )
  if (!response.ok) throw new Error(`Wikimedia: ${response.status}`)
  const body: unknown = await response.json()
  if (!isRecord(body)) return []
  // A busy search answers with 200 and an error.
  if (body.error) throw new Error('Wikimedia: search failed')
  const pages = isRecord(body.query) ? body.query.pages : undefined
  return Array.isArray(pages) ? pages : []
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

/** Author names come as HTML. */
const toText = (html: unknown) =>
  typeof html === 'string'
    ? new DOMParser()
        .parseFromString(html, 'text/html')
        .body.textContent.replace(/\s+/g, ' ')
        .trim()
        .slice(0, 80)
    : ''

const PICTURES = 3

/** Checks each file, and leaves out strips too wide or tall for a card. */
export function toWikimediaPictures(pages: unknown[]): WordPicture[] {
  return pages
    .filter(isRecord)
    .sort((a, b) => Number(a.index) - Number(b.index))
    .flatMap((page): WordPicture[] => {
      const info: unknown = Array.isArray(page.imageinfo)
        ? page.imageinfo[0]
        : undefined
      if (!isRecord(info)) return []
      const { thumburl, descriptionurl, width, height, extmetadata } = info
      const shape = Number(width) / Number(height)
      if (
        typeof thumburl !== 'string' ||
        !/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(thumburl) ||
        typeof descriptionurl !== 'string' ||
        !descriptionurl.startsWith('https://commons.wikimedia.org/') ||
        !(shape > 0.6 && shape < 2.5)
      ) {
        return []
      }
      const about = isRecord(extmetadata) ? extmetadata : {}
      const value = (key: string) =>
        isRecord(about[key]) ? about[key].value : undefined
      return [
        {
          url: thumburl,
          alt: '',
          wikimedia: {
            author: toText(value('Artist')) || 'unknown author',
            license: toText(value('LicenseShortName')) || 'see its page',
            page_url: descriptionurl,
          },
        },
      ]
    })
    .slice(0, PICTURES)
}

const search = async (query: string) =>
  toWikimediaPictures(
    await ask({
      generator: 'search',
      gsrsearch: `${query} filetype:bitmap`,
      gsrnamespace: '6',
      gsrlimit: '10',
      prop: 'imageinfo',
      iiprop: 'url|size|extmetadata',
      iiurlwidth: '500',
      iiextmetadatafilter: 'Artist|LicenseShortName',
    }),
  )

/** Photos from Wikimedia Commons, the picture library of Wikipedia. */
export async function searchWikimedia(scene: string): Promise<WordPicture[]> {
  const pictures = await search(scene)
  // A long search can find nothing; its last words are the most telling.
  const words = scene.split(' ')
  return pictures.length === 0 && words.length > 2
    ? search(words.slice(-2).join(' '))
    : pictures
}
