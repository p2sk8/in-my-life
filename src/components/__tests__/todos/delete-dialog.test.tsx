import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { createRef } from 'react'
import { ConfirmDeleteDialog } from '../../shared/confirm-delete-dialog'

function renderDialog(overrides = {}) {
  const defaults = {
    dialogRef: createRef<HTMLDialogElement>(),
    itemName: 'Test todo',
    itemLabel: 'todo',
    isPending: false,
    onConfirm: vi.fn(),
    onCancel: vi.fn(),
  }
  return render(<ConfirmDeleteDialog {...defaults} {...overrides} />)
}

describe('ConfirmDeleteDialog', () => {
  it('renders the dialog with title', () => {
    renderDialog()
    expect(screen.getByText('Delete todo?')).toBeInTheDocument()
  })

  it('shows the item name', () => {
    renderDialog({ itemName: 'Buy milk' })
    expect(screen.getByText(/Buy milk/)).toBeInTheDocument()
  })

  it('renders cancel and delete buttons', () => {
    renderDialog()
    expect(screen.getByText('Cancel')).toBeInTheDocument()
    expect(screen.getByText('Delete')).toBeInTheDocument()
  })

  it('calls onConfirm when delete is clicked', async () => {
    const onConfirm = vi.fn()
    const user = userEvent.setup()
    renderDialog({ onConfirm })

    await user.click(screen.getByText('Delete'))
    expect(onConfirm).toHaveBeenCalledTimes(1)
  })

  it('calls onCancel when cancel is clicked', async () => {
    const onCancel = vi.fn()
    const user = userEvent.setup()
    renderDialog({ onCancel })

    await user.click(screen.getByText('Cancel'))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('disables delete button when isPending', () => {
    renderDialog({ isPending: true })
    const spinner = document.querySelector('.loading')
    const btn = spinner?.closest('button')
    expect(btn).toBeDisabled()
  })

  it('shows loading spinner when isPending', () => {
    renderDialog({ isPending: true, itemName: null })
    expect(document.querySelector('.loading')).toBeInTheDocument()
  })
})
