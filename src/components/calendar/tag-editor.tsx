import { useState } from 'react'

import { useSaveCalendarTag } from '#/queries/calendar-tags'
import { ColorSwatches } from './color-swatches'
import { CALENDAR_ICONS } from './tags'
import type { CalendarTag, CalendarTagInput } from './tags'

interface TagEditorProps {
  /** The tag being edited; omit to add one. */
  tag?: CalendarTag
  tags: CalendarTag[]
  onSaved: (id: number) => void
  onCancel: () => void
}

/** Not a `<form>`, so that it can sit inside the event form. */
export function TagEditor({ tag, tags, onSaved, onCancel }: TagEditorProps) {
  const [values, setValues] = useState<CalendarTagInput>({
    name: tag?.name ?? '',
    icon: tag?.icon ?? 'tag',
    color: tag?.color ?? 'primary',
  })
  const save = useSaveCalendarTag()
  const name = values.name.trim()
  const isTaken = tags.some(
    (t) => t.id !== tag?.id && t.name.toLowerCase() === name.toLowerCase(),
  )
  const canSave = name !== '' && !isTaken && !save.isPending

  function submit() {
    if (!canSave) return
    save.mutate({ ...values, name, id: tag?.id }, { onSuccess: onSaved })
  }

  return (
    <div className="space-y-3 rounded-xl border border-base-300 p-3">
      <label className="block space-y-1">
        <span className="text-sm">Tag name</span>
        <input
          className="input w-full"
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            e.preventDefault()
            submit()
          }}
          maxLength={40}
          autoComplete="off"
        />
      </label>
      {isTaken && (
        <p className="text-xs text-error">A tag with this name exists.</p>
      )}

      <div
        role="group"
        aria-label="Tag icon"
        className="grid grid-cols-6 gap-1"
      >
        {Object.entries(CALENDAR_ICONS).map(([key, Icon]) => (
          <button
            type="button"
            key={key}
            aria-label={`${key} icon`}
            aria-pressed={values.icon === key}
            onClick={() => setValues({ ...values, icon: key })}
            className={`btn btn-ghost btn-sm btn-square w-full ${values.icon === key ? 'tint-primary/15 text-primary' : ''}`}
          >
            <Icon className="size-4" />
          </button>
        ))}
      </div>

      <ColorSwatches
        name="tag-color"
        legend="Tag color"
        value={values.color}
        onChange={(color) => setValues({ ...values, color })}
      />

      {save.isError && (
        <p role="alert" className="text-sm text-error">
          Couldn&rsquo;t save tag: {save.error.message}
        </p>
      )}

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-ghost btn-sm"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={!canSave}
          className="btn btn-primary btn-sm"
        >
          Save tag
        </button>
      </div>
    </div>
  )
}
