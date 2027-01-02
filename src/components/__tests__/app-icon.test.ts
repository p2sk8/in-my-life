import { crc32, inflateSync } from 'node:zlib'
import { describe, expect, it } from 'vitest'

import { ORIGINAL_COLORS, toColorCode } from '#/components/app-icon/colors'
import { updateSteps } from '#/components/app-icon/update-steps'
import { appIconPng } from '#/lib/app-icon-png'
import { appIconResponse } from '#/lib/app-icon-response'

const COLORS = {
  background: '#102030',
  cat: '#ffffff',
  eyes: '#ff0000',
  nose: '#00ff00',
}
const CODE = toColorCode(COLORS)

/** The color at a place given in hundredths of the icon's width. */
function colorAt(png: Buffer, x: number, y: number) {
  const size = png.readUInt32BE(16)
  const palette = png.subarray(41, 41 + 765)
  const data = 41 + 765 + 4
  const rows = inflateSync(
    png.subarray(data + 8, data + 8 + png.readUInt32BE(data)),
  )
  const at = (v: number) => Math.round((v / 100) * size)
  const index = rows[at(y) * (size + 1) + 1 + at(x)]
  return `#${palette.subarray(index * 3, index * 3 + 3).toString('hex')}`
}

describe('app icon', () => {
  it.each(['180', '192', '512'] as const)(
    'paints each part of the %s px icon in its color',
    (size) => {
      const png = Buffer.from(appIconPng(size, COLORS))
      expect(colorAt(png, 3, 3)).toBe(COLORS.background)
      expect(colorAt(png, 50, 40)).toBe(COLORS.cat)
      expect(colorAt(png, 38, 53)).toBe(COLORS.eyes)
      expect(colorAt(png, 50, 67)).toBe(COLORS.nose)
      expect(png.readUInt32BE(41 + 765)).toBe(crc32(png.subarray(37, 41 + 765)))
    },
  )

  it('serves a manifest for the same app with icons in these colors', async () => {
    const response = appIconResponse(CODE, 'manifest.json')
    const manifest = await response.json()
    expect(manifest).toMatchObject({
      id: '/',
      start_url: '/',
      scope: '/',
      name: 'In My Life',
      background_color: '#102030',
    })
    for (const { src } of manifest.icons) {
      const [, , code, file] = src.split('/')
      expect(appIconResponse(code, file).headers.get('Content-Type')).toBe(
        'image/png',
      )
    }
  })

  it.each([
    ['102030', '192.png'],
    [`${CODE}-000000`, '192.png'],
    [CODE.toUpperCase(), '192.png'],
    [CODE, '64.png'],
    [CODE, '192'],
    [CODE, 'toString.png'],
  ])('refuses %s/%s', (code, file) => {
    expect(appIconResponse(code, file).status).toBe(404)
  })

  it('writes the original colors as they stand in an address', () => {
    expect(toColorCode(ORIGINAL_COLORS)).toBe('1e1e2e-cba6f7-1e1e2e-f38ba8')
  })

  it('tells each kind of device what to do', () => {
    expect(updateSteps('Mozilla (iPhone)', 5)).toMatch(/Safari/)
    expect(updateSteps('Mozilla (Macintosh)', 5)).toMatch(/Safari/)
    expect(updateSteps('Mozilla (Linux; Android 16)', 5)).toMatch(/a day/)
    expect(updateSteps('Mozilla (Macintosh)', 0)).toMatch(/Review app update/)
  })
})
