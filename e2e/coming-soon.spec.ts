import { test, expect } from '@playwright/test'

test.describe('Coming soon pages', () => {
  test('vocabulary builder shows coming soon', async ({ page }) => {
    await page.goto('/vocabulary-builder')
    await expect(page.getByText('Coming soon')).toBeVisible()
    await expect(page.getByText('Vocabulary Builder')).toBeVisible()
  })

  test('calendar shows coming soon', async ({ page }) => {
    await page.goto('/calendar')
    await expect(page.getByText('Coming soon')).toBeVisible()
    await expect(page.getByText('Calendar')).toBeVisible()
  })
})
