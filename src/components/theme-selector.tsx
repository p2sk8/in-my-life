import { useEffect, useState } from 'react'
import { ChoiceModal } from './shared/choice-modal'
import { updateThemeIcon } from '#/lib/app-icon'
import { applyBrowserColor } from '#/lib/browser-color'

interface ThemeEntry {
  id: string
  label: string
}

/** Our own, defined in `styles.css`. */
const OWN_THEMES: ThemeEntry[] = [
  { id: 'punpun', label: 'Punpun' },
  { id: 'punpun-dark', label: 'Punpun Dark' },
  { id: 'p2sk8-cobalt', label: 'P2SK8 Cobalt' },
]

const DAISY_THEMES: ThemeEntry[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'cupcake', label: 'Cupcake' },
  { id: 'bumblebee', label: 'Bumblebee' },
  { id: 'emerald', label: 'Emerald' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'synthwave', label: 'Synthwave' },
  { id: 'retro', label: 'Retro' },
  { id: 'cyberpunk', label: 'Cyberpunk' },
  { id: 'valentine', label: 'Valentine' },
  { id: 'halloween', label: 'Halloween' },
  { id: 'garden', label: 'Garden' },
  { id: 'forest', label: 'Forest' },
  { id: 'aqua', label: 'Aqua' },
  { id: 'lofi', label: 'Lofi' },
  { id: 'pastel', label: 'Pastel' },
  { id: 'fantasy', label: 'Fantasy' },
  { id: 'wireframe', label: 'Wireframe' },
  { id: 'black', label: 'Black' },
  { id: 'luxury', label: 'Luxury' },
  { id: 'dracula', label: 'Dracula' },
  { id: 'cmyk', label: 'Cmyk' },
  { id: 'autumn', label: 'Autumn' },
  { id: 'business', label: 'Business' },
  { id: 'acid', label: 'Acid' },
  { id: 'lemonade', label: 'Lemonade' },
  { id: 'night', label: 'Night' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'winter', label: 'Winter' },
  { id: 'dim', label: 'Dim' },
  { id: 'nord', label: 'Nord' },
  { id: 'sunset', label: 'Sunset' },
  { id: 'caramellatte', label: 'Caramel Latte' },
  { id: 'abyss', label: 'Abyss' },
  { id: 'silk', label: 'Silk' },
]

const CATTUCCIN_THEMES: ThemeEntry[] = [
  { id: 'latte', label: 'Catppuccin Latte' },
  { id: 'frappe', label: 'Catppuccin Frappé' },
  { id: 'macchiato', label: 'Catppuccin Macchiato' },
  { id: 'mocha', label: 'Catppuccin Mocha' },
]

const GROUPS = [
  { title: 'Mine', themes: OWN_THEMES },
  { title: 'daisyUI', themes: DAISY_THEMES },
  { title: 'Catppuccin', themes: CATTUCCIN_THEMES },
]
const THEMES = GROUPS.flatMap(({ themes }) => themes)

/** Dots in a theme's own colors; `data-theme` makes the tokens resolve to it. */
function Palette({ id }: { id: string }) {
  return (
    <span
      data-theme={id}
      aria-hidden="true"
      className="inline-flex shrink-0 gap-1 rounded-full border border-base-content/15 bg-base-100 p-1"
    >
      {['bg-primary', 'bg-secondary', 'bg-accent', 'bg-neutral'].map((c) => (
        <span key={c} className={`size-3 rounded-full ${c}`} />
      ))}
    </span>
  )
}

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
    applyBrowserColor(themeId)
    updateThemeIcon()
    setTheme(themeId)
  }

  const active = THEMES.find((t) => t.id === theme) ?? DAISY_THEMES[0]

  return (
    <ChoiceModal
      title="Theme"
      current={
        <span className="flex items-center gap-2 text-sm">
          <Palette id={active.id} />
          {active.label}
        </span>
      }
    >
      {(close) => (
        <div className="space-y-5">
          {GROUPS.map(({ title, themes }) => (
            <section key={title} className="space-y-2">
              <h3 className="text-xs font-semibold text-base-content/60">
                {title}
              </h3>
              <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 sm:grid-cols-3">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={theme === t.id}
                    onClick={() => {
                      handleThemeChange(t.id)
                      close()
                    }}
                    className={`btn btn-ghost h-10 justify-start rounded-xl px-2 text-left text-xs font-normal ${
                      theme === t.id
                        ? 'tint-primary/10 text-primary ring-1 ring-primary/30'
                        : ''
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Palette id={t.id} />
                      <span className="truncate">{t.label}</span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </ChoiceModal>
  )
}
