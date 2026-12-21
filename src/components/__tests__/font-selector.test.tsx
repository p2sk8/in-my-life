import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'

import { FONT_PAIRS } from '../../lib/fonts'
import { FontSelector } from '../font-selector'
import { stubBrowserApis } from './pages/render-page'

it('loads the preview fonts only when the picker opens', async () => {
  stubBrowserApis()
  render(<FontSelector />)
  const loaded = () => document.head.querySelectorAll('link[id^="font-"]')
  expect(loaded()).toHaveLength(0)

  await userEvent
    .setup()
    .click(screen.getByRole('button', { name: 'Change font' }))
  expect(loaded()).toHaveLength(FONT_PAIRS.length)
})
