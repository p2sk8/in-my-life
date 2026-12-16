import { expect } from '@playwright/test'
import type { Page } from '@playwright/test'

/** Signed-out UI is rendered client-side only, so it also marks hydration. */
export async function gotoHydrated(page: Page, path: '/' | '/settings') {
  await page.goto(path)
  await expect(
    page.getByRole('main').getByRole('link', { name: /^Sign in/ }),
  ).toBeVisible()
}
