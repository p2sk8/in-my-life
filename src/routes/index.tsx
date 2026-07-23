import { createFileRoute, Link } from '@tanstack/react-router'
import { Receipt, BookOpen, Calendar, ListTodo, ArrowRight, LogIn } from 'lucide-react'
import { motion } from 'framer-motion'
import { CuteCat } from '../components/cute-cat'
import { useAuth } from '../components/auth-provider'

export const Route = createFileRoute('/')({
  component: Home,
})

const apps = [
  {
    to: '/expenses-tracker' as const,
    label: 'Expenses Tracker',
    description: 'Track your monthly spending',
    icon: Receipt,
    borderClass: 'border-emerald-500/20 hover:border-emerald-500/40 dark:border-emerald-500/30 dark:hover:border-emerald-500/50',
    bgClass: 'bg-emerald-500/5',
    iconBgClass: 'bg-emerald-500/10',
    textClass: 'text-emerald-600 dark:text-emerald-400',
    iconColorClass: 'text-emerald-600 dark:text-emerald-400',
    arrowClass: 'group-hover:text-emerald-500/40',
  },
  {
    to: '/vocabulary-builder' as const,
    label: 'Vocabulary Builder',
    description: 'Learn new words every day',
    icon: BookOpen,
    borderClass: 'border-violet-500/20 hover:border-violet-500/40 dark:border-violet-500/30 dark:hover:border-violet-500/50',
    bgClass: 'bg-violet-500/5',
    iconBgClass: 'bg-violet-500/10',
    textClass: 'text-violet-600 dark:text-violet-400',
    iconColorClass: 'text-violet-600 dark:text-violet-400',
    arrowClass: 'group-hover:text-violet-500/40',
  },
  {
    to: '/calendar',
    label: 'Calendar',
    description: 'Keep track of important dates',
    icon: Calendar,
    borderClass: 'border-amber-500/20 hover:border-amber-500/40 dark:border-amber-500/30 dark:hover:border-amber-500/50',
    bgClass: 'bg-amber-500/5',
    iconBgClass: 'bg-amber-500/10',
    textClass: 'text-amber-600 dark:text-amber-400',
    iconColorClass: 'text-amber-600 dark:text-amber-400',
    arrowClass: 'group-hover:text-amber-500/40',
  },
  {
    to: '/todos',
    label: 'Todos',
    description: 'Manage your tasks',
    icon: ListTodo,
    borderClass: 'border-sky-500/20 hover:border-sky-500/40 dark:border-sky-500/30 dark:hover:border-sky-500/50',
    bgClass: 'bg-sky-500/5',
    iconBgClass: 'bg-sky-500/10',
    textClass: 'text-sky-600 dark:text-sky-400',
    iconColorClass: 'text-sky-600 dark:text-sky-400',
    arrowClass: 'group-hover:text-sky-500/40',
  },
]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

function Home() {
  const { isAuthenticated, isPending } = useAuth()

  return (
    <div className="mx-auto max-w-lg px-4 py-8 md:py-16">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-3"
      >
        {!isPending && !isAuthenticated && (
          <motion.div variants={item}>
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
          </motion.div>
        )}
        <h1 className="text-xs font-medium uppercase tracking-wider text-base-content/30">
          Apps
        </h1>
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
            <motion.div key={to} variants={item}>
              <Link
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
                  <p className="text-xs text-base-content/50">{description}</p>
                </div>
                <span
                  className={`text-base-content/20 transition-all duration-200 group-hover:translate-x-0.5 ${arrowClass}`}
                >
                  <ArrowRight className="size-4 md:size-5" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          ),
        )}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5, ease: 'easeOut' }}
      >
        <CuteCat />
      </motion.div>
    </div>
  )
}
