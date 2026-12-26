import {
  ArrowLeftRight,
  BookOpen,
  BriefcaseBusiness,
  Calendar,
  ListTodo,
  Receipt,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { AppId } from './palette'

/** The apps, in the order of the home page and the app switcher. */
export const APPS = [
  {
    id: 'expenses-tracker',
    to: '/expenses-tracker',
    description: 'Track your monthly spending',
    icon: Receipt,
  },
  {
    id: 'vocabulary-builder',
    to: '/vocabulary-builder',
    description: 'Learn new words every day',
    icon: BookOpen,
  },
  {
    id: 'calendar',
    to: '/calendar',
    description: 'Keep track of important dates',
    icon: Calendar,
  },
  {
    id: 'todos',
    to: '/todos',
    description: 'Manage your tasks',
    icon: ListTodo,
  },
  {
    id: 'internship-tracker',
    to: '/internship-tracker',
    description: 'Follow your applications',
    icon: BriefcaseBusiness,
  },
  {
    id: 'unit-converter',
    to: '/unit-converter',
    description: 'Convert units and currencies',
    icon: ArrowLeftRight,
  },
] as const satisfies {
  id: AppId
  to: string
  description: string
  icon: LucideIcon
}[]

/** The app a page belongs to; undefined for home, settings and sign-in. */
export const appOfPath = (pathname: string) =>
  APPS.find(({ to }) => pathname === to || pathname.startsWith(`${to}/`))
