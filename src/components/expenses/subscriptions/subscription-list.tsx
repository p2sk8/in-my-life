import { Pause, Play } from 'lucide-react'

import { LIST_CARD } from '#/components/shared/card'
import { EditableCard } from '#/components/shared/editable-card'
import { CategoryTile } from '../category-tile'
import { formatAmount } from '../types'
import type { Tag } from '../types'
import { formatFullDate } from './schedule'
import { SubscriptionForm } from './subscription-form'
import { hasEnded } from './types'
import type { Subscription, SubscriptionInput } from './types'

interface SubscriptionListProps {
  subscriptions: Subscription[]
  tags: Tag[]
  editingId: number | null
  isSaving: boolean
  saveError: string | null
  /** The one being paused or resumed. */
  switchingId: number | null
  onStartEdit: (id: number) => void
  onSave: (id: number, values: SubscriptionInput) => void
  onCancelEdit: () => void
  onDelete: (id: number, name: string) => void
  onSetPaused: (id: number, paused: boolean) => void
}

export function SubscriptionList({
  subscriptions,
  tags,
  editingId,
  isSaving,
  saveError,
  switchingId,
  onStartEdit,
  onSave,
  onCancelEdit,
  onDelete,
  onSetPaused,
}: SubscriptionListProps) {
  return (
    <ul className={LIST_CARD}>
      {subscriptions.map((subscription) => (
        <li key={subscription.id}>
          <EditableCard
            isEditing={editingId === subscription.id}
            view={
              <SubscriptionRow
                subscription={subscription}
                tags={tags}
                isSwitching={switchingId === subscription.id}
                onStartEdit={() => onStartEdit(subscription.id)}
                onSetPaused={(paused) => onSetPaused(subscription.id, paused)}
              />
            }
            edit={
              <div className="p-3">
                <SubscriptionForm
                  subscription={subscription}
                  tags={tags}
                  isPending={isSaving}
                  error={saveError}
                  onSubmit={({ add_past: _, ...values }) =>
                    onSave(subscription.id, values)
                  }
                  onCancel={onCancelEdit}
                  onDelete={() => onDelete(subscription.id, subscription.name)}
                />
              </div>
            }
          />
        </li>
      ))}
    </ul>
  )
}

function SubscriptionRow({
  subscription,
  tags,
  isSwitching,
  onStartEdit,
  onSetPaused,
}: {
  subscription: Subscription
  tags: Tag[]
  isSwitching: boolean
  onStartEdit: () => void
  onSetPaused: (paused: boolean) => void
}) {
  const { name, category, tag_ids, frequency, paused } = subscription
  const ended = hasEnded(subscription)
  const logoTag = tags.find((t) => t.logo_url && tag_ids.includes(t.id))
  const status = ended
    ? 'Ended'
    : paused
      ? 'Paused'
      : `Next ${formatFullDate(subscription.next_date)}`

  return (
    <div className="flex items-center pr-2">
      <button
        type="button"
        onClick={onStartEdit}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-2xl p-3 text-left transition-colors duration-200 hover:bg-base-200 active:bg-base-200"
      >
        <span className="sr-only">Edit</span>
        <CategoryTile category={category} logoTag={logoTag} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{name}</span>
          <span className="block truncate text-xs text-base-content/70">
            {status}
          </span>
        </span>
        <span className="shrink-0 text-right">
          <span
            className={`block text-sm font-semibold tabular-nums ${paused || ended ? 'text-base-content/70' : 'text-spend'}`}
          >
            {formatAmount(Number(subscription.amount))}
          </span>
          <span className="block text-xs text-base-content/70">
            {frequency === 'yearly' ? 'a year' : 'a month'}
          </span>
        </span>
      </button>
      {ended ? (
        <span className="size-10 shrink-0" />
      ) : (
        <button
          type="button"
          onClick={() => onSetPaused(!paused)}
          disabled={isSwitching}
          aria-label={`${paused ? 'Resume' : 'Pause'} ${name}`}
          title={paused ? 'Resume' : 'Pause'}
          className="btn btn-ghost btn-square size-10 shrink-0 rounded-xl text-base-content/70"
        >
          {paused ? (
            <Play className="size-4" aria-hidden="true" />
          ) : (
            <Pause className="size-4" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  )
}
