import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, Trash2 } from 'lucide-react'

import { formatAmount } from '../types'
import type { Pocket } from './types'
import { ErrorAlert } from '#/components/error-alert'
import { LIST_CARD } from '#/components/shared/card'
import { ConfirmDeleteDialog } from '#/components/shared/confirm-delete-dialog'
import { SectionTitle } from '#/components/shared/section-title'
import { useDeleteConfirmation } from '#/hooks/use-delete-confirmation'
import {
  transfersQueryOptions,
  useDeleteTransfer,
} from '#/queries/pocket-transfers'

/** How many are shown at first. */
const SHOWN = 5

/** The transfers made, newest first. Shows nothing while there are none. */
export function TransferList({ pockets }: { pockets: Pocket[] }) {
  const { data: transfers } = useQuery(transfersQueryOptions)
  const remove = useDeleteTransfer()
  const deletion = useDeleteConfirmation(remove.mutate)
  const [showsAll, setShowsAll] = useState(false)
  if (!transfers?.length) return null

  const nameOf = (id: number | null) =>
    pockets.find((pocket) => pocket.id === id)?.name ?? 'Deleted pocket'

  return (
    <section className="space-y-2">
      <ConfirmDeleteDialog
        dialogRef={deletion.dialogRef}
        itemName={deletion.pendingName}
        itemLabel="transfer"
        note="The money goes back, except in a pocket whose money you have set since."
        isPending={remove.isPending}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />
      <SectionTitle className="px-1">Transfers</SectionTitle>
      {deletion.error && (
        <ErrorAlert
          message={`Couldn't delete transfer: ${deletion.error}`}
          onDismiss={deletion.dismissError}
        />
      )}
      <ul className={LIST_CARD}>
        {(showsAll ? transfers : transfers.slice(0, SHOWN)).map((transfer) => {
          const from = nameOf(transfer.from_pocket)
          const to = nameOf(transfer.to_pocket)
          const amount = formatAmount(Number(transfer.amount))
          const name = `${amount} from ${from} to ${to}`
          return (
            <li
              key={transfer.id}
              className="flex items-center gap-2 py-1 pr-1 pl-4 text-sm"
            >
              <span className="min-w-0 flex-1 py-1">
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="truncate">{from}</span>
                  <ArrowRight
                    role="img"
                    aria-label="to"
                    className="size-3.5 shrink-0 text-base-content/60"
                  />
                  <span className="truncate">{to}</span>
                </span>
                <span className="block text-xs text-base-content/70">
                  {new Date(transfer.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </span>
              <span className="shrink-0 font-semibold tabular-nums">
                {amount}
              </span>
              <button
                type="button"
                aria-label={`Delete transfer: ${name}`}
                onClick={() => deletion.prompt(transfer.id, name)}
                className="btn btn-ghost btn-square size-11 rounded-xl text-base-content/60"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </li>
          )
        })}
      </ul>
      {transfers.length > SHOWN && !showsAll && (
        <button
          type="button"
          onClick={() => setShowsAll(true)}
          className="btn btn-ghost btn-sm h-10 w-full rounded-xl text-primary"
        >
          Show all {transfers.length}
        </button>
      )}
    </section>
  )
}
