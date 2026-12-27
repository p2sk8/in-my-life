import { useState } from 'react'
import { RotateCw } from 'lucide-react'

/** Shown only in the installed app, which has no browser reload button. */
export function ReloadButton() {
  const [isReloading, setIsReloading] = useState(false)

  return (
    <button
      type="button"
      onClick={() => {
        setIsReloading(true)
        window.location.reload()
      }}
      className="btn btn-ghost btn-square size-10 rounded-xl text-base-content/70 not-standalone:hidden"
      aria-label="Reload"
    >
      <RotateCw
        className={`size-5 ${isReloading ? 'animate-spin' : ''}`}
        aria-hidden="true"
      />
    </button>
  )
}
