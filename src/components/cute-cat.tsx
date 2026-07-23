import { useState, useEffect } from 'react'
import { Minus, Plus } from 'lucide-react'

const STORAGE_KEY = 'cat-size'
const MIN = 120
const MAX = 400
const DEFAULT = 224

export function CuteCat() {
  const [size, setSize] = useState(DEFAULT)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = Number(stored)
      if (!isNaN(parsed)) setSize(parsed)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(size))
  }, [size])

  return (
    <div className="mx-auto mt-16 flex flex-col items-center gap-4">
      <div className="cat-container flex justify-center" aria-hidden="true">
        <svg
          viewBox="0 0 200 180"
          className="cat-svg"
          style={{ width: size, height: 'auto' }}
          fill="none"
        >
        {/* Tail */}
        <g className="cat-tail">
          <path
            d="M140 115 C165 105, 175 70, 160 50 C155 42, 145 50, 150 60 C160 78, 150 100, 135 110"
            stroke="var(--cat-body)"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            className="cat-tail-stroke"
          />
          <path
            d="M160 50 C157 53, 153 50, 155 46"
            stroke="var(--cat-body)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Back body */}
        <ellipse cx="100" cy="125" rx="36" ry="28" fill="var(--cat-body)" />

        {/* Left paw */}
        <ellipse
          cx="68"
          cy="148"
          rx="11"
          ry="7"
          fill="var(--cat-body)"
          className="cat-paw"
        />
        <path
          d="M62 148 L64 145 M68 148 L68 144 M74 148 L72 145"
          stroke="var(--cat-stroke)"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="cat-paw-lines"
        />

        {/* Right paw */}
        <ellipse
          cx="132"
          cy="148"
          rx="11"
          ry="7"
          fill="var(--cat-body)"
          className="cat-paw"
        />
        <path
          d="M126 148 L128 145 M132 148 L132 144 M138 148 L136 145"
          stroke="var(--cat-stroke)"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="cat-paw-lines"
        />

        {/* Head */}
        <circle
          cx="100"
          cy="75"
          r="35"
          fill="var(--cat-body)"
          className="cat-head"
        />

        {/* Left ear - outer */}
        <path
          d="M72 48 L62 15 L92 38"
          fill="var(--cat-body)"
          stroke="var(--cat-stroke)"
          strokeWidth="2"
          strokeLinejoin="round"
          className="cat-ear"
        />
        {/* Left ear - inner */}
        <path
          d="M73 44 L66 22 L87 39"
          fill="var(--cat-ear-inner)"
          stroke="none"
          className="cat-ear"
        />

        {/* Right ear - outer */}
        <path
          d="M128 48 L138 15 L108 38"
          fill="var(--cat-body)"
          stroke="var(--cat-stroke)"
          strokeWidth="2"
          strokeLinejoin="round"
          className="cat-ear"
        />
        {/* Right ear - inner */}
        <path
          d="M127 44 L134 22 L113 39"
          fill="var(--cat-ear-inner)"
          stroke="none"
          className="cat-ear"
        />

        {/* Cheek blush */}
        <ellipse cx="72" cy="82" rx="8" ry="5" fill="var(--cat-blush)" />
        <ellipse cx="128" cy="82" rx="8" ry="5" fill="var(--cat-blush)" />

        {/* Whiskers left */}
        <g className="cat-whiskers" opacity="0.6">
          <line x1="65" y1="78" x2="40" y2="74" stroke="var(--cat-stroke)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="65" y1="82" x2="38" y2="84" stroke="var(--cat-stroke)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="65" y1="86" x2="42" y2="94" stroke="var(--cat-stroke)" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Whiskers right */}
        <g className="cat-whiskers" opacity="0.6">
          <line x1="135" y1="78" x2="160" y2="74" stroke="var(--cat-stroke)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="135" y1="82" x2="162" y2="84" stroke="var(--cat-stroke)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="135" y1="86" x2="158" y2="94" stroke="var(--cat-stroke)" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Eyes */}
        <g className="cat-eyes">
          {/* Left eye */}
          <ellipse cx="85" cy="70" rx="9" ry="10" fill="white" />
          <ellipse cx="87" cy="70" rx="5.5" ry="6" fill="var(--cat-stroke)" />
          <circle cx="88.5" cy="67.5" r="2.5" fill="white" />
          <circle cx="84" cy="73" r="1.2" fill="white" opacity="0.6" />

          {/* Right eye */}
          <ellipse cx="115" cy="70" rx="9" ry="10" fill="white" />
          <ellipse cx="117" cy="70" rx="5.5" ry="6" fill="var(--cat-stroke)" />
          <circle cx="118.5" cy="67.5" r="2.5" fill="white" />
          <circle cx="114" cy="73" r="1.2" fill="white" opacity="0.6" />

          {/* Eyelids (for blink animation) */}
          <ellipse cx="85" cy="66" rx="10" ry="0" fill="var(--cat-body)" className="cat-eyelid left" />
          <ellipse cx="115" cy="66" rx="10" ry="0" fill="var(--cat-body)" className="cat-eyelid right" />
        </g>

        {/* Nose */}
        <ellipse cx="100" cy="86" rx="4.5" ry="3.5" fill="var(--cat-nose)" />
        <ellipse cx="100" cy="85" rx="2" ry="1.5" fill="var(--cat-nose-highlight)" />

        {/* Mouth */}
        <path
          d="M92 92 Q96 97 100 92 Q104 97 108 92"
          stroke="var(--cat-stroke)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <line x1="100" y1="89" x2="100" y2="93" stroke="var(--cat-stroke)" strokeWidth="2" strokeLinecap="round" />

        {/* Little heart */}
        <g className="cat-heart">
          <path
            d="M100 25 C100 20, 95 16, 91 18 C87 20, 86 25, 91 29 L100 38 L109 29 C114 25, 113 20, 109 18 C105 16, 100 20, 100 25Z"
            fill="var(--cat-heart)"
            className="heart-fill"
          />
        </g>

        {/* Belly patch */}
        <ellipse cx="100" cy="128" rx="20" ry="16" fill="var(--cat-belly)" opacity="0.5" />
      </svg>
      </div>
      <label className="flex items-center gap-3">
        <Minus className="size-3 text-base-content/40" />
        <input
          type="range"
          min={MIN}
          max={MAX}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="range range-primary range-xs w-28 md:w-36"
          aria-label="Cat size"
        />
        <Plus className="size-3 text-base-content/40" />
      </label>
    </div>
  )
}
