import type { RefObject } from 'react'
import { Modal } from '../modal'

interface ConfirmDeleteDialogProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  itemName: string | null
  itemLabel: string
  /** What else the user should know before deleting. */
  note?: string
  isPending: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDeleteDialog({
  dialogRef,
  itemName,
  itemLabel,
  note,
  isPending,
  onConfirm,
  onCancel,
}: ConfirmDeleteDialogProps) {
  return (
    <Modal dialogRef={dialogRef} onClose={onCancel}>
      <h3 className="font-display text-xl">Delete {itemLabel}?</h3>
      <p className="py-3 text-sm text-base-content/70">
        This will permanently delete &ldquo;{itemName}&rdquo;.
        {note && ` ${note}`}
      </p>
      <Modal.Actions>
        <button onClick={onCancel} className="btn btn-ghost h-10 rounded-xl">
          Cancel
        </button>
        <button
          onClick={onConfirm}
          disabled={isPending}
          className="btn btn-error h-10 rounded-xl"
        >
          {isPending ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            'Delete'
          )}
        </button>
      </Modal.Actions>
    </Modal>
  )
}
