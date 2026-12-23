/** Themes that color the browser's own bar; the others keep the usual color. */
export const BROWSER_COLORS: Partial<Record<string, string>> = {
  'p2sk8-cobalt': '#091145',
}

/**
 * Browsers use the first `theme-color` on the page, so ours goes before the one
 * React draws and leaves that one alone. The script in `head.ts` does the same
 * for the saved theme, before React starts.
 */
export function applyBrowserColor(theme: string) {
  document.getElementById('browser-color')?.remove()
  const color = BROWSER_COLORS[theme]
  if (!color) return
  const meta = document.createElement('meta')
  meta.id = 'browser-color'
  meta.name = 'theme-color'
  meta.content = color
  document.head.prepend(meta)
}
