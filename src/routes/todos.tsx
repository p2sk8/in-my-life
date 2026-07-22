import { createFileRoute } from '@tanstack/react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { ListTodo } from 'lucide-react'

import { requireAuth } from '../lib/auth'
import { supabase } from '../utils/supabase'
import { TodoForm } from '../components/todos/todo-form'
import { TodoItem } from '../components/todos/todo-item'
import { DeleteDialog } from '../components/todos/delete-dialog'
import type { Todo } from '../components/todos/types'

export const Route = createFileRoute('/todos')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: Todos,
})

function Todos() {
  const queryClient = useQueryClient()
  const deleteDialogRef = useRef<HTMLDialogElement>(null)
  const [pendingDelete, setPendingDelete] = useState<{
    id: number
    name: string
  } | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)

  const { data: todos, isLoading } = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('todos')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      return data as Todo[]
    },
  })

  const addMutation = useMutation({
    mutationFn: async (name: string) => {
      const { error } = await supabase.from('todos').insert({ name })
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('todos').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  })

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...data }: { id: number } & Partial<Pick<Todo, 'name' | 'is_done'>>) => {
      const { error } = await supabase.from('todos').update(data).eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
      setEditingId(null)
    },
  })

  const toggleMutation = useMutation({
    mutationFn: async ({ id, is_done }: { id: number; is_done: boolean }) => {
      const { error } = await supabase.from('todos').update({ is_done }).eq('id', id)
      if (error) throw error
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  })

  function handlePromptDelete(id: number, name: string) {
    setPendingDelete({ id, name })
    deleteDialogRef.current?.showModal()
  }

  function handleConfirmDelete() {
    if (pendingDelete) {
      deleteMutation.mutate(pendingDelete.id)
    }
    setPendingDelete(null)
    deleteDialogRef.current?.close()
  }

  function handleCancelDelete() {
    setPendingDelete(null)
    deleteDialogRef.current?.close()
  }

  const activeTodos = todos?.filter((t) => !t.is_done) ?? []
  const completedTodos = todos?.filter((t) => t.is_done) ?? []

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 md:py-8 space-y-6">
      <DeleteDialog
        dialogRef={deleteDialogRef}
        pendingName={pendingDelete?.name ?? null}
        isPending={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      <TodoForm
        onAdd={(name) => addMutation.mutate(name)}
        isPending={addMutation.isPending}
        isError={addMutation.isError}
      />

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-14 w-full rounded-lg" />
          ))}
        </div>
      ) : todos && todos.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-12 text-center">
          <ListTodo className="size-8 text-base-content/20" />
          <p className="text-sm text-base-content/40">No todos yet</p>
        </div>
      ) : (
        <div className="space-y-6">
          {activeTodos.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm md:text-base font-medium">
                To do ({activeTodos.length})
              </h3>
              <div className="space-y-2">
                {activeTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    isEditing={editingId === todo.id}
                    isSaving={updateMutation.isPending}
                    onStartEdit={() => setEditingId(todo.id)}
                    onSave={(name) =>
                      updateMutation.mutate({ id: todo.id, name })
                    }
                    onCancelEdit={() => setEditingId(null)}
                    onToggle={() =>
                      toggleMutation.mutate({ id: todo.id, is_done: true })
                    }
                    onDelete={() => handlePromptDelete(todo.id, todo.name)}
                  />
                ))}
              </div>
            </div>
          )}

          {completedTodos.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm md:text-base font-medium text-base-content/40">
                Done ({completedTodos.length})
              </h3>
              <div className="space-y-2">
                {completedTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    isEditing={editingId === todo.id}
                    isSaving={updateMutation.isPending}
                    onStartEdit={() => setEditingId(todo.id)}
                    onSave={(name) =>
                      updateMutation.mutate({ id: todo.id, name })
                    }
                    onCancelEdit={() => setEditingId(null)}
                    onToggle={() =>
                      toggleMutation.mutate({ id: todo.id, is_done: false })
                    }
                    onDelete={() => handlePromptDelete(todo.id, todo.name)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
