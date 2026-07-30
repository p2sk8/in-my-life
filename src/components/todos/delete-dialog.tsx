import type { RefObject } from 'react'
import { Modal } from '../modal'

interface DeleteDialogProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  pendingName: string | null
  isPending: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteDialog({
  dialogRef,
  pendingName,
  isPending,
  onConfirm,
  onCancel,
}: DeleteDialogProps) {
  return (
    <Modal dialogRef={dialogRef} onClose={onCancel}>
      <h3 className="text-lg font-semibold">Delete todo?</h3>
      <p className="py-3 text-sm text-base-content/60">
        This will permanently delete &ldquo;{pendingName}&rdquo;.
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
