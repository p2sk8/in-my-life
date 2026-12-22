import { useRef } from 'react'
import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { Modal } from '../modal'

interface ChoiceModalProps {
  title: string
  /** Shows the current choice on the button that opens the list. */
  current: ReactNode
  /** The list of choices; call `close` once one is picked. */
  children: (close: () => void) => ReactNode
  /** Called when the list opens, to load what only it needs. */
  onOpen?: () => void
}

export function ChoiceModal({
  title,
  current,
  children,
  onOpen,
}: ChoiceModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const close = () => dialogRef.current?.close()

  return (
    <>
      <button
        type="button"
        aria-label={`Change ${title.toLowerCase()}`}
        onClick={() => {
          onOpen?.()
          dialogRef.current?.showModal()
        }}
        className="btn btn-ghost h-auto w-full justify-between rounded-xl border border-base-300 py-3 text-left font-normal"
      >
        <span className="min-w-0">{current}</span>
        <ChevronRight
          className="size-4 shrink-0 text-base-content/60"
          aria-hidden="true"
        />
      </button>
      <Modal
        dialogRef={dialogRef}
        label={title}
        boxClassName="max-w-3xl w-full max-h-[85vh] overflow-y-hidden p-0 flex flex-col"
      >
        <Modal.Header>
          <Modal.Title>{title}</Modal.Title>
          <Modal.Close />
        </Modal.Header>
        <Modal.Body>{children(close)}</Modal.Body>
      </Modal>
    </>
  )
}
