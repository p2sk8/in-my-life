import type { CSSProperties } from 'react'

import type { WidgetColumns } from './layout'

export const COLUMN_CLASSES: Record<WidgetColumns, string> = {
  1: '',
  2: 'col-span-2',
}

/**
 * Holds a tile at its last height while it shows a loading skeleton, so that
 * the page does not jump. Once loaded, the content decides.
 */
export function reservedHeight(height: number | undefined) {
  return {
    className: height
      ? 'grid grid-cols-1 has-[.skeleton]:min-h-(--tile-height)'
      : '',
    style: { '--tile-height': `${height ?? 0}px` } as CSSProperties,
  }
}
