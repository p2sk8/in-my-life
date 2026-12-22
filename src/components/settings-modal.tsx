import { useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Settings, ExternalLink } from 'lucide-react'
import { Modal } from './modal'
import { SettingsContent } from './settings-content'

export function SettingsModal() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  function close() {
    dialogRef.current?.close()
  }

  return (
    <>
      <button
        onClick={() => {
          setIsOpen(true)
          dialogRef.current?.showModal()
        }}
        className="btn btn-ghost btn-square size-10 rounded-xl text-base-content/70"
        aria-label="Settings"
      >
        <Settings className="size-5" aria-hidden="true" />
      </button>
      <Modal
        dialogRef={dialogRef}
        onClose={() => setIsOpen(false)}
        boxClassName="max-w-5xl w-full max-h-[85vh] overflow-y-hidden p-0 flex flex-col"
      >
        <Modal.Header>
          <Modal.Title>Settings</Modal.Title>
          <div className="flex items-center gap-2">
            <Link
              to="/settings"
              onClick={close}
              className="btn btn-ghost btn-xs md:btn-sm gap-1.5"
            >
              <ExternalLink className="size-3.5" />
              <span className="hidden sm:inline">Open full page</span>
            </Link>
            <Modal.Close />
          </div>
        </Modal.Header>
        <Modal.Body>
          <SettingsContent onClose={close} isShown={isOpen} />
        </Modal.Body>
      </Modal>
    </>
  )
}
