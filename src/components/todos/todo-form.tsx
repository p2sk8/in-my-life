import { useState } from 'react'
import { Plus } from 'lucide-react'

interface TodoFormProps {
  /** Call `onSaved` once stored, so a failed save keeps the text. */
  onAdd: (name: string, onSaved: () => void) => void
  isPending: boolean
  isError: boolean
}

export function TodoForm({ onAdd, isPending, isError }: TodoFormProps) {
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
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input input-bordered input-sm md:input-md flex-1 transition-all duration-200 focus:outline-2 focus:outline-offset-0"
          required
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={isPending}
          className="btn btn-primary btn-sm md:btn-md transition-all duration-200 active:scale-[0.97]"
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
        <p className="text-xs text-error">
          Failed to add todo. Please try again.
        </p>
      )}
    </form>
  )
}
