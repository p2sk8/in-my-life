import { AnimatePresence } from 'framer-motion'
import { Receipt } from 'lucide-react'

import { DayHeader } from './day-header'
import { TransactionCard } from './expense-item'
import { LIST_CARD } from '#/components/shared/card'
import { EmptyState } from '#/components/shared/empty-state'
import { groupByDay } from './sorting'
import type { Pocket } from './pockets/types'
import type { Expense, Tag, TransactionInput } from './types'

interface TransactionListProps {
  expenses: Expense[]
  tags: Tag[]
  pockets?: Pocket[] | null
  /** Of every month, to show what is left in each pocket. */
  allExpenses?: Expense[]
  isLoading: boolean
  isMonthEmpty: boolean
  groupByDate: boolean
  editingId: number | null
  isSaving: boolean
  saveError: string | null
  onStartEdit: (id: number) => void
  onSave: (id: number, data: TransactionInput) => void
  onCancelEdit: () => void
  onDelete: (id: number, description: string) => void
}

export function TransactionList({
  expenses,
  tags,
  pockets,
  allExpenses,
  isLoading,
  isMonthEmpty,
  groupByDate,
  editingId,
  isSaving,
  saveError,
  onStartEdit,
  onSave,
  onCancelEdit,
  onDelete,
}: TransactionListProps) {
  if (isLoading) return <ListSkeleton />
  if (expenses.length === 0) return <EmptyList isMonthEmpty={isMonthEmpty} />

  const renderCards = (items: Expense[]) => (
    <div className={LIST_CARD}>
      <AnimatePresence mode="popLayout">
        {items.map((expense) => (
          <TransactionCard
            key={expense.id}
            expense={expense}
            tags={tags}
            pockets={pockets}
            expenses={allExpenses}
            isEditing={editingId === expense.id}
            isSaving={isSaving}
            saveError={saveError}
            showDate={!groupByDate}
            onStartEdit={() => onStartEdit(expense.id)}
            onSave={(data) => onSave(expense.id, data)}
            onCancelEdit={onCancelEdit}
            onDelete={() => onDelete(expense.id, expense.description)}
          />
        ))}
      </AnimatePresence>
    </div>
  )

  if (!groupByDate) return renderCards(expenses)

  return (
    <div className="space-y-4">
      {groupByDay(expenses).map(([date, dayExpenses]) => (
        <div key={date}>
          <DayHeader date={date} expenses={dayExpenses} />
          {renderCards(dayExpenses)}
        </div>
      ))}
    </div>
  )
}

function ListSkeleton() {
  return <div className="skeleton h-48 w-full rounded-2xl" />
}

function EmptyList({ isMonthEmpty }: { isMonthEmpty: boolean }) {
  return (
    <EmptyState
      icon={Receipt}
      text={
        isMonthEmpty ? 'No transactions this month' : 'No matching transactions'
      }
    />
  )
}
