import { test, expect } from '@playwright/test'

test.describe('Signed-out access', () => {
  for (const path of [
    '/todos',
    '/expenses-tracker',
    '/expenses-tracker/summary',
    '/expenses-tracker/tags',
    '/expenses-tracker/subscriptions',
    '/internship-tracker',
    '/vocabulary-builder',
    '/vocabulary-builder/review',
    '/vocabulary-builder/leaderboard',
  ]) {
    test(`${path} redirects to login`, async ({ page }) => {
      await page.goto(path)
      await expect(page).toHaveURL('/auth/login')
      await expect(
        page.getByRole('button', { name: 'Sign in with Google' }),
      ).toBeVisible()
    })
  }

  test('Google button starts OAuth and returns to the callback route', async ({
    page,
  }) => {
    let authorizeUrl: URL | undefined
    await page.route('**/auth/v1/authorize**', async (route) => {
      authorizeUrl = new URL(route.request().url())
      await route.fulfill({ contentType: 'text/html', body: 'stub' })
    })
    await page.goto('/auth/login')

    // Retried because a click before hydration does nothing.
    await expect(async () => {
      await page
        .getByRole('button', { name: 'Sign in with Google' })
        .click({ timeout: 1000 })
      await expect.poll(() => authorizeUrl, { timeout: 2000 }).toBeDefined()
    }).toPass()

    expect(authorizeUrl?.searchParams.get('provider')).toBe('google')
    expect(authorizeUrl?.searchParams.get('redirect_to')).toBe(
      'http://localhost:3000/auth/callback',
    )
  })

  test('cancelling at Google says so', async ({ page }) => {
    await page.goto('/auth/callback?error=access_denied')
    await expect(page.getByText('Sign-in was cancelled.')).toBeVisible()
  })

  test('callback without a code shows an error and a way back', async ({
    page,
  }) => {
    await page.goto('/auth/callback')
    await expect(page.getByText('No authorization code found.')).toBeVisible()
    await page.getByRole('button', { name: 'Back to login' }).click()
    await expect(page).toHaveURL('/auth/login')
  })
})
