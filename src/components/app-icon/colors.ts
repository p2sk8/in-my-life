export const ICON_PARTS = ['background', 'cat', 'eyes', 'nose'] as const
export type IconPart = (typeof ICON_PARTS)[number]
/** Any CSS color for each part. */
export type IconColors = Record<IconPart, string>

/** The colors of `logo512.png`. */
export const ORIGINAL_COLORS: IconColors = {
  background: '#1e1e2e',
  cat: '#cba6f7',
  eyes: '#1e1e2e',
  nose: '#f38ba8',
}

const HEX = /^#[0-9a-f]{6}$/

/** `1e1e2e-cba6f7-1e1e2e-f38ba8`: the colors as they stand in an address. */
export const toColorCode = (colors: IconColors) =>
  ICON_PARTS.map((part) => colors[part].slice(1)).join('-')

/** The colors in an address, or null if it is not exactly as we write it. */
export function fromColorCode(code: string): IconColors | null {
  const values = code.split('-').map((value) => `#${value}`)
  return values.length === ICON_PARTS.length &&
    values.every((value) => HEX.test(value))
    ? (Object.fromEntries(
        ICON_PARTS.map((part, i) => [part, values[i]]),
      ) as IconColors)
    : null
}
