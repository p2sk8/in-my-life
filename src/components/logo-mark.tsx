/** The cat's fur, in the current theme. */
export const LOGO_COLOR =
  'color-mix(in oklab, var(--color-primary) 80%, var(--color-base-content))'

/** The app logo, coloured by the current theme. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="7 6 86 86"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M19 46 L17 11 Q18 7 22 9 L40 24 Q50 21 60 24 L78 9 Q82 7 83 11 L81 46 Q88 55 88 65 C88 82 71 91 50 91 C29 91 12 82 12 65 Q12 55 19 46Z"
        fill={LOGO_COLOR}
      />
      <path
        d="M27 59 q7 -9 14 0 M59 59 q7 -9 14 0"
        stroke="var(--color-primary-content)"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M50 79 C40 73 40 65 45 65 Q49 65 50 69 Q51 65 55 65 C60 65 60 73 50 79Z"
        fill="color-mix(in oklab, var(--color-secondary) 50%, var(--color-primary-content))"
      />
    </svg>
  )
}
