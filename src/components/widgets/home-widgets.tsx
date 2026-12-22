import { useEffect, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import type { DragEndEvent } from '@dnd-kit/core'
import {
  SortableContext,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'
import { Check, Pencil, Plus } from 'lucide-react'

import { SectionTitle } from '#/components/shared/section-title'
import { AddWidgetDialog } from './add-widget-dialog'
import { HomeTile } from './home-tile'
import {
  hideWidget,
  moveWidget,
  setColumns,
  showWidget,
  shownIds,
} from './layout'
import type { HomeLayout } from './layout'
import { WIDGETS } from './registry'
import { savedHeight, saveWidgets } from './saved-layout'
import type { SavedWidget } from './saved-layout'
import { WidgetsPlaceholder } from './widgets-placeholder'
import {
  homeLayoutQueryOptions,
  useSaveHomeLayout,
} from '#/queries/home-layout'

/**
 * The signed-in user's widgets, laid out like a phone home screen: press and
 * hold (or tap Edit) to drag them around, resize or remove them, or add more.
 */
export function HomeWidgets({
  editing,
  onEditingChange,
  savedWidgets,
}: {
  editing: boolean
  onEditingChange: (editing: boolean) => void
  /** The grid as last shown on this device. */
  savedWidgets: SavedWidget[] | null
}) {
  const { data: layout, error } = useQuery(homeLayoutQueryOptions)
  const save = useSaveHomeLayout()
  const [adding, setAdding] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)

  // Remember the grid, so that the next visit can show it at once.
  useEffect(() => {
    const grid = gridRef.current
    if (!layout || !grid) return
    const remember = () => {
      // Heights are not final while something is still loading.
      const isLoading = grid.querySelector('.skeleton') !== null
      saveWidgets(
        layout.widgets.map((widget) => ({
          ...widget,
          height: isLoading
            ? savedHeight(savedWidgets, widget)
            : grid.querySelector<HTMLElement>(`[data-widget="${widget.id}"]`)
                ?.offsetHeight,
        })),
      )
    }
    const resizes = new ResizeObserver(remember)
    resizes.observe(grid)
    // A widget can finish loading without changing the size of the grid.
    const changes = new MutationObserver(remember)
    changes.observe(grid, { childList: true, subtree: true })
    return () => {
      resizes.disconnect()
      changes.disconnect()
    }
  }, [layout, savedWidgets])

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    // A short hold, so that swiping to scroll the page still works.
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  // A failed refresh keeps the widgets already shown.
  if (error && !layout) {
    return (
      <div role="alert" className="alert alert-error text-sm">
        <span>Could not load your home page: {error.message}</span>
      </div>
    )
  }
  if (!layout) return <WidgetsPlaceholder widgets={savedWidgets} />

  const change = (next: HomeLayout) => save.mutate({ widgets: next.widgets })

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (over && layout)
      change(moveWidget(layout, String(active.id), String(over.id)))
  }

  const available = WIDGETS.filter(({ id }) => !shownIds(layout).includes(id))

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1">
        <SectionTitle className="mr-auto px-1">Widgets</SectionTitle>
        {editing && (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="btn btn-ghost btn-sm gap-1 rounded-xl"
          >
            <Plus className="size-3.5" />
            Add widget
          </button>
        )}
        <button
          type="button"
          onClick={() => onEditingChange(!editing)}
          className="btn btn-ghost btn-sm gap-1 rounded-xl"
        >
          {editing ? (
            <Check className="size-3.5" />
          ) : (
            <Pencil className="size-3.5" />
          )}
          {editing ? 'Done' : 'Edit'}
        </button>
      </div>

      {save.isError && (
        <div role="alert" className="alert alert-error py-2 text-sm">
          <span>Could not save: {save.error.message}</span>
        </div>
      )}

      <div>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={shownIds(layout)}
            strategy={rectSortingStrategy}
          >
            <div ref={gridRef} className="grid grid-cols-2 items-stretch gap-3">
              {layout.widgets.map(({ id, columns }, index) => {
                const widget = WIDGETS.find((w) => w.id === id)
                if (!widget) return null
                return (
                  <HomeTile
                    key={id}
                    id={id}
                    title={widget.title}
                    columns={columns}
                    index={index}
                    savedHeight={savedHeight(savedWidgets, { id, columns })}
                    editing={editing}
                    Component={widget.Component}
                    onEdit={() => onEditingChange(true)}
                    onRemove={(removed) => change(hideWidget(layout, removed))}
                    onColumns={(resized, next) =>
                      change(setColumns(layout, resized, next))
                    }
                  />
                )
              })}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      {layout.widgets.length === 0 && (
        <p className="py-4 text-center text-sm text-base-content/60">
          No widgets. Tap Edit, then Add widget.
        </p>
      )}

      {adding && (
        <AddWidgetDialog
          available={available}
          onAdd={(id, columns) => change(showWidget(layout, id, columns))}
          onClose={() => setAdding(false)}
        />
      )}
    </div>
  )
}
