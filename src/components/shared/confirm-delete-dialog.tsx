import type { RefObject } from 'react'
import { Modal } from '../modal'

interface ConfirmDeleteDialogProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  itemName: string | null
  itemLabel: string
  isPending: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDeleteDialog({
  dialogRef,
  itemName,
  itemLabel,
  isPending,
  onConfirm,
  onCancel,
}: ConfirmDeleteDialogProps) {
  return (
    <Modal dialogRef={dialogRef} onClose={onCancel}>
      <h3 className="text-lg font-semibold">Delete {itemLabel}?</h3>
      <p className="py-3 text-sm text-base-content/60">
        This will permanently delete &ldquo;{itemName}&rdquo;.
      </p>
      <Modal.Actions>
        <button onClick={onCancel} className="btn btn-ghost btn-sm">
          Cancel
        </button>
        <button
          onClick={onConfirm}
          disabled={isPending}
          className="btn btn-error btn-sm"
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
