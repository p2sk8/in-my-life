import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { TodoForm } from '../../todos/todo-form'

describe('TodoForm', () => {
  it('renders input and add button', () => {
    render(<TodoForm onAdd={vi.fn()} isPending={false} isError={false} />)
    expect(
      screen.getByPlaceholderText('What needs to be done?'),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument()
  })

  it('calls onAdd with trimmed value on submit', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<TodoForm onAdd={onAdd} isPending={false} isError={false} />)

    await user.type(
      screen.getByPlaceholderText('What needs to be done?'),
      '  Buy groceries  ',
    )
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(onAdd).toHaveBeenCalledWith('Buy groceries', expect.any(Function))
  })

  it('clears input after successful submit', async () => {
    const onAdd = vi.fn((_: string, onSaved: () => void) => onSaved())
    const user = userEvent.setup()
    render(<TodoForm onAdd={onAdd} isPending={false} isError={false} />)

    const input = screen.getByPlaceholderText('What needs to be done?')
    await user.type(input, 'Test todo')
    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(input).toHaveValue('')
  })

  it('does not call onAdd for whitespace only', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<TodoForm onAdd={onAdd} isPending={false} isError={false} />)

    await user.type(
      screen.getByPlaceholderText('What needs to be done?'),
      '   {Enter}',
    )

    expect(onAdd).not.toHaveBeenCalled()
  })

  it('does not call onAdd for empty input', async () => {
    const onAdd = vi.fn()
    const user = userEvent.setup()
    render(<TodoForm onAdd={onAdd} isPending={false} isError={false} />)

    await user.click(screen.getByRole('button', { name: 'Add' }))

    expect(onAdd).not.toHaveBeenCalled()
  })

  it('disables submit button while pending', () => {
    render(<TodoForm onAdd={vi.fn()} isPending={true} isError={false} />)
    expect(screen.getByRole('button', { name: 'Add' })).toBeDisabled()
  })

  it('shows error message when isError is true', () => {
    render(<TodoForm onAdd={vi.fn()} isPending={false} isError={true} />)
    expect(
      screen.getByText('Failed to add todo. Please try again.'),
    ).toBeInTheDocument()
  })

  it('shows loading spinner when pending', () => {
    render(<TodoForm onAdd={vi.fn()} isPending={true} isError={false} />)
    expect(document.querySelector('.loading')).toBeInTheDocument()
  })
})
