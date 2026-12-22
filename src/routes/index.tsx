import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, LogIn } from 'lucide-react'

import { useAuth } from '../components/auth-provider'
import { AppColorButton } from '../components/app-colors/app-color-button'
import { APPS } from '../components/app-colors/apps'
import { cardStyle } from '../components/app-colors/palette'
import { useAppNames } from '../components/app-names/app-names-provider'
import { Page } from '../components/shared/page'
import { SectionTitle } from '../components/shared/section-title'
import { HomeWidgets } from '../components/widgets/home-widgets'
import { readSavedWidgets } from '../components/widgets/saved-layout'
import { WidgetsPlaceholder } from '../components/widgets/widgets-placeholder'
import { useAppColors } from '../hooks/use-app-colors'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const { isAuthenticated, isPending } = useAuth()
  const { names } = useAppNames()
  const colors = useAppColors()
  const [editing, setEditing] = useState(false)
  const [savedWidgets] = useState(readSavedWidgets)

  return (
    <Page>
      <h1 className="sr-only">{names.brand}</h1>
      {!isPending && !isAuthenticated && (
        <Link
          to="/auth/login"
          className="group flex items-center gap-4 rounded-2xl border-2 border-dashed tint-border-primary/25 tint-primary/4 p-5 transition-all duration-200 hover:tint-border-primary/40 hover:tint-primary/7 active:scale-[0.98] md:px-6"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full tint-primary/10 text-primary">
            <LogIn className="size-5" aria-hidden="true" />
          </span>
          <span className="flex-1">
            <span className="block font-bold text-primary">Sign in</span>
            <span className="block text-xs text-base-content/70">
              Access all features
            </span>
          </span>
          <ArrowRight
            className="size-5 text-primary/30 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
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
      <section className="space-y-3">
        <SectionTitle className="px-1">Apps</SectionTitle>
        <div className="grid gap-3 md:grid-cols-2">
          {APPS.map(({ id, to, description, icon: Icon }) => {
            const style = cardStyle(colors, id)
            return (
              <div key={id} className="flex items-center gap-1">
                <Link
                  to={to}
                  // Fetch the page ahead of the tap, which then opens at once.
                  preload={isAuthenticated ? 'viewport' : 'intent'}
                  className={`navy-panel group flex min-w-0 flex-1 items-center gap-4 rounded-xl border px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm md:px-6 md:py-5 ${style.border} ${style.bg}`}
                  style={style.style}
                >
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-lg md:size-12 ${style.iconBg} ${style.text}`}
                  >
                    <Icon className="size-5 md:size-6" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm font-semibold md:text-base ${style.title}`}
                    >
                      {names[id]}
                    </p>
                    <p className="text-xs text-base-content/70">
                      {description}
                    </p>
                  </div>
                  <ArrowRight
                    className={`size-4 text-base-content/20 transition-all duration-200 group-hover:translate-x-0.5 md:size-5 ${style.arrow}`}
                    aria-hidden="true"
                  />
                </Link>
                {isAuthenticated && editing && <AppColorButton id={id} />}
              </div>
            )
          })}
        </div>
      </section>
    </Page>
  )
}
