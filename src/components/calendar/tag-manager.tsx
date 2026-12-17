import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'

import { ErrorAlert } from '#/components/error-alert'
import { useDeleteCalendarTag } from '#/queries/calendar-tags'
import { TagChip } from './tag-chip'
import { TagEditor } from './tag-editor'
import type { CalendarTag } from './tags'

export function TagManager({ tags }: { tags: CalendarTag[] }) {
  // `new`, the id being edited, or nothing.
  const [editing, setEditing] = useState<number | 'new' | null>(null)
  const [confirming, setConfirming] = useState<number | null>(null)
  const remove = useDeleteCalendarTag()
  const close = () => setEditing(null)

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold">Tags</h3>

      {remove.isError && (
        <ErrorAlert message={`Couldn't delete tag: ${remove.error.message}`} />
      )}

      {tags.length === 0 && editing !== 'new' && (
        <p className="text-sm text-base-content/60">No tags yet.</p>
      )}

      <ul className="space-y-2">
        {tags.map((tag) => (
          <li key={tag.id}>
            {editing === tag.id ? (
              <TagEditor
                tag={tag}
                tags={tags}
                onSaved={close}
                onCancel={close}
              />
            ) : (
              <div className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <TagChip tag={tag} />
                </div>
                {confirming === tag.id ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setConfirming(null)}
                      className="btn btn-ghost btn-xs"
                    >
                      Keep
                    </button>
                    <button
                      type="button"
                      onClick={() => remove.mutate(tag.id)}
                      disabled={remove.isPending}
                      className="btn btn-error btn-xs"
                    >
                      Delete {tag.name}?
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setEditing(tag.id)}
                      className="btn btn-ghost btn-xs btn-square"
                      aria-label={`Edit tag ${tag.name}`}
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirming(tag.id)}
                      className="btn btn-ghost btn-xs btn-square text-error"
                      aria-label={`Delete tag ${tag.name}`}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>

      {editing === 'new' ? (
        <TagEditor tags={tags} onSaved={close} onCancel={close} />
      ) : (
        <button
          type="button"
          onClick={() => setEditing('new')}
          className="btn btn-soft btn-sm w-full"
        >
          <Plus className="size-4" aria-hidden="true" />
          New tag
        </button>
      )}
    </div>
  )
}
