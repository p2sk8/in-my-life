import { useState, useRef } from 'react'
import { Minus, Plus, ChevronDown, Calendar } from 'lucide-react'
import { DayPicker } from 'react-day-picker'
import { motion, AnimatePresence } from 'framer-motion'
import 'react-day-picker/style.css'

import { useClickOutside } from '#/hooks/use-click-outside'
import { ALL_CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS } from './types'
import type { Brand } from './types'
import { useCategoryPickerMode } from './category-picker-provider'
import { CategoryPickerModal } from './category-picker-modal'
import { BrandSelector } from './brand-selector'

function dateToString(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

interface QuickTransactionProps {
  onAdd: (data: {
    amount: number
    type: 'income' | 'expense'
    description: string
    category: string
    brand_id?: number | null
    date: string
  }) => void
  brands: Brand[]
  isPending: boolean
  errorMessage: string | null
}

export function QuickTransaction({
  onAdd,
  brands,
  isPending,
  errorMessage,
}: QuickTransactionProps) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Other')
  const [brand, setBrand] = useState<number | null>(null)
  const [date, setDate] = useState(new Date())
  const [isOpen, setIsOpen] = useState(false)
  const [brandOpen, setBrandOpen] = useState(false)
  const [dateOpen, setDateOpen] = useState(false)
  const dropdownRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false))
  const brandDropdownRef = useClickOutside<HTMLDivElement>(() => setBrandOpen(false))
  const dateRef = useClickOutside<HTMLDivElement>(() => setDateOpen(false))
  const { mode } = useCategoryPickerMode()
  const categoryModalRef = useRef<HTMLDialogElement>(null)
  const brandModalRef = useRef<HTMLDialogElement>(null)
  const selectedBrand = brand ? brands.find((b) => b.id === brand) : undefined

  function submit(type: 'income' | 'expense') {
    const amt = parseFloat(amount)
    if (isNaN(amt) || amt <= 0) return
    const desc = description.trim() || (type === 'expense' ? 'Expense' : 'Income')
    onAdd({
      amount: amt,
      type,
      description: desc,
      category,
      brand_id: brand,
      date: dateToString(date),
    })
    setAmount('')
    setDescription('')
    setCategory('Other')
    setBrand(null)
    setDate(new Date())
  }

  function handleBrandSelect(selected: Brand | null) {
    if (selected) {
      setBrand(selected.id)
      setCategory(selected.category)
    } else {
      setBrand(null)
    }
  }

  return (
    <div className="rounded-2xl bg-base-100 p-5 shadow-xs border border-base-200 space-y-3">
      <div className="flex items-center gap-2">
        <button
          onClick={() => submit('income')}
          disabled={isPending}
          className="btn btn-circle bg-success/10 text-success border-0 hover:bg-success/20 size-12 md:size-14 transition-all duration-200 active:scale-90 disabled:opacity-50"
          aria-label="Add income"
        >
          <Plus className="size-5 md:size-6" />
        </button>

        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="flex-1 input text-center text-2xl md:text-3xl font-bold text-base-content placeholder:text-base-content/20 p-0 border-0 bg-transparent [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          autoFocus
          inputMode="decimal"
          autoComplete="off"
        />

        <button
          onClick={() => submit('expense')}
          disabled={isPending}
          className="btn btn-circle bg-error/10 text-error border-0 hover:bg-error/20 size-12 md:size-14 transition-all duration-200 active:scale-90 disabled:opacity-50"
          aria-label="Add expense"
        >
          <Minus className="size-5 md:size-6" />
        </button>
      </div>

      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="input input-bordered input-sm w-full"
      />

      <div className="flex gap-2">
        <div ref={dateRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setDateOpen(!dateOpen)}
            className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/50 gap-1 transition-all duration-200 active:scale-95"
          >
            <Calendar className="size-4" aria-hidden="true" />
            {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </button>
          <AnimatePresence>
            {dateOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -4 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="absolute left-0 z-20 mt-1 origin-top-left"
              >
                <DayPicker
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    if (d) setDate(d)
                    setDateOpen(false)
                  }}
                  className="react-day-picker rounded-xl border border-base-300 bg-base-100 p-3 shadow-lg!"
                  style={
                    {
                      '--rdp-accent-color': 'oklch(var(--p))',
                      '--rdp-background-color': 'oklch(var(--pc) / 0.1)',
                    } as React.CSSProperties
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {mode === 'modal' ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => categoryModalRef.current?.showModal()}
              className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
            >
              {selectedBrand ? (
                <span className="flex items-center gap-1.5">
                  {selectedBrand.logo_url ? (
                    <img src={selectedBrand.logo_url} alt="" className="size-4 rounded-full object-contain" />
                  ) : (
                    (() => { const I = CATEGORY_ICONS[category] ?? CATEGORY_ICONS.Other; return <I className="size-4" /> })()
                  )}
                  <span>{selectedBrand.name}</span>
                </span>
              ) : (
                category
              )}
              <ChevronDown className="size-4" />
            </button>
            <CategoryPickerModal
              dialogRef={categoryModalRef}
              selected={category}
              onSelect={(cat) => {
                if (cat) setCategory(cat)
                categoryModalRef.current?.close()
              }}
            />
          </div>
        ) : (
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="btn btn-sm rounded-xl border border-base-300 bg-base-100 text-base-content/70 gap-1 transition-all duration-200 active:scale-95"
            >
              {selectedBrand ? (
                <span className="flex items-center gap-1.5">
                  {selectedBrand.logo_url ? (
                    <img src={selectedBrand.logo_url} alt="" className="size-4 rounded-full object-contain" />
                  ) : (
                    (() => { const I = CATEGORY_ICONS[category] ?? CATEGORY_ICONS.Other; return <I className="size-4" /> })()
                  )}
                  <span>{selectedBrand.name}</span>
                </span>
              ) : (
                category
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
                  className="absolute right-0 z-10 mt-1 w-40 rounded-xl border border-base-300 bg-base-100 p-1 shadow-lg flex flex-col max-h-48 overflow-y-auto origin-top-right"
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
                          setIsOpen(false)
                        }}
                        className={`btn btn-ghost btn-xs justify-start text-left ${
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
        <BrandSelector
          brands={brands}
          value={brand}
          onChange={handleBrandSelect}
          isOpen={brandOpen}
          onToggle={() => setBrandOpen(!brandOpen)}
          onClose={() => setBrandOpen(false)}
          dropdownRef={brandDropdownRef}
          dialogRef={brandModalRef}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          key={errorMessage}
          className="alert alert-error py-2 text-sm animate-shake"
        >
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  )
}
