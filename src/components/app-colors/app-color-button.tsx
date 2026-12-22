import { useEffect, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Palette } from 'lucide-react'
import {
  APP_COLORS,
  APP_COLOR_STYLES,
  PLAIN_STYLE,
  appColor,
  THEMED_COLORS,
  THEMED_COLOR_STYLES,
  isCustomColor,
} from './palette'
import type { AppColor, AppColors, AppId } from './palette'
import { useAppNames } from '#/components/app-names/app-names-provider'
import { Modal } from '../modal'
import { appColorsQueryOptions, useSaveAppColors } from '#/queries/app-colors'

const SWATCH =
  'size-7 cursor-pointer appearance-none rounded-full outline-offset-2 outline-base-content checked:outline-2 focus-visible:outline-2'

/** A small palette button beside an app; opens that app's color choices. */
export function AppColorButton({ id }: { id: AppId }) {
  const { names } = useAppNames()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { data } = useQuery(appColorsQueryOptions)
  const save = useSaveAppColors()
  const colors: AppColors = data?.colors ?? {}

  const current = appColor(colors, id)

  const choose = (color: AppColor) => save.mutate({ ...colors, [id]: color })

  return (
    <>
      <button
        type="button"
        aria-label={`Change ${names[id]} color`}
        onClick={() => dialogRef.current?.showModal()}
        className="btn btn-square btn-sm shrink-0 rounded-xl border-base-300 bg-base-100 text-base-content/70"
      >
        <Palette className="size-4" aria-hidden="true" />
      </button>
      <Modal
        dialogRef={dialogRef}
        label={`${names[id]} color`}
        boxClassName="max-w-sm w-full p-0 flex flex-col"
      >
        <Modal.Header>
          <Modal.Title>{names[id]} color</Modal.Title>
          <Modal.Close />
        </Modal.Header>
        <Modal.Body>
          <div className="space-y-3">
            <p className="hidden rounded-xl bg-base-200 px-3 py-2 text-sm text-base-content/70 punpun:block">
              Punpun shows every app in navy. The color you pick here shows in
              the other themes.
            </p>
            <div className="space-y-1">
              <p className="text-xs text-base-content/60">Themed</p>
              <div className="flex flex-wrap gap-3">
                <input
                  type="radio"
                  name={`app-color-${id}`}
                  aria-label={`${names[id]} plain`}
                  checked={current === 'plain'}
                  onChange={() => choose('plain')}
                  className={`${SWATCH} border border-base-content/30 ${PLAIN_STYLE.swatch}`}
                />
                {THEMED_COLORS.map((color) => (
                  <input
                    key={color}
                    type="radio"
                    name={`app-color-${id}`}
                    aria-label={`${names[id]} ${color}`}
                    checked={current === color}
                    onChange={() => choose(color)}
                    className={`${SWATCH} ${THEMED_COLOR_STYLES[color].swatch}`}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-base-content/60">Fixed</p>
              <div className="flex flex-wrap gap-3">
                {APP_COLORS.map((color) => (
                  <input
                    key={color}
                    type="radio"
                    name={`app-color-${id}`}
                    aria-label={`${names[id]} ${color}`}
                    checked={current === color}
                    onChange={() => choose(color)}
                    className={`${SWATCH} ${APP_COLOR_STYLES[color].swatch}`}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-base-content/60">Custom</p>
              <ColorInput
                label={`${names[id]} custom color`}
                value={isCustomColor(current) ? current : '#8b5cf6'}
                onPick={(color) => choose(color as AppColor)}
                className={`${SWATCH} border-0 bg-transparent p-0 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 ${
                  isCustomColor(current) ? 'outline-2' : 'opacity-60'
                }`}
              />
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  )
}

/**
 * React's `onChange` fires on every move inside the browser's color picker.
 * This reports only the final color, so that dragging saves once.
 */
function ColorInput({
  label,
  value,
  onPick,
  className,
}: {
  label: string
  value: string
  onPick: (color: string) => void
  className: string
}) {
  const ref = useRef<HTMLInputElement>(null)
  const [draft, setDraft] = useState(value)
  useEffect(() => setDraft(value), [value])

  useEffect(() => {
    const input = ref.current
    if (!input) return
    const commit = () => onPick(input.value)
    input.addEventListener('change', commit)
    return () => input.removeEventListener('change', commit)
  }, [onPick])

  return (
    <input
      ref={ref}
      type="color"
      aria-label={label}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      className={className}
    />
  )
}
