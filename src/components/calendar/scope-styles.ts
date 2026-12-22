import type { HolidayScope } from './holidays'

export const SCOPE_STYLES: Record<HolidayScope, string> = {
  all: 'tint-holiday/20',
  government: 'tint-info/20',
  banks: 'tint-warning/25',
  bangkok: 'tint-secondary/20',
}

/** The same colors at full strength, for small dots. */
export const SCOPE_DOTS: Record<HolidayScope, string> = {
  all: 'bg-holiday',
  government: 'bg-info',
  banks: 'bg-warning',
  bangkok: 'bg-secondary',
}
