import { useEffect, useRef, useState } from 'react'
import { FONT_PAIRS, FONT_PAIR_STORAGE_KEY, getDefaultFontPair } from '../lib/fonts'

const FONT_LINK_ID = 'dynamic-font-stylesheet'

function injectFontStylesheet(url: string) {
  const existing = document.getElementById(FONT_LINK_ID)
  if (existing) existing.remove()
  const link = document.createElement('link')
  link.id = FONT_LINK_ID
  link.rel = 'stylesheet'
  link.href = url
  document.head.appendChild(link)
}

export function FontSelector() {
  const [fontPair, setFontPair] = useState('geist')
  const injected = useRef(false)

  useEffect(() => {
    const id = getDefaultFontPair()
    setFontPair(id)
    if (!injected.current) {
      const pair = FONT_PAIRS.find((fp) => fp.id === id)
      if (pair) injectFontStylesheet(pair.googleFontsUrl)
      injected.current = true
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(FONT_PAIR_STORAGE_KEY, fontPair)
  }, [fontPair])

  const handleChange = (id: string) => {
    document.documentElement.setAttribute('data-font-pair', id)
    const pair = FONT_PAIRS.find((fp) => fp.id === id)
    if (pair) injectFontStylesheet(pair.googleFontsUrl)
    setFontPair(id)
  }

  return (
    <div className="flex flex-col gap-3">
      {FONT_PAIRS.map((fp) => (
        <button
          key={fp.id}
          onClick={() => handleChange(fp.id)}
          className={`btn btn-ghost justify-start text-left h-auto py-3 ${
            fontPair === fp.id ? 'bg-primary/10 text-primary' : ''
          }`}
        >
          <span className="flex flex-col items-start gap-0.5">
            <span className="text-sm font-medium">{fp.label}</span>
            <span className="text-xs text-base-content/40 font-normal">
              {fp.displayLabel} + {fp.bodyLabel}
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
