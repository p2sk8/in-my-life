import manifest from '../../public/manifest.json'
import { appIconPng, isIconSize } from './app-icon-png'
import { fromColorCode } from '#/components/app-icon/colors'

/** The colors are in the address, so what it returns never changes. */
const CACHE = { 'Cache-Control': 'public, max-age=31536000, immutable' }

/**
 * The manifest, or one of its icons, in the colors of the address. Chrome
 * notices a new icon only by its address, and fetches it without cookies.
 */
export function appIconResponse(code: string, file: string): Response {
  const colors = fromColorCode(code)
  if (!colors) return new Response('Not found', { status: 404 })

  if (file === 'manifest.json') {
    const icon = (size: number, purpose: string) => ({
      src: `/app-icon/${code}/${size}.png`,
      type: 'image/png',
      sizes: `${size}x${size}`,
      purpose,
    })
    return Response.json(
      {
        ...manifest,
        background_color: colors.background,
        // Maskable lets Android fill its icon shape with the background color.
        icons: [
          icon(192, 'any'),
          icon(512, 'any'),
          icon(192, 'maskable'),
          icon(512, 'maskable'),
        ],
      },
      // Not for as long as the icons: the rest of the manifest may change.
      {
        headers: {
          'Content-Type': 'application/manifest+json',
          'Cache-Control': 'public, max-age=3600',
        },
      },
    )
  }

  const size = file.replace(/\.png$/, '')
  if (!file.endsWith('.png') || !isIconSize(size))
    return new Response('Not found', { status: 404 })
  return new Response(appIconPng(size, colors), {
    headers: { 'Content-Type': 'image/png', ...CACHE },
  })
}
