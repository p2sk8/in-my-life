import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { SettingsModal } from './settings-modal'
import { CatSvg } from './cute-cat'

export function Navbar() {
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
        <Link to="/" className="flex items-center gap-4" translate="no">
          <CatSvg className="size-7 md:size-8 cat-navbar-svg scale-180" />
          <span className="text-lg md:text-xl font-bold tracking-tight">
            In My Life
          </span>
        </Link>
      </div>
      <div className="navbar-end">
        <SettingsModal />
      </div>
    </div>
  )
}
