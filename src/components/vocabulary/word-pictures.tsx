import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'

import type { WordPicture } from './types'

interface WordPicturesProps {
  pictures: WordPicture[]
  isLoading: boolean
  /** Replaces the photo's own text, which can give the word away. */
  alt?: string
}

/** Pictures to swipe between. Takes no room when there are none. */
export function WordPictures({ pictures, isLoading, alt }: WordPicturesProps) {
  // Links can stop working, the user's own above all.
  const [broken, setBroken] = useState<string[]>([])
  const [current, setCurrent] = useState(0)
  const trackRef = useRef<HTMLUListElement>(null)
  const shown = pictures.filter(({ url }) => !broken.includes(url))

  if (isLoading) {
    return (
      <div className="pb-5">
        <div className="skeleton h-44 w-full rounded-xl md:h-56" />
      </div>
    )
  }
  if (shown.length === 0) return null

  const index = Math.min(current, shown.length - 1)

  function show(next: number) {
    const track = trackRef.current
    track?.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' })
    setCurrent(next)
  }

  return (
    <div role="group" aria-label="Pictures" className="relative">
      <ul
        ref={trackRef}
        onScroll={({ currentTarget: { scrollLeft, clientWidth } }) => {
          if (clientWidth > 0) setCurrent(Math.round(scrollLeft / clientWidth))
        }}
        className="flex snap-x snap-mandatory [scrollbar-width:none] gap-0 overflow-x-auto overscroll-x-contain rounded-xl [&::-webkit-scrollbar]:hidden"
      >
        {shown.map((picture, i) => (
          <li
            key={picture.url}
            className="w-full shrink-0 snap-center snap-always"
            // Off screen: not for the keyboard or a screen reader.
            inert={i !== index}
          >
            <img
              src={picture.url}
              alt={alt ?? picture.alt}
              // Other sites need not know where their picture is shown.
              referrerPolicy={picture.unsplash ? undefined : 'no-referrer'}
              onError={() => setBroken((urls) => [...urls, picture.url])}
              // A cartoon is drawn whole, and its background fills the sides.
              className={`h-44 w-full rounded-xl bg-base-200 md:h-56 ${picture.isCartoon ? 'object-fill' : 'object-cover'}`}
            />
            <Credit picture={picture} />
          </li>
        ))}
      </ul>
      {shown.length > 1 && (
        <>
          <div className="absolute top-36 left-1/2 flex -translate-x-1/2 rounded-full bg-neutral px-1 md:top-48">
            {shown.map((picture, i) => (
              <button
                key={picture.url}
                type="button"
                onClick={() => show(i)}
                aria-label={`Picture ${i + 1} of ${shown.length}`}
                aria-current={i === index}
                className="cursor-pointer p-1.5"
              >
                <span
                  className={`block size-2 rounded-full bg-neutral-content ${i === index ? '' : 'opacity-40'}`}
                />
              </button>
            ))}
          </div>
          {/* A mouse cannot swipe. */}
          {index > 0 && (
            <button
              type="button"
              onClick={() => show(index - 1)}
              aria-label="Previous picture"
              className="btn btn-circle btn-neutral btn-sm absolute top-24 left-2 hidden md:flex"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
          )}
          {index < shown.length - 1 && (
            <button
              type="button"
              onClick={() => show(index + 1)}
              aria-label="Next picture"
              className="btn btn-circle btn-neutral btn-sm absolute top-24 right-2 hidden md:flex"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </>
      )}
    </div>
  )
}

function Credit({
  picture: { unsplash, wikimedia, isCartoon },
}: {
  picture: WordPicture
}) {
  const link = (href: string, text: string) => (
    <a href={href} target="_blank" rel="noreferrer" className="link">
      {text}
    </a>
  )
  return (
    <p className="mt-1 h-4 truncate text-xs text-base-content/60">
      {isCartoon && 'Drawn by Claude'}
      {unsplash && (
        <>
          Photo by {link(unsplash.photographer_url, unsplash.photographer)} on{' '}
          {link(unsplash.page_url, 'Unsplash')}
        </>
      )}
      {wikimedia && (
        <>
          {link(wikimedia.page_url, 'Wikimedia Commons')}, {wikimedia.license},{' '}
          {wikimedia.author}
        </>
      )}
    </p>
  )
}
