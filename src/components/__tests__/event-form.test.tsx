import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { EventForm } from '../calendar/event-form'

describe('EventForm', () => {
  it('says that an event cannot last more than a year', () => {
    render(
      <EventForm
        initial={{
          title: 'Trip',
          date: '2026-01-01',
          end_date: '2027-01-01',
          start_time: null,
          end_time: null,
          color: 'primary',
          note: '',
          repeats_yearly: false,
          tag_ids: [],
        }}
        tags={[]}
        isPending={false}
        error={null}
        onSubmit={() => {}}
        onCancel={() => {}}
      />,
      {
        wrapper: ({ children }) => (
          <QueryClientProvider client={new QueryClient()}>
            {children}
          </QueryClientProvider>
        ),
      },
    )
    const save = screen.getByRole('button', { name: 'Save' })
    expect(save).toBeEnabled()
    fireEvent.change(screen.getByLabelText('End date (optional)'), {
      target: { value: '2027-01-02' },
    })
    expect(screen.getByRole('alert')).toHaveTextContent('a year at most')
    expect(save).toBeDisabled()
  })
})
