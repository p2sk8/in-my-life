import { test, expect } from '@playwright/test'
import { gotoHydrated } from './helpers'

test.describe('Home navigation', () => {
  test('lists the five apps', async ({ page }) => {
    await gotoHydrated(page, '/')
    const main = page.getByRole('main')
    for (const name of [
      /Expenses Tracker/,
      /Vocabulary Builder/,
      /Calendar/,
      /Todos/,
      /Unit Converter/,
    ]) {
      await expect(main.getByRole('link', { name })).toBeVisible()
    }
  })

  test('opens the Vocabulary Builder placeholder', async ({ page }) => {
    await gotoHydrated(page, '/')
    await page.getByRole('link', { name: /Vocabulary Builder/ }).click()
    await expect(page).toHaveURL('/vocabulary-builder')
    await expect(page.getByText('Coming soon')).toBeVisible()
  })

  test('opens the unit converter and converts', async ({ page }) => {
    await gotoHydrated(page, '/')
    await page.getByRole('link', { name: /Unit Converter/ }).click()
    await expect(page).toHaveURL('/unit-converter')
    await page.getByRole('button', { name: 'Weight' }).click()
    await page.getByRole('textbox', { name: 'From' }).fill('10')
    await expect(page.getByRole('textbox', { name: 'To' })).toHaveValue(
      '22.04623',
    )
  })

  test('opens the calendar and changes month', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-16T12:00:00'))
    await gotoHydrated(page, '/')
    await page.getByRole('link', { name: /Calendar/ }).click()
    await expect(page).toHaveURL('/calendar')
    await expect(page.getByText('December 2026')).toBeVisible()
    await page.getByRole('button', { name: 'Next month' }).click()
    await expect(page.getByText('January 2027')).toBeVisible()
  })

  test('unknown routes show a 404 that leads home', async ({ page }) => {
    await page.goto('/this-page-does-not-exist')
    await expect(page.getByText('This page went out of tune.')).toBeVisible()
    await page.getByRole('link', { name: 'Play it again' }).click()
    await expect(page).toHaveURL('/')
  })
})
