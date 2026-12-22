import { Link } from '@tanstack/react-router'
import { LogIn, LogOut } from 'lucide-react'

import { useAuth } from '../auth-provider'
import { Section } from './section'

export function AccountSection({ onClose }: { onClose?: () => void }) {
  const { user, isAuthenticated, isPending, signOut } = useAuth()

  return (
    <Section title="Account">
      {isPending ? (
        <span className="loading loading-spinner loading-sm" />
      ) : isAuthenticated && user ? (
        <div className="flex items-center justify-between gap-3 pt-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              {(user.user_metadata.full_name as string | undefined) ??
                user.email}
            </p>
            <p className="truncate text-xs text-base-content/70">
              {user.email}
            </p>
          </div>
          <button
            onClick={() => {
              signOut()
              onClose?.()
            }}
            className="btn btn-ghost h-10 shrink-0 gap-2 rounded-xl border-base-300 px-3 text-sm text-danger"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Sign out
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 pt-2">
          <p className="text-sm text-base-content/70">
            Sign in to access all features.
          </p>
          <Link
            to="/auth/login"
            onClick={onClose}
            className="btn btn-primary h-10 shrink-0 gap-2 rounded-xl px-3 text-sm"
          >
            <LogIn className="size-4" aria-hidden="true" />
            Sign in
          </Link>
        </div>
      )}
    </Section>
  )
}
