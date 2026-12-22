import { NotebookPen } from 'lucide-react'
import { useState } from 'react'

import { useSaveWord } from '#/queries/vocabulary'
import { newSavedWord } from './types'
import type { SavedWord } from './types'

const MAX_NOTE = 1000

interface WordNoteProps {
  word: string
  saved: SavedWord | undefined
  /** For the row a note on an unmarked word creates. */
  meaning: string
}

/** The user's own note, in the word view. */
export function WordNote({ word, saved, meaning }: WordNoteProps) {
  const save = useSaveWord()
  const [draft, setDraft] = useState<string | null>(null)
  const note = saved?.note ?? null

  if (draft !== null) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const value = draft.trim().slice(0, MAX_NOTE)
          // A note alone does not put the word on a list.
          const row = saved ?? newSavedWord({ word, meaning }, 'unmarked')
          // Emptied, the note is removed.
          if (value !== (note ?? ''))
            save.mutate({ ...row, note: value || null })
          setDraft(null)
        }}
        className="space-y-2"
      >
        <textarea
          aria-label="Your note"
          value={draft}
          maxLength={MAX_NOTE}
          rows={3}
          autoFocus
          placeholder="An example, a memory trick, where you saw it…"
          onChange={(e) => setDraft(e.target.value)}
          className="textarea w-full rounded-xl text-base md:text-sm"
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setDraft(null)}
            className="btn btn-ghost btn-sm"
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary btn-sm">
            Save note
          </button>
        </div>
      </form>
    )
  }
  if (!note) {
    return (
      <button
        type="button"
        onClick={() => setDraft('')}
        disabled={!meaning}
        className="btn btn-ghost btn-xs -ml-2 text-base-content/70"
      >
        <NotebookPen className="size-3.5" aria-hidden="true" />
        Add a note
      </button>
    )
  }
  return (
    <button
      type="button"
      onClick={() => setDraft(note)}
      aria-label="Edit your note"
      className="block w-full cursor-pointer rounded-xl tint-warning/10 px-3 py-2 text-left transition-all duration-200 active:scale-[0.99]"
    >
      <NoteText note={note} />
    </button>
  )
}

/** The note as written, with its line breaks. */
export function NoteText({ note }: { note: string }) {
  return (
    <span className="flex gap-2 text-sm text-base-content">
      <NotebookPen
        className="mt-0.5 size-3.5 shrink-0 text-base-content/60"
        aria-hidden="true"
      />
      <span className="min-w-0 whitespace-pre-wrap break-words">{note}</span>
    </span>
  )
}
