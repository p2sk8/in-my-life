import type { RefObject } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ImageIcon, Plus, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import { useClickOutside } from '#/hooks/use-click-outside'
import { useCategoryPickerMode } from './category-picker-provider'
import type { Brand } from './types'
import { CATEGORY_COLORS } from './types'
import { BrandPickerModal } from './brand-picker-modal'

interface BrandSelectorProps {
  brands: Brand[]
  value: number | null
  onChange: (brand: Brand | null) => void
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
  dropdownRef: React.RefObject<HTMLDivElement | null>
  dialogRef?: RefObject<HTMLDialogElement | null>
}

export function BrandSelector({
  brands,
  value,
  onChange,
  isOpen,
  onToggle,
  onClose,
  dropdownRef,
  dialogRef,
}: BrandSelectorProps) {
  const navigate = useNavigate()
  const { mode } = useCategoryPickerMode()
  const selected = brands.find((b) => b.id === value)

  if (mode === 'modal' && dialogRef) {
    return (
      <>
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
        >
          {selected ? (
            <span className="flex items-center gap-1.5">
              {selected.logo_url ? (
                <img src={selected.logo_url} alt="" className="size-4 rounded-full object-contain" />
              ) : (
                <ImageIcon className="size-3.5" />
              )}
              <span>{selected.name}</span>
            </span>
          ) : (
            <span className="text-base-content/40">Brand</span>
          )}
          <ChevronDown className="size-4" />
        </button>
        <BrandPickerModal
          dialogRef={dialogRef}
          brands={brands}
          selected={value}
          onSelect={(brand) => {
            onChange(brand)
            dialogRef.current?.close()
          }}
        />
      </>
    )
  }

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
      >
        {selected ? (
          <span className="flex items-center gap-1.5">
            {selected.logo_url ? (
              <img
                src={selected.logo_url}
                alt=""
                className="size-4 rounded-full object-contain"
              />
            ) : (
              <ImageIcon className="size-3.5" />
            )}
            <span>{selected.name}</span>
          </span>
        ) : (
          <span className="text-base-content/40">Brand</span>
        )}
        <ChevronDown className="size-4" />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute right-0 z-10 mt-1 w-44 rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg flex flex-col max-h-56 overflow-y-auto origin-top-right"
          >
            <button
              type="button"
              onClick={() => {
                onChange(null)
                onClose()
              }}
              className={`btn btn-ghost btn-xs justify-start text-left ${!value ? 'bg-primary/10 text-primary' : ''}`}
            >
              <span className="text-base-content/40">None</span>
            </button>
            {brands.map((brand) => {
              const dotColor = CATEGORY_COLORS[brand.category] ?? '#6B7280'
              return (
                <button
                  type="button"
                  key={brand.id}
                  onClick={() => {
                    onChange(brand)
                    onClose()
                  }}
                  className={`btn btn-ghost btn-xs justify-start text-left gap-2 ${
                    value === brand.id ? 'bg-primary/10 text-primary' : ''
                  }`}
                >
                  {brand.logo_url ? (
                    <img
                      src={brand.logo_url}
                      alt=""
                      className="size-4 rounded-full object-contain shrink-0"
                    />
                  ) : (
                    <span
                      className="size-3 rounded-full shrink-0"
                      style={{ backgroundColor: dotColor }}
                    />
                  )}
                  <span className="truncate">{brand.name}</span>
                </button>
              )
            })}
            <div className="border-t border-base-300 my-1" />
            <button
              type="button"
              onClick={() => {
                onClose()
                navigate({ to: '/expenses-tracker/add-special-category' })
              }}
              className="btn btn-ghost btn-xs justify-start text-left gap-2 text-primary"
            >
              <Plus className="size-3.5" />
              Add Brand
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
