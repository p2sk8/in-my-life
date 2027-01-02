import templates from './app-icon-templates.json'
import type { IconColors } from '#/components/app-icon/colors'

/** As in `scripts/build-app-icon.mjs`. */
const LEVELS = 85
/** After the signature (8 bytes) and the header chunk (25). */
const PALETTE_CHUNK = 33
const PALETTE_BYTES = 3 * LEVELS * 3

export type IconSize = keyof typeof templates
export const isIconSize = (size: string): size is IconSize =>
  Object.hasOwn(templates, size)

const rgb = (hex: string) =>
  [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16))

function crc32(bytes: Uint8Array) {
  let crc = -1
  for (const byte of bytes) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit++)
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
  }
  return ~crc >>> 0
}

/** The app icon as a PNG: a drawing made in advance, with its palette replaced. */
export function appIconPng(size: IconSize, colors: IconColors) {
  const png = Uint8Array.from(atob(templates[size]), (c) => c.charCodeAt(0))
  const start = PALETTE_CHUNK + 8
  const layers = [
    [colors.background, colors.cat],
    [colors.cat, colors.eyes],
    [colors.cat, colors.nose],
  ]
  layers.forEach(([under, over], layer) => {
    const from = rgb(under)
    const to = rgb(over)
    for (let level = 0; level < LEVELS; level++)
      for (let c = 0; c < 3; c++)
        png[start + (layer * LEVELS + level) * 3 + c] = Math.round(
          from[c] + ((to[c] - from[c]) * level) / (LEVELS - 1),
        )
  })
  const end = start + PALETTE_BYTES
  new DataView(png.buffer).setUint32(
    end,
    crc32(png.subarray(PALETTE_CHUNK + 4, end)),
  )
  return png
}
