import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { SettingsModal } from './settings-modal'
import { LogoMark } from './logo-mark'
import { useAppNames } from '#/components/app-names/app-names-provider'

export function Navbar() {
  const { names } = useAppNames()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50)
          ticking = false
        })
        ticking = true
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`navbar bg-base-200 border-b border-base-300 min-h-13 md:min-h-16 px-3 md:px-6 transition-shadow duration-300 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="navbar-start gap-2">
        <Link to="/" className="flex items-center gap-2" translate="no">
          <LogoMark className="size-7 md:size-8" />
          <span className="text-lg md:text-xl font-bold tracking-tight">
            {names.brand}
          </span>
        </Link>
      </div>
      <div className="navbar-end">
        <SettingsModal />
      </div>
    </div>
  )
}
