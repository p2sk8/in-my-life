import { useId, useState } from 'react'
import type { RefObject } from 'react'

import { LimitInput } from './limit-input'
import { POCKET_ICONS, isNameTaken, parseLimit } from './types'
import type { Pocket } from './types'
import { Modal } from '#/components/modal'
import { getTagIcon } from '#/components/tags/icons'
import { useCreatePocket } from '#/queries/pockets'

interface NewPocketModalProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  pockets: Pocket[]
  onCreated?: (id: number) => void
}

export function NewPocketModal({
  dialogRef,
  pockets,
  onCreated,
}: NewPocketModalProps) {
  const create = useCreatePocket()
  const nameId = useId()
  const [name, setName] = useState('')
  const [icon, setIcon] = useState(POCKET_ICONS[0])
  const [hasLimit, setHasLimit] = useState(true)
  const [limit, setLimit] = useState('')

  const isTaken = isNameTaken(name, pockets)
  const monthlyLimit = hasLimit ? parseLimit(limit) : null
  const canSave =
    name.trim() !== '' &&
    !isTaken &&
    monthlyLimit !== undefined &&
    (!hasLimit || monthlyLimit !== null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSave || create.isPending) return
    create.mutate(
      { name: name.trim(), icon, monthly_limit: monthlyLimit },
      {
        onSuccess: (id) => {
          setName('')
          setIcon(POCKET_ICONS[0])
          setHasLimit(true)
          setLimit('')
          dialogRef.current?.close()
          onCreated?.(id)
        },
      },
    )
  }

  return (
    <Modal dialogRef={dialogRef} label="New pocket" onClose={create.reset}>
      <h3 className="font-display text-xl">New pocket</h3>
      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div className="space-y-2">
          <label htmlFor={nameId} className="block text-sm font-medium">
            Name
          </label>
          <input
            id={nameId}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            className="input w-full rounded-xl"
            autoComplete="off"
          />
          {isTaken && (
            <p className="text-xs text-danger">
              A pocket with this name exists.
            </p>
          )}
        </div>

        <div role="group" aria-label="Icon" className="space-y-2">
          <p className="text-sm font-medium">Icon</p>
          <div className="grid grid-cols-6 gap-1">
            {POCKET_ICONS.map((key) => {
              const Icon = getTagIcon(key)
              return (
                <button
                  type="button"
                  key={key}
                  aria-label={key}
                  aria-pressed={icon === key}
                  onClick={() => setIcon(key)}
                  className={`btn btn-ghost btn-square w-full rounded-xl ${icon === key ? 'tint-primary/10 text-primary' : ''}`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </button>
              )
            })}
          </div>
        </div>

        <label className="flex min-h-11 cursor-pointer items-center justify-between text-sm font-medium">
          Set a limit
          <input
            type="checkbox"
            checked={hasLimit}
            onChange={(e) => setHasLimit(e.target.checked)}
            className="toggle toggle-primary"
          />
        </label>

        {hasLimit && (
          <>
            <LimitInput value={limit} onChange={setLimit} placeholder="2000" />
            <p className="text-xs text-base-content/70">
              Starts again on the 1st. You can still spend past it, and the
              pocket turns red.
            </p>
          </>
        )}

        {create.error && (
          <p role="alert" className="text-sm text-danger">
            Couldn&rsquo;t add pocket: {create.error.message}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="btn btn-ghost h-11 rounded-xl"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSave || create.isPending}
            className="btn btn-primary h-11 rounded-xl"
          >
            {create.isPending && (
              <span className="loading loading-spinner loading-xs" />
            )}
            Add pocket
          </button>
        </div>
      </form>
    </Modal>
  )
}
