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
    render(
      <FilterBar {...defaultProps} onSearchChange={onSearchChange} />,
    )

    const input = screen.getByPlaceholderText('Search transactions...')
    await user.type(input, 'groceries')

    expect(onSearchChange).toHaveBeenCalledTimes(9)
  })

  it('shows clear button when search has text', () => {
    render(<FilterBar {...defaultProps} searchQuery="test" />)
    const clearBtn = screen
      .getByPlaceholderText('Search transactions...')
      ?.closest('div')
      ?.querySelector('button')
    expect(clearBtn).toBeInTheDocument()
  })

  it('calls onSearchChange with empty string on clear', async () => {
    const onSearchChange = vi.fn()
    const user = userEvent.setup()
    render(
      <FilterBar
        {...defaultProps}
        searchQuery="test"
        onSearchChange={onSearchChange}
      />,
    )

    const clearBtn = screen
      .getByPlaceholderText('Search transactions...')
      ?.closest('div')
      ?.querySelector('button')
    await user.click(clearBtn!)
    expect(onSearchChange).toHaveBeenCalledWith('')
  })
})
