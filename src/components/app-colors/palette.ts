import type { CSSProperties } from 'react'

/** The apps on the home page whose card color the user can choose. */
export const APP_IDS = [
  'expenses-tracker',
  'vocabulary-builder',
  'calendar',
  'todos',
] as const

export type AppId = (typeof APP_IDS)[number]

export const APP_LABELS: Record<AppId, string> = {
  'expenses-tracker': 'Expenses Tracker',
  'vocabulary-builder': 'Vocabulary Builder',
  calendar: 'Calendar',
  todos: 'Todos',
}

/** What a card looks like. Whole class names, so Tailwind can find them. */
export interface CardStyle {
  /** Card title color; the icon uses `text`. */
  title: string
  /** Inline variables, for a custom color. */
  style?: CSSProperties
  border: string
  bg: string
  iconBg: string
  text: string
  arrow: string
  /** Solid dot shown in the color chooser. */
  swatch: string
}

export const PLAIN_STYLE: CardStyle = {
  border: 'border-base-300 hover:border-base-content/30',
  bg: 'bg-base-100',
  iconBg: 'bg-base-200',
  title: 'text-base-content',
  text: 'text-base-content/70',
  arrow: 'group-hover:text-base-content/40',
  swatch: 'bg-base-300',
}

/** Colors from the current theme, so they change with it. */
export const THEMED_COLOR_STYLES = {
  primary: {
    border: 'border-primary/25 hover:border-primary/50',
    bg: 'bg-primary/5',
    iconBg: 'bg-primary/15',
    title: 'text-base-content',
    text: 'text-primary',
    arrow: 'group-hover:text-primary/40',
    swatch: 'bg-primary',
  },
  secondary: {
    border: 'border-secondary/25 hover:border-secondary/50',
    bg: 'bg-secondary/5',
    iconBg: 'bg-secondary/15',
    title: 'text-base-content',
    text: 'text-secondary',
    arrow: 'group-hover:text-secondary/40',
    swatch: 'bg-secondary',
  },
  accent: {
    border: 'border-accent/25 hover:border-accent/50',
    bg: 'bg-accent/5',
    iconBg: 'bg-accent/15',
    title: 'text-base-content',
    text: 'text-accent',
    arrow: 'group-hover:text-accent/40',
    swatch: 'bg-accent',
  },
  success: {
    border: 'border-success/25 hover:border-success/50',
    bg: 'bg-success/5',
    iconBg: 'bg-success/15',
    title: 'text-base-content',
    text: 'text-success',
    arrow: 'group-hover:text-success/40',
    swatch: 'bg-success',
  },
  info: {
    border: 'border-info/25 hover:border-info/50',
    bg: 'bg-info/5',
    iconBg: 'bg-info/15',
    title: 'text-base-content',
    text: 'text-info',
    arrow: 'group-hover:text-info/40',
    swatch: 'bg-info',
  },
} satisfies Record<string, CardStyle>

/** Fixed hues, tuned for light and dark, the same in every theme. */
export const APP_COLOR_STYLES = {
  emerald: {
    border: 'border-emerald-500/25 hover:border-emerald-500/50',
    bg: 'bg-emerald-500/5',
    iconBg: 'bg-emerald-500/10',
    text: 'text-[light-dark(var(--color-emerald-600),var(--color-emerald-400))]',
    title:
      'text-[light-dark(var(--color-emerald-600),var(--color-emerald-400))]',
    arrow: 'group-hover:text-emerald-500/40',
    swatch: 'bg-emerald-500',
  },
  violet: {
    border: 'border-violet-500/25 hover:border-violet-500/50',
    bg: 'bg-violet-500/5',
    iconBg: 'bg-violet-500/10',
    text: 'text-[light-dark(var(--color-violet-600),var(--color-violet-400))]',
    title: 'text-[light-dark(var(--color-violet-600),var(--color-violet-400))]',
    arrow: 'group-hover:text-violet-500/40',
    swatch: 'bg-violet-500',
  },
  amber: {
    border: 'border-amber-500/25 hover:border-amber-500/50',
    bg: 'bg-amber-500/5',
    iconBg: 'bg-amber-500/10',
    text: 'text-[light-dark(var(--color-amber-600),var(--color-amber-400))]',
    title: 'text-[light-dark(var(--color-amber-600),var(--color-amber-400))]',
    arrow: 'group-hover:text-amber-500/40',
    swatch: 'bg-amber-500',
  },
  sky: {
    border: 'border-sky-500/25 hover:border-sky-500/50',
    bg: 'bg-sky-500/5',
    iconBg: 'bg-sky-500/10',
    text: 'text-[light-dark(var(--color-sky-600),var(--color-sky-400))]',
    title: 'text-[light-dark(var(--color-sky-600),var(--color-sky-400))]',
    arrow: 'group-hover:text-sky-500/40',
    swatch: 'bg-sky-500',
  },
  rose: {
    border: 'border-rose-500/25 hover:border-rose-500/50',
    bg: 'bg-rose-500/5',
    iconBg: 'bg-rose-500/10',
    text: 'text-[light-dark(var(--color-rose-600),var(--color-rose-400))]',
    title: 'text-[light-dark(var(--color-rose-600),var(--color-rose-400))]',
    arrow: 'group-hover:text-rose-500/40',
    swatch: 'bg-rose-500',
  },
  teal: {
    border: 'border-teal-500/25 hover:border-teal-500/50',
    bg: 'bg-teal-500/5',
    iconBg: 'bg-teal-500/10',
    text: 'text-[light-dark(var(--color-teal-600),var(--color-teal-400))]',
    title: 'text-[light-dark(var(--color-teal-600),var(--color-teal-400))]',
    arrow: 'group-hover:text-teal-500/40',
    swatch: 'bg-teal-500',
  },
  orange: {
    border: 'border-orange-500/25 hover:border-orange-500/50',
    bg: 'bg-orange-500/5',
    iconBg: 'bg-orange-500/10',
    text: 'text-[light-dark(var(--color-orange-600),var(--color-orange-400))]',
    title: 'text-[light-dark(var(--color-orange-600),var(--color-orange-400))]',
    arrow: 'group-hover:text-orange-500/40',
    swatch: 'bg-orange-500',
  },
  slate: {
    border: 'border-slate-500/25 hover:border-slate-500/50',
    bg: 'bg-slate-500/5',
    iconBg: 'bg-slate-500/10',
    text: 'text-[light-dark(var(--color-slate-600),var(--color-slate-400))]',
    title: 'text-[light-dark(var(--color-slate-600),var(--color-slate-400))]',
    arrow: 'group-hover:text-slate-500/40',
    swatch: 'bg-slate-500',
  },
} satisfies Record<string, CardStyle>

export type FixedColor = keyof typeof APP_COLOR_STYLES
export type ThemedColor = keyof typeof THEMED_COLOR_STYLES

/** A named color, or a custom `#rrggbb` from the color picker. */
export type AppColor = FixedColor | ThemedColor | `#${string}`

export const APP_COLORS = Object.keys(APP_COLOR_STYLES) as FixedColor[]
export const THEMED_COLORS = Object.keys(THEMED_COLOR_STYLES) as ThemedColor[]

const HEX_COLOR = /^#[0-9a-f]{6}$/i

export function isCustomColor(color: string): color is `#${string}` {
  return HEX_COLOR.test(color)
}

function customStyle(hex: string): CardStyle {
  return {
    border:
      'border-[color-mix(in_srgb,var(--app-color)_25%,transparent)] hover:border-[color-mix(in_srgb,var(--app-color)_50%,transparent)]',
    bg: 'bg-[color-mix(in_srgb,var(--app-color)_5%,transparent)]',
    iconBg: 'bg-[color-mix(in_srgb,var(--app-color)_15%,transparent)]',
    title: 'text-base-content',
    // Mixed toward the text color so it reads on light and dark themes.
    text: 'text-[color-mix(in_srgb,var(--app-color)_65%,var(--color-base-content))]',
    arrow:
      'group-hover:text-[color-mix(in_srgb,var(--app-color)_40%,transparent)]',
    swatch: '',
    style: { '--app-color': hex } as CSSProperties,
  }
}

/** One color per app; an app not listed is plain. */
export type AppColors = Partial<Record<AppId, AppColor>>

export function cleanAppColors(value: unknown): AppColors {
  const result: AppColors = {}
  if (typeof value !== 'object' || value === null) return result
  const record = value as Record<string, unknown>
  for (const id of APP_IDS) {
    const color = record[id]
    if (
      typeof color === 'string' &&
      (color in APP_COLOR_STYLES ||
        color in THEMED_COLOR_STYLES ||
        isCustomColor(color))
    ) {
      result[id] = color as AppColor
    }
  }
  return result
}

export function cardStyle(colors: AppColors, id: AppId): CardStyle {
  const color = colors[id]
  if (!color) return PLAIN_STYLE
  if (isCustomColor(color)) return customStyle(color)
  if (color in THEMED_COLOR_STYLES) {
    return THEMED_COLOR_STYLES[color as ThemedColor]
  }
  return APP_COLOR_STYLES[color as FixedColor]
}
