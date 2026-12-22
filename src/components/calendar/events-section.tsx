import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, Plus, Tags } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { useAuth } from '#/components/auth-provider'
import { ErrorAlert } from '#/components/error-alert'
import { Modal } from '#/components/modal'
import { CARD } from '#/components/shared/card'
import { SectionTitle } from '#/components/shared/section-title'
import { ConfirmDeleteDialog } from '#/components/shared/confirm-delete-dialog'
import { parseLocalDate } from '#/components/expenses/types'
import { useDeleteConfirmation } from '#/hooks/use-delete-confirmation'
import { useDeleteEvent, useSaveEvent } from '#/queries/calendar-events'
import { calendarTagsQueryOptions } from '#/queries/calendar-tags'
import { EventForm } from './event-form'
import { EventList } from './event-list'
import type { CalendarEvent, EventInput, EventOccurrence } from './events'
import { HolidayList } from './holiday-list'
import type { Holiday } from './holidays'
import { TagManager } from './tag-manager'

interface EventsSectionProps {
  occurrences: EventOccurrence[]
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  /** The tapped day; the list then shows only what is on it. */
  selectedDay: string | null
  dayHolidays: Holiday[]
  onShowMonth: () => void
  /** Date a new event starts with. */
  defaultDate: string
}

export function EventsSection({
  occurrences,
  isLoading,
  isError,
  onRetry,
  defaultDate,
  selectedDay,
  dayHolidays,
  onShowMonth,
}: EventsSectionProps) {
  const { isAuthenticated, isPending } = useAuth()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [draft, setDraft] = useState<(EventInput & { id?: number }) | null>(
    null,
  )
  const tagsRef = useRef<HTMLDialogElement>(null)
  const [isManagingTags, setIsManagingTags] = useState(false)
  const { data: tags = [] } = useQuery({
    ...calendarTagsQueryOptions,
    enabled: isAuthenticated,
  })
  const save = useSaveEvent()
  const remove = useDeleteEvent()
  const deletion = useDeleteConfirmation(remove.mutate)

  // On a phone the list can be below the screen when a day is tapped.
  useEffect(() => {
    if (selectedDay) {
      sectionRef.current?.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth',
      })
    }
  }, [selectedDay])

  function open(next: EventInput & { id?: number }) {
    save.reset()
    setDraft(next)
    dialogRef.current?.showModal()
  }

  function close() {
    setDraft(null)
    dialogRef.current?.close()
  }

  function edit({ user_id: _, created_at: __, ...event }: CalendarEvent) {
    open(event)
  }

  function renderList() {
    if (isPending || isLoading) {
      return <span className="loading loading-spinner loading-sm" />
    }
    if (!isAuthenticated) {
      return (
        <p className="text-sm text-base-content/70">
          <Link to="/auth/login" className="link link-primary">
            Sign in
          </Link>{' '}
          to add your own events.
        </p>
      )
    }
    if (isError) {
      return (
        <ErrorAlert message="Couldn't load your events." onRetry={onRetry} />
      )
    }
    return (
      <EventList
        tags={tags}
        emptyText={
          selectedDay ? 'No events on this day.' : 'No events this month.'
        }
        occurrences={occurrences}
        onEdit={edit}
      />
    )
  }

  return (
    <section
      ref={sectionRef}
      className={`scroll-mt-16 space-y-3 p-4 md:p-5 ${CARD}`}
    >
      <div className="flex items-center justify-between gap-2">
        <SectionTitle aria-live="polite">
          {selectedDay
            ? parseLocalDate(selectedDay).toLocaleDateString('en-GB', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
              })
            : 'Your events'}
        </SectionTitle>
        {isAuthenticated && (
          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={() => {
                setIsManagingTags(true)
                tagsRef.current?.showModal()
              }}
              className="btn btn-ghost btn-square size-10 rounded-xl text-base-content/70"
              aria-label="Manage tags"
              title="Manage tags"
            >
              <Tags className="size-4" aria-hidden="true" />
            </button>
            <button
              onClick={() =>
                open({
                  title: '',
                  date: defaultDate,
                  note: '',
                  repeats_yearly: false,
                  end_date: null,
                  start_time: null,
                  end_time: null,
                  color: 'primary',
                  tag_ids: [],
                })
              }
              className="btn btn-primary h-10 rounded-xl px-3 text-sm"
            >
              <Plus className="size-4" aria-hidden="true" />
              Add event
            </button>
          </div>
        )}
      </div>

      {selectedDay && (
        <button
          onClick={onShowMonth}
          className="btn btn-soft btn-primary btn-sm rounded-full"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Whole month
        </button>
      )}

      {dayHolidays.length > 0 && <HolidayList holidays={dayHolidays} />}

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
            <h3 className="mb-3 font-display text-xl">
              {draft.id === undefined ? 'Add event' : 'Edit event'}
            </h3>
            <EventForm
              initial={draft}
              tags={tags}
              isPending={save.isPending}
              error={save.error?.message ?? null}
              onSubmit={(values) =>
                save.mutate({ ...values, id: draft.id }, { onSuccess: close })
              }
              onCancel={close}
              onDelete={
                draft.id === undefined
                  ? undefined
                  : () => {
                      const { id, title } = draft
                      close()
                      if (id !== undefined) deletion.prompt(id, title)
                    }
              }
            />
          </>
        )}
      </Modal>

      <Modal dialogRef={tagsRef} onClose={() => setIsManagingTags(false)}>
        {isManagingTags && (
          <>
            <TagManager tags={tags} />
            <Modal.Actions>
              <button
                onClick={() => tagsRef.current?.close()}
                className="btn btn-sm"
              >
                Done
              </button>
            </Modal.Actions>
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
