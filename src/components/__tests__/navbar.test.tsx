import { render, screen } from '@testing-library/react'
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

describe('Navbar', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  it('renders the site name', () => {
    render(<Navbar />)
    expect(screen.getByText('In My Life')).toBeInTheDocument()
  })

  it('renders settings button (summary element)', () => {
    render(<Navbar />)
    const summary = document.querySelector('summary[aria-label="Settings"]')
    expect(summary).toBeInTheDocument()
  })

  it('shows sign in link inside the dropdown', () => {
    render(<Navbar />)
    const details = document.querySelector('details')
    expect(details).toBeInTheDocument()
    const signInLink = details?.querySelector('a[href="/auth/login"]')
    expect(signInLink).toBeInTheDocument()
    expect(signInLink).toHaveTextContent('Sign in')
  })
})
