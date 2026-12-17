import {
  Book,
  Briefcase,
  Cake,
  Flag,
  GraduationCap,
  Music,
  Star,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { TAG_ICONS } from '#/components/tags/icons'
import type { EventColor } from './events'

export interface CalendarTag {
  id: number
  user_id: string
  name: string
  icon: string
  color: EventColor
  created_at: string
}

export type CalendarTagInput = Pick<CalendarTag, 'name' | 'icon' | 'color'>

/** Keyed by the name stored in `calendar_tags.icon`. */
export const CALENDAR_ICONS: Record<string, LucideIcon> = {
  ...TAG_ICONS,
  cake: Cake,
  briefcase: Briefcase,
  'graduation-cap': GraduationCap,
  users: Users,
  music: Music,
  star: Star,
  flag: Flag,
  book: Book,
}

export function getCalendarIcon(name: string): LucideIcon {
  return CALENDAR_ICONS[name] ?? TAG_ICONS.tag
}
