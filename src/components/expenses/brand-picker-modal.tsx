import type { RefObject } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ImageIcon, Plus } from 'lucide-react'

import type { Brand } from './types'
import { CATEGORY_COLORS, CATEGORY_ICONS } from './types'

interface BrandPickerModalProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  brands: Brand[]
  selected: number | null
  onSelect: (brand: Brand | null) => void
}

export function BrandPickerModal({
  dialogRef,
  brands,
  selected,
  onSelect,
}: BrandPickerModalProps) {
  const navigate = useNavigate()

  return (
    <dialog ref={dialogRef} className="modal">
      <div className="modal-box shadow-none">
        <h3 className="text-lg font-semibold">Select brand</h3>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            onClick={() => onSelect(null)}
            className={`btn btn-sm justify-start gap-2 border text-left font-normal shadow-none ${
              selected === null
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-base-300 bg-base-100 text-base-content'
            }`}
          >
            None
          </button>
          {brands.map((brand) => {
            const isSelected = selected === brand.id
            const dotColor = CATEGORY_COLORS[brand.category] ?? '#6B7280'
            const Icon = CATEGORY_ICONS[brand.category] ?? CATEGORY_ICONS.Other
            return (
              <button
                key={brand.id}
                onClick={() => onSelect(brand)}
                className={`btn btn-sm justify-start gap-2 border text-left font-normal shadow-none ${
                  isSelected
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-base-300 bg-base-100 text-base-content'
                }`}
              >
                {brand.logo_url ? (
                  <img
                    src={brand.logo_url}
                    alt=""
                    className="size-5 rounded-full object-contain shrink-0"
                  />
                ) : (
                  <Icon className="size-4 shrink-0" style={{ color: dotColor }} />
                )}
                <span className="truncate">{brand.name}</span>
              </button>
            )
          })}
        </div>
        <div className="mt-3">
          <button
            onClick={() => {
              dialogRef.current?.close()
              navigate({ to: '/expenses-tracker/add-special-category' })
            }}
            className="btn btn-sm w-full gap-2 border border-base-300 bg-base-100 text-primary font-normal shadow-none"
          >
            <Plus className="size-4" />
            Add Brand
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  )
}
