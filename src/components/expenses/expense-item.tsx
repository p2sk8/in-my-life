import type { Expense, Brand, TransactionInput } from './types'
import { EditableCard } from '#/components/shared/editable-card'
import { TransactionEditForm } from './transaction-edit-form'
import { TransactionSummary } from './transaction-summary'

interface TransactionCardProps {
  expense: Expense
  brands: Brand[]
  sources: string[]
  isEditing: boolean
  isSaving: boolean
  onStartEdit: () => void
  onSave: (data: TransactionInput) => void
  onCancelEdit: () => void
  onDelete: () => void
  showDate?: boolean
}

export function TransactionCard({
  expense,
  brands,
  sources,
  isEditing,
  isSaving,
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
          brands={brands}
          onStartEdit={onStartEdit}
          onDelete={onDelete}
          showDate={showDate}
        />
      }
      edit={
        <TransactionEditForm
          expense={expense}
          brands={brands}
          sources={sources}
          onSave={onSave}
          onCancel={onCancelEdit}
          isSaving={isSaving}
        />
      }
    />
  )
}
