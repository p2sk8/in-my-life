import { Link } from '@tanstack/react-router'

import { AppSwitcher } from './app-switcher'
import { LogoMark } from './logo-mark'
import { ReloadButton } from './reload-button'
import { SettingsModal } from './settings-modal'
import { useAppNames } from '#/components/app-names/app-names-provider'

export function Navbar() {
  const { names } = useAppNames()

  return (
    <header className="sticky top-0 z-30 flex h-13 items-center gap-1 border-b border-base-300 bg-base-100 px-3 md:h-16 md:px-6">
      <Link
        to="/"
        aria-label={names.brand}
        className="shrink-0 rounded-xl p-1"
        translate="no"
      >
        <LogoMark className="size-7 md:size-8" />
      </Link>
      <div className="min-w-0 flex-1">
        <AppSwitcher />
      </div>
      <ReloadButton />
      <SettingsModal />
    </header>
  )
}
