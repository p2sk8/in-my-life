import { useState } from 'react'

import { CategoryPicker } from '#/components/shared/category-picker'
import { EditActions } from '#/components/shared/edit-actions'
import { Segmented } from '#/components/shared/segmented'
import { TagPicker } from '#/components/tags/tag-picker'
import { todayInBangkok } from '#/lib/today-in-bangkok'
import type { Tag } from '../types'
import {
  MAX_DATE,
  MIN_DATE,
  countPastPayments,
  describeSchedule,
  formatFullDate,
  isValidDate,
  payDayChoices,
  paymentOnOrAfter,
} from './schedule'
import type { Frequency, Schedule } from './schedule'
import type { NewSubscription, Subscription, SubscriptionInput } from './types'

const FREQUENCIES: { value: Frequency; label: string }[] = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
]

interface SubscriptionFormProps {
  /** The one being edited; omit for a new one. */
  subscription?: Subscription
  tags: Tag[]
  isPending: boolean
  error: string | null
  onSubmit: (values: NewSubscription) => void
  onCancel: () => void
  onDelete?: () => void
}

export function SubscriptionForm({
  subscription,
  tags,
  isPending,
  error,
  onSubmit,
  onCancel,
  onDelete,
}: SubscriptionFormProps) {
  // The database adds expenses by the date in Thailand, so the form uses it too.
  const today = todayInBangkok()
  const [name, setName] = useState(subscription?.name ?? '')
  const [amount, setAmount] = useState(
    subscription ? String(subscription.amount) : '',
  )
  const [category, setCategory] = useState(subscription?.category ?? 'Other')
  const [tagIds, setTagIds] = useState(subscription?.tag_ids ?? [])
  const [frequency, setFrequency] = useState(
    subscription?.frequency ?? 'monthly',
  )
  const [firstDate, setFirstDate] = useState(subscription?.first_date ?? today)
  const [chosenDay, setChosenDay] = useState(subscription?.pay_day ?? null)
  const [endDate, setEndDate] = useState(subscription?.end_date ?? '')
  const [addPast, setAddPast] = useState(false)

  const isDateValid = isValidDate(firstDate)
  const days = isDateValid ? payDayChoices(firstDate, frequency) : []
  const payDay =
    chosenDay !== null && days.includes(chosenDay) ? chosenDay : days[0]
  const schedule: Schedule | null = isDateValid
    ? {
        frequency,
        first_date: firstDate,
        pay_day: payDay,
        end_date: endDate || null,
      }
    : null

  const value = Math.round(parseFloat(amount) * 100) / 100
  const isAmountValid = value > 0 && value <= 1_000_000_000
  const problem = !isDateValid
    ? 'Choose a first payment date from the year 2000 on.'
    : endDate && endDate < firstDate
      ? 'The end date is before the first payment.'
      : null

  const pastCount =
    schedule && !problem && !subscription
      ? countPastPayments(schedule, today)
      : 0

  return (
    <form
      className="space-y-3"
      aria-label={subscription ? 'Edit subscription' : 'New subscription'}
      onSubmit={(e) => {
        e.preventDefault()
        if (!schedule || problem || !name.trim() || !isAmountValid) return
        onSubmit({
          ...schedule,
          name: name.trim(),
          amount: value,
          category,
          tag_ids: tagIds,
          add_past: pastCount > 0 && addPast,
        })
      }}
    >
      <label className="block space-y-1">
        <span className="text-sm">Name</span>
        <input
          className="input w-full rounded-xl"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          autoComplete="off"
          autoFocus
          required
        />
      </label>

      <label className="block space-y-1">
        <span className="text-sm">Amount (฿)</span>
        <input
          type="number"
          step="0.01"
          min="0.01"
          max="1000000000"
          inputMode="decimal"
          className="input w-full rounded-xl"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          autoComplete="off"
          required
        />
      </label>

      <div className="flex flex-wrap gap-2">
        <CategoryPicker selected={category} onSelect={setCategory} />
        <TagPicker tags={tags} selected={tagIds} onChange={setTagIds} />
      </div>

      <Segmented
        label="How often"
        options={FREQUENCIES}
        value={frequency}
        onChange={setFrequency}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block space-y-1">
          <span className="text-sm">First payment date</span>
          <input
            type="date"
            className="input w-full rounded-xl"
            value={firstDate}
            min={MIN_DATE}
            max={MAX_DATE}
            onChange={(e) => setFirstDate(e.target.value)}
            required
          />
        </label>
        <label className="block space-y-1">
          <span className="text-sm">End date (optional)</span>
          <input
            type="date"
            className="input w-full rounded-xl"
            value={endDate}
            min={firstDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </label>
      </div>

      {days.length > 1 && (
        <label className="block space-y-1">
          <span className="text-sm">Day of the month</span>
          <select
            className="select w-full rounded-xl"
            value={payDay}
            onChange={(e) => setChosenDay(Number(e.target.value))}
          >
            {days.map((day) => (
              <option key={day} value={day}>
                {day === 31 ? '31 (last day of every month)' : day}
              </option>
            ))}
          </select>
          <span className="block text-xs text-base-content/70">
            A shorter month uses its last day.
          </span>
        </label>
      )}

      {pastCount > 0 && (
        <fieldset className="space-y-2 rounded-xl bg-base-200 p-3">
          <legend className="sr-only">Dates that have passed</legend>
          <p className="text-sm font-medium">
            {pastCount === 1
              ? '1 payment date has already passed.'
              : `${pastCount} payment dates have already passed.`}
          </p>
          {[
            { value: false, label: 'Start from the next date' },
            {
              value: true,
              label:
                pastCount === 1
                  ? 'Also add the past one as an expense'
                  : `Also add the ${pastCount} past ones as expenses`,
            },
          ].map((option) => (
            <label
              key={option.label}
              className="flex min-h-8 cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="radio"
                name="add-past"
                className="radio radio-primary radio-sm"
                checked={addPast === option.value}
                onChange={() => setAddPast(option.value)}
              />
              {option.label}
            </label>
          ))}
        </fieldset>
      )}

      {schedule && !problem && (
        <p className="text-sm text-base-content/70" aria-live="polite">
          {describeSchedule(schedule)}.{' '}
          {describeNext(schedule, today, subscription)}
        </p>
      )}

      {(problem || error) && (
        <p role="alert" className="text-sm text-danger">
          {problem ?? `Couldn’t save subscription: ${error}`}
        </p>
      )}

      <EditActions
        onCancel={onCancel}
        onDelete={onDelete}
        isSaving={isPending}
        canSave={!!name.trim() && isAmountValid && !problem}
      />
    </form>
  )
}

const SCHEDULE_KEYS = [
  'frequency',
  'first_date',
  'pay_day',
] as const satisfies (keyof SubscriptionInput)[]

/** What the database will do after saving. */
function describeNext(
  schedule: Schedule,
  today: string,
  saved: Subscription | undefined,
): string {
  if (saved?.paused) return 'Paused, so nothing is added.'
  const isUnchanged =
    saved !== undefined &&
    saved.next_date > today &&
    SCHEDULE_KEYS.every((key) => saved[key] === schedule[key])
  const next = isUnchanged ? saved.next_date : paymentOnOrAfter(schedule, today)
  return schedule.end_date && next > schedule.end_date
    ? 'No payments are left before the end date.'
    : `Next payment: ${next === today ? 'today' : formatFullDate(next)}.`
}
