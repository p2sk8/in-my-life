import { TagIcon } from '#/components/tags/tag-icon'
import { CATEGORY_COLORS, CATEGORY_ICONS } from './types'
import type { Tag } from './types'

/** The square at the start of a row: the category, or the logo of a tag. */
export function CategoryTile({
  category,
  logoTag,
}: {
  category: string
  logoTag?: Tag
}) {
  const Icon = CATEGORY_ICONS[category] ?? CATEGORY_ICONS.Other
  const color = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.Other
  return (
    <span
      className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl"
      style={{
        backgroundColor: `color-mix(in srgb, ${logoTag ? CATEGORY_COLORS.Other : color} 13%, var(--color-base-100))`,
      }}
    >
      {logoTag ? (
        <TagIcon tag={logoTag} className="size-full p-1.5" />
      ) : (
        <Icon className="size-5" style={{ color }} aria-hidden="true" />
      )}
    </span>
  )
}
