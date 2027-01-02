import {
  ICON_PARTS,
  ORIGINAL_COLORS,
  fromColorCode,
  toColorCode,
} from '#/components/app-icon/colors'
import type { IconColors } from '#/components/app-icon/colors'
import { LOGO_COLOR, LOGO_NOSE_COLOR } from '#/components/logo-mark'

export type IconMode = 'original' | 'theme' | 'custom'

/** The logo as the theme draws it, on the theme's page color. */
export const THEME_COLORS: IconColors = {
  background: 'var(--color-base-100)',
  cat: LOGO_COLOR,
  eyes: 'var(--color-primary-content)',
  nose: LOGO_NOSE_COLOR,
}

const MODE_KEY = 'app-icon'
const CUSTOM_KEY = 'app-icon-custom'
/** What is shown now; the original has none. The script below reads it too. */
const COLORS_KEY = 'app-icon-colors'

export function readAppIcon(): { mode: IconMode; custom: IconColors } {
  const mode = localStorage.getItem(MODE_KEY)
  return {
    mode: mode === 'theme' || mode === 'custom' ? mode : 'original',
    custom:
      fromColorCode(localStorage.getItem(CUSTOM_KEY) ?? '') ?? ORIGINAL_COLORS,
  }
}

/** The current theme's colors as `#rrggbb`, whatever form the theme has them in. */
function resolveThemeColors(): IconColors {
  const probe = document.createElement('span')
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return ORIGINAL_COLORS
  document.body.append(probe)
  const entries = ICON_PARTS.map((part) => {
    probe.style.color = THEME_COLORS[part]
    context.fillStyle = getComputedStyle(probe).color
    context.fillRect(0, 0, 1, 1)
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data
    const hex = [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
    return [part, `#${hex}`]
  })
  probe.remove()
  return Object.fromEntries(entries) as IconColors
}

/**
 * Points the page at the icon with these colors. Browsers use the first
 * manifest on the page, and iPhones the icon that gives the size they want, so
 * ours go before the ones React draws and leave those alone.
 *
 * It also runs as text in the head, before React starts, so it must use
 * nothing from outside itself.
 */
function linkAppIcon(code: string | null) {
  document.querySelectorAll('link[data-app-icon]').forEach((l) => l.remove())
  if (!code || !/^[0-9a-f]{6}(-[0-9a-f]{6}){3}$/.test(code)) return
  const add = (rel: string, file: string, sizes?: string) => {
    const link = document.createElement('link')
    link.dataset.appIcon = ''
    link.rel = rel
    if (sizes) link.setAttribute('sizes', sizes)
    link.href = `/app-icon/${code}/${file}`
    document.head.prepend(link)
  }
  add('manifest', 'manifest.json')
  add('apple-touch-icon', '180.png', '180x180')
}

/** For the head: the saved icon, from the first moment of the page. */
export const APP_ICON_SCRIPT = `(${linkAppIcon.toString()})(localStorage.getItem('${COLORS_KEY}'))`

function show(mode: IconMode, custom: IconColors) {
  if (mode === 'original') {
    localStorage.removeItem(COLORS_KEY)
    linkAppIcon(null)
    return
  }
  const code = toColorCode(mode === 'theme' ? resolveThemeColors() : custom)
  localStorage.setItem(COLORS_KEY, code)
  linkAppIcon(code)
}

export function saveAppIcon(mode: IconMode, custom: IconColors) {
  localStorage.setItem(MODE_KEY, mode)
  localStorage.setItem(CUSTOM_KEY, toColorCode(custom))
  show(mode, custom)
}

/** Call after the theme changes, so that an icon that follows it does too. */
export function updateThemeIcon() {
  const { mode, custom } = readAppIcon()
  if (mode === 'theme') show(mode, custom)
}
