import { createContext, useContext } from 'react'
import type { ReactNode, RefObject } from 'react'
import { X } from 'lucide-react'

interface ModalContextValue {
  dialogRef: RefObject<HTMLDialogElement | null>
}

const ModalContext = createContext<ModalContextValue | null>(null)

interface ModalProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  children: ReactNode
  boxClassName?: string
  label?: string
  onClose?: () => void
}

interface ModalComponent {
  (props: ModalProps): ReactNode
  Header: typeof Header
  Title: typeof Title
  Body: typeof Body
  Actions: typeof Actions
  Close: typeof Close
}

export const Modal: ModalComponent = ({
  dialogRef,
  children,
  boxClassName = '',
  label,
  onClose,
}) => {
  return (
    <ModalContext.Provider value={{ dialogRef }}>
      <dialog
        ref={dialogRef}
        className="modal px-3"
        aria-label={label}
        onClose={onClose}
      >
        <div className={`modal-box rounded-2xl ${boxClassName}`}>
          {children}
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </ModalContext.Provider>
  )
}

function useModalContext() {
  const ctx = useContext(ModalContext)
  if (!ctx) throw new Error('Modal sub-components must be used inside <Modal>')
  return ctx
}

function Header({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`sticky top-0 z-10 flex items-center justify-between gap-4 bg-base-100 border-b border-base-300 px-4 md:px-6 py-3 md:py-4 shrink-0 ${className}`}
    >
      {children}
    </div>
  )
}

function Title({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <h2 className={`font-display text-lg md:text-xl ${className}`}>
      {children}
    </h2>
  )
}

function Body({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`overflow-y-auto p-4 md:p-6 ${className}`}>{children}</div>
  )
}

function Actions({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`modal-action ${className}`}>{children}</div>
}

function Close({ className = '' }: { className?: string }) {
  const { dialogRef } = useModalContext()
  return (
    <button
      onClick={() => dialogRef.current?.close()}
      className={`btn btn-circle btn-ghost size-10 ${className}`}
      aria-label="Close"
    >
      <X className="size-4" />
    </button>
  )
}

Modal.Header = Header
Modal.Title = Title
Modal.Body = Body
Modal.Actions = Actions
Modal.Close = Close
