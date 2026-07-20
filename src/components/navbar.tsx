import { Link } from '@tanstack/react-router'
import { useAuth } from './auth-provider'
import { ThemeSwitcher } from './theme-switcher'

export function Navbar() {
  const { user, isAuthenticated, isPending, signOut } = useAuth()

  return (
    <div className="navbar bg-base-100 border-b border-base-200 min-h-13 md:min-h-16 px-3 md:px-6">
      <div className="flex-1 flex items-center gap-4 md:gap-6">
        <Link to="/" className="text-lg md:text-xl font-bold tracking-tight">
          In My Life
        </Link>
        <Link to="/expenses-tracker" className="link link-hover text-xs md:text-sm text-base-content/60">
          Expenses
        </Link>
      </div>
      <div className="flex-none gap-2">
        <ThemeSwitcher />
        {isPending ? null : isAuthenticated && user ? (
          <div className="flex items-center gap-2 md:gap-3">
            <span className="text-xs md:text-sm text-base-content/70 truncate max-w-28 md:max-w-40">
              {user.email}
            </span>
            <button onClick={signOut} className="btn btn-ghost btn-xs md:btn-sm">
              Sign out
            </button>
          </div>
        ) : (
          <Link to="/auth/login" className="btn btn-primary btn-xs md:btn-sm">
            Sign in
          </Link>
        )}
      </div>
    </div>
  )
}
