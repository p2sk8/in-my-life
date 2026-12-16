import { useState } from 'react'

import { ALL_CATEGORIES } from '#/components/expenses/types'
import { BrandCategoryField } from './brand-category-field'

interface NewBrand {
  name: string
  logo_url: string | null
  category: string
}

interface BrandFormProps {
  onSubmit: (brand: NewBrand, onSaved: () => void) => void
  isPending: boolean
}

export function BrandForm({ onSubmit, isPending }: BrandFormProps) {
  const [name, setName] = useState('')
  const [logoUrl, setLogoUrl] = useState('')
  const [category, setCategory] = useState<string>(ALL_CATEGORIES[0])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    onSubmit(
      { name: name.trim(), logo_url: logoUrl.trim() || null, category },
      () => {
        setName('')
        setLogoUrl('')
        setCategory(ALL_CATEGORIES[0])
      },
    )
  }

  return (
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
      <BrandCategoryField value={category} onChange={setCategory} />
      <button
        type="submit"
        disabled={isPending || !name.trim()}
        className="btn btn-primary w-full"
      >
        {isPending ? (
          <span className="loading loading-spinner loading-xs" />
        ) : (
          'Add Brand'
        )}
      </button>
    </form>
  )
}
