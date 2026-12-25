import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, Plus, Repeat } from 'lucide-react'
import { useState } from 'react'

import { requireAuth } from '#/lib/auth'
import {
  subscriptionsQueryOptions,
  useCreateSubscription,
  useDeleteSubscription,
  useUpdateSubscription,
} from '#/queries/subscriptions'
import { tagsQueryOptions } from '#/queries/tags'
import { useDeleteConfirmation } from '#/hooks/use-delete-confirmation'
import { SubscriptionForm } from '#/components/expenses/subscriptions/subscription-form'
import { SubscriptionList } from '#/components/expenses/subscriptions/subscription-list'
import { monthlyTotal } from '#/components/expenses/subscriptions/types'
import { formatCurrency } from '#/components/expenses/types'
import { Card } from '#/components/shared/card'
import { EmptyState } from '#/components/shared/empty-state'
import { Page } from '#/components/shared/page'
import { SectionTitle } from '#/components/shared/section-title'
import { ConfirmDeleteDialog } from '#/components/shared/confirm-delete-dialog'
import { ErrorAlert } from '#/components/error-alert'

export const Route = createFileRoute('/expenses-tracker/subscriptions')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: SubscriptionsPage,
})

function SubscriptionsPage() {
  const navigate = useNavigate()
  const {
    data: subscriptions,
    isLoading,
    isLoadingError,
    refetch,
  } = useQuery(subscriptionsQueryOptions)
  const { data: tags = [] } = useQuery(tagsQueryOptions)
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)

  const create = useCreateSubscription()
  const update = useUpdateSubscription()
  // Apart from the edits, so that its errors are not shown in the form.
  const pause = useUpdateSubscription()
  const remove = useDeleteSubscription()
  const deletion = useDeleteConfirmation(remove.mutate)

  function startAdding() {
    create.reset()
    setEditingId(null)
    setIsAdding(true)
  }

  function startEdit(id: number) {
    update.reset()
    setIsAdding(false)
    setEditingId(id)
  }

  return (
    <Page width="narrow">
      <ConfirmDeleteDialog
        dialogRef={deletion.dialogRef}
        itemName={deletion.pendingName}
        itemLabel="subscription"
        isPending={remove.isPending}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />

      <button
        onClick={() => navigate({ to: '/expenses-tracker' })}
        className="btn btn-ghost btn-sm -ml-2 h-10 gap-2 rounded-xl text-base-content/70"
      >
        <ArrowLeft className="size-4" />
        Back
      </button>

      <div className="flex min-h-10 items-center justify-between gap-2 px-1">
        <SectionTitle>Subscriptions</SectionTitle>
        {subscriptions && !isAdding && (
          <button
            onClick={startAdding}
            className="btn btn-primary h-10 rounded-xl px-3 text-sm"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add
          </button>
        )}
      </div>

      {isLoading && <div className="skeleton h-48 w-full rounded-2xl" />}

      {isLoadingError && (
        <ErrorAlert
          message="Couldn't load your subscriptions."
          onRetry={() => void refetch()}
        />
      )}

      {subscriptions === null && (
        <EmptyState
          icon={Repeat}
          text="Subscriptions are not set up in the database yet."
        />
      )}

      {subscriptions && (
        <>
          <Card className="navy-panel">
            <p className="text-sm text-base-content/70">Total per month</p>
            <p className="text-3xl font-bold tabular-nums">
              {formatCurrency(monthlyTotal(subscriptions))}
            </p>
            <p className="mt-1 text-xs text-base-content/70">
              A yearly one counts as one twelfth. Paused and ended ones are left
              out.
            </p>
          </Card>

          {isAdding && (
            <Card>
              <SubscriptionForm
                tags={tags}
                isPending={create.isPending}
                error={create.error?.message ?? null}
                onSubmit={(values) =>
                  create.mutate(values, { onSuccess: () => setIsAdding(false) })
                }
                onCancel={() => setIsAdding(false)}
              />
            </Card>
          )}

          {pause.error && (
            <ErrorAlert
              message={`Couldn't change subscription: ${pause.error.message}`}
              onDismiss={pause.reset}
            />
          )}
          {deletion.error && (
            <ErrorAlert
              message={`Couldn't delete subscription: ${deletion.error}`}
              onDismiss={deletion.dismissError}
            />
          )}

          {subscriptions.length > 0 ? (
            <SubscriptionList
              subscriptions={subscriptions}
              tags={tags}
              editingId={editingId}
              isSaving={update.isPending}
              saveError={update.error?.message ?? null}
              switchingId={pause.isPending ? pause.variables.id : null}
              onStartEdit={startEdit}
              onSave={(id, values) =>
                update.mutate(
                  { id, ...values },
                  {
                    onSuccess: () =>
                      setEditingId((current) =>
                        current === id ? null : current,
                      ),
                  },
                )
              }
              onCancelEdit={() => setEditingId(null)}
              onDelete={deletion.prompt}
              onSetPaused={(id, paused) => pause.mutate({ id, paused })}
            />
          ) : (
            !isAdding && (
              <EmptyState
                icon={Repeat}
                text="No subscriptions yet. Add one, and each payment is added to your expenses by itself."
              />
            )
          )}
        </>
      )}
    </Page>
  )
}
