import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { CategoryBreakdown } from '../../expenses/category-breakdown'

it('shows a category the app does not know', () => {
  render(
    <CategoryBreakdown
      title="Expenses"
      total={10}
      items={[
        {
          category: 'Pets',
          type: 'expense',
          amount: 10,
          percentage: 100,
          color: '#6B7280',
        },
      ]}
    />,
  )
  expect(screen.getByText('Pets')).toBeInTheDocument()
})
