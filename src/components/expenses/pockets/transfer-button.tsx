import { useId, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeftRight } from 'lucide-react'

import { MoneyInput } from './money-input'
import { formatMoney, moneyIn, parseLimit } from './types'
import type { Expense } from '../types'
import type { Pocket } from './types'
import { Modal } from '#/components/modal'
import {
  transfersQueryOptions,
  useCreateTransfer,
} from '#/queries/pocket-transfers'

interface Account {
  id: number
  name: string
  money: number
}

/** Opens the form that moves money from one pocket to another. */
export function TransferButton({
  pockets,
  expenses,
  className,
}: {
  pockets: Pocket[]
  expenses: Expense[]
  className: string
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  // Only to know whether transfers are set up in the database.
  const { data: transfers } = useQuery(transfersQueryOptions)
  const [round, setRound] = useState(0)
  if (!transfers || pockets.length < 2) return null

  // Without an amount set, there is nothing to take from or add to.
  const accounts = pockets.flatMap((pocket) => {
    const money = moneyIn(pocket, expenses)
    return money === null ? [] : [{ id: pocket.id, name: pocket.name, money }]
  })

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={className}
      >
        <ArrowLeftRight className="size-4" aria-hidden="true" />
        Transfer
      </button>
      <Modal
        dialogRef={dialogRef}
        label="Transfer money"
        onClose={() => setRound((n) => n + 1)}
      >
        <h3 className="font-display text-xl">Transfer money</h3>
        {accounts.length < 2 ? (
          <>
            <p className="mt-3 text-sm text-base-content/70">
              Set the money in at least two pockets first. Tap a pocket on the
              Pockets page to do that.
            </p>
            <Modal.Actions>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="btn btn-ghost h-11 rounded-xl"
              >
                Close
              </button>
            </Modal.Actions>
          </>
        ) : (
          // A new key empties the form each time it is closed.
          <TransferForm
            key={round}
            accounts={accounts}
            onDone={() => dialogRef.current?.close()}
          />
        )}
      </Modal>
    </>
  )
}

function TransferForm({
  accounts,
  onDone,
}: {
  accounts: Account[]
  onDone: () => void
}) {
  const create = useCreateTransfer()
  const [fromId, setFromId] = useState(accounts[0].id)
  const [toId, setToId] = useState(accounts[1].id)
  const [text, setText] = useState('')

  const from = accounts.find(({ id }) => id === fromId)
  const to = accounts.find(({ id }) => id === toId)
  const amount = parseLimit(text) ?? null

  /** Choosing the pocket on the other side swaps the two. */
  function choose(side: 'from' | 'to', id: number) {
    if (side === 'from') {
      if (id === toId) setToId(fromId)
      setFromId(id)
    } else {
      if (id === fromId) setFromId(toId)
      setToId(id)
    }
  }

  return (
    <form
      className="mt-4 space-y-3"
      onSubmit={(e) => {
        e.preventDefault()
        if (!from || !to || amount === null || create.isPending) return
        create.mutate(
          { from_pocket: from.id, to_pocket: to.id, amount },
          { onSuccess: onDone },
        )
      }}
    >
      <PocketSelect
        label="From"
        accounts={accounts}
        value={fromId}
        onChange={(id) => choose('from', id)}
      />
      <PocketSelect
        label="To"
        accounts={accounts}
        value={toId}
        onChange={(id) => choose('to', id)}
      />
      <MoneyInput
        label="Amount"
        value={text}
        onChange={setText}
        placeholder="500"
      />

      {from && to && amount !== null && (
        <dl className="space-y-1 text-sm" aria-label="After the transfer">
          <After account={from} change={-amount} />
          <After account={to} change={amount} />
        </dl>
      )}
      <p className="text-xs text-base-content/70">
        Not counted as spending or income.
      </p>

      {create.error && (
        <p role="alert" className="text-sm text-danger">
          Couldn&rsquo;t transfer: {create.error.message}
        </p>
      )}

      <div className="flex justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onDone}
          className="btn btn-ghost h-11 rounded-xl"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!from || !to || amount === null || create.isPending}
          className="btn btn-primary h-11 rounded-xl"
        >
          {create.isPending && (
            <span className="loading loading-spinner loading-xs" />
          )}
          Transfer
        </button>
      </div>
    </form>
  )
}

function PocketSelect({
  label,
  accounts,
  value,
  onChange,
}: {
  label: string
  accounts: Account[]
  value: number
  onChange: (id: number) => void
}) {
  const id = useId()
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="select h-11 w-full rounded-xl"
      >
        {accounts.map((account) => (
          <option key={account.id} value={account.id}>
            {account.name} ({formatMoney(account.money)})
          </option>
        ))}
      </select>
    </div>
  )
}

/** What a pocket has now and will have. */
function After({ account, change }: { account: Account; change: number }) {
  const after = Math.round((account.money + change) * 100) / 100
  return (
    <div className="flex justify-between gap-2">
      <dt className="truncate text-base-content/70">{account.name}</dt>
      <dd className="shrink-0 tabular-nums">
        <span className="text-base-content/70">
          {formatMoney(account.money)} &rarr;{' '}
        </span>
        <span className={`font-semibold ${after < 0 ? 'text-danger' : ''}`}>
          {formatMoney(after)}
        </span>
      </dd>
    </div>
  )
}
