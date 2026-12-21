import { expect, test } from '@playwright/test'

const cookie = (name: string, value: unknown) => ({
  Cookie: `${name}=${encodeURIComponent(JSON.stringify(value))}`,
})

test.describe('Home page sent by the server', () => {
  test('uses the saved app colors', async ({ request }) => {
    const html = async (headers = {}) =>
      (await request.get('/', { headers })).text()

    expect(await html()).not.toContain('tint-emerald-500/5')
    expect(await html(cookie('app-colors', { todos: 'emerald' }))).toContain(
      'tint-emerald-500/5',
    )
    // A damaged cookie must not break the page.
    expect(await html({ Cookie: 'app-colors=%7Bbroken' })).toContain('Todos')
  })

  test('uses the saved widget grid', async ({ request }) => {
    const html = async (headers = {}) =>
      (await request.get('/', { headers })).text()

    expect(await html()).not.toContain('Loading widgets')
    expect(
      await html(
        cookie('home-layout', [{ id: 'todos', columns: 1, height: 210 }]),
      ),
    ).toContain('--tile-height:210px')
  })
})
