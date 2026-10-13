import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useState, useRef } from 'react'
import { ArrowLeft, Trash2, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import { useClickOutside } from '#/hooks/use-click-outside'
import { requireAuth } from '#/lib/auth'
import { brandsQueryOptions, useCreateBrand, useDeleteBrand } from '#/queries/brands'
import { ALL_CATEGORIES, CATEGORY_COLORS, CATEGORY_ICONS } from '#/components/expenses/types'
import { useCategoryPickerMode } from '#/components/expenses/category-picker-provider'
import { CategoryPickerModal } from '#/components/expenses/category-picker-modal'

export const Route = createFileRoute('/expenses-tracker/add-special-category')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: AddSpecialCategory,
})

function AddSpecialCategory() {
  const navigate = useNavigate()
  const { data: brands } = useQuery(brandsQueryOptions)
  const createBrand = useCreateBrand()
  const deleteBrand = useDeleteBrand()

  const [name, setName] = useState('')
  const [logoUrl, setLogoUrl] = useState('')
  const [category, setCategory] = useState<string>(ALL_CATEGORIES[0])
  const [catOpen, setCatOpen] = useState(false)
  const catDropdownRef = useClickOutside<HTMLDivElement>(() => setCatOpen(false))
  const { mode } = useCategoryPickerMode()
  const catModalRef = useRef<HTMLDialogElement>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    createBrand.mutate(
      {
        name: name.trim(),
        logo_url: logoUrl.trim() || null,
        category,
      },
      {
        onSuccess: () => {
          setName('')
          setLogoUrl('')
          setCategory(ALL_CATEGORIES[0])
        },
      },
    )
  }

  return (
    <div className="min-h-dvh bg-base-200">
      <div className="mx-auto max-w-lg px-4 py-6">
        <button
          onClick={() => navigate({ to: '/expenses-tracker' })}
          className="btn btn-ghost btn-sm mb-4 gap-2"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>

        <div className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-xs">
          <h2 className="text-lg font-bold text-base-content mb-4">
            Add New Brand
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              placeholder="Brand name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input input-bordered w-full"
              autoFocus
              autoComplete="off"
            />
            <input
              type="url"
              placeholder="Logo URL (optional)"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              className="input input-bordered w-full"
              autoComplete="off"
            />
            <div className="flex gap-2">
              {mode === 'modal' ? (
                <div className="relative flex-1">
                  <button
                    type="button"
                    onClick={() => catModalRef.current?.showModal()}
                    className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 w-full justify-between"
                  >
                    {category}
                    <ChevronDown className="size-4 shrink-0" />
                  </button>
                  <CategoryPickerModal
                    dialogRef={catModalRef}
                    selected={category}
                    onSelect={(cat) => {
                      if (cat) setCategory(cat)
                      catModalRef.current?.close()
                    }}
                  />
                </div>
              ) : (
                <div ref={catDropdownRef} className="relative flex-1">
                  <button
                    type="button"
                    onClick={() => setCatOpen(!catOpen)}
                    className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 w-full justify-between"
                  >
                    <span className="flex items-center gap-2">
                      {(() => {
                        const Icon = CATEGORY_ICONS[category]
                        const color = CATEGORY_COLORS[category]
                        return <Icon className="size-4" style={{ color }} />
                      })()}
                      {category}
                    </span>
                    <ChevronDown className="size-4 shrink-0" />
                  </button>
                  <AnimatePresence>
                    {catOpen && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -4 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -4 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="absolute left-0 z-10 mt-1 w-full rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg flex flex-col max-h-48 overflow-y-auto origin-top-left"
                      >
                        {ALL_CATEGORIES.map((cat) => {
                          const Icon = CATEGORY_ICONS[cat] ?? CATEGORY_ICONS.Other
                          const color = CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.Other
                          return (
                            <button
                              type="button"
                              key={cat}
                              onClick={() => {
                                setCategory(cat)
                                setCatOpen(false)
                              }}
                              className={`btn btn-ghost btn-xs justify-start text-left gap-2 ${
                                category === cat ? 'bg-primary/10 text-primary' : ''
                              }`}
                            >
                              <Icon className="size-4 shrink-0" style={{ color }} />
                              {cat}
                            </button>
                          )
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
            <button
              type="submit"
              disabled={createBrand.isPending || !name.trim()}
              className="btn btn-primary w-full"
            >
              {createBrand.isPending ? (
                <span className="loading loading-spinner loading-xs" />
              ) : (
                'Add Brand'
              )}
            </button>
          </form>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-base-content/60 mb-3 px-1">
            Your Brands
          </h3>
          {!brands || brands.length === 0 ? (
            <p className="text-sm text-base-content/30 text-center py-8">
              No brands yet. Add one above.
            </p>
          ) : (
            <div className="space-y-2">
              {brands.map((brand) => {
                const Icon =
                  CATEGORY_ICONS[brand.category] ?? CATEGORY_ICONS.Other
                const color =
                  CATEGORY_COLORS[brand.category] ?? CATEGORY_COLORS.Other
                return (
                  <div
                    key={brand.id}
                    className="flex items-center gap-3 rounded-xl bg-base-100 p-3 shadow-xs border border-base-200"
                  >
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
                      onClick={() => deleteBrand.mutate(brand.id)}
                      disabled={deleteBrand.isPending}
                      className="btn btn-ghost btn-xs btn-square text-base-content/30 hover:text-error transition-all duration-200 active:scale-90"
                      aria-label="Delete brand"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
