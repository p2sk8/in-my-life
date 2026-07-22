import { createFileRoute, Link } from '@tanstack/react-router'
import { Receipt, BookOpen, Calendar, ListTodo, ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const apps = [
  {
    to: '/expenses-tracker' as const,
    label: 'Expenses Tracker',
    description: 'Track your monthly spending',
    icon: Receipt,
    borderClass: 'border-primary/20 hover:border-primary/40',
    bgClass: 'bg-primary/5',
    iconBgClass: 'bg-primary/10',
    textClass: 'text-primary',
    iconColorClass: 'text-primary',
    arrowClass: 'group-hover:text-primary/40',
  },
  {
    to: '/vocabulary-builder' as const,
    label: 'Vocabulary Builder',
    description: 'Learn new words every day',
    icon: BookOpen,
    borderClass: 'border-secondary/20 hover:border-secondary/40',
    bgClass: 'bg-secondary/5',
    iconBgClass: 'bg-secondary/10',
    textClass: 'text-secondary',
    iconColorClass: 'text-secondary',
    arrowClass: 'group-hover:text-secondary/40',
  },
  {
    to: '/calendar',
    label: 'Calendar',
    description: 'Keep track of important dates',
    icon: Calendar,
    borderClass: 'border-accent/20 hover:border-accent/40',
    bgClass: 'bg-accent/5',
    iconBgClass: 'bg-accent/10',
    textClass: 'text-accent',
    iconColorClass: 'text-accent',
    arrowClass: 'group-hover:text-accent/40',
  },
  {
    to: '/todos',
    label: 'Todos',
    description: 'Manage your tasks',
    icon: ListTodo,
    borderClass: 'border-info/20 hover:border-info/40',
    bgClass: 'bg-info/5',
    iconBgClass: 'bg-info/10',
    textClass: 'text-info',
    iconColorClass: 'text-info',
    arrowClass: 'group-hover:text-info/40',
  },
]

function Home() {
  return (
    <div className="mx-auto max-w-lg px-4 py-8 md:py-16">
      <div className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-wider text-base-content/30">
          Apps
        </p>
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
                <Icon className="size-5 md:size-6" />
              </div>
              <div className="flex-1">
                <p
                  className={`text-sm md:text-base font-semibold ${textClass}`}
                >
                  {label}
                </p>
                <p className="text-xs text-base-content/50">{description}</p>
              </div>
              <span
                className={`text-base-content/20 transition-all duration-200 group-hover:translate-x-0.5 ${arrowClass}`}
              >
                <ArrowRight className="size-4 md:size-5" />
              </span>
            </Link>
          ),
        )}
      </div>
    </div>
  )
}
