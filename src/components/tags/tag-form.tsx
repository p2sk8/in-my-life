import { useState } from 'react'

import { TAG_ICONS } from './icons'
import { TagIcon } from './tag-icon'

interface NewTag {
  name: string
  icon: string | null
  logo_url: string | null
}

interface TagFormProps {
  /** Names already in use, which a new tag must not repeat. */
  takenNames: string[]
  onSubmit: (tag: NewTag, onSaved: () => void) => void
  isPending: boolean
}

export function TagForm({ takenNames, onSubmit, isPending }: TagFormProps) {
  const [name, setName] = useState('')
  const [kind, setKind] = useState<'icon' | 'image'>('icon')
  const [icon, setIcon] = useState('tag')
  const [logoUrl, setLogoUrl] = useState('')

  const trimmed = name.trim()
  const url = kind === 'image' ? logoUrl.trim() : ''
  const isTaken = takenNames.some(
    (taken) => taken.toLowerCase() === trimmed.toLowerCase(),
  )
  const isBadUrl = url !== '' && !/^https?:\/\//i.test(url)
  const canSave =
    trimmed !== '' && !isTaken && !isBadUrl && (kind === 'icon' || url !== '')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSave) return
    onSubmit(
      {
        name: trimmed,
        icon: kind === 'icon' ? icon : null,
        logo_url: url || null,
      },
      () => {
        setName('')
        setIcon('tag')
        setLogoUrl('')
      },
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        placeholder="Tag name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={40}
        className="input input-bordered w-full"
        autoComplete="off"
      />
      {isTaken && (
        <p className="text-xs text-error">A tag with this name exists.</p>
      )}

      <div role="group" aria-label="Icon type" className="join w-full">
        {(['icon', 'image'] as const).map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={kind === option}
            onClick={() => setKind(option)}
            className={`btn btn-sm join-item flex-1 ${kind === option ? 'btn-primary' : ''}`}
          >
            {option === 'icon' ? 'Choose an icon' : 'Image link'}
          </button>
        ))}
      </div>

      {kind === 'icon' ? (
        <div className="grid grid-cols-6 gap-1">
          {Object.entries(TAG_ICONS).map(([key, Icon]) => (
            <button
              type="button"
              key={key}
              aria-label={key}
              aria-pressed={icon === key}
              onClick={() => setIcon(key)}
              className={`btn btn-ghost btn-square w-full ${icon === key ? 'tint-primary/10 text-primary' : ''}`}
            >
              <Icon className="size-5" />
            </button>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <input
            type="url"
            placeholder="https://..."
            aria-label="Image link"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            className="input input-bordered min-w-0 flex-1"
            autoComplete="off"
          />
          {url !== '' && !isBadUrl && (
            <TagIcon
              tag={{ icon: null, logo_url: url }}
              className="size-10 shrink-0"
            />
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending || !canSave}
        className="btn btn-primary w-full"
      >
        {isPending ? (
          <span className="loading loading-spinner loading-xs" />
        ) : (
          'Add tag'
        )}
      </button>
    </form>
  )
}
