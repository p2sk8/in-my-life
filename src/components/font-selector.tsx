import { useEffect, useState } from 'react'
import { FONT_PAIRS, FONT_PAIR_STORAGE_KEY, getDefaultFontPair } from '../lib/fonts'

export function FontSelector() {
  const [fontPair, setFontPair] = useState('geist')

  useEffect(() => {
    setFontPair(getDefaultFontPair())
  }, [])

  useEffect(() => {
    localStorage.setItem(FONT_PAIR_STORAGE_KEY, fontPair)
  }, [fontPair])

  const handleChange = (id: string) => {
    document.documentElement.setAttribute('data-font-pair', id)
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
