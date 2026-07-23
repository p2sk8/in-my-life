import { test, expect } from '@playwright/test'

test.describe('Home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('renders the app title in navbar', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'In My Life' })).toBeVisible()
  })

  test('shows all four app cards', async ({ page }) => {
    const apps = [
      'Expenses Tracker',
      'Vocabulary Builder',
      'Calendar',
      'Todos',
    ]
    for (const app of apps) {
      await expect(page.getByText(app)).toBeVisible()
    }
  })

  test('navigates to vocabulary builder', async ({ page }) => {
    await page.getByText('Vocabulary Builder').click()
    await page.waitForURL('/vocabulary-builder')
  })

  test('navigates to calendar', async ({ page }) => {
    await page.getByText('Calendar').click()
    await page.waitForURL('/calendar')
  })

  test('navigates to login when clicking auth-protected card', async ({ page }) => {
    await page.getByText('Expenses Tracker').click()
    await page.waitForURL('/auth/login')
  })

  test('settings dropdown opens and shows theme selector', async ({ page }) => {
    await page.getByLabel('Settings').click()
    await expect(page.getByText('Theme Showcase')).toBeVisible()
    await expect(page.getByText('Light')).toBeVisible()
    await expect(page.getByRole('button', { name: /Dark/ })).toBeVisible()
  })

  test('settings dropdown shows sign in link when not authenticated', async ({ page }) => {
    await page.getByLabel('Settings').click()
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible()
  })

  test('navigates to settings page', async ({ page }) => {
    await page.getByLabel('Settings').click()
    await page.getByText('Theme Showcase').click()
    await page.waitForURL('/settings')
  })
})
