import { useQuery } from '@tanstack/react-query'
import { Search } from 'lucide-react'
import { useState } from 'react'

import { picturesQueryOptions } from '#/queries/pictures'
import type { WordPicture } from './types'
import { cleanQuery, toPictureLink } from './words'

/** Pictures to pick from, with a box to search for others or paste a link. */
export function PictureChooser({
  scene,
  onChoose,
}: {
  /** What to search for first. */
  scene: string
  onChoose: (picture: WordPicture) => void
}) {
  const [text, setText] = useState(scene)
  // Searched on submit, not while typing: few requests are allowed per hour.
  const [query, setQuery] = useState(scene)
  // A pasted link is used once the browser has shown that it is a picture.
  const [link, setLink] = useState<string | null>(null)
  const [isBadLink, setIsBadLink] = useState(false)
  const pictures = useQuery(picturesQueryOptions(query))

  return (
    <div className="space-y-2 rounded-xl bg-base-200 p-2">
      {/* The box starts filled in, which hides its placeholder. */}
      <p className="px-1 text-xs text-base-content/70">
        Search for a picture, or paste a link to one.
      </p>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          setIsBadLink(false)
          if (/^\s*[a-z]+:/i.test(text)) {
            const url = toPictureLink(text)
            setLink(url)
            setIsBadLink(url === null)
            return
          }
          setLink(null)
          const next = cleanQuery(text)
          if (next) setQuery(next)
        }}
        className="flex gap-2"
      >
        <input
          type="search"
          aria-label="Search pictures or paste a link"
          placeholder="Search, or paste a picture link"
          autoComplete="off"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="input input-sm min-w-0 flex-1 rounded-lg border-0 bg-base-100 text-base md:text-sm"
        />
        <button
          type="submit"
          className="btn btn-primary btn-sm btn-square"
          aria-label="Go"
        >
          <Search className="size-4" aria-hidden="true" />
        </button>
      </form>
      {link && (
        <div role="status" className="space-y-1 text-xs text-base-content/70">
          <p>Checking the link…</p>
          <img
            key={link}
            src={link}
            alt="From your link"
            referrerPolicy="no-referrer"
            onLoad={() => onChoose({ url: link, alt: '' })}
            onError={() => {
              setLink(null)
              setIsBadLink(true)
            }}
            className="h-16 rounded-lg object-cover"
          />
        </div>
      )}
      {isBadLink && (
        <p role="alert" className="px-1 text-sm text-error">
          That link doesn’t open a picture. Hold or right-click the picture,
          copy its image address (it starts with https://), and paste that.
        </p>
      )}
      {pictures.isFetching ? (
        <div role="status" aria-label="Loading pictures">
          <div className="skeleton h-32 rounded-lg" />
        </div>
      ) : pictures.data?.length ? (
        <ul className="grid grid-cols-3 gap-2">
          {pictures.data.map((picture) => (
            <li key={picture.url} className="min-w-0">
              <button
                type="button"
                onClick={() => onChoose(picture)}
                className="block w-full cursor-pointer transition-all duration-200 active:scale-95"
              >
                <img
                  src={picture.url}
                  alt={picture.alt || 'Picture'}
                  className="h-16 w-full rounded-lg object-cover md:h-20"
                />
              </button>
              {picture.unsplash && (
                <a
                  href={picture.unsplash.photographer_url}
                  target="_blank"
                  rel="noreferrer"
                  className="block truncate text-xs text-base-content/70"
                >
                  {picture.unsplash.photographer}
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-3 text-center text-sm text-base-content/70">
          {pictures.isError
            ? 'Couldn’t load pictures. The hourly limit may be used up.'
            : 'No pictures found. Try other words.'}
        </p>
      )}
    </div>
  )
}
