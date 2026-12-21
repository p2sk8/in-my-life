import { useEffect, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Receipt,
  BookOpen,
  Calendar,
  ListTodo,
  ArrowLeftRight,
  ArrowRight,
  LogIn,
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../components/auth-provider'
import { cardStyle, cleanAppColors } from '../components/app-colors/palette'
import type { AppId } from '../components/app-colors/palette'
import { AppColorButton } from '../components/app-colors/app-color-button'
import { appColorsQueryOptions } from '../queries/app-colors'
import { readHomeCookie, writeHomeCookie } from '../lib/home-cookies'
import { useAppNames } from '#/components/app-names/app-names-provider'
import { HomeWidgets } from '../components/widgets/home-widgets'
import { readSavedWidgets } from '../components/widgets/saved-layout'
import { WidgetsPlaceholder } from '../components/widgets/widgets-placeholder'

export const Route = createFileRoute('/')({
  component: Home,
})

const apps = [
  {
    id: 'expenses-tracker',
    to: '/expenses-tracker' as const,
    description: 'Track your monthly spending',
    icon: Receipt,
  },
  {
    id: 'vocabulary-builder',
    to: '/vocabulary-builder' as const,
    description: 'Learn new words every day',
    icon: BookOpen,
  },
  {
    id: 'calendar',
    to: '/calendar' as const,
    description: 'Keep track of important dates',
    icon: Calendar,
  },
  {
    id: 'todos',
    to: '/todos' as const,
    description: 'Manage your tasks',
    icon: ListTodo,
  },
  {
    id: 'unit-converter',
    to: '/unit-converter' as const,
    description: 'Convert units and currencies',
    icon: ArrowLeftRight,
  },
] satisfies { id: AppId; to: string; description: string; icon: unknown }[]

function Home() {
  const { isAuthenticated, isPending } = useAuth()
  const { names } = useAppNames()
  const [editing, setEditing] = useState(false)
  const { data } = useQuery({
    ...appColorsQueryOptions,
    enabled: isAuthenticated,
  })
  // What the last visit showed, until the sign-in check and the query finish.
  const [savedColors] = useState(() =>
    cleanAppColors(readHomeCookie('app-colors')),
  )
  const [savedWidgets] = useState(readSavedWidgets)
  const colors =
    isPending || isAuthenticated ? (data?.colors ?? savedColors) : {}

  useEffect(() => {
    if (data) writeHomeCookie('app-colors', data.colors)
  }, [data])

  return (
    <div className="mx-auto max-w-lg px-4 py-8 md:max-w-2xl md:py-16">
      <div className="space-y-3">
        {!isPending && !isAuthenticated && (
          <Link
            to="/auth/login"
            className="group flex items-center gap-4 rounded-2xl border-2 border-dashed tint-border-primary/25 tint-primary/4 px-5 py-5 md:px-6 md:py-6 transition-all duration-200 hover:scale-[1.02] hover:tint-border-primary/40 hover:tint-primary/7 active:scale-[0.98] mb-8"
          >
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full tint-primary/10 text-primary md:size-14">
              <LogIn className="size-5 md:size-6" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-base md:text-lg font-bold text-primary">
                Sign in
              </p>
              <p className="text-xs text-base-content/50">
                Access all features
              </p>
            </div>
            <span className="text-primary/30 transition-all duration-200 group-hover:translate-x-1">
              <ArrowRight className="size-5 md:size-6" aria-hidden="true" />
            </span>
          </Link>
        )}
        {isPending && savedWidgets && (
          <WidgetsPlaceholder widgets={savedWidgets} />
        )}
        {isAuthenticated && (
          <HomeWidgets
            editing={editing}
            onEditingChange={setEditing}
            savedWidgets={savedWidgets}
          />
        )}
        <h1 className="px-1 text-xs font-semibold uppercase tracking-wider text-base-content/50">
          Apps
        </h1>
        <div className="grid gap-3 md:grid-cols-2">
          {apps.map(({ id, to, description, icon: Icon }) => {
            const style = cardStyle(colors, id)
            return (
              <div key={to} className="flex items-center gap-1">
                <Link
                  to={to}
                  // Fetch the page ahead of the tap, which then opens at once.
                  preload={isAuthenticated ? 'viewport' : 'intent'}
                  className={`group flex min-w-0 flex-1 items-center gap-4 rounded-xl border px-5 py-4 md:px-6 md:py-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm ${style.border} ${style.bg}`}
                  style={style.style}
                >
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-lg md:size-12 ${style.iconBg} ${style.text}`}
                  >
                    <Icon className="size-5 md:size-6" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm md:text-base font-semibold ${style.title}`}
                    >
                      {names[id]}
                    </p>
                    <p className="text-xs text-base-content/60">
                      {description}
                    </p>
                  </div>
                  <span
                    className={`text-base-content/20 transition-all duration-200 group-hover:translate-x-0.5 ${style.arrow}`}
                  >
                    <ArrowRight
                      className="size-4 md:size-5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
                {isAuthenticated && editing && <AppColorButton id={id} />}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
