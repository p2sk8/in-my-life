import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { BriefcaseBusiness, Plus, Search } from 'lucide-react'
import { useState } from 'react'

import { requireAuth } from '#/lib/auth'
import { todayInBangkok } from '#/lib/today-in-bangkok'
import {
  internshipsQueryOptions,
  useCreateApplication,
  useDeleteApplication,
  useUpdateApplication,
} from '#/queries/internships'
import { useDeleteConfirmation } from '#/hooks/use-delete-confirmation'
import { useNewDay } from '#/hooks/use-today'
import { useAppNames } from '#/components/app-names/app-names-provider'
import { ErrorAlert } from '#/components/error-alert'
import { ApplicationForm } from '#/components/internships/application-form'
import { ApplicationRow } from '#/components/internships/application-row'
import {
  countActive,
  soonLabel,
  visibleApplications,
} from '#/components/internships/applications'
import { StageLine } from '#/components/internships/stage-line'
import { SECTIONS, stageLabel } from '#/components/internships/types'
import type { Application, Stage } from '#/components/internships/types'
import { UndoToast } from '#/components/internships/undo-toast'
import { Card, LIST_CARD } from '#/components/shared/card'
import { ConfirmDeleteDialog } from '#/components/shared/confirm-delete-dialog'
import { EditableCard } from '#/components/shared/editable-card'
import { EmptyState } from '#/components/shared/empty-state'
import { Page } from '#/components/shared/page'
import { SectionTitle } from '#/components/shared/section-title'

export const Route = createFileRoute('/internship-tracker')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: InternshipTracker,
})

function InternshipTracker() {
  const { names } = useAppNames()
  const {
    data: applications,
    isLoading,
    isLoadingError,
    refetch,
  } = useQuery(internshipsQueryOptions)
  const [today, setToday] = useState(() => todayInBangkok())
  useNewDay(() => setToday(todayInBangkok()))

  const [stage, setStage] = useState<Stage | null>(null)
  const [search, setSearch] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  /** The last move, as the application was before it. */
  const [moved, setMoved] = useState<{ from: Application; to: Stage } | null>(
    null,
  )

  const create = useCreateApplication()
  const update = useUpdateApplication()
  // Apart from the edits, so that its errors are not shown in the form.
  const move = useUpdateApplication()
  const rate = useUpdateApplication()
  const remove = useDeleteApplication()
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

  function moveTo(from: Application, to: Stage) {
    setMoved(null)
    move.mutate(
      {
        id: from.id,
        stage: to,
        ...(to === 'applied' && !from.applied_on && { applied_on: today }),
      },
      { onSuccess: () => setMoved({ from, to }) },
    )
  }

  function undoMove({ id, stage: before, applied_on }: Application) {
    setMoved(null)
    move.mutate({ id, stage: before, applied_on })
  }

  const isRating = (id: number) => rate.isPending && rate.variables.id === id

  function renderList(all: Application[]) {
    if (all.length === 0) {
      return (
        !isAdding && (
          <Card>
            <EmptyState
              icon={BriefcaseBusiness}
              text="No applications yet. Add the first place you want to apply to."
            />
          </Card>
        )
      )
    }
    const visible = visibleApplications(all, {
      stage,
      search,
      keepId: editingId,
    })
    if (visible.length === 0) {
      return (
        <p className="py-8 text-center text-sm text-base-content/70">
          No applications match.
        </p>
      )
    }
    return SECTIONS.map(({ value, label }) => {
      const rows = visible.filter(({ section }) => section === value)
      if (rows.length === 0) return null
      return (
        <section key={value}>
          <SectionTitle className="mb-2 px-1">
            {label} ({rows.length})
          </SectionTitle>
          <ul className={LIST_CARD}>
            {rows.map((application) => {
              const { id } = application
              return (
                <li key={id}>
                  <EditableCard
                    isEditing={editingId === id}
                    view={
                      <ApplicationRow
                        application={application}
                        today={today}
                        movingTo={
                          move.isPending && move.variables.id === id
                            ? (move.variables.stage ?? null)
                            : null
                        }
                        priority={
                          (isRating(id) ? rate.variables?.priority : null) ??
                          application.priority
                        }
                        onStartEdit={() => startEdit(id)}
                        onMove={(to) => moveTo(application, to)}
                        onRate={(priority) => {
                          // One save at a time, so that the last tap wins.
                          if (!isRating(id)) rate.mutate({ id, priority })
                        }}
                      />
                    }
                    edit={
                      <div className="p-3">
                        <ApplicationForm
                          application={application}
                          isPending={update.isPending}
                          error={update.error?.message ?? null}
                          onSubmit={(values) =>
                            update.mutate(
                              { id, ...values },
                              {
                                onSuccess: () => {
                                  // Undo would now also undo this edit.
                                  setMoved((last) =>
                                    last?.from.id === id ? null : last,
                                  )
                                  setEditingId((current) =>
                                    current === id ? null : current,
                                  )
                                },
                              },
                            )
                          }
                          onCancel={() => setEditingId(null)}
                          onDelete={() =>
                            deletion.prompt(id, application.company)
                          }
                        />
                      </div>
                    }
                  />
                </li>
              )
            })}
          </ul>
        </section>
      )
    })
  }

  return (
    <Page>
      <h1 className="sr-only">{names['internship-tracker']}</h1>
      <ConfirmDeleteDialog
        dialogRef={deletion.dialogRef}
        itemName={deletion.pendingName}
        itemLabel="application"
        isPending={remove.isPending}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />

      {isLoading && <div className="skeleton h-48 w-full rounded-2xl" />}
      {isLoadingError && (
        <ErrorAlert
          message="Couldn't load your applications."
          onRetry={() => void refetch()}
        />
      )}
      {applications === null && (
        <EmptyState
          icon={BriefcaseBusiness}
          text="The internship tracker is not set up in the database yet."
        />
      )}

      {applications && (
        <>
          <Card className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xl font-bold tabular-nums">
                  {countActive(applications)} active
                </p>
                <p className="text-sm text-base-content/70">
                  {soonLabel(applications, today)}
                </p>
              </div>
              <button
                type="button"
                onClick={startAdding}
                disabled={isAdding}
                className="btn btn-primary h-10 shrink-0 rounded-xl px-3 text-sm"
              >
                <Plus className="size-4" aria-hidden="true" />
                Add
              </button>
            </div>
            <StageLine
              applications={applications}
              selected={stage}
              onSelect={setStage}
            />
          </Card>

          {isAdding && (
            <Card>
              <ApplicationForm
                isPending={create.isPending}
                error={create.error?.message ?? null}
                onSubmit={(values) =>
                  create.mutate(values, { onSuccess: () => setIsAdding(false) })
                }
                onCancel={() => setIsAdding(false)}
              />
            </Card>
          )}

          {applications.length > 0 && (
            <div className="flex gap-2">
              <label className="input h-11 min-w-0 flex-1 rounded-xl">
                <Search
                  className="size-4 shrink-0 text-base-content/60"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label="Search applications"
                  placeholder="Search company, role or notes"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </label>
              {(stage || search) && (
                <button
                  type="button"
                  onClick={() => {
                    setStage(null)
                    setSearch('')
                  }}
                  className="btn btn-ghost h-11 rounded-xl px-3 text-sm"
                >
                  Show all
                </button>
              )}
            </div>
          )}

          {move.error && (
            <ErrorAlert
              message={`Couldn't move application: ${move.error.message}`}
              onDismiss={move.reset}
            />
          )}
          {rate.error && (
            <ErrorAlert
              message={`Couldn't change priority: ${rate.error.message}`}
              onDismiss={rate.reset}
            />
          )}
          {deletion.error && (
            <ErrorAlert
              message={`Couldn't delete application: ${deletion.error}`}
              onDismiss={deletion.dismissError}
            />
          )}

          {renderList(applications)}
        </>
      )}

      {moved && (
        <UndoToast
          key={`${moved.from.id} ${moved.to}`}
          text={`${moved.from.company} moved to ${stageLabel(moved.to)}`}
          onUndo={() => undoMove(moved.from)}
          onClose={() => setMoved(null)}
        />
      )}
    </Page>
  )
}
