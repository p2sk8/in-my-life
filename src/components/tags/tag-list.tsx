import { Trash2 } from 'lucide-react'

import { TagIcon } from './tag-icon'
import type { Tag } from '#/components/expenses/types'

interface TagListProps {
  tags: Tag[]
  /** Omit for tags the user cannot delete. */
  onDelete?: (id: number, name: string) => void
}

export function TagList({ tags, onDelete }: TagListProps) {
  return (
    <ul className="space-y-2">
      {tags.map((tag) => (
        <li
          key={tag.id}
          className="flex items-center gap-3 rounded-xl border border-base-200 bg-base-100 p-3 shadow-xs"
        >
          <TagIcon tag={tag} className="size-6 shrink-0" />
          <span className="min-w-0 flex-1 truncate text-sm font-medium">
            {tag.name}
          </span>
          {onDelete && (
            <button
              onClick={() => onDelete(tag.id, tag.name)}
              className="btn btn-ghost btn-sm btn-square text-base-content/30 hover:text-error"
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
