import { useState } from 'react'

import type { Todo } from './types'
import { EditActions } from '#/components/shared/edit-actions'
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
    <div className="flex items-start">
      <label className="flex cursor-pointer py-3 pr-3 pl-4">
        <input
          type="checkbox"
          checked={todo.is_done}
          onChange={onToggle}
          className="checkbox checkbox-sm checkbox-primary rounded-full transition-all duration-200 active:scale-90 md:checkbox-md"
          aria-label={todo.is_done ? 'Mark as incomplete' : 'Mark as complete'}
        />
      </label>
      <button
        type="button"
        onClick={onStartEdit}
        className="min-w-0 flex-1 cursor-pointer py-3 pr-4 text-left text-sm break-words md:text-base"
      >
        <span className="sr-only">Edit</span>{' '}
        <span
          className={
            todo.is_done ? 'text-base-content/60 line-through' : undefined
          }
        >
          {todo.name}
        </span>
      </button>
    </div>
  )

  const edit = (
    <TodoEditForm
      todo={todo}
      onSave={onSave}
      onCancel={onCancelEdit}
      onDelete={onDelete}
      isSaving={isSaving}
    />
  )

  return <EditableCard isEditing={isEditing} view={view} edit={edit} />
}

function TodoEditForm({
  todo,
  onSave,
  onCancel,
  onDelete,
  isSaving,
}: {
  todo: Todo
  onSave: (name: string) => void
  onCancel: () => void
  onDelete: () => void
  isSaving: boolean
}) {
  const [name, setName] = useState(todo.name)

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    onSave(name.trim())
  }

  return (
    <form onSubmit={handleSave} className="space-y-2 p-3">
      <input
        type="text"
        aria-label="Todo"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="input w-full rounded-xl"
        autoFocus
      />
      <EditActions
        onCancel={onCancel}
        onDelete={onDelete}
        isSaving={isSaving}
      />
    </form>
  )
}
