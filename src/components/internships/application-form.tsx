import { useState } from 'react'
import type { HTMLInputTypeAttribute } from 'react'

import { EditActions } from '#/components/shared/edit-actions'
import { Segmented } from '#/components/shared/segmented'
import { PriorityStars } from './priority-stars'
import { SECTIONS, STAGES } from './types'
import type { Application, ApplicationInput, Stage } from './types'

const EMPTY: ApplicationInput = {
  company: '',
  role: '',
  section: 'self',
  stage: 'save',
  priority: 0,
  applied_on: null,
  next_step: '',
  due_on: null,
  via: '',
  link: '',
  note: '',
}

type TextField = 'company' | 'role' | 'next_step' | 'via' | 'link'

interface ApplicationFormProps {
  /** The one being edited; omit for a new one. */
  application?: Application
  isPending: boolean
  error: string | null
  onSubmit: (values: ApplicationInput) => void
  onCancel: () => void
  onDelete?: () => void
}

export function ApplicationForm({
  application,
  isPending,
  error,
  onSubmit,
  onCancel,
  onDelete,
}: ApplicationFormProps) {
  const [values, setValues] = useState<ApplicationInput>(() => {
    if (!application) return EMPTY
    const keys = Object.keys(EMPTY) as (keyof ApplicationInput)[]
    return Object.fromEntries(
      keys.map((key) => [key, application[key]]),
    ) as unknown as ApplicationInput
  })
  const change = (changes: Partial<ApplicationInput>) =>
    setValues((current) => ({ ...current, ...changes }))

  const text = (
    name: TextField,
    label: string,
    maxLength: number,
    extra: {
      type?: HTMLInputTypeAttribute
      placeholder?: string
      pattern?: string
      title?: string
      required?: boolean
      autoFocus?: boolean
    } = {},
  ) => (
    <label className="block space-y-1">
      <span className="text-sm">{label}</span>
      <input
        className="input w-full rounded-xl"
        value={values[name]}
        onChange={(e) => change({ [name]: e.target.value })}
        maxLength={maxLength}
        autoComplete="off"
        {...extra}
      />
    </label>
  )

  const date = (name: 'applied_on' | 'due_on', label: string) => (
    <label className="block min-w-0 space-y-1">
      <span className="text-sm">{label}</span>
      <input
        type="date"
        className="input w-full rounded-xl"
        value={values[name] ?? ''}
        onChange={(e) => change({ [name]: e.target.value || null })}
      />
    </label>
  )

  return (
    <form
      className="space-y-3"
      aria-label={application ? 'Edit application' : 'New application'}
      onSubmit={(e) => {
        e.preventDefault()
        const company = values.company.trim()
        if (!company) return
        onSubmit({
          ...values,
          company,
          role: values.role.trim(),
          next_step: values.next_step.trim(),
          via: values.via.trim(),
          link: values.link.trim(),
          note: values.note.trim(),
        })
      }}
    >
      {text('company', 'Company', 120, { required: true, autoFocus: true })}
      {text('role', 'Role', 160)}
      <Segmented
        label="Section"
        options={SECTIONS}
        value={values.section}
        onChange={(section) => change({ section })}
      />
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm" aria-hidden="true">
          Priority
        </span>
        <PriorityStars
          label="Priority"
          value={values.priority}
          onChange={(priority) => change({ priority })}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="block min-w-0 space-y-1">
          <span className="text-sm">Stage</span>
          <select
            className="select w-full rounded-xl"
            value={values.stage}
            onChange={(e) => change({ stage: e.target.value as Stage })}
          >
            {STAGES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {date('applied_on', 'Applied on')}
        {text('next_step', 'Next step', 160, {
          placeholder: 'Send a follow-up',
        })}
        {date('due_on', 'Due')}
      </div>
      {text('via', 'Where you applied', 80, {
        placeholder: 'JobsDB, InternTH, email',
      })}
      {text('link', 'Link', 2000, {
        type: 'url',
        placeholder: 'https://',
        pattern: '[hH][tT][tT][pP][sS]?://.+',
        title: 'A web address that starts with https://',
      })}
      <label className="block space-y-1">
        <span className="text-sm">Notes</span>
        <textarea
          className="textarea w-full rounded-xl"
          rows={3}
          maxLength={1500}
          value={values.note}
          onChange={(e) => change({ note: e.target.value })}
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-danger">
          Couldn’t save application: {error}
        </p>
      )}

      <EditActions
        onCancel={onCancel}
        onDelete={onDelete}
        isSaving={isPending}
        canSave={!!values.company.trim()}
      />
    </form>
  )
}
