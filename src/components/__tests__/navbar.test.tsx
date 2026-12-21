import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { Navbar } from '../navbar'

vi.mock('../auth-provider', () => ({
  useAuth: () => ({
    user: null,
    isAuthenticated: false,
    isPending: false,
    signInWithGoogle: vi.fn(),
    signOut: vi.fn(),
  }),
}))

vi.mock('@tanstack/react-router', () => ({
  Link: ({
    to,
    children,
    className,
  }: {
    to: string
    children: React.ReactNode
    className?: string
  }) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}))

function renderNavbar() {
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <Navbar />
    </QueryClientProvider>,
  )
}

describe('Navbar', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  it('links the site name home', () => {
    renderNavbar()
    expect(screen.getByRole('link', { name: 'In My Life' })).toHaveAttribute(
      'href',
      '/',
    )
  })

  it('opens the settings dialog', async () => {
    const showModal = vi.fn()
    HTMLDialogElement.prototype.showModal = showModal
    const user = userEvent.setup()
    renderNavbar()

    await user.click(screen.getByRole('button', { name: 'Settings' }))
    expect(showModal).toHaveBeenCalledTimes(1)
  })
})
