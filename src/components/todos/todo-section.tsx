import { AnimatePresence } from 'framer-motion'

import { TodoItem } from './todo-item'
import type { Todo } from './types'

export interface TodoActions {
  editingId: number | null
  isSaving: boolean
  onStartEdit: (id: number) => void
  onSave: (id: number, name: string) => void
  onCancelEdit: () => void
  onToggle: (id: number, isDone: boolean) => void
  onDelete: (id: number, name: string) => void
}

interface TodoSectionProps {
  title: string
  todos: Todo[]
  actions: TodoActions
  muted?: boolean
}

export function TodoSection({
  title,
  todos,
  actions,
  muted,
}: TodoSectionProps) {
  if (todos.length === 0) return null

  return (
    <div>
      <h3
        className={`mb-3 text-sm md:text-base font-semibold ${muted ? 'text-base-content/50' : ''}`}
      >
        {`${title} (${todos.length})`}
      </h3>
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              isEditing={actions.editingId === todo.id}
              isSaving={actions.isSaving}
              onStartEdit={() => actions.onStartEdit(todo.id)}
              onSave={(name) => actions.onSave(todo.id, name)}
              onCancelEdit={actions.onCancelEdit}
              onToggle={() => actions.onToggle(todo.id, !todo.is_done)}
              onDelete={() => actions.onDelete(todo.id, todo.name)}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
