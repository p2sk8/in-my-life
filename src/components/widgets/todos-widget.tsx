import { useQuery } from '@tanstack/react-query'
import { ListTodo } from 'lucide-react'

import { WidgetCard } from './widget-card'
import type { WidgetProps } from './registry'
import { useAppNames } from '#/components/app-names/app-names-provider'
import { ErrorAlert } from '#/components/error-alert'
import { TodoForm } from '#/components/todos/todo-form'
import {
  todosQueryOptions,
  useCreateTodo,
  useToggleTodo,
} from '#/queries/todos'

const SHOWN = { 1: 3, 2: 5 }

export function TodosWidget({ columns }: WidgetProps) {
  const {
    data: todos,
    isPending,
    isLoadingError,
    refetch,
  } = useQuery(todosQueryOptions)
  const { names } = useAppNames()
  const create = useCreateTodo()
  const toggle = useToggleTodo()
  const open = todos?.filter((todo) => !todo.is_done) ?? []

  return (
    <WidgetCard title={names.todos} icon={ListTodo} to="/todos">
      {isPending ? (
        <div className="skeleton h-full rounded-xl" />
      ) : isLoadingError ? (
        <ErrorAlert
          message="Couldn't load your todos."
          onRetry={() => void refetch()}
        />
      ) : (
        <div className="flex h-full flex-col gap-2">
          {columns === 2 && (
            <TodoForm
              onAdd={(name, onSaved) =>
                create.mutate(name, { onSuccess: onSaved })
              }
              isPending={create.isPending}
              isError={create.isError}
            />
          )}
          {toggle.isError && <ErrorAlert message="Couldn't update todo." />}
          {open.length === 0 ? (
            <p className="py-2 text-center text-sm text-base-content/60">
              Nothing to do.
            </p>
          ) : (
            <ul className="min-h-0 space-y-1 overflow-y-auto">
              {open.slice(0, SHOWN[columns]).map((todo) => (
                <li key={todo.id}>
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl px-1 py-1.5 hover:bg-base-200">
                    <input
                      type="checkbox"
                      className="checkbox checkbox-sm checkbox-primary rounded-full"
                      checked={false}
                      onChange={() =>
                        toggle.mutate({ id: todo.id, is_done: true })
                      }
                      aria-label={`Mark ${todo.name} done`}
                    />
                    <span className="min-w-0 flex-1 truncate text-sm">
                      {todo.name}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </WidgetCard>
  )
}
