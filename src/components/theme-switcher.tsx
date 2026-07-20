import { Sun, Moon } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ThemeSwitcher() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldBeDark = saved === 'dark' || (!saved && prefersDark)
    setIsDark(shouldBeDark)
    document.documentElement.setAttribute('data-theme', shouldBeDark ? 'dark' : 'light')
  }, [])

  function toggle() {
    setIsDark((prev) => {
      const next = !prev
      const theme = next ? 'dark' : 'light'
      document.documentElement.setAttribute('data-theme', theme)
      localStorage.setItem('theme', theme)
      return next
    })
  }

  return (
    <label className="swap swap-rotate">
      <input type="checkbox" checked={isDark} onChange={toggle} className="theme-controller" value="dark" />
      <Sun className="swap-off size-4 md:size-5" />
      <Moon className="swap-on size-4 md:size-5" />
    </label>
  )
}
