import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { requireAuth } from '../lib/auth'
import {
  todosQueryOptions,
  useCreateTodo,
  useUpdateTodo,
  useToggleTodo,
  useDeleteTodo,
} from '../queries/todos'
import { useDeleteConfirmation } from '../hooks/use-delete-confirmation'
import { TodoForm } from '../components/todos/todo-form'
import { TodoEmpty, TodoSkeleton } from '../components/todos/todo-placeholders'
import { TodoSection } from '../components/todos/todo-section'
import type { TodoActions } from '../components/todos/todo-section'
import { ConfirmDeleteDialog } from '../components/shared/confirm-delete-dialog'
import { useAppNames } from '../components/app-names/app-names-provider'
import { Page } from '../components/shared/page'
import { ErrorAlert } from '../components/error-alert'

export const Route = createFileRoute('/todos')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: Todos,
})

function Todos() {
  const { names } = useAppNames()
  const [editingId, setEditingId] = useState<number | null>(null)

  const {
    data: todos,
    isLoading,
    isLoadingError,
    refetch,
  } = useQuery(todosQueryOptions)

  const createTodo = useCreateTodo()
  const updateTodo = useUpdateTodo()
  const toggleTodo = useToggleTodo()
  const deleteTodo = useDeleteTodo()
  const deletion = useDeleteConfirmation(deleteTodo.mutate)

  const actions: TodoActions = {
    editingId,
    isSaving: updateTodo.isPending,
    onStartEdit: setEditingId,
    onSave: (id, name) =>
      updateTodo.mutate(
        { id, name },
        {
          onSuccess: () =>
            setEditingId((current) => (current === id ? null : current)),
        },
      ),
    onCancelEdit: () => setEditingId(null),
    onToggle: (id, isDone) => toggleTodo.mutate({ id, is_done: isDone }),
    onDelete: deletion.prompt,
  }

  function renderList() {
    if (isLoading) return <TodoSkeleton />
    if (isLoadingError) {
      return (
        <ErrorAlert
          message="Couldn't load your todos."
          onRetry={() => void refetch()}
        />
      )
    }
    if (todos && todos.length === 0) return <TodoEmpty />
    return (
      <div className="space-y-6">
        <TodoSection
          title="To do"
          todos={todos?.filter((t) => !t.is_done) ?? []}
          actions={actions}
        />
        <TodoSection
          title="Done"
          todos={todos?.filter((t) => t.is_done) ?? []}
          actions={actions}
          collapsible
        />
      </div>
    )
  }

  return (
    <Page>
      <h1 className="sr-only">{names.todos}</h1>
      <ConfirmDeleteDialog
        dialogRef={deletion.dialogRef}
        itemName={deletion.pendingName}
        itemLabel="todo"
        isPending={deleteTodo.isPending}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />

      <TodoForm
        large
        onAdd={(name, onSaved) =>
          createTodo.mutate(name, { onSuccess: onSaved })
        }
        isPending={createTodo.isPending}
        isError={createTodo.isError}
      />

      {deletion.error && (
        <ErrorAlert
          message={`Couldn't delete todo: ${deletion.error}`}
          onDismiss={deletion.dismissError}
        />
      )}
      {(updateTodo.isError || toggleTodo.isError) && (
        <ErrorAlert message="Couldn't update todo. Please try again." />
      )}

      {renderList()}
    </Page>
  )
}
