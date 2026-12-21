import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'

import { requireAuth } from '#/lib/auth'
import { tagsQueryOptions, useCreateTag, useDeleteTag } from '#/queries/tags'
import { useDeleteConfirmation } from '#/hooks/use-delete-confirmation'
import { TagForm } from '#/components/tags/tag-form'
import { TagList } from '#/components/tags/tag-list'
import { ConfirmDeleteDialog } from '#/components/shared/confirm-delete-dialog'
import { ErrorAlert } from '#/components/error-alert'

export const Route = createFileRoute('/expenses-tracker/tags')({
  beforeLoad: async () => {
    await requireAuth()
  },
  component: TagsPage,
})

function TagsPage() {
  const navigate = useNavigate()
  const { data: tags, isLoadingError, refetch } = useQuery(tagsQueryOptions)
  const createTag = useCreateTag()
  const deleteTag = useDeleteTag()
  const deletion = useDeleteConfirmation(deleteTag.mutate)
  const ownTags = (tags ?? []).filter((t) => t.user_id !== null)
  const universalTags = (tags ?? []).filter((t) => t.user_id === null)

  return (
    <div className="min-h-dvh bg-base-200">
      <div className="mx-auto max-w-lg px-4 py-6">
        <ConfirmDeleteDialog
          dialogRef={deletion.dialogRef}
          itemName={deletion.pendingName}
          itemLabel="tag"
          isPending={deleteTag.isPending}
          onConfirm={deletion.confirm}
          onCancel={deletion.cancel}
        />

        <button
          onClick={() => navigate({ to: '/expenses-tracker' })}
          className="btn btn-ghost btn-sm mb-4 gap-2"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>

        <div className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-xs">
          <h2 className="text-lg font-bold text-base-content mb-4">New tag</h2>
          {createTag.isError && (
            <div className="mb-3">
              <ErrorAlert
                message={`Couldn't add tag: ${createTag.error.message}`}
                onDismiss={createTag.reset}
              />
            </div>
          )}
          <TagForm
            takenNames={(tags ?? []).map((t) => t.name)}
            isPending={createTag.isPending}
            onSubmit={(tag, onSaved) =>
              createTag.mutate(tag, { onSuccess: onSaved })
            }
          />
        </div>

        {deletion.error && (
          <div className="mt-4">
            <ErrorAlert
              message={`Couldn't delete tag: ${deletion.error}`}
              onDismiss={deletion.dismissError}
            />
          </div>
        )}

        {isLoadingError && (
          <div className="mt-4">
            <ErrorAlert
              message="Couldn't load your tags."
              onRetry={() => void refetch()}
            />
          </div>
        )}

        <section className="mt-6">
          <h3 className="text-sm font-semibold text-base-content/60 mb-3 px-1">
            Your tags
          </h3>
          {ownTags.length > 0 ? (
            <TagList tags={ownTags} onDelete={deletion.prompt} />
          ) : tags ? (
            <p className="text-sm text-base-content/40 text-center py-4">
              No tags of your own yet. Add one above.
            </p>
          ) : null}
        </section>

        <section className="mt-6">
          <h3 className="text-sm font-semibold text-base-content/60 mb-3 px-1">
            Universal tags
          </h3>
          <TagList tags={universalTags} />
        </section>
      </div>
    </div>
  )
}
