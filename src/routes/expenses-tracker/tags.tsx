import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'

import { requireAuth } from '#/lib/auth'
import { tagsQueryOptions, useCreateTag, useDeleteTag } from '#/queries/tags'
import { useDeleteConfirmation } from '#/hooks/use-delete-confirmation'
import { TagForm } from '#/components/tags/tag-form'
import { TagList } from '#/components/tags/tag-list'
import { Card } from '#/components/shared/card'
import { Page } from '#/components/shared/page'
import { SectionTitle } from '#/components/shared/section-title'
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
    <Page width="narrow">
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
        className="btn btn-ghost btn-sm -ml-2 h-10 gap-2 rounded-xl text-base-content/70"
      >
        <ArrowLeft className="size-4" />
        Back
      </button>

      <Card>
        <SectionTitle className="mb-4">New tag</SectionTitle>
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
      </Card>

      {deletion.error && (
        <div>
          <ErrorAlert
            message={`Couldn't delete tag: ${deletion.error}`}
            onDismiss={deletion.dismissError}
          />
        </div>
      )}

      {isLoadingError && (
        <div>
          <ErrorAlert
            message="Couldn't load your tags."
            onRetry={() => void refetch()}
          />
        </div>
      )}

      <section className="space-y-2">
        <SectionTitle className="px-1">Your tags</SectionTitle>
        {ownTags.length > 0 ? (
          <TagList tags={ownTags} onDelete={deletion.prompt} />
        ) : tags ? (
          <p className="text-sm text-base-content/65 text-center py-4">
            No tags of your own yet. Add one above.
          </p>
        ) : null}
      </section>

      <section className="space-y-2">
        <SectionTitle className="px-1">Universal tags</SectionTitle>
        <TagList tags={universalTags} />
      </section>
    </Page>
  )
}
