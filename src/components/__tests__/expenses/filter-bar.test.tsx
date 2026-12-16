import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { FilterBar } from '../../expenses/filter-bar'

describe('FilterBar', () => {
  const defaultProps = {
    selectedCategory: null,
    searchQuery: '',
    onCategoryChange: vi.fn(),
    onSearchChange: vi.fn(),
  }

  it('renders filter dropdown with default label', () => {
    render(<FilterBar {...defaultProps} />)
    expect(screen.getByText('Types')).toBeInTheDocument()
  })

  it('renders search input', () => {
    render(<FilterBar {...defaultProps} />)
    expect(
      screen.getByPlaceholderText('Search transactions...'),
    ).toBeInTheDocument()
  })

  it('shows selected category label', () => {
    render(<FilterBar {...defaultProps} selectedCategory="Food" />)
    expect(screen.getAllByText('Food').length).toBeGreaterThan(0)
  })

  it('calls onSearchChange when typing', async () => {
    const onSearchChange = vi.fn()
    const user = userEvent.setup()
    render(<FilterBar {...defaultProps} onSearchChange={onSearchChange} />)

    const input = screen.getByPlaceholderText('Search transactions...')
    await user.type(input, 'groceries')

    expect(onSearchChange).toHaveBeenCalledTimes(9)
    expect(onSearchChange).toHaveBeenLastCalledWith('s')
  })

  it('has no clear button until there is a search', () => {
    render(<FilterBar {...defaultProps} />)
    expect(screen.queryByLabelText('Clear search')).not.toBeInTheDocument()
  })

  it('clears the search', async () => {
    const onSearchChange = vi.fn()
    const user = userEvent.setup()
    render(
      <FilterBar
        {...defaultProps}
        searchQuery="test"
        onSearchChange={onSearchChange}
      />,
    )

    await user.click(screen.getByLabelText('Clear search'))
    expect(onSearchChange).toHaveBeenCalledWith('')
  })

  it('selects a category, and All resets it', async () => {
    const onCategoryChange = vi.fn()
    const user = userEvent.setup()
    render(<FilterBar {...defaultProps} onCategoryChange={onCategoryChange} />)

    await user.click(screen.getByRole('button', { name: 'Transport' }))
    expect(onCategoryChange).toHaveBeenLastCalledWith('Transport')
    await user.click(screen.getByRole('button', { name: 'All' }))
    expect(onCategoryChange).toHaveBeenLastCalledWith(null)
  })
})
