import { useState } from 'react'
import type { EventInput } from './events'

interface EventFormProps {
  initial: EventInput
  isPending: boolean
  error: string | null
  onSubmit: (values: EventInput) => void
  onCancel: () => void
}

export function EventForm({
  initial,
  isPending,
  error,
  onSubmit,
  onCancel,
}: EventFormProps) {
  const [values, setValues] = useState(initial)
  const title = values.title.trim()

  function set<TKey extends keyof EventInput>(
    key: TKey,
    value: EventInput[TKey],
  ) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault()
        if (!title || !values.date) return
        onSubmit({ ...values, title, note: values.note.trim() })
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

      {error && (
        <p role="alert" className="text-sm text-error">
          Couldn&rsquo;t save event: {error}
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
          disabled={!title || isPending}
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
