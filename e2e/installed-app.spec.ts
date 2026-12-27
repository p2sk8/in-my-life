import { test, expect } from '@playwright/test'
import { gotoHydrated } from './helpers'

test.describe('Reload button', () => {
  test('is hidden in a browser tab', async ({ page }) => {
    await gotoHydrated(page, '/')
    await expect(page.getByRole('button', { name: 'Settings' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Reload' })).toBeHidden()
  })

  test('reloads the page in the installed app', async ({
    playwright,
    baseURL,
  }) => {
    // Chromium's app window has the display mode of an installed app. The
    // default headless shell has no app windows, so this needs full Chromium.
    const app = await playwright.chromium.launchPersistentContext('', {
      channel: 'chromium',
      args: [`--app=${baseURL}/`],
      ignoreDefaultArgs: ['about:blank'],
      baseURL,
    })
    const page = app.pages()[0] ?? (await app.waitForEvent('page'))
    await gotoHydrated(page, '/')

    const reload = page.getByRole('button', { name: 'Reload' })
    const reloaded = page.waitForEvent('load')
    await reload.click()
    await reloaded
    await expect(reload).toBeVisible()
    await app.close()
  })
})
