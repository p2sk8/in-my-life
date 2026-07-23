import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Settings } from 'lucide-react'
import { SettingsModal } from './settings-modal'

export function Navbar() {
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <div className="navbar bg-base-100 border-b border-base-200 min-h-13 md:min-h-16 px-3 md:px-6">
      <div className="navbar-start">
        <Link to="/" className="text-lg md:text-xl font-bold tracking-tight">
          In My Life
        </Link>
      </div>
      <div className="navbar-end">
        <button
          onClick={() => setSettingsOpen(true)}
          className="btn btn-ghost btn-xs md:btn-sm btn-square"
          aria-label="Settings"
        >
          <Settings className="size-4 md:size-5" />
        </button>
      </div>

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  )
}
