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

  it('renders settings button', () => {
    render(<Navbar />)
    const btn = document.querySelector('button[aria-label="Settings"]')
    expect(btn).toBeInTheDocument()
  })
})
