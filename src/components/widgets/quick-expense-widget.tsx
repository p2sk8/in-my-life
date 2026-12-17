import { Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'

import { QuickTransaction } from '#/components/expenses/expense-form'
import { formatCurrency } from '#/components/expenses/types'
import { useAddExpense } from '#/hooks/use-add-expense'
import { tagsQueryOptions } from '#/queries/tags'

export function QuickExpenseWidget() {
  const { data: tags } = useQuery(tagsQueryOptions)
  const { add, added, isPending, errorMessage } = useAddExpense()

  return (
    <>
      <QuickTransaction
        onAdd={add}
        tags={tags ?? []}
        isPending={isPending}
        errorMessage={errorMessage}
        autoFocus={false}
      />
      {/* There is no transaction list here, so say that it was saved. */}
      {added && (
        <p role="status" className="mt-2 px-1 text-xs text-base-content/60">
          Added {formatCurrency(added.amount)} {added.type}.{' '}
          <Link to="/expenses-tracker" className="link link-primary">
            View all
          </Link>
        </p>
      )}
    </>
  )
}
