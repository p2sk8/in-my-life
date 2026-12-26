import { ExternalLink } from 'lucide-react'

import { daysUntil, dueLabel, sentLabel } from './applications'
import { PriorityStars } from './priority-stars'
import { STAGES } from './types'
import type { Application, Stage } from './types'

/** One application: tap it to edit, or change its stage or stars at once. */
export function ApplicationRow({
  application,
  today,
  movingTo,
  priority,
  onStartEdit,
  onMove,
  onRate,
}: {
  application: Application
  today: string
  /** The stage being saved, shown before the save is done. */
  movingTo: Stage | null
  /** Its stars, or those being saved. */
  priority: number
  onStartEdit: () => void
  onMove: (stage: Stage) => void
  onRate: (priority: number) => void
}) {
  const { company, role, stage, next_step, due_on, link, note } = application
  const isClosed = stage === 'closed'
  const sent = sentLabel(application, today)

  return (
    <div className="flex flex-col pb-3 sm:flex-row sm:items-center sm:py-0 sm:pr-3">
      <button
        type="button"
        onClick={onStartEdit}
        className="flex min-w-0 flex-1 cursor-pointer flex-col gap-0.5 rounded-2xl px-4 py-3 text-left break-words transition-colors duration-200 hover:bg-base-200 active:bg-base-200"
      >
        <span className="sr-only">Edit</span>{' '}
        <span
          className={`font-semibold ${isClosed ? 'text-base-content/70' : ''}`}
        >
          {company}
        </span>{' '}
        {role && <span className="text-sm text-base-content/70">{role}</span>}
        {(next_step || due_on || !isClosed) && (
          <span className="mt-1 text-sm">
            {next_step || 'No next step'}{' '}
            {due_on && (
              <span
                className={`font-semibold ${!isClosed && daysUntil(due_on, today) <= 0 ? 'text-danger' : ''}`}
              >
                {dueLabel(due_on, today)}
              </span>
            )}
          </span>
        )}
        {sent && <span className="text-xs text-base-content/70">{sent}</span>}
        {note && (
          <span className="line-clamp-2 text-xs text-base-content/70">
            {note}
          </span>
        )}
      </button>
      <div className="flex shrink-0 items-center gap-1 pl-4 sm:pl-2">
        <select
          aria-label={`Stage of ${company}`}
          value={movingTo ?? stage}
          disabled={movingTo !== null}
          onChange={(e) => onMove(e.target.value as Stage)}
          className="select h-10 w-40 rounded-xl tint-primary/10 text-sm font-medium"
        >
          {STAGES.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <PriorityStars
          label={`Priority of ${company}`}
          value={priority}
          onChange={onRate}
        />
        {/^https?:\/\//i.test(link) ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the post of ${company}`}
            className="btn btn-ghost btn-square size-10 rounded-xl text-base-content/70"
          >
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        ) : (
          // Keeps the stages of all rows in line.
          <span className="size-10" />
        )}
      </div>
    </div>
  )
}
