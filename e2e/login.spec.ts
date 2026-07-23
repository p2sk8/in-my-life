import { test, expect } from '@playwright/test'

test.describe('Login page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login')
  })

  test('renders the login page title', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'In My Life' })).toBeVisible()
  })

  test('shows sign in prompt', async ({ page }) => {
    await expect(page.getByText('Sign in to continue')).toBeVisible()
  })

  test('shows Google sign-in button', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Sign in with Google' })
    await expect(button).toBeVisible()
  })

  test('has a back to home link', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible()
  })

  test('back to home link navigates to /', async ({ page }) => {
    await page.getByRole('link', { name: 'Back to home' }).click()
    await expect(page).toHaveURL('/')
  })
})
