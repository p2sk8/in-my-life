import shapes from './shapes.json'
import type { IconColors } from './colors'

/** The installed app's icon, as `scripts/build-app-icon.mjs` draws it. */
export function AppIcon({
  colors,
  className,
}: {
  colors: IconColors
  className?: string
}) {
  return (
    <svg
      viewBox={shapes.viewBox}
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect x="-18" y="-18" width="136" height="136" fill={colors.background} />
      <path d={shapes.cat} fill={colors.cat} />
      <path
        d={shapes.eyes}
        stroke={colors.eyes}
        strokeWidth={shapes.eyesWidth}
        strokeLinecap="round"
      />
      <path d={shapes.nose} fill={colors.nose} />
    </svg>
  )
}
