import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Settings, LogOut, LogIn } from 'lucide-react'
import { useAuth } from './auth-provider'
import { useReducedMotion } from './reduced-motion-provider'
import { ThemeSelector } from './theme-selector'
import { FontSelector } from './font-selector'
import { useCategoryPickerMode } from './expenses/category-picker-provider'

const SWATCHES = [
  { label: 'Primary', var: '--color-primary' },
  { label: 'Secondary', var: '--color-secondary' },
  { label: 'Accent', var: '--color-accent' },
  { label: 'Neutral', var: '--color-neutral' },
  { label: 'Base 100', var: '--color-base-100' },
  { label: 'Base 200', var: '--color-base-200' },
  { label: 'Base 300', var: '--color-base-300' },
  { label: 'Info', var: '--color-info' },
  { label: 'Success', var: '--color-success' },
  { label: 'Warning', var: '--color-warning' },
  { label: 'Error', var: '--color-error' },
]

function useThemeColors() {
  const [colors, setColors] = useState<{ label: string; value: string }[]>([])
  const [, forceUpdate] = useState(0)

  useEffect(() => {
    const style = getComputedStyle(document.documentElement)
    setColors(
      SWATCHES.map((s) => ({
        label: s.label,
        value: style.getPropertyValue(s.var).trim(),
      })),
    )
  }, [])

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const style = getComputedStyle(document.documentElement)
      setColors(
        SWATCHES.map((s) => ({
          label: s.label,
          value: style.getPropertyValue(s.var).trim(),
        })),
      )
      forceUpdate((n) => n + 1)
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  return colors
}

function PaletteGrid() {
  const colors = useThemeColors()

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {colors.map((c) => (
        <div key={c.label} className="card card-border card-sm bg-base-100">
          <div
            className="h-14 rounded-t-box"
            style={{ backgroundColor: c.value || 'transparent' }}
          />
          <div className="card-body px-3 py-2">
            <p className="text-xs font-medium">{c.label}</p>
            <p className="text-[10px] text-base-content/40 truncate">
              {c.value || '\u2014'}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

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

      <Section title="Color Palette">
        <PaletteGrid />
      </Section>

      <Section title="Typography">
        <div className="space-y-4">
          <FontSelector />
          <div className="rounded-box border border-base-300 bg-base-100 p-4 space-y-2">
            <p className="text-xs text-base-content/40 uppercase tracking-wider font-medium">
              Preview
            </p>
            <h3 className="font-display text-xl">The quick brown fox jumps over the lazy dog</h3>
            <p className="text-sm">
              The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor
              jugs. How vexingly quick daft zebras jump!
            </p>
            <p className="text-xs text-base-content/50">
              The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor
              jugs.
            </p>
          </div>
        </div>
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

      <Section title="Buttons">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button className="btn">Default</button>
            <button className="btn btn-neutral">Neutral</button>
            <button className="btn btn-primary">Primary</button>
            <button className="btn btn-secondary">Secondary</button>
            <button className="btn btn-accent">Accent</button>
            <button className="btn btn-info">Info</button>
            <button className="btn btn-success">Success</button>
            <button className="btn btn-warning">Warning</button>
            <button className="btn btn-error">Error</button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-outline">Outline</button>
            <button className="btn btn-primary btn-outline">Primary</button>
            <button className="btn btn-secondary btn-outline">Secondary</button>
            <button className="btn btn-accent btn-outline">Accent</button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-dash">Dash</button>
            <button className="btn btn-primary btn-dash">Primary</button>
            <button className="btn btn-soft">Soft</button>
            <button className="btn btn-primary btn-soft">Primary</button>
            <button className="btn btn-ghost">Ghost</button>
            <button className="btn btn-link">Link</button>
          </div>
          <div className="flex flex-wrap items-end gap-2">
            <button className="btn btn-xs">xs</button>
            <button className="btn btn-sm">sm</button>
            <button className="btn btn-md">md</button>
            <button className="btn btn-lg">lg</button>
            <button className="btn btn-xl">xl</button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-square btn-primary" aria-label="Square">
              <Settings className="size-4" />
            </button>
            <button className="btn btn-circle btn-primary" aria-label="Circle">
              <Settings className="size-4" />
            </button>
            <button className="btn btn-primary btn-wide">Wide</button>
            <button className="btn btn-primary btn-block">Block</button>
          </div>
        </div>
      </Section>

      <Section title="Form Elements">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <input type="text" placeholder="Default input" className="input" />
            <input type="text" placeholder="Bordered" className="input input-bordered" />
            <input type="text" placeholder="Ghost" className="input input-ghost" />
          </div>
          <div className="flex flex-wrap gap-3">
            <input type="text" placeholder="Primary" className="input input-primary" />
            <input type="text" placeholder="Secondary" className="input input-secondary" />
            <input type="text" placeholder="Accent" className="input input-accent" />
            <input type="text" placeholder="Info" className="input input-info" />
            <input type="text" placeholder="Success" className="input input-success" />
            <input type="text" placeholder="Warning" className="input input-warning" />
            <input type="text" placeholder="Error" className="input input-error" />
          </div>
          <div className="flex flex-wrap gap-3">
            <textarea className="textarea" placeholder="Textarea" />
            <textarea className="textarea textarea-bordered" placeholder="Bordered" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select className="select">
              <option>Default</option>
              <option>Option 1</option>
              <option>Option 2</option>
            </select>
            <select className="select select-primary">
              <option>Primary</option>
              <option>Option 1</option>
              <option>Option 2</option>
            </select>
            <select className="select select-ghost">
              <option>Ghost</option>
              <option>Option 1</option>
              <option>Option 2</option>
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="checkbox" />
              Default
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="checkbox checkbox-primary" defaultChecked />
              Primary
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="checkbox checkbox-secondary" />
              Secondary
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="checkbox checkbox-accent" defaultChecked />
              Accent
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="radio-demo" className="radio" />
              Default
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="radio-demo" className="radio radio-primary" defaultChecked />
              Primary
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="radio-demo2" className="radio radio-secondary" />
              Secondary
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="radio-demo2" className="radio radio-accent" defaultChecked />
              Accent
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="toggle" />
              Default
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="toggle toggle-primary" defaultChecked />
              Primary
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="toggle toggle-secondary" />
              Secondary
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="toggle toggle-accent" defaultChecked />
              Accent
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <input type="range" min={0} max={100} defaultValue={40} className="range w-40" />
            <input
              type="range"
              min={0}
              max={100}
              defaultValue={60}
              className="range range-primary w-40"
            />
            <input
              type="range"
              min={0}
              max={100}
              defaultValue={80}
              className="range range-secondary w-40"
            />
          </div>
        </div>
      </Section>

      <Section title="Data Display">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge">Default</span>
            <span className="badge badge-neutral">Neutral</span>
            <span className="badge badge-primary">Primary</span>
            <span className="badge badge-secondary">Secondary</span>
            <span className="badge badge-accent">Accent</span>
            <span className="badge badge-info">Info</span>
            <span className="badge badge-success">Success</span>
            <span className="badge badge-warning">Warning</span>
            <span className="badge badge-error">Error</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge badge-outline">Outline</span>
            <span className="badge badge-primary badge-outline">Primary</span>
            <span className="badge badge-dash">Dash</span>
            <span className="badge badge-soft">Soft</span>
            <span className="badge badge-ghost">Ghost</span>
            <span className="badge badge-xs">xs</span>
            <span className="badge badge-sm">sm</span>
            <span className="badge badge-md">md</span>
            <span className="badge badge-lg">lg</span>
            <span className="badge badge-xl">xl</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="avatar">
              <div className="w-10 rounded-full">
                <img
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  alt="Demo user avatar"
                />
              </div>
            </div>
            <div className="avatar avatar-online">
              <div className="w-10 rounded-full">
                <img
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  alt="Demo user avatar"
                />
              </div>
            </div>
            <div className="avatar avatar-offline">
              <div className="w-10 rounded-full">
                <img
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  alt="Demo user avatar"
                />
              </div>
            </div>
            <div className="avatar avatar-placeholder">
              <div className="w-10 rounded-full bg-neutral text-neutral-content">
                <span className="text-sm">JD</span>
              </div>
            </div>
            <div className="avatar-group -space-x-4">
              <div className="avatar">
                <div className="w-8">
                  <img
                    src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                    alt="avatar"
                  />
                </div>
              </div>
              <div className="avatar">
                <div className="w-8">
                  <img
                    src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                    alt="avatar"
                  />
                </div>
              </div>
              <div className="avatar avatar-placeholder">
                <div className="w-8 rounded-full bg-neutral text-neutral-content">
                  <span className="text-xs">+2</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <kbd className="kbd">Ctrl</kbd>
            <span className="text-xs">+</span>
            <kbd className="kbd">K</kbd>
            <kbd className="kbd kbd-xs">xs</kbd>
            <kbd className="kbd kbd-sm">sm</kbd>
            <kbd className="kbd kbd-md">md</kbd>
            <kbd className="kbd kbd-lg">lg</kbd>
            <kbd className="kbd kbd-xl">xl</kbd>
          </div>
          <div className="space-y-2">
            <progress className="progress w-full" value={20} max={100} />
            <progress className="progress progress-primary w-full" value={40} max={100} />
            <progress className="progress progress-secondary w-full" value={60} max={100} />
            <progress className="progress progress-accent w-full" value={80} max={100} />
            <progress className="progress progress-info w-full" value={30} max={100} />
            <progress className="progress progress-success w-full" value={50} max={100} />
            <progress className="progress progress-warning w-full" value={70} max={100} />
            <progress className="progress progress-error w-full" value={90} max={100} />
          </div>
        </div>
      </Section>

      <Section title="Feedback">
        <div className="space-y-2">
          <div role="alert" className="alert">
            <span>Default alert — a simple notification.</span>
          </div>
          <div role="alert" className="alert alert-info">
            <span>Info alert — something informative.</span>
          </div>
          <div role="alert" className="alert alert-success">
            <span>Success alert — everything went well.</span>
          </div>
          <div role="alert" className="alert alert-warning">
            <span>Warning alert — proceed with caution.</span>
          </div>
          <div role="alert" className="alert alert-error">
            <span>Error alert — something went wrong.</span>
          </div>
        </div>
      </Section>

      <Section title="Loading">
        <div className="flex flex-wrap items-center gap-3">
          <span className="loading loading-spinner" />
          <span className="loading loading-dots" />
          <span className="loading loading-ring" />
          <span className="loading loading-ball" />
          <span className="loading loading-bars" />
          <span className="loading loading-infinity" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="loading loading-spinner loading-xs" />
          <span className="loading loading-spinner loading-sm" />
          <span className="loading loading-spinner loading-md" />
          <span className="loading loading-spinner loading-lg" />
          <span className="loading loading-spinner loading-xl" />
        </div>
      </Section>
    </div>
  )
}
