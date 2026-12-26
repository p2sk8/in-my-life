import type { CSSProperties } from 'react'

/** The apps on the home page whose card color the user can choose. */
export const APP_IDS = [
  'expenses-tracker',
  'vocabulary-builder',
  'calendar',
  'todos',
  'internship-tracker',
  'unit-converter',
] as const

export type AppId = (typeof APP_IDS)[number]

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
    border: 'tint-border-primary/30 hover:tint-border-primary/50',
    bg: 'tint-primary/5',
    iconBg: 'tint-primary/20',
    title: 'text-base-content',
    text: 'text-primary',
    arrow: 'group-hover:text-primary/40',
    swatch: 'bg-primary',
  },
  secondary: {
    border: 'tint-border-secondary/30 hover:tint-border-secondary/50',
    bg: 'tint-secondary/5',
    iconBg: 'tint-secondary/20',
    title: 'text-base-content',
    text: 'text-secondary',
    arrow: 'group-hover:text-secondary/40',
    swatch: 'bg-secondary',
  },
  accent: {
    border: 'tint-border-accent/30 hover:tint-border-accent/50',
    bg: 'tint-accent/5',
    iconBg: 'tint-accent/20',
    title: 'text-base-content',
    text: 'text-accent',
    arrow: 'group-hover:text-accent/40',
    swatch: 'bg-accent',
  },
  success: {
    border: 'tint-border-success/30 hover:tint-border-success/50',
    bg: 'tint-success/5',
    iconBg: 'tint-success/20',
    title: 'text-base-content',
    text: 'text-success',
    arrow: 'group-hover:text-success/40',
    swatch: 'bg-success',
  },
  info: {
    border: 'tint-border-info/30 hover:tint-border-info/50',
    bg: 'tint-info/5',
    iconBg: 'tint-info/20',
    title: 'text-base-content',
    text: 'text-info',
    arrow: 'group-hover:text-info/40',
    swatch: 'bg-info',
  },
} satisfies Record<string, CardStyle>

/** Fixed hues, tuned for light and dark, the same in every theme. */
export const APP_COLOR_STYLES = {
  emerald: {
    border: 'tint-border-emerald-500/30 hover:tint-border-emerald-500/50',
    bg: 'tint-emerald-500/5',
    iconBg: 'tint-emerald-500/15',
    text: 'text-[light-dark(var(--color-emerald-600),var(--color-emerald-400))]',
    title:
      'text-[light-dark(var(--color-emerald-600),var(--color-emerald-400))]',
    arrow: 'group-hover:text-emerald-500/40',
    swatch: 'bg-emerald-500',
  },
  violet: {
    border: 'tint-border-violet-500/30 hover:tint-border-violet-500/50',
    bg: 'tint-violet-500/5',
    iconBg: 'tint-violet-500/15',
    text: 'text-[light-dark(var(--color-violet-600),var(--color-violet-400))]',
    title: 'text-[light-dark(var(--color-violet-600),var(--color-violet-400))]',
    arrow: 'group-hover:text-violet-500/40',
    swatch: 'bg-violet-500',
  },
  amber: {
    border: 'tint-border-amber-500/30 hover:tint-border-amber-500/50',
    bg: 'tint-amber-500/5',
    iconBg: 'tint-amber-500/15',
    text: 'text-[light-dark(var(--color-amber-600),var(--color-amber-400))]',
    title: 'text-[light-dark(var(--color-amber-600),var(--color-amber-400))]',
    arrow: 'group-hover:text-amber-500/40',
    swatch: 'bg-amber-500',
  },
  sky: {
    border: 'tint-border-sky-500/30 hover:tint-border-sky-500/50',
    bg: 'tint-sky-500/5',
    iconBg: 'tint-sky-500/15',
    text: 'text-[light-dark(var(--color-sky-600),var(--color-sky-400))]',
    title: 'text-[light-dark(var(--color-sky-600),var(--color-sky-400))]',
    arrow: 'group-hover:text-sky-500/40',
    swatch: 'bg-sky-500',
  },
  rose: {
    border: 'tint-border-rose-500/30 hover:tint-border-rose-500/50',
    bg: 'tint-rose-500/5',
    iconBg: 'tint-rose-500/15',
    text: 'text-[light-dark(var(--color-rose-600),var(--color-rose-400))]',
    title: 'text-[light-dark(var(--color-rose-600),var(--color-rose-400))]',
    arrow: 'group-hover:text-rose-500/40',
    swatch: 'bg-rose-500',
  },
  teal: {
    border: 'tint-border-teal-500/30 hover:tint-border-teal-500/50',
    bg: 'tint-teal-500/5',
    iconBg: 'tint-teal-500/15',
    text: 'text-[light-dark(var(--color-teal-600),var(--color-teal-400))]',
    title: 'text-[light-dark(var(--color-teal-600),var(--color-teal-400))]',
    arrow: 'group-hover:text-teal-500/40',
    swatch: 'bg-teal-500',
  },
  orange: {
    border: 'tint-border-orange-500/30 hover:tint-border-orange-500/50',
    bg: 'tint-orange-500/5',
    iconBg: 'tint-orange-500/15',
    text: 'text-[light-dark(var(--color-orange-600),var(--color-orange-400))]',
    title: 'text-[light-dark(var(--color-orange-600),var(--color-orange-400))]',
    arrow: 'group-hover:text-orange-500/40',
    swatch: 'bg-orange-500',
  },
  slate: {
    border: 'tint-border-slate-500/30 hover:tint-border-slate-500/50',
    bg: 'tint-slate-500/5',
    iconBg: 'tint-slate-500/15',
    text: 'text-[light-dark(var(--color-slate-600),var(--color-slate-400))]',
    title: 'text-[light-dark(var(--color-slate-600),var(--color-slate-400))]',
    arrow: 'group-hover:text-slate-500/40',
    swatch: 'bg-slate-500',
  },
} satisfies Record<string, CardStyle>

export type FixedColor = keyof typeof APP_COLOR_STYLES
export type ThemedColor = keyof typeof THEMED_COLOR_STYLES

/** A named color, or a custom `#rrggbb` from the color picker. */
export type AppColor = 'plain' | FixedColor | ThemedColor | `#${string}`

export const APP_COLORS = Object.keys(APP_COLOR_STYLES) as FixedColor[]
export const THEMED_COLORS = Object.keys(THEMED_COLOR_STYLES) as ThemedColor[]

const HEX_COLOR = /^#[0-9a-f]{6}$/i

export function isCustomColor(color: string): color is `#${string}` {
  return HEX_COLOR.test(color)
}

function customStyle(hex: string): CardStyle {
  return {
    border:
      'border-[color-mix(in_srgb,var(--app-color)_30%,var(--color-base-100))] hover:border-[color-mix(in_srgb,var(--app-color)_50%,var(--color-base-100))]',
    bg: 'bg-[color-mix(in_srgb,var(--app-color)_5%,var(--color-base-100))]',
    iconBg:
      'bg-[color-mix(in_srgb,var(--app-color)_20%,var(--color-base-100))]',
    title: 'text-base-content',
    // Mixed toward the text color so it reads on light and dark themes.
    text: 'text-[color-mix(in_srgb,var(--app-color)_65%,var(--color-base-content))]',
    arrow:
      'group-hover:text-[color-mix(in_srgb,var(--app-color)_40%,transparent)]',
    swatch: '',
    style: { '--app-color': hex } as CSSProperties,
  }
}

/** The colors the user chose; an app not listed has its default. */
export type AppColors = Partial<Record<AppId, AppColor>>

const DEFAULT_COLORS: Record<AppId, AppColor> = {
  'expenses-tracker': 'emerald',
  'vocabulary-builder': 'violet',
  calendar: 'amber',
  todos: 'sky',
  'internship-tracker': 'rose',
  'unit-converter': 'teal',
}

export const appColor = (colors: AppColors, id: AppId): AppColor =>
  colors[id] ?? DEFAULT_COLORS[id]

export function cleanAppColors(value: unknown): AppColors {
  const result: AppColors = {}
  if (typeof value !== 'object' || value === null) return result
  const record = value as Record<string, unknown>
  for (const id of APP_IDS) {
    const color = record[id]
    if (
      typeof color === 'string' &&
      (color === 'plain' ||
        color in APP_COLOR_STYLES ||
        color in THEMED_COLOR_STYLES ||
        isCustomColor(color))
    ) {
      result[id] = color as AppColor
    }
  }
  return result
}

export function cardStyle(colors: AppColors, id: AppId): CardStyle {
  const color = appColor(colors, id)
  if (color === 'plain') return PLAIN_STYLE
  if (isCustomColor(color)) return customStyle(color)
  if (color in THEMED_COLOR_STYLES) {
    return THEMED_COLOR_STYLES[color as ThemedColor]
  }
  return APP_COLOR_STYLES[color as FixedColor]
}
