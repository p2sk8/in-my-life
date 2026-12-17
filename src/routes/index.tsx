import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Receipt,
  BookOpen,
  Calendar,
  ListTodo,
  ArrowRight,
  LogIn,
} from 'lucide-react'
import { useAuth } from '../components/auth-provider'
import { HomeWidgets } from '../components/widgets/home-widgets'

export const Route = createFileRoute('/')({
  component: Home,
})

const apps = [
  {
    to: '/expenses-tracker' as const,
    label: 'Expenses Tracker',
    description: 'Track your monthly spending',
    icon: Receipt,
    borderClass: 'border-emerald-500/25 hover:border-emerald-500/50',
    bgClass: 'bg-emerald-500/5',
    iconBgClass: 'bg-emerald-500/10',
    textClass:
      'text-[light-dark(var(--color-emerald-600),var(--color-emerald-400))]',
    iconColorClass:
      'text-[light-dark(var(--color-emerald-600),var(--color-emerald-400))]',
    arrowClass: 'group-hover:text-emerald-500/40',
  },
  {
    to: '/vocabulary-builder' as const,
    label: 'Vocabulary Builder',
    description: 'Learn new words every day',
    icon: BookOpen,
    borderClass: 'border-violet-500/25 hover:border-violet-500/50',
    bgClass: 'bg-violet-500/5',
    iconBgClass: 'bg-violet-500/10',
    textClass:
      'text-[light-dark(var(--color-violet-600),var(--color-violet-400))]',
    iconColorClass:
      'text-[light-dark(var(--color-violet-600),var(--color-violet-400))]',
    arrowClass: 'group-hover:text-violet-500/40',
  },
  {
    to: '/calendar',
    label: 'Calendar',
    description: 'Keep track of important dates',
    icon: Calendar,
    borderClass: 'border-amber-500/25 hover:border-amber-500/50',
    bgClass: 'bg-amber-500/5',
    iconBgClass: 'bg-amber-500/10',
    textClass:
      'text-[light-dark(var(--color-amber-600),var(--color-amber-400))]',
    iconColorClass:
      'text-[light-dark(var(--color-amber-600),var(--color-amber-400))]',
    arrowClass: 'group-hover:text-amber-500/40',
  },
  {
    to: '/todos',
    label: 'Todos',
    description: 'Manage your tasks',
    icon: ListTodo,
    borderClass: 'border-sky-500/25 hover:border-sky-500/50',
    bgClass: 'bg-sky-500/5',
    iconBgClass: 'bg-sky-500/10',
    textClass: 'text-[light-dark(var(--color-sky-600),var(--color-sky-400))]',
    iconColorClass:
      'text-[light-dark(var(--color-sky-600),var(--color-sky-400))]',
    arrowClass: 'group-hover:text-sky-500/40',
  },
]

function Home() {
  const { isAuthenticated, isPending } = useAuth()

  return (
    <div className="mx-auto max-w-lg px-4 py-8 md:max-w-2xl md:py-16">
      <div className="space-y-3">
        {!isPending && !isAuthenticated && (
          <Link
            to="/auth/login"
            className="group flex items-center gap-4 rounded-2xl border-2 border-dashed border-primary/25 bg-primary/[0.04] px-5 py-5 md:px-6 md:py-6 transition-all duration-200 hover:scale-[1.02] hover:border-primary/40 hover:bg-primary/[0.07] active:scale-[0.98] mb-8"
          >
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary md:size-14">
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
        {isAuthenticated && <HomeWidgets />}
        <h1 className="px-1 text-xs font-semibold uppercase tracking-wider text-base-content/50">
          Apps
        </h1>
        <div className="grid gap-3 md:grid-cols-2">
          {apps.map(
            ({
              to,
              label,
              description,
              icon: Icon,
              borderClass,
              bgClass,
              iconBgClass,
              textClass,
              iconColorClass,
              arrowClass,
            }) => (
              <Link
                key={to}
                to={to}
                className={`group flex items-center gap-4 rounded-xl border px-5 py-4 md:px-6 md:py-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm ${borderClass} ${bgClass}`}
              >
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-lg md:size-12 ${iconBgClass} ${iconColorClass}`}
                >
                  <Icon className="size-5 md:size-6" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm md:text-base font-semibold ${textClass}`}
                  >
                    {label}
                  </p>
                  <p className="text-xs text-base-content/60">{description}</p>
                </div>
                <span
                  className={`text-base-content/20 transition-all duration-200 group-hover:translate-x-0.5 ${arrowClass}`}
                >
                  <ArrowRight className="size-4 md:size-5" aria-hidden="true" />
                </span>
              </Link>
            ),
          )}
        </div>
      </div>
    </div>
  )
}
