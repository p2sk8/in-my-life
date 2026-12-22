import { useQuery } from '@tanstack/react-query'
import { Pencil } from 'lucide-react'
import { useState } from 'react'

import { thaiMeaningsQueryOptions, useSaveWord } from '#/queries/vocabulary'
import type { SavedWord } from './types'

const MAX_THAI = 500

interface ThaiMeaningProps {
  word: string
  saved: SavedWord | undefined
  /** Only in the word view, and only for marked words, which have a row. */
  editable?: boolean
}

/** The user's own Thai meaning, else the one the app ships. */
export function ThaiMeaning({
  word,
  saved,
  editable = false,
}: ThaiMeaningProps) {
  const { data: meanings } = useQuery(thaiMeaningsQueryOptions)
  const save = useSaveWord()
  const [draft, setDraft] = useState<string | null>(null)
  const thai = saved?.thai ?? meanings?.[word] ?? null
  const canEdit = editable && saved !== undefined && saved.status !== 'unmarked'

  if (draft !== null && saved) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const value = draft.trim().slice(0, MAX_THAI)
          // Emptied, it goes back to the app's own.
          save.mutate({ ...saved, thai: value || null })
          setDraft(null)
        }}
        className="flex gap-2"
      >
        <input
          aria-label="Thai meaning"
          lang="th"
          value={draft}
          maxLength={MAX_THAI}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          className="input input-sm min-w-0 flex-1 rounded-lg text-base md:text-sm"
        />
        <button type="submit" className="btn btn-primary btn-sm">
          Save
        </button>
        <button
          type="button"
          onClick={() => setDraft(null)}
          className="btn btn-ghost btn-sm"
        >
          Cancel
        </button>
      </form>
    )
  }
  if (!thai && !canEdit) return null
  return (
    <div className="flex items-start gap-1">
      {thai && (
        <p lang="th" className="min-w-0 flex-1 text-base text-base-content/80">
          {thai}
        </p>
      )}
      {canEdit && (
        <button
          type="button"
          onClick={() => setDraft(thai ?? '')}
          aria-label={thai ? 'Edit Thai meaning' : undefined}
          className={`btn btn-ghost btn-xs text-base-content/70 ${thai ? 'btn-square' : '-ml-2'}`}
        >
          <Pencil className="size-3.5" aria-hidden="true" />
          {!thai && 'Add Thai meaning'}
        </button>
      )}
    </div>
  )
}
