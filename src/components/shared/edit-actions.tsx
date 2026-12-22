import { Trash2 } from 'lucide-react'

/** The buttons under an edit form that opened in place of a row. */
export function EditActions({
  onSave,
  onCancel,
  onDelete,
  isSaving,
  canSave = true,
}: {
  /** Omit inside a `<form>`, which Save then submits. */
  onSave?: () => void
  onCancel: () => void
  /** Omit where there is nothing saved yet to delete. */
  onDelete?: () => void
  isSaving: boolean
  canSave?: boolean
}) {
  return (
    <div className="flex items-center justify-end gap-2">
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="btn btn-ghost btn-sm mr-auto h-10 rounded-xl px-2 text-danger"
        >
          <Trash2 className="size-4" aria-hidden="true" />
          Delete
        </button>
      )}
      <button
        type="button"
        onClick={onCancel}
        className="btn btn-ghost btn-sm h-10 rounded-xl"
      >
        Cancel
      </button>
      <button
        type={onSave ? 'button' : 'submit'}
        onClick={onSave}
        disabled={isSaving || !canSave}
        className="btn btn-primary btn-sm h-10 rounded-xl"
      >
        {isSaving && <span className="loading loading-spinner loading-xs" />}
        Save
      </button>
    </div>
  )
}
