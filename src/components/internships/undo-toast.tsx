import { useEffect, useRef } from 'react'

const SHOWN_FOR = 8000

/** Says what was just done, with a way back, and goes away by itself. */
export function UndoToast({
  text,
  onUndo,
  onClose,
}: {
  text: string
  onUndo: () => void
  onClose: () => void
}) {
  const close = useRef(onClose)
  useEffect(() => {
    close.current = onClose
  })
  useEffect(() => {
    const timer = setTimeout(() => close.current(), SHOWN_FOR)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-4 z-20 mx-auto flex w-fit max-w-full items-center gap-2 rounded-xl bg-base-content py-1 pr-1 pl-4 text-sm text-base-100 shadow-lg"
    >
      <span className="min-w-0 break-words">{text}</span>
      <button
        type="button"
        onClick={onUndo}
        className="h-10 shrink-0 cursor-pointer rounded-lg px-3 font-bold underline"
      >
        Undo
      </button>
    </div>
  )
}
