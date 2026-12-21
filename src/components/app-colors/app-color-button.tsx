import { useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Palette } from 'lucide-react'
import {
  APP_COLORS,
  APP_COLOR_STYLES,
  APP_LABELS,
  PLAIN_STYLE,
  THEMED_COLORS,
  THEMED_COLOR_STYLES,
  isCustomColor,
} from './palette'
import type { AppColor, AppColors, AppId } from './palette'
import { Modal } from '../modal'
import { appColorsQueryOptions, useSaveAppColors } from '#/queries/app-colors'

const SWATCH =
  'size-7 cursor-pointer appearance-none rounded-full outline-offset-2 outline-base-content checked:outline-2 focus-visible:outline-2'

/** A small palette button beside an app; opens that app's color choices. */
export function AppColorButton({ id }: { id: AppId }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { data } = useQuery(appColorsQueryOptions)
  const save = useSaveAppColors()
  const colors: AppColors = data?.colors ?? {}

  const choose = (color: AppColor | null) => {
    const next = { ...colors }
    if (color) next[id] = color
    else delete next[id]
    save.mutate(next)
  }

  return (
    <>
      <button
        type="button"
        aria-label={`Change ${APP_LABELS[id]} color`}
        onClick={() => dialogRef.current?.showModal()}
        className="btn btn-ghost btn-square btn-sm shrink-0 text-base-content/50"
      >
        <Palette className="size-4" aria-hidden="true" />
      </button>
      <Modal
        dialogRef={dialogRef}
        label={`${APP_LABELS[id]} color`}
        boxClassName="max-w-sm w-full p-0 flex flex-col"
      >
        <Modal.Header>
          <Modal.Title>{APP_LABELS[id]} color</Modal.Title>
          <Modal.Close />
        </Modal.Header>
        <Modal.Body>
          <div className="space-y-3">
            <div className="space-y-1">
              <p className="text-xs text-base-content/60">Themed</p>
              <div className="flex flex-wrap gap-3">
                <input
                  type="radio"
                  name={`app-color-${id}`}
                  aria-label={`${APP_LABELS[id]} plain`}
                  checked={!colors[id]}
                  onChange={() => choose(null)}
                  className={`${SWATCH} border border-base-content/30 ${PLAIN_STYLE.swatch}`}
                />
                {THEMED_COLORS.map((color) => (
                  <input
                    key={color}
                    type="radio"
                    name={`app-color-${id}`}
                    aria-label={`${APP_LABELS[id]} ${color}`}
                    checked={colors[id] === color}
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
                    aria-label={`${APP_LABELS[id]} ${color}`}
                    checked={colors[id] === color}
                    onChange={() => choose(color)}
                    className={`${SWATCH} ${APP_COLOR_STYLES[color].swatch}`}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-base-content/60">Custom</p>
              <input
                type="color"
                aria-label={`${APP_LABELS[id]} custom color`}
                value={isCustomColor(colors[id] ?? '') ? colors[id] : '#8b5cf6'}
                onChange={(e) => choose(e.target.value as AppColor)}
                className={`${SWATCH} border-0 bg-transparent p-0 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 ${
                  isCustomColor(colors[id] ?? '') ? 'outline-2' : 'opacity-60'
                }`}
              />
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  )
}
