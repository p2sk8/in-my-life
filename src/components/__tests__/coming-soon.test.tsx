import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ComingSoon } from '../coming-soon'

describe('ComingSoon', () => {
  const defaultProps = {
    icon: <svg data-testid="mock-icon" />,
    title: 'Test Feature',
    description: 'This is coming soon.',
  }

  it('renders the title', () => {
    render(<ComingSoon {...defaultProps} />)
    expect(screen.getByText('Test Feature')).toBeInTheDocument()
  })

  it('renders the description', () => {
    render(<ComingSoon {...defaultProps} />)
    expect(screen.getByText('This is coming soon.')).toBeInTheDocument()
  })

  it('renders the icon', () => {
    render(<ComingSoon {...defaultProps} />)
    expect(screen.getByTestId('mock-icon')).toBeInTheDocument()
  })
})
