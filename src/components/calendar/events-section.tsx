import { Link } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { useRef, useState } from 'react'

import { useAuth } from '#/components/auth-provider'
import { ErrorAlert } from '#/components/error-alert'
import { Modal } from '#/components/modal'
import { ConfirmDeleteDialog } from '#/components/shared/confirm-delete-dialog'
import { useDeleteConfirmation } from '#/hooks/use-delete-confirmation'
import { useDeleteEvent, useSaveEvent } from '#/queries/calendar-events'
import { EventForm } from './event-form'
import { EventList } from './event-list'
import type { CalendarEvent, EventInput, EventOccurrence } from './events'

interface EventsSectionProps {
  occurrences: EventOccurrence[]
  isLoading: boolean
  isError: boolean
  /** Date a new event starts with. */
  defaultDate: string
}

export function EventsSection({
  occurrences,
  isLoading,
  isError,
  defaultDate,
}: EventsSectionProps) {
  const { isAuthenticated, isPending } = useAuth()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [draft, setDraft] = useState<(EventInput & { id?: number }) | null>(
    null,
  )
  const save = useSaveEvent()
  const remove = useDeleteEvent()
  const deletion = useDeleteConfirmation(remove.mutate)

  function open(next: EventInput & { id?: number }) {
    save.reset()
    setDraft(next)
    dialogRef.current?.showModal()
  }

  function close() {
    setDraft(null)
    dialogRef.current?.close()
  }

  function edit({ id, title, date, note, repeats_yearly }: CalendarEvent) {
    open({ id, title, date, note, repeats_yearly })
  }

  function renderList() {
    if (isPending || isLoading) {
      return <span className="loading loading-spinner loading-sm" />
    }
    if (!isAuthenticated) {
      return (
        <p className="text-sm text-base-content/60">
          <Link to="/auth/login" className="link link-primary">
            Sign in
          </Link>{' '}
          to add your own events.
        </p>
      )
    }
    if (isError) {
      return <ErrorAlert message="Couldn't load your events." />
    }
    return (
      <EventList
        occurrences={occurrences}
        onEdit={edit}
        onDelete={deletion.prompt}
      />
    )
  }

  return (
    <section className="space-y-3 rounded-2xl border border-base-200 bg-base-100 p-4 shadow-xs md:p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-xl">Your events</h2>
        {isAuthenticated && (
          <button
            onClick={() =>
              open({
                title: '',
                date: defaultDate,
                note: '',
                repeats_yearly: false,
              })
            }
            className="btn btn-primary btn-xs md:btn-sm"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add event
          </button>
        )}
      </div>

      {deletion.error && (
        <ErrorAlert
          message={`Couldn't delete event: ${deletion.error}`}
          onDismiss={deletion.dismissError}
        />
      )}

      {renderList()}

      <Modal dialogRef={dialogRef} onClose={() => setDraft(null)}>
        {draft && (
          <>
            <h3 className="mb-3 text-lg font-semibold">
              {draft.id === undefined ? 'Add event' : 'Edit event'}
            </h3>
            <EventForm
              initial={draft}
              isPending={save.isPending}
              error={save.error?.message ?? null}
              onSubmit={(values) =>
                save.mutate({ ...values, id: draft.id }, { onSuccess: close })
              }
              onCancel={close}
            />
          </>
        )}
      </Modal>

      <ConfirmDeleteDialog
        dialogRef={deletion.dialogRef}
        itemName={deletion.pendingName}
        itemLabel="event"
        isPending={remove.isPending}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />
    </section>
  )
}
