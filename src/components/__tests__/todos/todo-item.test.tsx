import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { TodoItem } from '../../todos/todo-item'
import type { Todo } from '../../todos/types'

const activeTodo: Todo = {
  id: 1,
  user_id: '1',
  name: 'Write tests',
  is_done: false,
  created_at: '2026-07-23',
}

const completedTodo: Todo = {
  ...activeTodo,
  is_done: true,
  name: 'Completed task',
}

function renderItem(todo: Todo = activeTodo, overrides = {}) {
  const defaults = {
    isEditing: false,
    isSaving: false,
    onStartEdit: vi.fn(),
    onSave: vi.fn(),
    onCancelEdit: vi.fn(),
    onToggle: vi.fn(),
    onDelete: vi.fn(),
  }
  return render(<TodoItem todo={todo} {...defaults} {...overrides} />)
}

describe('TodoItem', () => {
  it('renders todo name', () => {
    renderItem()
    expect(screen.getByText('Write tests')).toBeInTheDocument()
  })

  it('offers Delete only while editing', () => {
    renderItem()
    expect(screen.queryByRole('button', { name: 'Delete' })).toBeNull()
  })

  it('shows checkbox as unchecked for active todo', () => {
    renderItem()
    const checkbox = screen.getByLabelText('Mark as complete')
    expect(checkbox).not.toBeChecked()
  })

  it('shows checkbox as checked for completed todo', () => {
    renderItem(completedTodo)
    const checkbox = screen.getByLabelText('Mark as incomplete')
    expect(checkbox).toBeChecked()
  })

  it('applies line-through style for completed todos', () => {
    renderItem(completedTodo)
    expect(screen.getByText('Completed task')).toHaveClass('line-through')
  })

  it('calls onToggle when checkbox is clicked', async () => {
    const onToggle = vi.fn()
    const user = userEvent.setup()
    renderItem(activeTodo, { onToggle })

    await user.click(screen.getByLabelText('Mark as complete'))
    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('calls onStartEdit when the text is tapped', async () => {
    const onStartEdit = vi.fn()
    const user = userEvent.setup()
    renderItem(activeTodo, { onStartEdit })

    await user.click(screen.getByRole('button', { name: 'Edit Write tests' }))
    expect(onStartEdit).toHaveBeenCalledTimes(1)
  })

  it('calls onDelete when delete button is clicked', async () => {
    const onDelete = vi.fn()
    const user = userEvent.setup()
    renderItem(activeTodo, { isEditing: true, onDelete })

    await user.click(screen.getByRole('button', { name: 'Delete' }))
    expect(onDelete).toHaveBeenCalledTimes(1)
  })

  it('renders edit form when isEditing is true', () => {
    renderItem(activeTodo, { isEditing: true })
    expect(screen.getByDisplayValue('Write tests')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
  })

  it('calls onSave with new name in edit mode', async () => {
    const onSave = vi.fn()
    const user = userEvent.setup()
    renderItem(activeTodo, { isEditing: true, onSave })

    const input = screen.getByDisplayValue('Write tests')
    await user.clear(input)
    await user.type(input, 'Updated task')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(onSave).toHaveBeenCalledWith('Updated task')
  })

  it('calls onCancel when cancel button is clicked in edit mode', async () => {
    const onCancelEdit = vi.fn()
    const user = userEvent.setup()
    renderItem(activeTodo, { isEditing: true, onCancelEdit })

    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onCancelEdit).toHaveBeenCalledTimes(1)
  })
})
