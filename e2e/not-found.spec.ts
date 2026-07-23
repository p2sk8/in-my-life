import { test, expect } from '@playwright/test'

test.describe('404 page', () => {
  test('shows 404 for unknown routes', async ({ page }) => {
    await page.goto('/this-page-does-not-exist')
    await expect(page.getByText('404')).toBeVisible()
    await expect(page.getByText('This page went out of tune.')).toBeVisible()
  })

  test('has a link back to home', async ({ page }) => {
    await page.goto('/this-page-does-not-exist')
    await expect(page.getByRole('link', { name: 'Play it again' })).toBeVisible()
  })

  test('clicking play again navigates to home', async ({ page }) => {
    await page.goto('/this-page-does-not-exist')
    await page.getByRole('link', { name: 'Play it again' }).click()
    await expect(page).toHaveURL('/')
  })
})
