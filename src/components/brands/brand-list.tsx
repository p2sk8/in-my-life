import { Trash2 } from 'lucide-react'

import { CATEGORY_COLORS, CATEGORY_ICONS } from '#/components/expenses/types'
import type { Brand } from '#/components/expenses/types'

interface BrandListProps {
  brands: Brand[]
  onDelete: (id: number) => void
  isDeleting: boolean
}

export function BrandList({ brands, onDelete, isDeleting }: BrandListProps) {
  if (brands.length === 0) {
    return (
      <p className="text-sm text-base-content/30 text-center py-8">
        No brands yet. Add one above.
      </p>
    )
  }

  return (
    <div className="space-y-2">
      {brands.map((brand) => (
        <BrandRow
          key={brand.id}
          brand={brand}
          onDelete={onDelete}
          isDeleting={isDeleting}
        />
      ))}
    </div>
  )
}

function BrandRow({
  brand,
  onDelete,
  isDeleting,
}: {
  brand: Brand
  onDelete: (id: number) => void
  isDeleting: boolean
}) {
  const Icon = CATEGORY_ICONS[brand.category] ?? CATEGORY_ICONS.Other
  const color = CATEGORY_COLORS[brand.category] ?? CATEGORY_COLORS.Other
  return (
    <div className="flex items-center gap-3 rounded-xl bg-base-100 p-3 shadow-xs border border-base-200">
      {brand.logo_url ? (
        <img
          src={brand.logo_url}
          alt=""
          className="size-8 rounded-lg object-contain shrink-0"
        />
      ) : (
        <div
          className="flex size-8 items-center justify-center rounded-lg shrink-0"
          style={{ backgroundColor: color + '18' }}
        >
          <Icon className="size-4" style={{ color }} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-base-content truncate">
          {brand.name}
        </p>
        <div className="flex items-center gap-1.5 text-xs text-base-content/50">
          <Icon className="size-3" style={{ color }} />
          <span>{brand.category}</span>
        </div>
      </div>
      <button
        onClick={() => onDelete(brand.id)}
        disabled={isDeleting}
        className="btn btn-ghost btn-xs btn-square text-base-content/30 hover:text-error transition-all duration-200 active:scale-90"
        aria-label="Delete brand"
      >
        <Trash2 className="size-3.5" />
      </button>
    </div>
  )
}
