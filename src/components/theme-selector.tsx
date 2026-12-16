import { useEffect, useState } from 'react'

interface ThemeEntry {
  id: string
  label: string
  icon: string
}

const DAISY_THEMES: ThemeEntry[] = [
  { id: 'light', label: 'Light', icon: '💡' },
  { id: 'dark', label: 'Dark', icon: '🌙' },
  { id: 'cupcake', label: 'Cupcake', icon: '🧁' },
  { id: 'bumblebee', label: 'Bumblebee', icon: '🐝' },
  { id: 'emerald', label: 'Emerald', icon: '🌿' },
  { id: 'corporate', label: 'Corporate', icon: '🏢' },
  { id: 'synthwave', label: 'Synthwave', icon: '🌴' },
  { id: 'retro', label: 'Retro', icon: '📼' },
  { id: 'cyberpunk', label: 'Cyberpunk', icon: '🤖' },
  { id: 'valentine', label: 'Valentine', icon: '🌸' },
  { id: 'halloween', label: 'Halloween', icon: '🎃' },
  { id: 'garden', label: 'Garden', icon: '🌻' },
  { id: 'forest', label: 'Forest', icon: '🌲' },
  { id: 'aqua', label: 'Aqua', icon: '💧' },
  { id: 'lofi', label: 'Lofi', icon: '🎧' },
  { id: 'pastel', label: 'Pastel', icon: '🎨' },
  { id: 'fantasy', label: 'Fantasy', icon: '🧙' },
  { id: 'wireframe', label: 'Wireframe', icon: '📐' },
  { id: 'black', label: 'Black', icon: '⬛' },
  { id: 'luxury', label: 'Luxury', icon: '💎' },
  { id: 'dracula', label: 'Dracula', icon: '🧛' },
  { id: 'cmyk', label: 'Cmyk', icon: '🖨️' },
  { id: 'autumn', label: 'Autumn', icon: '🍂' },
  { id: 'business', label: 'Business', icon: '💼' },
  { id: 'acid', label: 'Acid', icon: '🧪' },
  { id: 'lemonade', label: 'Lemonade', icon: '🍋' },
  { id: 'night', label: 'Night', icon: '🌃' },
  { id: 'coffee', label: 'Coffee', icon: '☕' },
  { id: 'winter', label: 'Winter', icon: '❄️' },
  { id: 'dim', label: 'Dim', icon: '🌆' },
  { id: 'nord', label: 'Nord', icon: '🏔️' },
  { id: 'sunset', label: 'Sunset', icon: '🌅' },
  { id: 'caramellatte', label: 'Caramel Latte', icon: '🥤' },
  { id: 'abyss', label: 'Abyss', icon: '🕳️' },
  { id: 'silk', label: 'Silk', icon: '🧵' },
]

const CATTUCCIN_THEMES: ThemeEntry[] = [
  { id: 'latte', label: 'Catppuccin Latte', icon: '☕' },
  { id: 'frappe', label: 'Catppuccin Frappé', icon: '🪴' },
  { id: 'macchiato', label: 'Catppuccin Macchiato', icon: '🌺' },
  { id: 'mocha', label: 'Catppuccin Mocha', icon: '🌿' },
]

const THEMES = [...DAISY_THEMES, ...CATTUCCIN_THEMES]

function getInitialTheme() {
  if (typeof window !== 'undefined') {
    return (
      document.documentElement.getAttribute('data-theme') ||
      localStorage.getItem('theme') ||
      'light'
    )
  }
  return 'light'
}

export function ThemeSelector() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    setTheme(getInitialTheme())
  }, [])

  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  const handleThemeChange = (themeId: string) => {
    document.documentElement.setAttribute('data-theme', themeId)
    setTheme(themeId)
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
      {THEMES.map((t) => (
        <button
          key={t.id}
          onClick={() => handleThemeChange(t.id)}
          className={`btn btn-ghost btn-sm justify-start text-left font-normal ${
            theme === t.id
              ? 'bg-primary/10 text-primary ring-1 ring-primary/30'
              : ''
          }`}
        >
          <span className="flex items-center gap-2">
            <span className="text-base" aria-hidden="true">
              {t.icon}
            </span>
            {t.label}
          </span>
        </button>
      ))}
    </div>
  )
}
