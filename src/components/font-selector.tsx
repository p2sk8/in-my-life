import { useEffect, useState } from 'react'
import {
  FONT_PAIRS,
  FONT_PAIR_STORAGE_KEY,
  getDefaultFontPair,
} from '../lib/fonts'

// Loads every pair so each button can preview itself; the saved pair is
// already loaded by the script in the page head.
function loadFontStylesheet(id: string, url: string) {
  const linkId = `font-${id}`
  if (document.getElementById(linkId)) return
  const link = document.createElement('link')
  link.id = linkId
  link.rel = 'stylesheet'
  link.href = url
  document.head.appendChild(link)
}

export function FontSelector() {
  const [fontPair, setFontPair] = useState('geist')

  useEffect(() => {
    setFontPair(getDefaultFontPair())
    for (const fp of FONT_PAIRS) loadFontStylesheet(fp.id, fp.googleFontsUrl)
  }, [])

  const handleChange = (id: string) => {
    document.documentElement.setAttribute('data-font-pair', id)
    localStorage.setItem(FONT_PAIR_STORAGE_KEY, id)
    setFontPair(id)
  }

  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {FONT_PAIRS.map((fp) => (
        <button
          key={fp.id}
          type="button"
          aria-pressed={fontPair === fp.id}
          onClick={() => handleChange(fp.id)}
          className={`btn btn-ghost h-auto justify-start border py-3 text-left ${
            fontPair === fp.id
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-base-300'
          }`}
        >
          <span className="flex flex-col items-start gap-0.5">
            <span
              className="text-xl leading-tight"
              style={{ fontFamily: fp.displayCss }}
            >
              In My Life · สวัสดี
            </span>
            <span
              className="text-sm font-normal"
              style={{ fontFamily: fp.bodyCss }}
            >
              {fp.label}: ฿1,250.00 Coffee 0123
            </span>
            <span className="text-xs font-normal text-base-content/40">
              {fp.displayLabel === fp.bodyLabel
                ? fp.bodyLabel
                : `${fp.displayLabel} + ${fp.bodyLabel}`}
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
