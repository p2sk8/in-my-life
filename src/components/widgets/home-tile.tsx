import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Minus } from 'lucide-react'
import { Suspense } from 'react'

import { COLUMN_OPTIONS } from './layout'
import type { WidgetColumns } from './layout'
import type { WidgetProps } from './registry'
import { useLongPress } from '#/hooks/use-long-press'

export const COLUMN_CLASSES: Record<WidgetColumns, string> = {
  1: '',
  2: 'col-span-2',
}

/** Enter and Space press the button instead of picking the tile up. */
const keepKeys = (e: React.KeyboardEvent) => e.stopPropagation()

interface HomeTileProps {
  id: string
  title: string
  columns: WidgetColumns
  index: number
  editing: boolean
  Component: React.ComponentType<WidgetProps>
  onEdit: () => void
  onRemove: (id: string) => void
  onColumns: (id: string, columns: WidgetColumns) => void
}

/** One widget on the home grid. While editing it jiggles and can be dragged. */
export function HomeTile({
  id,
  title,
  columns,
  index,
  editing,
  Component,
  onEdit,
  onRemove,
  onColumns,
}: HomeTileProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, disabled: !editing })
  const press = useLongPress(onEdit)

  return (
    <section
      ref={setNodeRef}
      aria-label={title}
      style={{
        transform: CSS.Translate.toString(transform),
        transition,
        animationDelay: `${(index % 4) * -60}ms`,
      }}
      className={`relative min-w-0 select-none [-webkit-touch-callout:none] ${COLUMN_CLASSES[columns]} ${
        editing ? 'jiggle cursor-grab touch-manipulation' : ''
      } ${isDragging ? 'z-10 opacity-80' : ''}`}
      {...(editing ? { ...attributes, ...listeners } : press)}
    >
      <div className={`h-full ${editing ? 'pointer-events-none' : ''}`}>
        <Suspense fallback={<div className="skeleton h-full rounded-3xl" />}>
          <Component columns={columns} />
        </Suspense>
      </div>

      {editing && (
        <>
          <button
            type="button"
            aria-label={`Remove ${title}`}
            onClick={() => onRemove(id)}
            onKeyDown={keepKeys}
            className="btn btn-circle btn-xs absolute -left-1.5 -top-1.5 z-10 border-0 bg-base-300 text-base-content shadow"
          >
            <Minus className="size-3.5" />
          </button>
          <div
            role="group"
            aria-label={`${title} columns`}
            onKeyDown={keepKeys}
            className="join absolute inset-x-0 bottom-2 z-10 mx-auto w-fit shadow"
          >
            {COLUMN_OPTIONS.map((option) => (
              <button
                type="button"
                key={option}
                aria-label={`${title} ${option} ${option === 1 ? 'column' : 'columns'}`}
                aria-pressed={columns === option}
                onClick={() => onColumns(id, option)}
                className={`btn btn-xs join-item ${columns === option ? 'btn-primary' : 'bg-base-100'}`}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
