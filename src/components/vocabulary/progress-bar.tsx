/** A thin bar from 0 to 1, in the theme's success color. */
export function ProgressBar({
  value,
  label = 'Toward Known',
  className = '',
}: {
  value: number
  label?: string
  className?: string
}) {
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className={`h-1.5 overflow-hidden rounded-full bg-base-300 ${className}`}
    >
      <div
        className="h-full rounded-full bg-success transition-all duration-500"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
