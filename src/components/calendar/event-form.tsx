import { Plus } from 'lucide-react'
import { useState } from 'react'
import { ColorSwatches } from './color-swatches'
import { MAX_EVENT_DAYS, daysBetween } from './events'
import type { EventInput } from './events'
import { parseLocalDate } from '#/components/expenses/types'
import { TagChip } from './tag-chip'
import { TagEditor } from './tag-editor'
import type { CalendarTag } from './tags'

interface EventFormProps {
  initial: EventInput
  tags: CalendarTag[]
  isPending: boolean
  error: string | null
  onSubmit: (values: EventInput) => void
  onCancel: () => void
}

export function EventForm({
  initial,
  tags,
  isPending,
  error,
  onSubmit,
  onCancel,
}: EventFormProps) {
  const [values, setValues] = useState(initial)
  const [allDay, setAllDay] = useState(!initial.start_time)
  const [isAddingTag, setIsAddingTag] = useState(false)
  const title = values.title.trim()

  const endDate =
    values.end_date && values.end_date !== values.date ? values.end_date : null
  const startTime = allDay ? null : values.start_time || null
  const endTime = startTime ? values.end_time || null : null
  const problem =
    endDate && endDate < values.date
      ? 'The end date is before the start date.'
      : endDate &&
          values.date &&
          daysBetween(parseLocalDate(values.date), parseLocalDate(endDate)) >
            MAX_EVENT_DAYS
        ? 'An event can last a year at most.'
        : !endDate && startTime && endTime && endTime < startTime
          ? 'The end time is before the start time.'
          : null

  function set<TKey extends keyof EventInput>(
    key: TKey,
    value: EventInput[TKey],
  ) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  function toggleTag(id: number) {
    setValues((current) => ({
      ...current,
      tag_ids: current.tag_ids.includes(id)
        ? current.tag_ids.filter((other) => other !== id)
        : [...current.tag_ids, id],
    }))
  }

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault()
        if (!title || !values.date || problem) return
        onSubmit({
          ...values,
          title,
          note: values.note.trim(),
          end_date: endDate,
          start_time: startTime,
          end_time: endTime,
        })
      }}
    >
      <label className="block space-y-1">
        <span className="text-sm">Title</span>
        <input
          className="input w-full"
          value={values.title}
          onChange={(e) => set('title', e.target.value)}
          maxLength={100}
          required
        />
      </label>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block space-y-1">
          <span className="text-sm">Date</span>
          <input
            type="date"
            className="input w-full"
            value={values.date}
            onChange={(e) => set('date', e.target.value)}
            required
          />
        </label>
        <label className="block space-y-1">
          <span className="text-sm">End date (optional)</span>
          <input
            type="date"
            className="input w-full"
            value={values.end_date ?? ''}
            min={values.date}
            onChange={(e) => set('end_date', e.target.value || null)}
          />
        </label>
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          className="toggle toggle-sm toggle-primary"
          checked={allDay}
          onChange={(e) => setAllDay(e.target.checked)}
        />
        <span className="text-sm">All day</span>
      </label>

      {!allDay && (
        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1">
            <span className="text-sm">Start time</span>
            <input
              type="time"
              className="input w-full"
              value={values.start_time?.slice(0, 5) ?? ''}
              onChange={(e) => set('start_time', e.target.value || null)}
              required
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm">End time</span>
            <input
              type="time"
              className="input w-full"
              value={values.end_time?.slice(0, 5) ?? ''}
              onChange={(e) => set('end_time', e.target.value || null)}
            />
          </label>
        </div>
      )}

      <ColorSwatches
        name="event-color"
        legend="Color"
        value={values.color}
        onChange={(color) => set('color', color)}
      />

      <div role="group" aria-label="Tags" className="space-y-2">
        <p className="text-sm">Tags</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => {
            const isOn = values.tag_ids.includes(tag.id)
            return (
              <button
                key={tag.id}
                type="button"
                aria-pressed={isOn}
                onClick={() => toggleTag(tag.id)}
                className={`cursor-pointer rounded-full outline-offset-2 outline-base-content ${isOn ? 'outline-2' : 'opacity-60'}`}
              >
                <TagChip tag={tag} />
              </button>
            )
          })}
          {!isAddingTag && (
            <button
              type="button"
              onClick={() => setIsAddingTag(true)}
              className="btn btn-ghost btn-xs text-primary"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              New tag
            </button>
          )}
        </div>
        {isAddingTag && (
          <TagEditor
            tags={tags}
            onSaved={(id) => {
              toggleTag(id)
              setIsAddingTag(false)
            }}
            onCancel={() => setIsAddingTag(false)}
          />
        )}
      </div>

      <label className="block space-y-1">
        <span className="text-sm">Note (optional)</span>
        <textarea
          className="textarea w-full"
          value={values.note}
          onChange={(e) => set('note', e.target.value)}
          maxLength={500}
          rows={3}
        />
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          className="toggle toggle-sm toggle-primary"
          checked={values.repeats_yearly}
          onChange={(e) => set('repeats_yearly', e.target.checked)}
        />
        <span className="text-sm">Repeats every year</span>
      </label>

      {(problem || error) && (
        <p role="alert" className="text-sm text-error">
          {problem ?? `Couldn’t save event: ${error}`}
        </p>
      )}

      <div className="modal-action">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-ghost btn-sm"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!title || !!problem || isPending}
          className="btn btn-primary btn-sm"
        >
          {isPending ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            'Save'
          )}
        </button>
      </div>
    </form>
  )
}
