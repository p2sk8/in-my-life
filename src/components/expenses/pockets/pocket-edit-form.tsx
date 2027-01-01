import { useState } from 'react'

import { LimitInput } from './limit-input'
import { PocketTile } from './pocket-row'
import { isNameTaken, parseLimit } from './types'
import type { Pocket, PocketInput } from './types'
import { EditActions } from '#/components/shared/edit-actions'

export function PocketEditForm({
  pocket,
  others,
  onSave,
  onCancel,
  onDelete,
  isSaving,
  error,
}: {
  pocket: Pocket
  others: Pocket[]
  onSave: (values: PocketInput) => void
  onCancel: () => void
  onDelete: () => void
  isSaving: boolean
  error: string | null
}) {
  const [name, setName] = useState(pocket.name)
  const [limit, setLimit] = useState(
    pocket.monthly_limit === null ? '' : String(pocket.monthly_limit),
  )
  const isTaken = isNameTaken(name, others)
  const monthlyLimit = parseLimit(limit)

  return (
    <form
      className="space-y-3 p-4"
      onSubmit={(e) => {
        e.preventDefault()
        if (name.trim() === '' || isTaken || monthlyLimit === undefined) return
        onSave({
          name: name.trim(),
          icon: pocket.icon,
          monthly_limit: monthlyLimit,
        })
      }}
    >
      <div className="flex items-center gap-3">
        <PocketTile icon={pocket.icon} />
        <input
          type="text"
          aria-label="Pocket name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={40}
          className="input h-10 min-w-0 flex-1 rounded-xl"
          autoComplete="off"
        />
      </div>
      {isTaken && (
        <p className="text-xs text-danger">A pocket with this name exists.</p>
      )}
      <LimitInput value={limit} onChange={setLimit} placeholder="No limit" />
      {error && (
        <p role="alert" className="text-sm text-danger">
          Couldn&rsquo;t save pocket: {error}
        </p>
      )}
      <EditActions
        onCancel={onCancel}
        onDelete={onDelete}
        isSaving={isSaving}
        canSave={name.trim() !== '' && !isTaken && monthlyLimit !== undefined}
      />
    </form>
  )
}
