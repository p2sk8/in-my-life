import { test, expect } from '@playwright/test'
import { gotoHydrated } from './helpers'

test.describe('Home navigation', () => {
  test('lists the four apps', async ({ page }) => {
    await gotoHydrated(page, '/')
    const main = page.getByRole('main')
    for (const name of [
      /Expenses Tracker/,
      /Vocabulary Builder/,
      /Calendar/,
      /Todos/,
    ]) {
      await expect(main.getByRole('link', { name })).toBeVisible()
    }
  })

  for (const [card, path] of [
    ['Vocabulary Builder', '/vocabulary-builder'],
    ['Calendar', '/calendar'],
  ]) {
    test(`opens the ${card} placeholder`, async ({ page }) => {
      await gotoHydrated(page, '/')
      await page.getByRole('link', { name: new RegExp(card) }).click()
      await expect(page).toHaveURL(path)
      await expect(page.getByText('Coming soon')).toBeVisible()
    })
  }

  test('unknown routes show a 404 that leads home', async ({ page }) => {
    await page.goto('/this-page-does-not-exist')
    await expect(page.getByText('This page went out of tune.')).toBeVisible()
    await page.getByRole('link', { name: 'Play it again' }).click()
    await expect(page).toHaveURL('/')
  })
})
