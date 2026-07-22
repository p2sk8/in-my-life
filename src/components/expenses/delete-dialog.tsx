import type { RefObject } from 'react'

interface DeleteDialogProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  pendingDescription: string | null
  isPending: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteDialog({
  dialogRef,
  pendingDescription,
  isPending,
  onConfirm,
  onCancel,
}: DeleteDialogProps) {
  return (
    <dialog ref={dialogRef} className="modal">
      <div className="modal-box">
        <h3 className="text-lg font-semibold">Delete transaction?</h3>
        <p className="py-3 text-sm text-base-content/60">
          This will permanently delete &ldquo;{pendingDescription}&rdquo;.
        </p>
        <div className="modal-action">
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
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onCancel}>close</button>
      </form>
    </dialog>
  )
}
