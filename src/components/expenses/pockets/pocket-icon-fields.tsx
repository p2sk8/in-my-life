import { useState } from 'react'

import { POCKET_ICONS } from './types'
import type { usePocketIcon } from './use-pocket-icon'
import { Segmented } from '#/components/shared/segmented'
import { getTagIcon } from '#/components/tags/icons'

/** One of the provided icons, or a link to the user's own picture. */
export function PocketIconFields({
  choice,
}: {
  choice: ReturnType<typeof usePocketIcon>
}) {
  const { kind, setKind, icon, setIcon, link, setLink, isBadLink } = choice
  const url = link.trim()
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const hasFailed = url !== '' && url === failedUrl

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">Icon</p>
      <Segmented
        label="Icon type"
        value={kind}
        onChange={setKind}
        options={[
          { value: 'icon', label: 'Choose an icon' },
          { value: 'image', label: 'Image link' },
        ]}
      />
      {kind === 'icon' ? (
        <div role="group" aria-label="Icon" className="grid grid-cols-6 gap-1">
          {POCKET_ICONS.map((key) => {
            const Icon = getTagIcon(key)
            return (
              <button
                type="button"
                key={key}
                aria-label={key}
                aria-pressed={icon === key}
                onClick={() => setIcon(key)}
                className={`btn btn-ghost btn-square w-full rounded-xl ${icon === key ? 'tint-primary/10 text-primary' : ''}`}
              >
                <Icon className="size-5" aria-hidden="true" />
              </button>
            )
          })}
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2">
            <input
              type="url"
              placeholder="https://..."
              aria-label="Image link"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              maxLength={2000}
              className="input min-w-0 flex-1 rounded-xl"
              autoComplete="off"
            />
            {url !== '' && !isBadLink && !hasFailed && (
              <img
                src={url}
                alt="Preview"
                onError={() => setFailedUrl(url)}
                className="size-10 shrink-0 rounded-xl object-contain"
              />
            )}
          </div>
          {isBadLink && (
            <p className="text-xs text-danger">
              The link must start with https://
            </p>
          )}
          {hasFailed && (
            <p role="status" className="text-xs text-danger">
              No picture loads from this link. Use the address of the picture
              itself, not of a page with it.
            </p>
          )}
        </>
      )}
    </div>
  )
}
