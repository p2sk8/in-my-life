import { AnimatePresence, motion } from 'framer-motion'
import { Receipt } from 'lucide-react'

import { DayHeader } from './day-header'
import { TransactionCard } from './expense-item'
import { groupByDay } from './sorting'
import type { Expense, Tag, TransactionInput } from './types'

interface TransactionListProps {
  expenses: Expense[]
  tags: Tag[]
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
    <div className="space-y-2">
      <AnimatePresence mode="popLayout">
        {items.map((expense) => (
          <TransactionCard
            key={expense.id}
            expense={expense}
            tags={tags}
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
  return (
    <div className="space-y-2">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.08 }}
        >
          <div className="skeleton h-16 w-full rounded-box animate-pulse" />
        </motion.div>
      ))}
    </div>
  )
}

function EmptyList({ isMonthEmpty }: { isMonthEmpty: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex flex-col items-center gap-2 py-12 text-center"
    >
      <Receipt className="size-8 text-base-content/20" />
      <p className="text-sm text-base-content/40">
        {isMonthEmpty
          ? 'No transactions this month'
          : 'No matching transactions'}
      </p>
    </motion.div>
  )
}
