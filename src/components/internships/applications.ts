import type { Application, Stage } from './types'

const DAY = 86_400_000
/** Days without an answer after which the row says so. */
const QUIET_DAYS = 7
/** Something due within this many days needs the user soon. */
const SOON_DAYS = 2

/** Whole days from `today` to a date; negative once it has passed. */
export const daysUntil = (date: string, today: string) =>
  Math.round((Date.parse(date) - Date.parse(today)) / DAY)

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options }).format(
    new Date(date),
  )

/** `4 Jan`, with the year when it is not this one. */
export const formatDay = (date: string, today: string) =>
  format(date, {
    day: 'numeric',
    month: 'short',
    ...(date.slice(0, 4) !== today.slice(0, 4) && { year: 'numeric' }),
  })

export function dueLabel(date: string, today: string): string {
  const days = daysUntil(date, today)
  if (days < -1) return `${-days} days late`
  if (days === -1) return '1 day late'
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  return formatDay(date, today)
}

/** When and where it was sent, and how long there has been no answer. */
export function sentLabel(application: Application, today: string): string {
  const { applied_on, stage, via } = application
  const parts: string[] = []
  if (applied_on && applied_on <= today) {
    const quiet = -daysUntil(applied_on, today)
    parts.push(
      `Applied ${formatDay(applied_on, today)}` +
        (stage === 'applied' && quiet >= QUIET_DAYS
          ? `, ${quiet} days without news`
          : ''),
    )
  }
  if (via) parts.push(`Via ${via}`)
  return parts.join(' · ')
}

const isOpen = ({ stage }: Application) => stage !== 'closed'

export const countActive = (applications: Application[]) =>
  applications.filter(isOpen).length

/** How many need the user in the next days, late ones included. */
export function soonLabel(applications: Application[], today: string): string {
  const count = applications.filter(
    (application) =>
      isOpen(application) &&
      application.due_on !== null &&
      daysUntil(application.due_on, today) <= SOON_DAYS,
  ).length
  if (count === 0) return `Nothing due in the next ${SOON_DAYS} days`
  const last = new Date(Date.parse(today) + SOON_DAYS * DAY).toISOString()
  const weekday = format(last, { weekday: 'long' })
  return `${count} ${count === 1 ? 'needs' : 'need'} you by ${weekday}`
}

/**
 * What the filters leave, the most urgent first and the closed ones last. Stars
 * decide between those due on the same day, or without a date.
 */
export function visibleApplications(
  applications: Application[],
  filter: { stage: Stage | null; search: string; keepId: number | null },
): Application[] {
  const search = filter.search.trim().toLowerCase()
  return applications
    .filter((application) => {
      // The one being edited stays, or its unsaved changes would be lost.
      if (application.id === filter.keepId) return true
      if (filter.stage && application.stage !== filter.stage) return false
      const { company, role, note, via, next_step } = application
      return [company, role, note, via, next_step]
        .join(' ')
        .toLowerCase()
        .includes(search)
    })
    .sort(
      (a, b) =>
        Number(isOpen(b)) - Number(isOpen(a)) ||
        // No date sorts after every date.
        (a.due_on ?? '9').localeCompare(b.due_on ?? '9') ||
        b.priority - a.priority ||
        a.company.localeCompare(b.company),
    )
}
