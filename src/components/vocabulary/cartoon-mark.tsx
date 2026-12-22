import { LOGO_COLOR } from '#/components/logo-mark'
import { cartoonOf } from './cartoons'

/** A small outline of the logo's cat beside the words that have a cartoon. */
export function CartoonMark({ word }: { word: string }) {
  if (!cartoonOf(word)) return null
  return (
    <span
      title="Has a cartoon drawn by Claude"
      className="shrink-0 self-center"
    >
      <svg
        viewBox="5 1 90 96"
        className="size-3"
        fill="none"
        stroke={LOGO_COLOR}
        strokeWidth="8"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 46 L17 11 Q18 7 22 9 L40 24 Q50 21 60 24 L78 9 Q82 7 83 11 L81 46 Q88 55 88 65 C88 82 71 91 50 91 C29 91 12 82 12 65 Q12 55 19 46Z" />
      </svg>
      <span className="sr-only">Has a cartoon</span>
    </span>
  )
}
