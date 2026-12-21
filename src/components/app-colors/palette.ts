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
  text: 'text-base-content',
  arrow: 'group-hover:text-base-content/40',
  swatch: 'bg-base-300',
}

/** Fixed hues, tuned for light and dark, the same in every theme. */
export const APP_COLOR_STYLES = {
  emerald: {
    border: 'border-emerald-500/25 hover:border-emerald-500/50',
    bg: 'bg-emerald-500/5',
    iconBg: 'bg-emerald-500/10',
    text: 'text-[light-dark(var(--color-emerald-600),var(--color-emerald-400))]',
    arrow: 'group-hover:text-emerald-500/40',
    swatch: 'bg-emerald-500',
  },
  violet: {
    border: 'border-violet-500/25 hover:border-violet-500/50',
    bg: 'bg-violet-500/5',
    iconBg: 'bg-violet-500/10',
    text: 'text-[light-dark(var(--color-violet-600),var(--color-violet-400))]',
    arrow: 'group-hover:text-violet-500/40',
    swatch: 'bg-violet-500',
  },
  amber: {
    border: 'border-amber-500/25 hover:border-amber-500/50',
    bg: 'bg-amber-500/5',
    iconBg: 'bg-amber-500/10',
    text: 'text-[light-dark(var(--color-amber-600),var(--color-amber-400))]',
    arrow: 'group-hover:text-amber-500/40',
    swatch: 'bg-amber-500',
  },
  sky: {
    border: 'border-sky-500/25 hover:border-sky-500/50',
    bg: 'bg-sky-500/5',
    iconBg: 'bg-sky-500/10',
    text: 'text-[light-dark(var(--color-sky-600),var(--color-sky-400))]',
    arrow: 'group-hover:text-sky-500/40',
    swatch: 'bg-sky-500',
  },
  rose: {
    border: 'border-rose-500/25 hover:border-rose-500/50',
    bg: 'bg-rose-500/5',
    iconBg: 'bg-rose-500/10',
    text: 'text-[light-dark(var(--color-rose-600),var(--color-rose-400))]',
    arrow: 'group-hover:text-rose-500/40',
    swatch: 'bg-rose-500',
  },
  teal: {
    border: 'border-teal-500/25 hover:border-teal-500/50',
    bg: 'bg-teal-500/5',
    iconBg: 'bg-teal-500/10',
    text: 'text-[light-dark(var(--color-teal-600),var(--color-teal-400))]',
    arrow: 'group-hover:text-teal-500/40',
    swatch: 'bg-teal-500',
  },
  orange: {
    border: 'border-orange-500/25 hover:border-orange-500/50',
    bg: 'bg-orange-500/5',
    iconBg: 'bg-orange-500/10',
    text: 'text-[light-dark(var(--color-orange-600),var(--color-orange-400))]',
    arrow: 'group-hover:text-orange-500/40',
    swatch: 'bg-orange-500',
  },
  slate: {
    border: 'border-slate-500/25 hover:border-slate-500/50',
    bg: 'bg-slate-500/5',
    iconBg: 'bg-slate-500/10',
    text: 'text-[light-dark(var(--color-slate-600),var(--color-slate-400))]',
    arrow: 'group-hover:text-slate-500/40',
    swatch: 'bg-slate-500',
  },
} satisfies Record<string, CardStyle>

export type AppColor = keyof typeof APP_COLOR_STYLES

export const APP_COLORS = Object.keys(APP_COLOR_STYLES) as AppColor[]

/** One color per app; an app not listed is plain. */
export type AppColors = Partial<Record<AppId, AppColor>>

export function cleanAppColors(value: unknown): AppColors {
  const result: AppColors = {}
  if (typeof value !== 'object' || value === null) return result
  const record = value as Record<string, unknown>
  for (const id of APP_IDS) {
    const color = record[id]
    if (typeof color === 'string' && color in APP_COLOR_STYLES) {
      result[id] = color as AppColor
    }
  }
  return result
}

export function cardStyle(colors: AppColors, id: AppId): CardStyle {
  const color = colors[id]
  return color ? APP_COLOR_STYLES[color] : PLAIN_STYLE
}
