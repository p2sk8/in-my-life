import { AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

import { TodoItem } from './todo-item'
import type { Todo } from './types'
import { LIST_CARD } from '#/components/shared/card'
import { SectionTitle } from '#/components/shared/section-title'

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
  /** Can be folded away by its title. */
  collapsible?: boolean
}

export function TodoSection({
  title,
  todos,
  actions,
  collapsible = false,
}: TodoSectionProps) {
  const [isOpen, setIsOpen] = useState(true)
  if (todos.length === 0) return null

  const heading = `${title} (${todos.length})`

  return (
    <section>
      <SectionTitle className="mb-2 px-1">
        {collapsible ? (
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="flex w-full cursor-pointer items-center justify-between py-1"
          >
            <span>{heading}</span>
            <ChevronDown
              className={`size-5 text-base-content/60 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        ) : (
          heading
        )}
      </SectionTitle>
      {isOpen && (
        <div className={LIST_CARD}>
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
      )}
    </section>
  )
}
