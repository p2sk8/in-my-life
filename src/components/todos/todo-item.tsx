import { useState } from 'react'
import { Pencil, Trash2, Check, X } from 'lucide-react'
import type { Todo } from './types'
import { EditableCard } from '#/components/shared/editable-card'

interface TodoItemProps {
  todo: Todo
  isEditing: boolean
  isSaving: boolean
  onStartEdit: () => void
  onSave: (name: string) => void
  onCancelEdit: () => void
  onToggle: () => void
  onDelete: () => void
}

export function TodoItem({
  todo,
  isEditing,
  isSaving,
  onStartEdit,
  onSave,
  onCancelEdit,
  onToggle,
  onDelete,
}: TodoItemProps) {
  const view = (
    <div className="flex items-center gap-3 rounded-xl bg-base-100 p-3 md:p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0">
      <input
        type="checkbox"
        checked={todo.is_done}
        onChange={onToggle}
        className={`checkbox checkbox-sm md:checkbox-md transition-all duration-200 active:scale-90 ${todo.is_done ? 'checkbox-primary' : ''}`}
        aria-label={todo.is_done ? 'Mark as incomplete' : 'Mark as complete'}
      />
      <span
        className={`min-w-0 flex-1 break-words text-sm md:text-base transition-all duration-200 ${
          todo.is_done ? 'text-base-content/30 line-through' : ''
        }`}
      >
        {todo.name}
      </span>
      <div className="flex shrink-0 items-center gap-1">
        <button
          onClick={onStartEdit}
          className="btn btn-ghost btn-sm btn-square text-base-content/40 transition-all duration-200 active:scale-90"
          aria-label="Edit"
        >
          <Pencil className="size-3.5" />
        </button>
        <button
          onClick={onDelete}
          className="btn btn-ghost btn-sm btn-square text-base-content/40 hover:text-error transition-all duration-200 active:scale-90"
          aria-label="Delete"
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>
    </div>
  )

  const edit = (
    <TodoEditForm
      todo={todo}
      onSave={onSave}
      onCancel={onCancelEdit}
      isSaving={isSaving}
    />
  )

  return <EditableCard isEditing={isEditing} view={view} edit={edit} />
}

function TodoEditForm({
  todo,
  onSave,
  onCancel,
  isSaving,
}: {
  todo: Todo
  onSave: (name: string) => void
  onCancel: () => void
  isSaving: boolean
}) {
  const [name, setName] = useState(todo.name)

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    onSave(name.trim())
  }

  return (
    <form
      onSubmit={handleSave}
      className="flex items-center gap-2 rounded-xl bg-base-100 p-3 md:p-4 shadow-sm"
    >
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="input input-bordered input-xs md:input-sm flex-1"
        autoFocus
      />
      <button
        type="submit"
        disabled={isSaving}
        className="btn btn-ghost btn-xs btn-square text-success transition-all duration-200 active:scale-90"
        aria-label="Save"
      >
        {isSaving ? (
          <span className="loading loading-spinner loading-xs" />
        ) : (
          <Check className="size-3.5" />
        )}
      </button>
      <button
        type="button"
        onClick={onCancel}
        className="btn btn-ghost btn-xs btn-square transition-all duration-200 active:scale-90"
        aria-label="Cancel"
      >
        <X className="size-3.5" />
      </button>
    </form>
  )
}
