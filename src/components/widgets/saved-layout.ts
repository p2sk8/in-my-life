import { cleanLayout } from './layout'
import type { LayoutWidget } from './layout'
import { readHomeCookie, writeHomeCookie } from '#/lib/home-cookies'

/** A widget as last shown on this device, with its height in pixels. */
export interface SavedWidget extends LayoutWidget {
  height?: number
}

/** The last grid shown, or null when there is none to go by. */
export function readSavedWidgets(): SavedWidget[] | null {
  const saved = readHomeCookie('home-layout')
  if (!Array.isArray(saved)) return null
  const heights = new Map(
    (saved as (Partial<SavedWidget> | null)[]).map((w) => [w?.id, w?.height]),
  )
  return cleanLayout(saved).widgets.map((widget) => {
    const height = heights.get(widget.id)
    return typeof height === 'number' && height > 0 && height < 2000
      ? { ...widget, height }
      : widget
  })
}

export function saveWidgets(widgets: SavedWidget[]) {
  writeHomeCookie('home-layout', widgets)
}

/** The height a widget last had at this width, if known. */
export function savedHeight(
  saved: SavedWidget[] | null,
  { id, columns }: LayoutWidget,
) {
  return saved?.find((w) => w.id === id && w.columns === columns)?.height
}
