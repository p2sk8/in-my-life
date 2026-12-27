/** The first letter of a nickname in a circle. */
export function Avatar({
  nickname,
  onTint = false,
}: {
  nickname: string
  /** On a tinted row, where a tinted circle would not show. */
  onTint?: boolean
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-9 shrink-0 items-center justify-center rounded-full font-semibold text-primary uppercase ${onTint ? 'bg-base-100' : 'tint-primary/15'}`}
    >
      {[...nickname][0]}
    </span>
  )
}
