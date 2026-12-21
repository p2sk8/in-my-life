interface FontPair {
  id: string
  label: string
  displayLabel: string
  bodyLabel: string
  googleFontsUrl: string
  displayCss: string
  bodyCss: string
}

export const FONT_PAIRS: FontPair[] = [
  {
    id: 'geist',
    label: 'Geist',
    displayLabel: 'DM Serif Display',
    bodyLabel: 'Geist',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Geist:wght@400;500;600;700&display=swap',
    displayCss: "'DM Serif Display', serif",
    bodyCss: "'Geist', system-ui, sans-serif",
  },
  {
    id: 'inter',
    label: 'Inter',
    displayLabel: 'Playfair Display',
    bodyLabel: 'Inter',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600;700&display=swap',
    displayCss: "'Playfair Display', serif",
    bodyCss: "'Inter', system-ui, sans-serif",
  },
  {
    id: 'outfit',
    label: 'Outfit',
    displayLabel: 'Outfit',
    bodyLabel: 'Outfit',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap',
    displayCss: "'Outfit', system-ui, sans-serif",
    bodyCss: "'Outfit', system-ui, sans-serif",
  },
  {
    id: 'jakarta',
    label: 'Jakarta',
    displayLabel: 'Plus Jakarta Sans',
    bodyLabel: 'Plus Jakarta Sans',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
    displayCss: "'Plus Jakarta Sans', system-ui, sans-serif",
    bodyCss: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
  {
    id: 'dmsans',
    label: 'DM Sans',
    displayLabel: 'DM Sans',
    bodyLabel: 'DM Sans',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap',
    displayCss: "'DM Sans', system-ui, sans-serif",
    bodyCss: "'DM Sans', system-ui, sans-serif",
  },
  {
    id: 'manrope',
    label: 'Manrope',
    displayLabel: 'Manrope',
    bodyLabel: 'Manrope',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap',
    displayCss: "'Manrope', system-ui, sans-serif",
    bodyCss: "'Manrope', system-ui, sans-serif",
  },
  {
    id: 'nunito',
    label: 'Nunito',
    displayLabel: 'Nunito',
    bodyLabel: 'Nunito',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700&display=swap',
    displayCss: "'Nunito', system-ui, sans-serif",
    bodyCss: "'Nunito', system-ui, sans-serif",
  },
  {
    id: 'poppins',
    label: 'Poppins',
    displayLabel: 'Poppins',
    bodyLabel: 'Poppins',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap',
    displayCss: "'Poppins', system-ui, sans-serif",
    bodyCss: "'Poppins', system-ui, sans-serif",
  },
  {
    id: 'space',
    label: 'Space Grotesk',
    displayLabel: 'Space Grotesk',
    bodyLabel: 'Space Grotesk',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap',
    displayCss: "'Space Grotesk', system-ui, sans-serif",
    bodyCss: "'Space Grotesk', system-ui, sans-serif",
  },
  {
    id: 'fraunces',
    label: 'Fraunces',
    displayLabel: 'Fraunces',
    bodyLabel: 'DM Sans',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500;600&family=DM+Sans:wght@400;500;600;700&display=swap',
    displayCss: "'Fraunces', serif",
    bodyCss: "'DM Sans', system-ui, sans-serif",
  },
  {
    id: 'lora',
    label: 'Lora',
    displayLabel: 'Lora',
    bodyLabel: 'Inter',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap',
    displayCss: "'Lora', serif",
    bodyCss: "'Inter', system-ui, sans-serif",
  },
  {
    id: 'mono',
    label: 'JetBrains Mono',
    displayLabel: 'JetBrains Mono',
    bodyLabel: 'JetBrains Mono',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap',
    displayCss: "'JetBrains Mono', ui-monospace, monospace",
    bodyCss: "'JetBrains Mono', system-ui, sans-serif",
  },
  {
    id: 'sarabun',
    label: 'Sarabun (Thai)',
    displayLabel: 'Sarabun',
    bodyLabel: 'Sarabun',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;600;700&display=swap',
    displayCss: "'Sarabun', system-ui, sans-serif",
    bodyCss: "'Sarabun', system-ui, sans-serif",
  },
  {
    id: 'prompt',
    label: 'Prompt (Thai)',
    displayLabel: 'Prompt',
    bodyLabel: 'Prompt',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Prompt:wght@400;500;600&display=swap',
    displayCss: "'Prompt', system-ui, sans-serif",
    bodyCss: "'Prompt', system-ui, sans-serif",
  },
  {
    id: 'kanit',
    label: 'Kanit (Thai)',
    displayLabel: 'Kanit',
    bodyLabel: 'Sarabun',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;600&family=Sarabun:wght@400;500;600;700&display=swap',
    displayCss: "'Kanit', system-ui, sans-serif",
    bodyCss: "'Sarabun', system-ui, sans-serif",
  },
  {
    id: 'plexthai',
    label: 'IBM Plex Thai',
    displayLabel: 'IBM Plex Sans Thai',
    bodyLabel: 'IBM Plex Sans Thai',
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap',
    displayCss: "'IBM Plex Sans Thai', system-ui, sans-serif",
    bodyCss: "'IBM Plex Sans Thai', system-ui, sans-serif",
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
