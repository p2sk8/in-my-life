import { useRef } from 'react'
import { ChevronDown, Search, X } from 'lucide-react'
import { useCategoryPickerMode } from './category-picker-provider'
import { CategoryPickerModal } from './category-picker-modal'
import { ALL_CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS } from './types'

interface FilterBarProps {
  selectedCategory: string | null
  searchQuery: string
  onCategoryChange: (category: string | null) => void
  onSearchChange: (query: string) => void
}

export function FilterBar({
  selectedCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
}: FilterBarProps) {
  const { mode } = useCategoryPickerMode()
  const modalRef = useRef<HTMLDialogElement>(null)

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        {mode === 'modal' ? (
          <>
            <button
              onClick={() => modalRef.current?.showModal()}
              className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
            >
              {selectedCategory ?? 'Types'}
              <ChevronDown className="size-4" />
            </button>
            <CategoryPickerModal
              dialogRef={modalRef}
              selected={selectedCategory}
              onSelect={(cat) => {
                onCategoryChange(cat)
                modalRef.current?.close()
              }}
            />
          </>
        ) : (
          <div className="dropdown dropdown-bottom">
            <label
              tabIndex={0}
              className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
            >
              {selectedCategory ?? 'Types'}
              <ChevronDown className="size-4" />
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu z-10 mt-1 w-40 rounded-xl border border-base-300 bg-base-100 p-2 shadow-lg"
            >
              <li>
                <button
                  onClick={() => onCategoryChange(null)}
                  className={`text-sm ${
                    selectedCategory === null
                      ? 'active tint-primary/10 text-primary'
                      : ''
                  }`}
                >
                  All
                </button>
              </li>
              {ALL_CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat] ?? CATEGORY_ICONS.Other
                const color = CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.Other
                return (
                  <li key={cat}>
                    <button
                      onClick={() => onCategoryChange(cat)}
                      className={`text-sm ${
                        selectedCategory === cat
                          ? 'active tint-primary/10 text-primary'
                          : ''
                      }`}
                    >
                      <Icon className="size-4" style={{ color }} />
                      {cat}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        <div className="relative flex-1 transition-all duration-200 focus-within:scale-[1.02]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-base-content/30" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input input-sm w-full rounded-xl border border-base-300 bg-base-100 pl-9 pr-8 text-sm text-base-content placeholder:text-base-content/30 transition-all duration-200 focus:tint-border-primary/50 focus:ring-2 focus:ring-primary/10"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="btn btn-ghost btn-xs absolute right-1 top-1/2 -translate-y-1/2 text-base-content/30"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
