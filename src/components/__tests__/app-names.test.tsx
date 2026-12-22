import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { AppNamesProvider, useAppNames } from '../app-names/app-names-provider'
import { getAppNames } from '../app-names/names'
import { AppNamesSetting } from '../settings/app-names-setting'

// Outside the Start compiler the server branch runs, so give it the cookie.
vi.mock('@tanstack/react-start/server', () => ({
  getCookie: (name: string) =>
    document.cookie
      .split('; ')
      .find((part) => part.startsWith(`${name}=`))
      ?.slice(name.length + 1),
}))

function Name() {
  return <p data-testid="name">{useAppNames().names.todos}</p>
}

const show = () =>
  render(
    <AppNamesProvider>
      <Name />
      <AppNamesSetting />
    </AppNamesProvider>,
  )

it('starts in English, switches to Thai and remembers it', async () => {
  const first = show()
  expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  expect(screen.getByTestId('name')).toHaveTextContent('Todos')

  await userEvent.setup().click(screen.getByRole('button', { name: 'ไทย' }))
  expect(screen.getByTestId('name')).toHaveTextContent('ดินพอกหางหมู')
  first.unmount()

  show()
  expect(screen.getByRole('button', { name: 'ไทย' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

it('never shows an empty name', () => {
  for (const name of Object.values(getAppNames('th'))) {
    expect(name.trim()).not.toBe('')
  }
})
