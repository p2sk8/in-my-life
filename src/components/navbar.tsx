import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useAuth } from './auth-provider'
import { Settings, ChevronDown } from 'lucide-react'

const THEMES = [
  'light',
  'dark',
  'cupcake',
  'bumblebee',
  'emerald',
  'corporate',
  'synthwave',
  'retro',
  'cyberpunk',
  'valentine',
  'halloween',
  'garden',
  'forest',
  'aqua',
  'lofi',
  'pastel',
  'fantasy',
  'wireframe',
  'black',
  'luxury',
  'dracula',
  'cmyk',
  'autumn',
  'business',
  'acid',
  'lemonade',
  'night',
  'coffee',
  'winter',
  'dim',
  'nord',
  'sunset',
  'caramellatte',
  'abyss',
  'silk',
]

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
        {theme}
        <ChevronDown className="size-4" />
      </label>
      <ul
        tabIndex={0}
        className="dropdown-content menu z-10 mt-1 w-full rounded-xl border border-base-300 bg-base-100 p-2 shadow-lg"
      >
        {THEMES.map((t) => (
          <li key={t}>
            <button
              onClick={() => setTheme(t)}
              className={`text-sm capitalize ${
                theme === t ? 'active bg-primary/10 text-primary' : ''
              }`}
            >
              {t}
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
