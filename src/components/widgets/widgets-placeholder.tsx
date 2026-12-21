import { COLUMN_CLASSES, reservedHeight } from './tile-styles'
import type { SavedWidget } from './saved-layout'

/** The grid as last shown, empty, until the real one has loaded. */
export function WidgetsPlaceholder({
  widgets,
}: {
  widgets: SavedWidget[] | null
}) {
  if (!widgets) return <div className="skeleton mb-6 h-48 rounded-3xl" />

  return (
    <div className="mb-6 space-y-3" role="status" aria-label="Loading widgets">
      {/* The height of the row with the Edit button. */}
      <div className="h-6" />
      <div className="grid grid-cols-2 items-stretch gap-3">
        {widgets.map(({ id, columns, height }) => {
          const reserved = reservedHeight(height ?? 128)
          return (
            <div
              key={id}
              className={`${COLUMN_CLASSES[columns]} ${reserved.className}`}
              style={reserved.style}
            >
              <div className="skeleton h-full rounded-3xl" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
