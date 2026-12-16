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
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">
            {(user.user_metadata.full_name as string | undefined) ?? user.email}
          </span>
          <span className="text-xs text-base-content/50">{user.email}</span>
          <div className="mt-2">
            <button
              onClick={() => {
                signOut()
                onClose?.()
              }}
              className="btn btn-error btn-sm gap-2"
            >
              <LogOut className="size-4" />
              Sign out
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <p className="text-sm text-base-content/60">
            Sign in to access all features.
          </p>
          <Link
            to="/auth/login"
            onClick={onClose}
            className="btn btn-primary btn-sm gap-2 w-fit"
          >
            <LogIn className="size-4" />
            Sign in
          </Link>
        </div>
      )}
    </Section>
  )
}
