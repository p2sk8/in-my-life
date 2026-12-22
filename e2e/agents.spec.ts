import { expect, test } from '@playwright/test'

test.describe('AI agents', () => {
  test('are told where to sign in', async ({ request, baseURL }) => {
    const refused = await request.post('/mcp', { data: {} })
    expect(refused.status()).toBe(401)
    const address = /resource_metadata="([^"]+)"/.exec(
      refused.headers()['www-authenticate'],
    )?.[1]
    const metadata = await request.get(address ?? '')
    expect(await metadata.json()).toMatchObject({ resource: `${baseURL}/mcp` })
  })

  test('need the user to sign in, on a page no other site can frame', async ({
    page,
  }) => {
    const response = await page.goto('/oauth/consent?authorization_id=abc')
    expect(response?.headers()['x-frame-options']).toBe('DENY')
    await expect(
      page.getByRole('button', { name: 'Sign in with Google' }),
    ).toBeVisible()
  })
})
