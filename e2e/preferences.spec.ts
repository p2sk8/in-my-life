import { test, expect } from '@playwright/test'
import type { Route } from '@playwright/test'
import { gotoHydrated } from './helpers'

test.describe('Preferences', () => {
  test('theme chosen in the settings modal survives a reload', async ({
    page,
  }) => {
    await gotoHydrated(page, '/')
    await page.getByRole('button', { name: 'Settings' }).click()
    await page.getByRole('button', { name: 'Change theme' }).click()
    await page
      .getByRole('dialog', { name: 'Theme' })
      .getByRole('button', { name: 'Dracula' })
      .click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dracula')

    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dracula')
  })

  test('P2SK8 Cobalt is there from the first paint, with its browser color', async ({
    page,
  }) => {
    const html = page.locator('html')
    const browserColor = page.locator('meta[name="theme-color"]').first()
    const choose = async (name: string) => {
      await page.getByRole('button', { name: 'Change theme' }).click()
      await page
        .getByRole('dialog', { name: 'Theme' })
        .getByRole('button', { name })
        .click()
    }
    await gotoHydrated(page, '/settings')
    await choose('P2SK8 Cobalt')
    await expect(html).toHaveAttribute('data-theme', 'p2sk8-cobalt')
    await expect(browserColor).toHaveAttribute('content', '#091145')

    // Without script files React never starts, so this is the script in the head.
    const scripts = (route: Route) =>
      route.request().resourceType() === 'script'
        ? route.abort()
        : route.fallback()
    await page.route('**/*', scripts)
    await page.reload()
    await expect(html).toHaveCSS('background-color', 'rgb(9, 17, 69)')
    await expect(browserColor).toHaveAttribute('content', '#091145')
    await page.unroute('**/*', scripts)

    await gotoHydrated(page, '/settings')
    await choose('Dracula')
    await expect(browserColor).toHaveAttribute('content', '#1e1e2e')
  })

  test('a saved catppuccin-* theme is renamed to the flavor name', async ({
    page,
  }) => {
    await page.addInitScript(() =>
      localStorage.setItem('theme', 'catppuccin-mocha'),
    )
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'mocha')
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe(
      'mocha',
    )
  })

  test('settings modal links to the full settings page', async ({ page }) => {
    await gotoHydrated(page, '/')
    await page.getByRole('button', { name: 'Settings' }).click()
    await page
      .getByRole('dialog')
      .getByRole('link', { name: 'Open full page' })
      .click()
    await expect(page).toHaveURL('/settings')
    await expect(
      page.getByRole('heading', { name: 'Settings', level: 1 }),
    ).toBeVisible()
  })

  test('settings link to the source code', async ({ page }) => {
    await gotoHydrated(page, '/settings')
    await expect(
      page.getByRole('main').getByRole('link', { name: /Source code/ }),
    ).toHaveAttribute('href', 'https://github.com/p2sk8/in-my-life')
  })

  test('reduce motion survives a reload', async ({ page }) => {
    await gotoHydrated(page, '/settings')
    await page.getByRole('main').getByRole('checkbox').first().check()

    await page.reload()
    await expect(page.locator('html')).toHaveAttribute(
      'data-reduced-motion',
      'true',
    )
    await expect(
      page.getByRole('main').getByRole('checkbox').first(),
    ).toBeChecked()
  })
})
