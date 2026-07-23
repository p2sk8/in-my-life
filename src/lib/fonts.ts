export interface FontPair {
  id: string
  label: string
  displayLabel: string
  bodyLabel: string
  googleFontsUrl: string
}

export const FONT_PAIRS: FontPair[] = [
  {
    id: 'geist',
    label: 'Geist',
    displayLabel: 'DM Serif Display',
    bodyLabel: 'Geist',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Geist:wght@400;500;600;700&display=swap',
  },
  {
    id: 'inter',
    label: 'Inter',
    displayLabel: 'Playfair Display',
    bodyLabel: 'Inter',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600;700&display=swap',
  },
  {
    id: 'outfit',
    label: 'Outfit',
    displayLabel: 'Outfit',
    bodyLabel: 'Outfit',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap',
  },
  {
    id: 'jakarta',
    label: 'Jakarta',
    displayLabel: 'Plus Jakarta Sans',
    bodyLabel: 'Plus Jakarta Sans',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
  },
]

export const FONT_PAIR_STORAGE_KEY = 'font-pair'

export function getDefaultFontPair(): string {
  if (typeof window !== 'undefined') {
    return (
      document.documentElement.getAttribute('data-font-pair') ||
      localStorage.getItem(FONT_PAIR_STORAGE_KEY) ||
      'geist'
    )
  }
  return 'geist'
}
