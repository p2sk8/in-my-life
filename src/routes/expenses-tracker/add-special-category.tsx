import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'

import { requireAuth } from '#/lib/auth'
import {
  brandsQueryOptions,
  useCreateBrand,
  useDeleteBrand,
} from '#/queries/brands'
import { BrandForm } from '#/components/brands/brand-form'
import { BrandList } from '#/components/brands/brand-list'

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
          <BrandForm
            isPending={createBrand.isPending}
            onSubmit={(brand, onSaved) =>
              createBrand.mutate(brand, { onSuccess: onSaved })
            }
          />
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-base-content/60 mb-3 px-1">
            Your Brands
          </h3>
          <BrandList
            brands={brands ?? []}
            isDeleting={deleteBrand.isPending}
            onDelete={(id) => deleteBrand.mutate(id)}
          />
        </div>
      </div>
    </div>
  )
}
