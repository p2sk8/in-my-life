import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { X, ExternalLink } from 'lucide-react'
import { SettingsContent } from './settings-content'

interface SettingsModalProps {
  open: boolean
  onClose: () => void
}

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closingRef = useRef(false)
  const [closing, setClosing] = useState(false)

  const animateClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true
    setClosing(true)
  }, [])

  const finishClose = useCallback(() => {
    closingRef.current = false
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.style.setProperty('display', 'none', 'important')
    setClosing(false)
    onClose()
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open) {
      closingRef.current = false
      setClosing(false)
      dialog.style.display = ''
      if (!dialog.open) dialog.showModal()
    } else {
      if (dialog.open) {
        dialog.style.display = ''
        dialog.close()
      }
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handleCancel = (e: Event) => {
      e.preventDefault()
      animateClose()
    }
    dialog.addEventListener('cancel', handleCancel)
    return () => dialog.removeEventListener('cancel', handleCancel)
  }, [animateClose])

  return (
    <dialog
      ref={dialogRef}
      className={`modal${closing ? ' modal-closing' : ''}`}
      onAnimationEnd={(e) => {
        if (e.animationName === 'modalFadeOut' && closing) {
          finishClose()
        }
      }}
    >
      <div className="modal-box max-w-5xl w-full max-h-[85vh] overflow-y-hidden p-0 flex flex-col">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-base-100 border-b border-base-200 px-4 md:px-6 py-3 md:py-4 shrink-0">
          <div>
            <h2 className="font-display text-lg md:text-xl">Settings</h2>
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
              onClick={animateClose}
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
      <form className="modal-backdrop">
        <button onClick={animateClose}>close</button>
      </form>
    </dialog>
  )
}