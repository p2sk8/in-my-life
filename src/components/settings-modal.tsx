import { useEffect, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { X, ExternalLink } from 'lucide-react'
import { SettingsContent } from './settings-content'

interface SettingsModalProps {
  open: boolean
  onClose: () => void
}

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open) {
      if (!dialog.open) dialog.showModal()
    } else {
      if (dialog.open) dialog.close()
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handleClose = () => onClose()
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [onClose])

  return (
    <dialog ref={dialogRef} className="modal">
      <div className="modal-box max-w-5xl w-full max-h-[85vh] overflow-y-hidden p-0 flex flex-col">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-base-100 border-b border-base-200 px-4 md:px-6 py-3 md:py-4 shrink-0">
          <div>
            <h2 className="font-display text-lg md:text-xl">Settings</h2>
            <p className="text-xs text-base-content/50 hidden sm:block">
              Preview daisyUI components and colors for the current theme.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/settings"
              onClick={onClose}
              className="btn btn-ghost btn-xs md:btn-sm gap-1.5"
            >
              <ExternalLink className="size-3.5" />
              <span className="hidden sm:inline">Open full page</span>
            </Link>
            <button
              onClick={onClose}
              className="btn btn-sm btn-circle btn-ghost"
              aria-label="Close"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
        <div className="overflow-y-auto p-4 md:p-6">
          <SettingsContent onClose={onClose} />
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  )
}
