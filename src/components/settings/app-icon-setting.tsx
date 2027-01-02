import { useState } from 'react'

import { ChoiceModal } from '#/components/shared/choice-modal'
import { Segmented } from '#/components/shared/segmented'
import { LOGO_COLOR } from '#/components/logo-mark'

type Mode = 'original' | 'theme' | 'custom'
type Part = 'background' | 'cat' | 'eyes' | 'nose'
type IconColors = Record<Part, string>

const ORIGINAL: IconColors = {
  background: '#1e1e2e',
  cat: '#cba6f7',
  eyes: '#1e1e2e',
  nose: '#f38ba8',
}

const FROM_THEME: IconColors = {
  background: 'var(--color-base-100)',
  cat: LOGO_COLOR,
  eyes: 'var(--color-primary-content)',
  nose: 'color-mix(in oklab, var(--color-secondary) 50%, var(--color-primary-content))',
}

const MODES = [
  { value: 'original', label: 'Original' },
  { value: 'theme', label: 'Theme' },
  { value: 'custom', label: 'Custom' },
] as const

const PARTS: { id: Part; label: string }[] = [
  { id: 'background', label: 'Background' },
  { id: 'cat', label: 'Cat' },
  { id: 'eyes', label: 'Eyes' },
  { id: 'nose', label: 'Nose' },
]

export function AppIcon({
  colors,
  className,
}: {
  colors: IconColors
  className?: string
}) {
  return (
    <svg
      viewBox="-18 -18 136 136"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect x="-18" y="-18" width="136" height="136" fill={colors.background} />
      <path
        d="M19 46 L17 11 Q18 7 22 9 L40 24 Q50 21 60 24 L78 9 Q82 7 83 11 L81 46 Q88 55 88 65 C88 82 71 91 50 91 C29 91 12 82 12 65 Q12 55 19 46Z"
        fill={colors.cat}
      />
      <path
        d="M27 59 q7 -9 14 0 M59 59 q7 -9 14 0"
        stroke={colors.eyes}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M50 79 C40 73 40 65 45 65 Q49 65 50 69 Q51 65 55 65 C60 65 60 73 50 79Z"
        fill={colors.nose}
      />
    </svg>
  )
}

export function AppIconSetting({
  initialMode = 'original',
}: {
  initialMode?: Mode
}) {
  const [mode, setMode] = useState<Mode>(initialMode)
  const [custom, setCustom] = useState<IconColors>({
    background: '#ffe8d6',
    cat: '#e07a5f',
    eyes: '#3d405b',
    nose: '#ffffff',
  })
  const colors =
    mode === 'original' ? ORIGINAL : mode === 'theme' ? FROM_THEME : custom

  return (
    <ChoiceModal
      title="App icon"
      current={
        <span className="flex items-center gap-3 text-sm">
          <AppIcon colors={colors} className="size-8 rounded-lg" />
          {MODES.find((m) => m.value === mode)?.label}
        </span>
      }
    >
      {() => (
        <div className="space-y-5">
          <div className="flex flex-col items-center gap-2">
            <AppIcon
              colors={colors}
              className="size-28 rounded-[1.75rem] shadow-md"
            />
            <p className="text-xs text-base-content/70">In My Life</p>
          </div>
          <Segmented
            label="App icon"
            options={MODES}
            value={mode}
            onChange={setMode}
          />
          {mode === 'custom' && (
            <div className="divide-y divide-base-300">
              {PARTS.map(({ id, label }) => (
                <label
                  key={id}
                  className="flex min-h-12 cursor-pointer items-center justify-between text-sm"
                >
                  {label}
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-base-content/70">
                      {custom[id]}
                    </span>
                    <input
                      type="color"
                      value={custom[id]}
                      onChange={(e) =>
                        setCustom({ ...custom, [id]: e.target.value })
                      }
                      className="size-9 cursor-pointer rounded-lg"
                    />
                  </span>
                </label>
              ))}
            </div>
          )}
          <button type="button" className="btn btn-primary w-full rounded-xl">
            Use this icon
          </button>
        </div>
      )}
    </ChoiceModal>
  )
}
