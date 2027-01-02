import { useState } from 'react'

import { MoneyInput } from './money-input'
import { PocketIconFields } from './pocket-icon-fields'
import { isNameTaken, parseLimit, parseMoney } from './types'
import type { Pocket, PocketInput } from './types'
import { usePocketIcon } from './use-pocket-icon'
import { EditActions } from '#/components/shared/edit-actions'

const toText = (amount: number | null) =>
  amount === null ? '' : String(amount)

export function PocketEditForm({
  pocket,
  money,
  others,
  onSave,
  onCancel,
  onDelete,
  isSaving,
  error,
}: {
  pocket: Pocket
  /** In the pocket now, or null where that was never set. */
  money: number | null
  others: Pocket[]
  onSave: (values: PocketInput) => void
  onCancel: () => void
  onDelete: () => void
  isSaving: boolean
  error: string | null
}) {
  const [name, setName] = useState(pocket.name)
  const [limit, setLimit] = useState(toText(pocket.monthly_limit))
  const [balance, setBalance] = useState(toText(money))
  const [savedBalance] = useState(balance)
  const icon = usePocketIcon(pocket)

  const isTaken = isNameTaken(name, others)
  const monthlyLimit = parseLimit(limit)
  const hasNewBalance = balance !== savedBalance
  const newBalance = parseMoney(balance)
  const canSave =
    name.trim() !== '' &&
    !isTaken &&
    icon.isValid &&
    monthlyLimit !== undefined &&
    (!hasNewBalance || newBalance !== undefined)

  return (
    <form
      className="space-y-3 p-4"
      onSubmit={(e) => {
        e.preventDefault()
        if (!canSave) return
        onSave({
          name: name.trim(),
          ...icon.values,
          monthly_limit: monthlyLimit,
          ...(hasNewBalance && { balance: newBalance }),
        })
      }}
    >
      <input
        type="text"
        aria-label="Pocket name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={40}
        className="input h-10 w-full rounded-xl"
        autoComplete="off"
      />
      {isTaken && (
        <p className="text-xs text-danger">A pocket with this name exists.</p>
      )}
      <MoneyInput
        label="Money in this pocket"
        value={balance}
        onChange={setBalance}
        placeholder="Not set"
      />
      <MoneyInput
        label="Monthly limit"
        value={limit}
        onChange={setLimit}
        placeholder="No limit"
        suffix="per month"
      />
      <PocketIconFields choice={icon} />
      {error && (
        <p role="alert" className="text-sm text-danger">
          Couldn&rsquo;t save pocket: {error}
        </p>
      )}
      <EditActions
        onCancel={onCancel}
        onDelete={onDelete}
        isSaving={isSaving}
        canSave={canSave}
      />
    </form>
  )
}
