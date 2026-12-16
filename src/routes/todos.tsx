import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { ListTodo } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

import { requireAuth } from '../lib/auth'
import { todosQueryOptions, useCreateTodo, useUpdateTodo, useToggleTodo, useDeleteTodo } from '../queries/todos'
import { TodoForm } from '../components/todos/todo-form'
import { TodoItem } from '../components/todos/todo-item'
import { ConfirmDeleteDialog } from '../components/shared/confirm-delete-dialog'
import { ErrorAlert } from '../components/error-alert'

export const Route = createFileRoute('/todos')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: Todos,
})

function Todos() {
  const deleteDialogRef = useRef<HTMLDialogElement>(null)
  const [pendingDelete, setPendingDelete] = useState<{
    id: number
    name: string
  } | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const { data: todos, isLoading } = useQuery(todosQueryOptions)

  const createTodo = useCreateTodo()
  const updateTodo = useUpdateTodo()
  const toggleTodo = useToggleTodo()
  const deleteTodo = useDeleteTodo()

  function handlePromptDelete(id: number, name: string) {
    setPendingDelete({ id, name })
    deleteDialogRef.current?.showModal()
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return
    deleteTodo.mutate(pendingDelete.id, {
      onSuccess: () => {
        setPendingDelete(null)
        setDeleteError(null)
        deleteDialogRef.current?.close()
      },
      onError: (err) => {
        setDeleteError(err.message)
        setPendingDelete(null)
        deleteDialogRef.current?.close()
      },
    })
  }

  function handleCancelDelete() {
    setPendingDelete(null)
    deleteDialogRef.current?.close()
  }

  const activeTodos = todos?.filter((t) => !t.is_done) ?? []
  const completedTodos = todos?.filter((t) => t.is_done) ?? []

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 md:py-8 space-y-6">
      <ConfirmDeleteDialog
        dialogRef={deleteDialogRef}
        itemName={pendingDelete?.name ?? null}
        itemLabel="todo"
        isPending={deleteTodo.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      <TodoForm
        onAdd={(name) => createTodo.mutate(name)}
        isPending={createTodo.isPending}
        isError={createTodo.isError}
      />

      {deleteError && (
        <ErrorAlert
          message={`Couldn't delete todo: ${deleteError}`}
          onDismiss={() => setDeleteError(null)}
        />
      )}
      {(updateTodo.isError || toggleTodo.isError) && (
        <ErrorAlert message="Couldn't update todo. Please try again." />
      )}

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            >
              <div className="skeleton h-14 w-full rounded-lg animate-pulse" />
            </motion.div>
          ))}
        </div>
      ) : todos && todos.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="flex flex-col items-center gap-2 py-12 text-center"
        >
          <ListTodo className="size-8 text-base-content/20" />
          <p className="text-sm text-base-content/50">No todos yet. Add your first task above.</p>
        </motion.div>
      ) : (
        <div className="space-y-6">
          {activeTodos.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm md:text-base font-semibold">
                To do ({activeTodos.length})
              </h3>
              <div className="space-y-2">
                <AnimatePresence mode="popLayout">
                  {activeTodos.map((todo) => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      isEditing={editingId === todo.id}
                      isSaving={updateTodo.isPending}
                      onStartEdit={() => setEditingId(todo.id)}
                      onSave={(name) =>
                        updateTodo.mutate({ id: todo.id, name })
                      }
                      onCancelEdit={() => setEditingId(null)}
                      onToggle={() =>
                        toggleTodo.mutate({ id: todo.id, is_done: true })
                      }
                      onDelete={() => handlePromptDelete(todo.id, todo.name)}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

          {completedTodos.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm md:text-base font-semibold text-base-content/50">
                Done ({completedTodos.length})
              </h3>
              <div className="space-y-2">
                <AnimatePresence mode="popLayout">
                  {completedTodos.map((todo) => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      isEditing={editingId === todo.id}
                      isSaving={updateTodo.isPending}
                      onStartEdit={() => setEditingId(todo.id)}
                      onSave={(name) =>
                        updateTodo.mutate({ id: todo.id, name })
                      }
                      onCancelEdit={() => setEditingId(null)}
                      onToggle={() =>
                        toggleTodo.mutate({ id: todo.id, is_done: false })
                      }
                      onDelete={() => handlePromptDelete(todo.id, todo.name)}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
