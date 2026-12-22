import { Trash2 } from 'lucide-react'

import { LIST_CARD } from '#/components/shared/card'
import { TagIcon } from './tag-icon'
import type { Tag } from '#/components/expenses/types'

interface TagListProps {
  tags: Tag[]
  /** Omit for tags the user cannot delete. */
  onDelete?: (id: number, name: string) => void
}

export function TagList({ tags, onDelete }: TagListProps) {
  return (
    <ul className={LIST_CARD}>
      {tags.map((tag) => (
        <li key={tag.id} className="flex items-center gap-3 px-4 py-2.5">
          <TagIcon tag={tag} className="size-6 shrink-0" />
          <span className="min-w-0 flex-1 truncate text-sm font-medium">
            {tag.name}
          </span>
          {onDelete && (
            <button
              onClick={() => onDelete(tag.id, tag.name)}
              className="btn btn-ghost btn-sm btn-square rounded-xl text-base-content/60 hover:text-danger"
              aria-label={`Delete ${tag.name}`}
            >
              <Trash2 className="size-3.5" />
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}
