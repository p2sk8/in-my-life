import { useState } from 'react'
import { Plus } from 'lucide-react'

import { CARD } from '#/components/shared/card'

interface TodoFormProps {
  /** Call `onSaved` once stored, so a failed save keeps the text. */
  onAdd: (name: string, onSaved: () => void) => void
  isPending: boolean
  isError: boolean
  /** The main form of the page, rather than one in a widget. */
  large?: boolean
}

export function TodoForm({
  onAdd,
  isPending,
  isError,
  large = false,
}: TodoFormProps) {
  const [name, setName] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    // Keep anything typed while the save was running.
    onAdd(name.trim(), () =>
      setName((current) => (current === name ? '' : current)),
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div
        className={
          large
            ? `flex gap-1 p-1.5 focus-within:outline-2 focus-within:outline-primary/40 ${CARD}`
            : 'flex gap-2'
        }
      >
        <input
          type="text"
          placeholder="What needs to be done?"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`input min-w-0 flex-1 rounded-xl ${large ? 'h-11 border-0 bg-transparent text-base shadow-none focus:outline-none' : 'input-sm'}`}
          required
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={isPending}
          className={`btn btn-primary rounded-xl ${large ? 'h-11' : 'btn-sm'}`}
        >
          {isPending ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            <Plus className="size-4" />
          )}
          Add
        </button>
      </div>
      {isError && (
        <p className="px-1 text-xs text-danger">
          Failed to add todo. Please try again.
        </p>
      )}
    </form>
  )
}
