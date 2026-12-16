import { useRef, useState } from 'react'

type DeleteMutation = (
  id: number,
  options: { onSuccess: () => void; onError: (error: Error) => void },
) => void

/** State behind a "confirm before deleting" dialog. */
export function useDeleteConfirmation(mutate: DeleteMutation) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [pending, setPending] = useState<{ id: number; name: string } | null>(
    null,
  )
  const [error, setError] = useState<string | null>(null)

  function close() {
    setPending(null)
    dialogRef.current?.close()
  }

  return {
    dialogRef,
    pendingName: pending?.name ?? null,
    error,
    dismissError: () => setError(null),
    prompt(id: number, name: string) {
      setPending({ id, name })
      dialogRef.current?.showModal()
    },
    confirm() {
      if (!pending) return
      mutate(pending.id, {
        onSuccess: () => {
          setError(null)
          close()
        },
        onError: (err) => {
          setError(err.message)
          close()
        },
      })
    },
    cancel: close,
  }
}
