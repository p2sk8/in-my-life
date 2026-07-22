import { useState } from 'react'
import { ChevronDown, Search, X } from 'lucide-react'
import { ALL_CATEGORIES } from './types'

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
  const [showSearch, setShowSearch] = useState(false)

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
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
            className="dropdown-content z-10 mt-1 w-40 rounded-xl border border-base-300 bg-base-100 p-1.5 shadow-lg"
          >
            <li>
              <button
                onClick={() => onCategoryChange(null)}
                className={`w-full rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                  selectedCategory === null
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-base-content/70 hover:bg-base-200'
                }`}
              >
                All
              </button>
            </li>
            {ALL_CATEGORIES.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => onCategoryChange(cat)}
                  className={`w-full rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                    selectedCategory === cat
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-base-content/70 hover:bg-base-200'
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => setShowSearch((s) => !s)}
          className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 flex-1 gap-1.5 transition-all duration-200 active:scale-95"
        >
          <Search className="size-4" />
          {showSearch ? 'Hide search' : 'Details'}
        </button>
      </div>

      {showSearch && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-base-content/30" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input input-sm w-full rounded-xl border border-base-300 bg-base-100 pl-9 pr-8 text-sm text-base-content placeholder:text-base-content/30"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/30 hover:text-base-content/60"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
