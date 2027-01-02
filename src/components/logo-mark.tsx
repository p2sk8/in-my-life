import shapes from './app-icon/shapes.json'

/** The cat's fur, in the current theme. */
export const LOGO_COLOR =
  'color-mix(in oklab, var(--color-primary) 80%, var(--color-base-content))'

export const LOGO_NOSE_COLOR =
  'color-mix(in oklab, var(--color-secondary) 50%, var(--color-primary-content))'

/** The app logo, coloured by the current theme. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="7 6 86 86"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path d={shapes.cat} fill={LOGO_COLOR} />
      <path
        d={shapes.eyes}
        stroke="var(--color-primary-content)"
        strokeWidth={shapes.eyesWidth}
        strokeLinecap="round"
      />
      <path d={shapes.nose} fill={LOGO_NOSE_COLOR} />
    </svg>
  )
}
