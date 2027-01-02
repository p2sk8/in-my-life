import { useEffect, useState } from 'react'

import { SettingRow } from './section'
import { AppIcon } from '#/components/app-icon/app-icon'
import { ORIGINAL_COLORS } from '#/components/app-icon/colors'
import type { IconColors, IconPart } from '#/components/app-icon/colors'
import { updateSteps } from '#/components/app-icon/update-steps'
import { ChoiceModal } from '#/components/shared/choice-modal'
import { Segmented } from '#/components/shared/segmented'
import { THEME_COLORS, readAppIcon, saveAppIcon } from '#/lib/app-icon'
import type { IconMode } from '#/lib/app-icon'

const MODES = [
  { value: 'original', label: 'Original' },
  { value: 'theme', label: 'Theme' },
  { value: 'custom', label: 'Custom' },
] as const

const PARTS: { id: IconPart; label: string }[] = [
  { id: 'background', label: 'Background' },
  { id: 'cat', label: 'Cat' },
  { id: 'eyes', label: 'Eyes' },
  { id: 'nose', label: 'Nose' },
]

interface Choice {
  mode: IconMode
  custom: IconColors
}

const colorsOf = ({ mode, custom }: Choice) =>
  mode === 'original'
    ? ORIGINAL_COLORS
    : mode === 'theme'
      ? THEME_COLORS
      : custom

/** The installed app's icon: the usual one, the theme's, or the user's own. */
export function AppIconSetting() {
  const [saved, setSaved] = useState<Choice>({
    mode: 'original',
    custom: ORIGINAL_COLORS,
  })
  const [draft, setDraft] = useState(saved)
  const [steps, setSteps] = useState<string | null>(null)

  useEffect(() => {
    setSaved(readAppIcon())
  }, [])

  const change = (changes: Partial<Choice>) => {
    setDraft({ ...draft, ...changes })
    setSteps(null)
  }

  return (
    <SettingRow label="App icon" hint="For the installed app, on this device.">
      <ChoiceModal
        title="App icon"
        onOpen={() => {
          // Settings can be on the page twice: in the dialog and in full.
          const current = readAppIcon()
          setSaved(current)
          setDraft(current)
          setSteps(null)
        }}
        current={
          <span className="flex items-center gap-3 text-sm">
            <AppIcon
              colors={colorsOf(saved)}
              className="size-8 shrink-0 rounded-lg"
            />
            {MODES.find((m) => m.value === saved.mode)?.label}
          </span>
        }
      >
        {() => (
          <div className="mx-auto max-w-sm space-y-4">
            <div className="flex flex-col items-center gap-2">
              <AppIcon
                colors={colorsOf(draft)}
                className="size-24 rounded-3xl border border-base-content/15"
              />
              <p className="text-xs text-base-content/70">In My Life</p>
            </div>
            <Segmented
              label="Icon colors"
              options={MODES}
              value={draft.mode}
              onChange={(mode) => change({ mode })}
            />
            {draft.mode === 'custom' && (
              <div className="divide-y divide-base-300">
                {PARTS.map(({ id, label }) => (
                  <label
                    key={id}
                    className="flex min-h-11 cursor-pointer items-center justify-between text-sm"
                  >
                    {label}
                    <input
                      type="color"
                      value={draft.custom[id]}
                      onChange={(e) =>
                        change({
                          custom: { ...draft.custom, [id]: e.target.value },
                        })
                      }
                      className="h-8 w-12 cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            )}
            <button
              type="button"
              className="btn btn-primary w-full rounded-xl"
              onClick={() => {
                saveAppIcon(draft.mode, draft.custom)
                setSaved(draft)
                setSteps(
                  updateSteps(navigator.userAgent, navigator.maxTouchPoints),
                )
              }}
            >
              Use this icon
            </button>
            <p role="status" className="text-sm text-base-content/70">
              {steps && `Saved. ${steps}`}
            </p>
          </div>
        )}
      </ChoiceModal>
    </SettingRow>
  )
}
