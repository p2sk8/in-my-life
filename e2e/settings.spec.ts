import { test, expect } from '@playwright/test'

test.describe('Settings page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/settings')
  })

  test('renders the settings page title', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()
  })

  test('shows color palette section', async ({ page }) => {
    await expect(page.getByText('Color Palette')).toBeVisible()
    await expect(page.getByText('Primary').first()).toBeVisible()
  })

  test('shows button variants', async ({ page }) => {
    await expect(page.getByText('Buttons')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Default' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Primary' }).first()).toBeVisible()
  })

  test('shows form elements section', async ({ page }) => {
    await expect(page.getByText('Form Elements')).toBeVisible()
  })

  test('shows data display section', async ({ page }) => {
    await expect(page.getByText('Data Display')).toBeVisible()
  })

  test('shows feedback section', async ({ page }) => {
    await expect(page.getByText('Feedback')).toBeVisible()
  })

  test('shows loading section', async ({ page }) => {
    await expect(page.getByText('Loading')).toBeVisible()
  })
})
