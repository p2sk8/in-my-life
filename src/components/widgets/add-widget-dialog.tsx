import { useEffect, useRef } from 'react'

import { COLUMN_OPTIONS } from './layout'
import type { WidgetColumns } from './layout'
import type { WidgetDefinition } from './registry'
import { useAppNames } from '#/components/app-names/app-names-provider'
import { Modal } from '#/components/modal'

/** Lists the widgets not on the home page, to add in one or two columns. */
export function AddWidgetDialog({
  available,
  onAdd,
  onClose,
}: {
  available: WidgetDefinition[]
  onAdd: (id: string, columns: WidgetColumns) => void
  onClose: () => void
}) {
  const { names } = useAppNames()
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => dialogRef.current?.showModal(), [])

  return (
    <Modal dialogRef={dialogRef} onClose={onClose}>
      <h3 className="text-lg font-semibold">Add a widget</h3>
      {available.length === 0 ? (
        <p className="py-4 text-sm text-base-content/60">
          Every widget is already on your home page.
        </p>
      ) : (
        <ul className="mt-3 space-y-3">
          {available.map(({ id, title, description, icon: Icon }) => (
            <li
              key={id}
              className="space-y-3 rounded-2xl border border-base-200 p-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl tint-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    {id === 'todos' ? names.todos : title}
                  </p>
                  <p className="text-xs text-base-content/60">{description}</p>
                </div>
              </div>
              <div className="join w-full">
                {COLUMN_OPTIONS.map((columns) => (
                  <button
                    type="button"
                    key={columns}
                    aria-label={`Add ${title} in ${columns} ${columns === 1 ? 'column' : 'columns'}`}
                    onClick={() => {
                      onAdd(id, columns)
                      dialogRef.current?.close()
                    }}
                    className="btn btn-sm join-item flex-1"
                  >
                    {columns} {columns === 1 ? 'column' : 'columns'}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        className="btn btn-sm mt-3 w-full"
      >
        Close
      </button>
    </Modal>
  )
}
