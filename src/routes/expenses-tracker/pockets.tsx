import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, Plus, Wallet } from 'lucide-react'
import { useRef, useState } from 'react'

import { requireAuth } from '#/lib/auth'
import { expensesQueryOptions } from '#/queries/expenses'
import {
  pocketsQueryOptions,
  useDeletePocket,
  useUpdatePocket,
} from '#/queries/pockets'
import { useDeleteConfirmation } from '#/hooks/use-delete-confirmation'
import { useMonthParams } from '#/hooks/use-month-params'
import { MoneyTotal } from '#/components/expenses/pockets/money-total'
import { NewPocketModal } from '#/components/expenses/pockets/new-pocket-modal'
import { PocketEditForm } from '#/components/expenses/pockets/pocket-edit-form'
import { PocketRow } from '#/components/expenses/pockets/pocket-row'
import { TransferButton } from '#/components/expenses/pockets/transfer-button'
import { TransferList } from '#/components/expenses/pockets/transfer-list'
import { moneyIn, spentByPocket } from '#/components/expenses/pockets/types'
import { getMonthYear } from '#/components/expenses/types'
import { LIST_CARD } from '#/components/shared/card'
import { EditableCard } from '#/components/shared/editable-card'
import { EmptyState } from '#/components/shared/empty-state'
import { Page } from '#/components/shared/page'
import { SectionTitle } from '#/components/shared/section-title'
import { ConfirmDeleteDialog } from '#/components/shared/confirm-delete-dialog'
import { ErrorAlert } from '#/components/error-alert'

export const Route = createFileRoute('/expenses-tracker/pockets')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: PocketsPage,
})

function PocketsPage() {
  const navigate = useNavigate()
  const { currentMonth } = useMonthParams()
  const pocketsQuery = useQuery(pocketsQueryOptions)
  const expensesQuery = useQuery(expensesQueryOptions)
  const pockets = pocketsQuery.data
  const [editingId, setEditingId] = useState<number | null>(null)
  const newRef = useRef<HTMLDialogElement>(null)

  const update = useUpdatePocket()
  const remove = useDeletePocket()
  const deletion = useDeleteConfirmation(remove.mutate)
  const spent = spentByPocket(expensesQuery.data ?? [], currentMonth)
  // Without the expenses, every pocket would look unused.
  const isLoadingError =
    pocketsQuery.isLoadingError || expensesQuery.isLoadingError
  const isLoading = pocketsQuery.isLoading || expensesQuery.isLoading

  return (
    <Page width="narrow">
      <ConfirmDeleteDialog
        dialogRef={deletion.dialogRef}
        itemName={deletion.pendingName}
        itemLabel="pocket"
        note="Its expenses stay, without a pocket."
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
        <SectionTitle>Pockets</SectionTitle>
        {pockets && (
          <button
            onClick={() => newRef.current?.showModal()}
            className="btn btn-primary h-10 rounded-xl px-3 text-sm"
          >
            <Plus className="size-4" aria-hidden="true" />
            New pocket
          </button>
        )}
      </div>

      {isLoading && <div className="skeleton h-48 w-full rounded-2xl" />}

      {isLoadingError && (
        <ErrorAlert
          message="Couldn't load your pockets."
          onRetry={() => {
            void pocketsQuery.refetch()
            void expensesQuery.refetch()
          }}
        />
      )}

      {pockets === null && (
        <EmptyState
          icon={Wallet}
          text="Pockets are not set up in the database yet."
        />
      )}

      {deletion.error && (
        <ErrorAlert
          message={`Couldn't delete pocket: ${deletion.error}`}
          onDismiss={deletion.dismissError}
        />
      )}

      {pockets && <NewPocketModal dialogRef={newRef} pockets={pockets} />}

      {pockets && !isLoading && !isLoadingError && (
        <>
          {pockets.length === 0 ? (
            <EmptyState
              icon={Wallet}
              text="No pockets yet. Make one, and choose it when you add an expense."
            />
          ) : (
            <>
              <MoneyTotal
                pockets={pockets}
                expenses={expensesQuery.data ?? []}
                className="px-1"
              />
              <div className={LIST_CARD}>
                {pockets.map((pocket) => (
                  <EditableCard
                    key={pocket.id}
                    isEditing={editingId === pocket.id}
                    view={
                      <button
                        type="button"
                        onClick={() => {
                          update.reset()
                          setEditingId(pocket.id)
                        }}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-2xl p-3 text-left transition-colors duration-200 hover:bg-base-200 active:bg-base-200"
                      >
                        <span className="sr-only">Edit</span>
                        <PocketRow
                          pocket={pocket}
                          spent={spent.get(pocket.id) ?? 0}
                          money={moneyIn(pocket, expensesQuery.data ?? [])}
                        />
                      </button>
                    }
                    edit={
                      <PocketEditForm
                        pocket={pocket}
                        money={moneyIn(pocket, expensesQuery.data ?? [])}
                        others={pockets.filter(({ id }) => id !== pocket.id)}
                        isSaving={update.isPending}
                        error={update.error?.message ?? null}
                        onSave={(values) =>
                          update.mutate(
                            { id: pocket.id, ...values },
                            {
                              onSuccess: () =>
                                setEditingId((current) =>
                                  current === pocket.id ? null : current,
                                ),
                            },
                          )
                        }
                        onCancel={() => setEditingId(null)}
                        onDelete={() => deletion.prompt(pocket.id, pocket.name)}
                      />
                    }
                  />
                ))}
              </div>
              <TransferButton
                pockets={pockets}
                expenses={expensesQuery.data ?? []}
                className="btn btn-soft btn-primary h-11 w-full rounded-xl"
              />
              <p className="px-1 text-xs text-base-content/70">
                Tap a pocket to change its money, limit, name or icon. Spending
                is for {getMonthYear(currentMonth)}.
              </p>
              <TransferList pockets={pockets} />
            </>
          )}
        </>
      )}
    </Page>
  )
}
