/**
 * Draws the app icon once for each size as a PNG with a palette, so that the
 * server can give it any colors by replacing only the palette.
 *
 * A palette entry says how much of one part covers another: the cat over the
 * background, the eyes over the cat, or the nose over the cat, LEVELS each.
 * `src/lib/app-icon-png.ts` builds the palette in the same order.
 *
 * Run `node scripts/build-app-icon.mjs` after changing `shapes.json`.
 * sharp comes with wrangler.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { crc32, deflateSync } from 'node:zlib'
import sharp from 'sharp'

const SIZES = [180, 192, 512]
const LEVELS = 85
const root = new URL('../src/', import.meta.url)
const shapes = JSON.parse(
  readFileSync(new URL('components/app-icon/shapes.json', root), 'utf8'),
)

/** How much a shape covers each pixel, 0 to LEVELS - 1. */
async function coverage(size, shape) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${shapes.viewBox}"><rect x="-50%" y="-50%" width="200%" height="200%"/>${shape}</svg>`
  const { data, info } = await sharp(Buffer.from(svg))
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  return Array.from({ length: size * size }, (_, i) =>
    Math.round((data[i * info.channels] / 255) * (LEVELS - 1)),
  )
}

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data])
  const out = Buffer.alloc(body.length + 8)
  out.writeUInt32BE(data.length, 0)
  body.copy(out, 4)
  out.writeUInt32BE(crc32(body), body.length + 4)
  return out
}

const templates = {}
for (const size of SIZES) {
  const [cat, eyes, nose] = await Promise.all([
    coverage(size, `<path d="${shapes.cat}" fill="#fff"/>`),
    coverage(
      size,
      `<path d="${shapes.eyes}" fill="none" stroke="#fff" stroke-width="${shapes.eyesWidth}" stroke-linecap="round"/>`,
    ),
    coverage(size, `<path d="${shapes.nose}" fill="#fff"/>`),
  ])
  const rows = Buffer.alloc((size + 1) * size)
  for (let i = 0; i < size * size; i++) {
    rows[i + Math.floor(i / size) + 1] = eyes[i]
      ? LEVELS + eyes[i]
      : nose[i]
        ? 2 * LEVELS + nose[i]
        : cat[i]
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header.set([8, 3, 0, 0, 0], 8) // 8 bits, palette
  templates[size] = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('PLTE', Buffer.alloc(3 * LEVELS * 3)),
    chunk('IDAT', deflateSync(rows, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]).toString('base64')
}
writeFileSync(
  new URL('lib/app-icon-templates.json', root),
  JSON.stringify(templates, null, 2) + '\n',
)
