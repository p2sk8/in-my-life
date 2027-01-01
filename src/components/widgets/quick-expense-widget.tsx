import { Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'

import type { WidgetProps } from './registry'
import { QuickTransaction } from '#/components/expenses/expense-form'
import { formatAmount } from '#/components/expenses/types'
import { useAddExpense } from '#/hooks/use-add-expense'
import { expensesQueryOptions } from '#/queries/expenses'
import { pocketsQueryOptions } from '#/queries/pockets'
import { tagsQueryOptions } from '#/queries/tags'

/** The same full form in one column or two. */
export function QuickExpenseWidget({ columns }: WidgetProps) {
  const { data: tags } = useQuery(tagsQueryOptions)
  const { data: pockets } = useQuery(pocketsQueryOptions)
  const { data: expenses } = useQuery(expensesQueryOptions)
  const { add, added, isPending, errorMessage } = useAddExpense()

  return (
    <div>
      <QuickTransaction
        onAdd={add}
        tags={tags ?? []}
        pockets={pockets}
        expenses={expenses}
        isPending={isPending}
        errorMessage={errorMessage}
        autoFocus={false}
        compact={columns === 1}
      />
      {/* There is no transaction list here, so say that it was saved. */}
      {added && (
        <p role="status" className="mt-1 text-xs text-base-content/60">
          Added {formatAmount(added.amount)} {added.type}.{' '}
          <Link to="/expenses-tracker" className="link link-primary">
            View all
          </Link>
        </p>
      )}
    </div>
  )
}
