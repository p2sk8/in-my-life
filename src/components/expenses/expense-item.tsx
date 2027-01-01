import type { Expense, Tag, TransactionInput } from './types'
import type { Pocket } from './pockets/types'
import { EditableCard } from '#/components/shared/editable-card'
import { TransactionEditForm } from './transaction-edit-form'
import { TransactionSummary } from './transaction-summary'

interface TransactionCardProps {
  expense: Expense
  tags: Tag[]
  pockets?: Pocket[] | null
  /** All of them, to show what is left in each pocket. */
  expenses?: Expense[]
  isEditing: boolean
  isSaving: boolean
  saveError?: string | null
  onStartEdit: () => void
  onSave: (data: TransactionInput) => void
  onCancelEdit: () => void
  onDelete: () => void
  showDate?: boolean
}

export function TransactionCard({
  expense,
  tags,
  pockets,
  expenses,
  isEditing,
  isSaving,
  saveError,
  onStartEdit,
  onSave,
  onCancelEdit,
  onDelete,
  showDate = true,
}: TransactionCardProps) {
  return (
    <EditableCard
      isEditing={isEditing}
      view={
        <TransactionSummary
          expense={expense}
          tags={tags}
          onStartEdit={onStartEdit}
          showDate={showDate}
        />
      }
      edit={
        <TransactionEditForm
          expense={expense}
          tags={tags}
          pockets={pockets}
          expenses={expenses}
          onSave={onSave}
          onCancel={onCancelEdit}
          onDelete={onDelete}
          isSaving={isSaving}
          error={saveError}
        />
      }
    />
  )
}
