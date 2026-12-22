import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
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

const route = vi.hoisted(() => ({ pathname: '/' }))

vi.mock('@tanstack/react-router', async () => {
  const { createElement } = await import('react')
  return {
    useMatches: ({ select }: { select: (matches: unknown[]) => unknown }) =>
      select([{ pathname: '/' }, { pathname: route.pathname }]),
    Link: ({ to, ...props }: { to: string }) =>
      createElement('a', { href: to, ...props }),
  }
})

function renderNavbar() {
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <Navbar />
    </QueryClientProvider>,
  )
}

describe('Navbar', () => {
  beforeEach(() => {
    route.pathname = '/'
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

  it('names the current app and lists all of them', async () => {
    route.pathname = '/expenses-tracker/tags'
    const user = userEvent.setup()
    renderNavbar()
    const button = screen.getByRole('button', {
      name: 'Expenses Tracker, switch app',
    })
    expect(screen.queryByRole('navigation', { name: 'Apps' })).toBeNull()

    await user.click(button)
    const menu = within(screen.getByRole('navigation', { name: 'Apps' }))
    expect(menu.getAllByRole('link')).toHaveLength(6)
    expect(menu.getByRole('link', { current: 'page' })).toHaveTextContent(
      'Expenses Tracker',
    )
    expect(menu.getByRole('link', { name: 'Calendar' })).toHaveAttribute(
      'href',
      '/calendar',
    )

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('navigation', { name: 'Apps' })).toBeNull()
    expect(button).toHaveFocus()
  })

  it('closes the app menu once an app is picked', async () => {
    const user = userEvent.setup()
    renderNavbar()
    await user.click(
      screen.getByRole('button', { name: 'In My Life, switch app' }),
    )
    await user.click(screen.getByRole('link', { name: 'Todos' }))
    expect(screen.queryByRole('navigation', { name: 'Apps' })).toBeNull()
  })
})
