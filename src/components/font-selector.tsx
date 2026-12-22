import { useEffect, useState } from 'react'
import { ChoiceModal } from './shared/choice-modal'
import {
  FONT_PAIRS,
  FONT_PAIR_STORAGE_KEY,
  getDefaultFontPair,
} from '../lib/fonts'

// The saved pair is already loaded by the script in the page head.
function loadFontStylesheet(id: string, url: string) {
  const linkId = `font-${id}`
  if (document.getElementById(linkId)) return
  const link = document.createElement('link')
  link.id = linkId
  link.rel = 'stylesheet'
  // Without this the service worker cannot tell that it loaded, or cache it.
  link.crossOrigin = 'anonymous'
  link.href = url
  document.head.appendChild(link)
}

export function FontSelector() {
  const [fontPair, setFontPair] = useState('geist')

  useEffect(() => setFontPair(getDefaultFontPair()), [])

  // Every pair, so that each button can preview itself. Only once the list
  // opens: this component is on every page, inside the closed settings modal.
  const loadPreviews = () => {
    for (const fp of FONT_PAIRS) loadFontStylesheet(fp.id, fp.googleFontsUrl)
  }

  const handleChange = (id: string) => {
    document.documentElement.setAttribute('data-font-pair', id)
    localStorage.setItem(FONT_PAIR_STORAGE_KEY, id)
    setFontPair(id)
  }

  const active = FONT_PAIRS.find((fp) => fp.id === fontPair) ?? FONT_PAIRS[0]

  return (
    <ChoiceModal
      title="Font"
      onOpen={loadPreviews}
      current={
        <span className="flex flex-col items-start gap-0.5">
          <span
            className="text-xl leading-tight"
            style={{ fontFamily: active.displayCss }}
          >
            In My Life · สวัสดี
          </span>
          <span className="text-xs text-base-content/70">{active.label}</span>
        </span>
      }
    >
      {(close) => (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {FONT_PAIRS.map((fp) => (
            <button
              key={fp.id}
              type="button"
              aria-pressed={fontPair === fp.id}
              onClick={() => {
                handleChange(fp.id)
                close()
              }}
              className={`btn btn-ghost h-auto justify-start border py-3 text-left ${
                fontPair === fp.id
                  ? 'border-primary tint-primary/10 text-primary'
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
                <span className="text-xs font-normal text-base-content/70">
                  {fp.displayLabel === fp.bodyLabel
                    ? fp.bodyLabel
                    : `${fp.displayLabel} + ${fp.bodyLabel}`}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </ChoiceModal>
  )
}
