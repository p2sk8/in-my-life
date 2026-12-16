import { Link } from '@tanstack/react-router'
import { LogOut, LogIn } from 'lucide-react'
import { useAuth } from './auth-provider'
import { useReducedMotion } from './reduced-motion-provider'
import { ThemeSelector } from './theme-selector'
import { FontSelector } from './font-selector'
import { useCategoryPickerMode } from './expenses/category-picker-provider'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card card-border bg-base-100">
      <div className="card-body">
        <h2 className="card-title text-base md:text-lg">{title}</h2>
        {children}
      </div>
    </div>
  )
}

export function SettingsContent({ onClose }: { onClose?: () => void }) {
  const { user, isAuthenticated, isPending, signOut } = useAuth()
  const { reducedMotion, setReducedMotion } = useReducedMotion()
  const { mode, setMode } = useCategoryPickerMode()

  return (
    <div className="space-y-6">
      <Section title="Account">
        {isPending ? (
          <span className="loading loading-spinner loading-sm" />
        ) : isAuthenticated && user ? (
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">
              {user.user_metadata.full_name as string | undefined ?? user.email}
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

      <Section title="Theme">
        <ThemeSelector />
      </Section>

      <Section title="Font">
        <FontSelector />
      </Section>

      <Section title="Expenses Tracker">
        <div className="space-y-3">
          <p className="text-sm text-base-content/60">
            Choose how to pick categories when adding or filtering transactions.
          </p>
          <div className="flex gap-3">
            <label
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-all ${
                mode === 'dropdown'
                  ? 'border-primary bg-primary/5'
                  : 'border-base-300 bg-base-100'
              }`}
            >
              <input
                type="radio"
                name="categoryPickerMode"
                className="radio radio-primary radio-sm"
                checked={mode === 'dropdown'}
                onChange={() => setMode('dropdown')}
              />
              <div>
                <p className="text-sm font-medium">Dropdown</p>
                <p className="text-xs text-base-content/50">
                  Quick inline list below the button
                </p>
              </div>
            </label>
            <label
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-all ${
                mode === 'modal'
                  ? 'border-primary bg-primary/5'
                  : 'border-base-300 bg-base-100'
              }`}
            >
              <input
                type="radio"
                name="categoryPickerMode"
                className="radio radio-primary radio-sm"
                checked={mode === 'modal'}
                onChange={() => setMode('modal')}
              />
              <div>
                <p className="text-sm font-medium">Modal</p>
                <p className="text-xs text-base-content/50">
                  Full screen-centered popup
                </p>
              </div>
            </label>
          </div>
        </div>
      </Section>

      <Section title="Accessibility">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Reduce motion</p>
            <p className="text-xs text-base-content/50">
              Disable animations and transitions
            </p>
          </div>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={reducedMotion}
            onChange={(e) => setReducedMotion(e.target.checked)}
          />
        </div>
      </Section>
    </div>
  )
}
