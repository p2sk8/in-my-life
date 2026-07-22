import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useAuth } from './auth-provider'
import { Settings, ChevronDown, Palette } from 'lucide-react'

const DAISY_THEMES = [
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

const CATTUCCIN_THEMES = [
  { id: 'latte', label: 'Catppuccin Latte', icon: '☕' },
  { id: 'frappe', label: 'Catppuccin Frappé', icon: '🪴' },
  { id: 'macchiato', label: 'Catppuccin Macchiato', icon: '🌺' },
  { id: 'mocha', label: 'Catppuccin Mocha', icon: '🌿' },
]

const THEMES = [...DAISY_THEMES, ...CATTUCCIN_THEMES]

export function Navbar() {
  const { user, isAuthenticated, isPending, signOut } = useAuth()

  return (
    <div className="navbar bg-base-100 border-b border-base-200 min-h-13 md:min-h-16 px-3 md:px-6">
      <div className="navbar-start">
        <Link to="/" className="text-lg md:text-xl font-bold tracking-tight">
          In My Life
        </Link>
      </div>
      <div className="navbar-end">
        <details className="dropdown dropdown-end">
          <summary
            className="btn btn-ghost btn-xs md:btn-sm btn-square"
            aria-label="Settings"
          >
            <Settings className="size-4 md:size-5" />
          </summary>
          <div className="dropdown-content z-50 card card-compact bg-base-100 border border-base-200 shadow-md p-3 w-48 mt-2">
            <ThemeSelector />
            <Link
              to="/settings"
              className="btn btn-ghost btn-xs gap-2 w-full justify-start mt-1"
            >
              <Palette className="size-3.5" />
              Theme Showcase
            </Link>
            <div className="border-t border-base-200 pt-2 mt-2">
              {isPending ? null : isAuthenticated && user ? (
                <div className="flex flex-col gap-2">
                  <span className="text-xs text-base-content/70 truncate">
                    {user.user_metadata.full_name ?? user.email}
                  </span>
                  <button
                    onClick={signOut}
                    className="btn btn-ghost btn-xs w-full"
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth/login"
                  className="btn btn-primary btn-xs w-full"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </details>
      </div>
    </div>
  )
}

function ThemeSelector() {
  const [theme, setTheme] = useState(getInitialTheme())

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="dropdown dropdown-bottom dropdown-end w-full">
      <label
        tabIndex={0}
        className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 w-full capitalize transition-all duration-200"
      >
        {THEMES.find((t) => t.id === theme)?.icon} {theme}
        <ChevronDown className="size-4" />
      </label>
      <ul
        tabIndex={0}
        className="dropdown-content menu z-10 mt-1 w-full rounded-xl border border-base-300 bg-base-100 p-2 shadow-lg"
      >
        {THEMES.map((t) => (
          <li key={t.id}>
            <button
              onClick={() => setTheme(t.id)}
              className={`text-sm ${
                theme === t.id ? 'active bg-primary/10 text-primary' : ''
              }`}
            >
              {t.icon} {t.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function getInitialTheme() {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('theme') || 'light'
  }
  return 'light'
}
